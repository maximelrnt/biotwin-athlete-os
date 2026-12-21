def answer_brain_query(
    query: str,
    nodes: list[dict[str, object]],
    readiness_score: float,
    latest_rmssd_ms: float | None,
    acwr: float,
) -> dict[str, object]:
    q = query.strip().lower()
    if any(k in q for k in ("vfc", "hrv", "rmssd", "sommeil", "récup", "recup")):
        ans = (
            f"Ta VFC rMSSD actuelle est à {latest_rmssd_ms:.1f} ms (Readiness {readiness_score:+.1f}). "
            "Le levier prioritaire observé dans ton graphe est la régularité du coucher avant 22h45 et l'hydratation."
            if latest_rmssd_ms is not None
            else f"La VFC est en cours de calibration (Readiness {readiness_score:+.1f}). Importe des données Oura/Garmin ou lance Démo 70.3."
        )
        refs = ["hrv-state", "hab-hab-sleep"]
    elif any(k in q for k in ("charge", "acwr", "seuil", "blessure", "fatigue")):
        zone = "optimale" if 0.8 <= acwr <= 1.3 else ("prudente" if acwr > 1.3 else "en reprise")
        ans = f"Ton ACWR est à {acwr:.2f} (zone {zone}). Avant le 6×1000 m du mardi, vérifie que la fatigue quadriceps/mollets reste sous 70%."
        refs = ["load-acwr", "w-threshold"]
    elif any(k in q for k in ("course", "70.3", "ironman", "plan", "objectif", "glucide", "fuel")):
        ans = "Sur la sortie longue 70.3, vise la règle 60 → 90 g/h en dual-source (glucose/fructose 2:1) avec 750 mg/h de sodium pour verrouiller le Sub-5:00."
        refs = ["goal-main", "w-brick"]
    else:
        matched = [str(n["id"]) for n in nodes if any(tok in str(n["label"]).lower() or tok in str(n["detail"]).lower() for tok in q.split() if len(tok) > 3)]
        ans = (
            f"J'ai relié {len(nodes)} nœuds dans ton cerveau physiologique (VFC, ACWR {acwr:.2f}, Readiness {readiness_score:+.1f}). "
            "Pose une question sur ta VFC, ta charge ACWR, le sommeil ou ta préparation 70.3."
        )
        refs = matched[:3] if matched else ["goal-main", "hrv-state"]

    return {"query": query.strip(), "answer": ans, "referencedNodeIds": refs}
