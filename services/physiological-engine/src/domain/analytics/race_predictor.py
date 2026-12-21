from dataclasses import dataclass


@dataclass(frozen=True)
class RacePredictionPoint:
    distance_key: str
    label: str
    distance_km: float
    predicted_seconds: int
    formatted_time: str
    pace_label: str


def _format_hms(total_seconds: int) -> str:
    hrs, rem = divmod(max(0, total_seconds), 3600)
    mins, secs = divmod(rem, 60)
    if hrs > 0:
        return f"{hrs}h{mins:02d}:{secs:02d}"
    return f"{mins}:{secs:02d}"


def _format_pace(sec_per_km: float) -> str:
    whole = max(1, int(round(sec_per_km)))
    mins, secs = divmod(whole, 60)
    return f"{mins}'{secs:02d}/km"


def predict_endurance_races(
    vo2max: float,
    ctl: float,
    tsb: float,
    threshold_pace_sec_km: float = 252.0,
) -> list[RacePredictionPoint]:
    """Riegel power-law predictions modulated by VO2max, chronic fitness (CTL), and freshness (TSB)."""
    base_10k_sec = max(1800.0, threshold_pace_sec_km * 10.0 * 0.99)
    ctl_bonus = max(-0.04, min(0.05, (ctl - 45.0) * 0.0012))
    tsb_bonus = max(-0.03, min(0.03, tsb * 0.0008))
    vo2_factor = max(0.82, min(1.18, 56.0 / max(vo2max, 30.0)))
    fatigue_mult = (1.0 - ctl_bonus - tsb_bonus) * (0.65 + 0.35 * vo2_factor)

    targets = (
        ("5K", "5 km", 5.0, 1.06),
        ("10K", "10 km", 10.0, 1.06),
        ("SEMI", "Semi-marathon", 21.0975, 1.065),
        ("MARATHON", "Marathon", 42.195, 1.075),
    )

    results: list[RacePredictionPoint] = []
    for key, label, dist_km, exp in targets:
        raw_sec = base_10k_sec * ((dist_km / 10.0) ** exp) * fatigue_mult
        secs = int(round(raw_sec))
        results.append(
            RacePredictionPoint(
                distance_key=key,
                label=label,
                distance_km=dist_km,
                predicted_seconds=secs,
                formatted_time=_format_hms(secs),
                pace_label=_format_pace(secs / dist_km),
            )
        )

    half_im_sec = int(round((2050 + 9300 + (results[2].predicted_seconds * 1.12)) * (0.98 + 0.04 * (1.0 - ctl_bonus))))
    results.append(
        RacePredictionPoint(
            distance_key="HALF_IRONMAN_70_3",
            label="Triathlon 70.3",
            distance_km=113.0,
            predicted_seconds=half_im_sec,
            formatted_time=_format_hms(half_im_sec),
            pace_label="1.9k · 90k · 21.1k",
        )
    )
    return results
