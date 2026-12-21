from datetime import datetime, timezone


def generate_weekly_letter(
    readiness_score: float,
    latest_rmssd_ms: float | None,
    acwr: float,
    habits: list[dict[str, object]],
) -> dict[str, object]:
    """Deterministic French editorial synthesis of the athlete's physiological week."""
    best_habit = max(habits, key=lambda h: float(h.get("hrvDeltaMs", 0.0)), default=None)  # type: ignore[arg-type]
    rmssd_txt = f"{latest_rmssd_ms:.1f} ms" if latest_rmssd_ms is not None else "en cours de calibration"
    habit_line = (
        f"Ta routine « {best_habit['label']} » reste ton meilleur levier autonome "
        f"(+{float(best_habit['hrvDeltaMs']):.1f} ms de VFC le lendemain)."  # type: ignore[arg-type]
        if best_habit
        else "Tes habitudes quotidiennes commencent à nourrir la corrélation VFC."
    )

    tone = (
        "Tu entres dans une fenêtre de fraîcheur favorable : la charge accumulée se transforme en adaptation."
        if readiness_score >= 0
        else "Le corps absorbe une charge productive : privilégie la qualité du sommeil et les glucides post-séance."
    )

    return {
        "title": "Ta Semaine, en Une Lettre",
        "salutation": "Cher athlète,",
        "paragraphs": [
            f"J'ai observé ta physiologie cette semaine. Ta VFC nocturne s'établit à {rmssd_txt}, avec un Readiness Banister à {readiness_score:+.1f} et un ratio ACWR de {acwr:.2f}.",
            tone,
            f"{habit_line} Garde ton hydratation et respecte la règle 60 → 90 g/h sur la sortie longue du week-end.",
        ],
        "signature": "— Ton Jumeau Physiologique BioTwin",
        "generatedAt": datetime.now(timezone.utc).isoformat(),
    }
