import csv
from datetime import date
import hashlib
import io
import json
import math

from src.domain.fusion.models.raw_records import RawHrvRecord, RawWorkoutRecord
from src.infrastructure.connectors.normalizers.trimp_estimator import compute_workout_trimp


def normalize_tabular_records(provider: str, raw_text: str) -> tuple[list[RawWorkoutRecord], list[RawHrvRecord]]:
    text = raw_text.lstrip("\ufeff").strip()
    if not text:
        raise ValueError("Empty or invalid payload")

    if text.startswith(("[", "{")):
        try:
            parsed = json.loads(text)
        except json.JSONDecodeError as exc:
            raise ValueError("Empty or invalid payload") from exc
        items = parsed.get("data") if isinstance(parsed, dict) else parsed
        if not isinstance(items, list):
            raise ValueError("Empty or invalid payload")
        raw_rows = [r for r in items if isinstance(r, dict)]
    else:
        header = text.splitlines()[0]
        delimiter = ";" if header.count(";") > header.count(",") else ","
        raw_rows = list(csv.DictReader(io.StringIO(text), delimiter=delimiter))

    def pick_str(norm: dict[str, str], keys: tuple[str, ...]) -> str:
        return next((norm[k] for k in keys if norm.get(k)), "")

    def pick_float(norm: dict[str, str], keys: tuple[str, ...]) -> float | None:
        raw_val = pick_str(norm, keys)
        try:
            val = float(raw_val) if raw_val else None
        except ValueError:
            return None
        return val if val is not None and math.isfinite(val) else None

    workouts: list[RawWorkoutRecord] = []
    hrv_list: list[RawHrvRecord] = []
    sig_counts: dict[str, int] = {}
    date_keys = ("date", "day", "timestamp", "timestamp_utc", "start_date", "start_date_local")
    prov = provider.strip().upper()

    for row in raw_rows:
        norm = {str(k).strip().lower(): str(v).strip() for k, v in row.items() if k is not None and v is not None}
        raw_dt = pick_str(norm, date_keys)
        try:
            date_str = date.fromisoformat(raw_dt[:10]).isoformat() if len(raw_dt) >= 10 else ""
        except ValueError:
            continue
        if not date_str:
            continue
        row_id = pick_str(norm, ("id", "external_id"))

        rmssd = pick_float(norm, ("rmssd_ms", "rmssd", "hrv", "hrv_ms", "average_hrv"))
        if rmssd is not None and rmssd > 0.0:
            sdnn_raw = pick_float(norm, ("sdnn_ms", "sdnn"))
            sdnn = round(sdnn_raw, 1) if sdnn_raw is not None else round(rmssd * 1.25, 1)
            rhr = pick_float(norm, ("resting_hr_bpm", "resting_hr", "rhr", "resting_heart_rate", "resting_heart_rate_bpm"))
            stress = pick_float(norm, ("stress_score", "stress"))
            ts_utc = raw_dt if "T" in raw_dt else f"{date_str}T06:00:00Z"
            base_h = f"{prov}|hrv|{date_str}|{ts_utc}|{round(rmssd, 1)}|{sdnn}"
            occ_h = sig_counts.get(base_h, 0)
            sig_counts[base_h] = occ_h + 1
            sig_h = base_h if occ_h == 0 else f"{base_h}|{occ_h}"
            ext_h = row_id or hashlib.sha256(sig_h.encode("utf-8")).hexdigest()[:16]
            hrv_list.append(
                RawHrvRecord(
                    prov, ext_h, date_str, ts_utc, round(rmssd, 1), sdnn,
                    round(rhr if rhr is not None else 52.0, 1), round(stress if stress is not None else 35.0, 1),
                )
            )

        dur_min = pick_float(norm, ("duration_min", "duration"))
        if dur_min is None:
            dur_sec = pick_float(norm, ("moving_time", "duration_sec", "elapsed_time"))
            dur_min = round(dur_sec / 60.0, 1) if dur_sec is not None else None
        raw_sport = pick_str(norm, ("sport", "type", "activity_type", "sport_type"))

        if dur_min is not None and dur_min > 0.0 and (raw_sport or rmssd is None):
            sl = raw_sport.lower()
            sport = (
                "RUNNING" if any(t in sl for t in ("run", "course", "trail", "jog", "footing"))
                else "CYCLING" if any(t in sl for t in ("ride", "bike", "cycl", "vélo", "velo"))
                else "SWIMMING" if any(t in sl for t in ("swim", "natation"))
                else "STRENGTH"
            )
            hr_avg = pick_float(norm, ("hr_avg", "average_heartrate", "avg_hr"))
            z_val = pick_float(norm, ("intensity_zone", "zone"))
            if z_val is not None:
                zone = max(1, min(5, int(round(z_val))))
            elif hr_avg is not None:
                r = hr_avg / 190.0
                zone = 1 if r < 0.65 else 2 if r < 0.75 else 3 if r < 0.83 else 4 if r < 0.90 else 5
            else:
                zone = 2
            title = pick_str(norm, ("title", "name", "notes")) or f"{sport.title()} ({prov})"
            start_utc = raw_dt if "T" in raw_dt else None
            trimp = compute_workout_trimp(round(dur_min, 1), hr_avg, zone)
            base_w = f"{prov}|workout|{date_str}|{sport}|{round(dur_min, 1)}|{title}|{start_utc or ''}"
            occ_w = sig_counts.get(base_w, 0)
            sig_counts[base_w] = occ_w + 1
            sig_w = base_w if occ_w == 0 else f"{base_w}|{occ_w}"
            ext_w = row_id or hashlib.sha256(sig_w.encode("utf-8")).hexdigest()[:16]
            workouts.append(
                RawWorkoutRecord(
                    prov, ext_w, date_str, sport, round(dur_min, 1),
                    round(hr_avg, 1) if hr_avg is not None else None, zone, trimp, title, start_utc,
                )
            )

    if not workouts and not hrv_list:
        raise ValueError("Empty or invalid payload")
    return workouts, hrv_list
