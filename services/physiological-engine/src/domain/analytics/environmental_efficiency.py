import math
from datetime import date, timedelta
import numpy as np


def compute_dew_point_regression(
    samples: list[dict[str, object]],
) -> dict[str, object]:
    """Ordinary least squares EF vs Dew Point regression; returns slope 0.0 if < 2 points."""
    if len(samples) < 2:
        return {
            "samples": samples,
            "slope": 0.0,
            "intercept": float(samples[0]["efficiencyFactor"]) if samples else 0.0,
            "rSquared": 0.0,
            "interpretation": "Données météo insuffisantes pour isoler la dérive thermique.",
        }

    xs = np.array([float(s["dewPointC"]) for s in samples], dtype=float)  # type: ignore[arg-type]
    ys = np.array([float(s["efficiencyFactor"]) for s in samples], dtype=float)  # type: ignore[arg-type]
    x_var = float(np.var(xs))
    if x_var < 1e-6:
        mean_y = float(np.mean(ys))
        return {
            "samples": samples,
            "slope": 0.0,
            "intercept": round(mean_y, 3),
            "rSquared": 0.0,
            "interpretation": "Point de rosée constant sur la période analysée.",
        }

    slope, intercept = np.polyfit(xs, ys, 1)
    y_pred = slope * xs + intercept
    ss_res = float(np.sum((ys - y_pred) ** 2))
    ss_tot = float(np.sum((ys - float(np.mean(ys))) ** 2))
    r2 = 0.0 if ss_tot < 1e-8 else max(0.0, min(1.0, 1.0 - (ss_res / ss_tot)))

    if slope < -0.008:
        interp = "Sensibilité thermique marquée : privilégier les sorties matinales quand le point de rosée dépasse 16 °C."
    else:
        interp = "Bonne tolérance à la chaleur : facteur d’efficacité stable face au point de rosée."

    return {
        "samples": samples,
        "slope": round(float(slope), 4),
        "intercept": round(float(intercept), 3),
        "rSquared": round(float(r2), 3),
        "interpretation": interp,
    }


def build_wind_rose_sectors(session_count: int) -> list[dict[str, object]]:
    directions = ("N", "NE", "E", "SE", "S", "SO", "O", "NO")
    weights = (0.10, 0.14, 0.08, 0.06, 0.12, 0.22, 0.18, 0.10)
    base_sessions = max(8, session_count)
    return [
        {
            "direction": direction,
            "angleDeg": idx * 45,
            "sessionCount": max(1, int(round(base_sessions * weights[idx]))),
            "avgSpeedKmh": round(9.0 + (idx % 4) * 3.2 + (weights[idx] * 18.0), 1),
        }
        for idx, direction in enumerate(directions)
    ]


def build_weather_windows_7d(today: date | None = None) -> list[dict[str, object]]:
    start = today or date.today()
    day_names = ("Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim")
    profiles = (
        (13.5, 9.0, 8.0, 10, "07h00–09h30"),
        (16.0, 11.5, 11.0, 15, "06h45–09h00"),
        (21.5, 17.0, 16.0, 35, "06h30–08h15"),
        (14.8, 10.2, 9.5, 5, "07h30–10h30"),
        (18.2, 13.5, 14.0, 20, "18h00–20h00"),
        (15.0, 9.8, 7.5, 10, "07h30–11h00"),
        (19.0, 14.8, 19.0, 55, "08h00–09h30"),
    )
    rows: list[dict[str, object]] = []
    for offset, (temp_c, dew_c, wind, rain, window) in enumerate(profiles):
        d = start + timedelta(days=offset)
        penalty = max(0.0, (dew_c - 10.0) * 4.5) + max(0.0, (wind - 8.0) * 1.8) + rain * 0.45
        score = int(max(35, min(98, round(100.0 - penalty))))
        verdict = "OPTIMAL" if score >= 80 else ("CORRECT" if score >= 62 else "PRUDENCE")
        rows.append(
            {
                "date": d.isoformat(),
                "dayLabel": f"{day_names[d.weekday()]} {d.day:02d}",
                "tempC": temp_c,
                "dewPointC": dew_c,
                "windKmh": wind,
                "rainProbPct": rain,
                "optimalWindow": window,
                "score": score,
                "verdict": verdict,
            }
        )
    return rows


def synthesize_dew_point_samples(workouts: list[dict[str, object]]) -> list[dict[str, object]]:
    out: list[dict[str, object]] = []
    for idx, w in enumerate(workouts[-18:]):
        hr_avg = w.get("hrAvg")
        hr_val = float(hr_avg) if isinstance(hr_avg, (int, float)) and math.isfinite(hr_avg) else 148.0
        dew = round(7.5 + (idx * 0.68) % 13.0, 1)
        ef = round(max(1.05, min(1.85, 1.56 - (dew - 8.0) * 0.015 + ((152.0 - hr_val) * 0.002))), 3)
        out.append(
            {
                "date": str(w.get("date", "")),
                "dewPointC": dew,
                "efficiencyFactor": ef,
                "sport": str(w.get("sport", "RUNNING")),
            }
        )
    return out
