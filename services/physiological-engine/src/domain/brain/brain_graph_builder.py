def build_brain_graph(
    readiness_score: float,
    latest_rmssd_ms: float | None,
    acwr: float,
    goal_name: str,
    habits: list[dict[str, object]],
    notes: list[dict[str, object]],
) -> tuple[list[dict[str, object]], list[dict[str, object]]]:
    nodes: list[dict[str, object]] = [
        {"id": "goal-main", "label": goal_name, "kind": "RACE_MILESTONE", "weight": 1.0, "detail": "Objectif principal 27 semaines"},
        {"id": "hrv-state", "label": f"VFC {latest_rmssd_ms:.0f} ms" if latest_rmssd_ms else "VFC calibration", "kind": "HRV_ALERT", "weight": 0.92, "detail": f"Readiness {readiness_score:+.1f}"},
        {"id": "load-acwr", "label": f"ACWR {acwr:.2f}", "kind": "WORKOUT", "weight": 0.85, "detail": "Ratio charge aiguë / chronique"},
        {"id": "w-threshold", "label": "Seuil 6×1000m", "kind": "WORKOUT", "weight": 0.78, "detail": "Séance clé mardi · 4'05/km"},
        {"id": "w-brick", "label": "Sortie Longue 70.3", "kind": "WORKOUT", "weight": 0.8, "detail": "Vélo 3h + 25' CAP"},
    ]
    edges: list[dict[str, object]] = [
        {"source": "load-acwr", "target": "hrv-state", "relation": "impacte", "strength": 0.9},
        {"source": "hrv-state", "target": "goal-main", "relation": "conditionne", "strength": 0.85},
        {"source": "w-threshold", "target": "load-acwr", "relation": "alimente", "strength": 0.75},
        {"source": "w-brick", "target": "goal-main", "relation": "prépare", "strength": 0.88},
        {"source": "w-brick", "target": "load-acwr", "relation": "charge", "strength": 0.82},
    ]

    for h in habits[:4]:
        nid = f"hab-{h['habitId']}"
        nodes.append({"id": nid, "label": str(h["label"]), "kind": "HABIT", "weight": 0.65, "detail": f"+{h['hrvDeltaMs']} ms VFC"})
        edges.append({"source": nid, "target": "hrv-state", "relation": "améliore", "strength": 0.7})

    for n in notes[:5]:
        nid = str(n["id"])
        txt = str(n["content"])
        short = txt[:26] + ("…" if len(txt) > 26 else "")
        nodes.append({"id": nid, "label": short, "kind": "NOTE", "weight": 0.55, "detail": txt})
        edges.append({"source": nid, "target": "goal-main", "relation": "mémoire", "strength": 0.55})

    return nodes, edges
