import math


_REGION_WEIGHTS: dict[str, dict[str, float]] = {
    "RUNNING": {"HEAD_CNS": 0.25, "CARDIO_THORAX": 0.72, "CORE": 0.45, "UPPER_BODY": 0.18, "QUADS_GLUTES": 0.85, "CALVES_HAMSTRINGS": 0.95},
    "CYCLING": {"HEAD_CNS": 0.20, "CARDIO_THORAX": 0.78, "CORE": 0.48, "UPPER_BODY": 0.22, "QUADS_GLUTES": 0.98, "CALVES_HAMSTRINGS": 0.52},
    "SWIMMING": {"HEAD_CNS": 0.22, "CARDIO_THORAX": 0.74, "CORE": 0.65, "UPPER_BODY": 0.95, "QUADS_GLUTES": 0.32, "CALVES_HAMSTRINGS": 0.28},
    "STRENGTH": {"HEAD_CNS": 0.42, "CARDIO_THORAX": 0.35, "CORE": 0.78, "UPPER_BODY": 0.72, "QUADS_GLUTES": 0.80, "CALVES_HAMSTRINGS": 0.55},
}

_REGION_META: tuple[tuple[str, str, str, str], ...] = (
    ("HEAD_CNS", "SNC / Récupération", "Sommeil et VFC alignés.", "Réduire la charge cognitive et privilégier la sieste."),
    ("CARDIO_THORAX", "Système Cardio", "Capacité aérobie disponible.", "Limiter les pics Z4/Z5 aujourd'hui."),
    ("CORE", "Gainage / Tronc", "Stabilité posturale optimale.", "Ajouter 10 min de mobilité lombaire."),
    ("UPPER_BODY", "Haut du corps", "Épaules et dorsaux frais.", "Alléger le travail de plaquettes en natation."),
    ("QUADS_GLUTES", "Quadriceps & Fessiers", "Puissance concentrique élevée.", "Éviter les côtes intenses et privilégier la vélocité."),
    ("CALVES_HAMSTRINGS", "Mollets & Ischios", "Élasticité tendineuse préservée.", "Alléger les séances sur piste / foulées rapides."),
)


def _clamp01(value: float) -> float:
    if not math.isfinite(value):
        return 0.0
    return round(max(0.0, min(1.0, value)), 3)


def compute_anatomical_load(
    workouts: list[dict[str, object]],
    resting_hr_bpm: float | None,
    stress_score: float = 35.0,
) -> dict[str, object]:
    """Map recent multi-sport TRIMP and autonomic stress onto 6 anatomical regions."""
    scores: dict[str, float] = {rid: 0.0 for rid, _, _, _ in _REGION_META}

    for w in workouts[-14:]:
        sport = str(w.get("sport", "RUNNING")).upper()
        trimp_raw = w.get("trimpScore", 0.0)
        trimp = float(trimp_raw) if isinstance(trimp_raw, (int, float)) and math.isfinite(trimp_raw) else 0.0
        weights = _REGION_WEIGHTS.get(sport, _REGION_WEIGHTS["RUNNING"])
        for rid, weight in weights.items():
            scores[rid] += trimp * weight

    hrv_stress_norm = _clamp01(stress_score / 100.0)
    scores["HEAD_CNS"] += hrv_stress_norm * 140.0

    hr = float(resting_hr_bpm) if resting_hr_bpm is not None and math.isfinite(resting_hr_bpm) else 52.0
    hr_safe = max(36.0, min(110.0, hr))
    pulse_hz = round(hr_safe / 60.0, 3)

    regions: list[dict[str, object]] = []
    for rid, label, fresh_msg, tired_msg in _REGION_META:
        ratio = _clamp01(scores[rid] / 420.0)
        if ratio < 0.38:
            status = "FRAIS"
            rec = fresh_msg
        elif ratio < 0.72:
            status = "ACTIF"
            rec = fresh_msg
        else:
            status = "SURCHARGE"
            rec = tired_msg
        regions.append(
            {
                "regionId": rid,
                "label": label,
                "fatigueRatio": ratio,
                "status": status,
                "recommendation": rec,
            }
        )

    return {
        "pulseHz": pulse_hz,
        "restingHrBpm": round(hr_safe, 1),
        "regions": regions,
    }
