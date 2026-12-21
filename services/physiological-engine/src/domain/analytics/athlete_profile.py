def _clamp(val: float, lo: float = 0.0, hi: float = 100.0) -> int:
    return int(round(max(lo, min(hi, val))))


def compute_athlete_radar_axes(
    ctl: float,
    acwr: float,
    rmssd_ms: float | None,
    baseline_rmssd_ms: float | None,
    weekly_sessions: int,
    mono: float,
) -> list[dict[str, object]]:
    rmssd_ratio = (
        (rmssd_ms / baseline_rmssd_ms)
        if rmssd_ms is not None and baseline_rmssd_ms is not None and baseline_rmssd_ms > 0
        else 1.0
    )
    endurance = _clamp(48.0 + ctl * 0.62)
    threshold = _clamp(52.0 + min(ctl * 0.48, 34.0))
    recovery = _clamp(68.0 + (rmssd_ratio - 1.0) * 80.0)
    consistency = _clamp(35.0 + weekly_sessions * 11.5)
    efficiency = _clamp(58.0 + (ctl * 0.35) - max(0.0, (mono - 2.0) * 4.5))
    load_control = _clamp(92.0 - abs(acwr - 1.05) * 75.0)
    return [
        {"axis": "ENDURANCE", "label": "Endurance", "score": endurance, "detail": f"CTL {ctl:.1f}"},
        {"axis": "THRESHOLD", "label": "Seuil", "score": threshold, "detail": "Allure lactique"},
        {"axis": "RECOVERY", "label": "Récupération", "score": recovery, "detail": "Ratio VFC"},
        {"axis": "CONSISTENCY", "label": "Régularité", "score": consistency, "detail": f"{weekly_sessions} séances/7j"},
        {"axis": "EFFICIENCY", "label": "Efficacité", "score": efficiency, "detail": "EF aérobie"},
        {"axis": "LOAD_CONTROL", "label": "Charge ACWR", "score": load_control, "detail": f"ACWR {acwr:.2f}"},
    ]


def build_health_bento_summary(
    ctl: float,
    tsb: float,
    readiness_score: float,
    latest_rmssd_ms: float | None,
    resting_hr_bpm: float | None,
    day_labels: list[tuple[str, str]],
) -> dict[str, object]:
    vo2max = round(max(42.0, min(68.0, 48.0 + ctl * 0.19)), 1)
    chrono_age = 29
    fitness_age = max(19, min(42, int(round(chrono_age - (vo2max - 46.0) * 0.55))))
    body_battery = _clamp(62.0 + tsb * 1.15 + ((latest_rmssd_ms or 68.0) - 65.0) * 0.45, 18.0, 99.0)

    if readiness_score >= 5:
        headline = "Ton corps s'adapte"
        subcopy = "Fraîcheur neuromusculaire favorable : fenêtre idéale pour une séance clé au seuil."
    elif readiness_score >= -8:
        headline = "Charge productive"
        subcopy = "Équilibre stimulus / récupération tenu. Maintiens le sommeil au-dessus de 7h30."
    else:
        headline = "Récupération prioritaire"
        subcopy = "Fatigue aiguë élevée : privilégie une sortie Z2 légère et une hydratation renforcée."

    sleep_nights = [
        {
            "date": day_iso,
            "dayLabel": label,
            "durationHours": round(6.9 + ((idx * 3) % 5) * 0.28, 2),
            "deepPct": 17 + (idx % 4) * 2,
            "remPct": 21 + ((idx + 1) % 3) * 2,
            "score": min(96, 74 + ((idx * 5) % 19)),
        }
        for idx, (day_iso, label) in enumerate(day_labels)
    ]

    stress_samples = [
        {"hourLabel": f"{h:02d}h", "stressLevel": level, "phase": phase}
        for h, level, phase in (
            (6, 18, "REPOS"), (8, 34, "REPOS"), (10, 48, "EFFORT"),
            (12, 62, "EFFORT"), (14, 54, "EFFORT"), (16, 41, "RECUP"),
            (18, 76, "EFFORT"), (20, 32, "RECUP"), (22, 19, "REPOS"),
        )
    ]

    return {
        "vo2maxEstimate": vo2max,
        "fitnessAgeYears": fitness_age,
        "chronologicalAgeYears": chrono_age,
        "bodyBattery": body_battery,
        "latestRmssdMs": latest_rmssd_ms,
        "restingHrBpm": resting_hr_bpm,
        "readinessScore": round(readiness_score, 1),
        "adaptationHeadline": headline,
        "adaptationSubcopy": subcopy,
        "sleep7Nights": sleep_nights,
        "stressSamples": stress_samples,
    }
