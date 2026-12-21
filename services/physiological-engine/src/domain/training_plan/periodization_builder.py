def build_macrocycle_phases(total_weeks: int = 27) -> list[dict[str, object]]:
    return [
        {"phaseKey": "BASE", "label": "Base Aérobie", "startWeek": 1, "endWeek": 9, "focus": "Volume Z2 & technique", "accentHex": "#38bdf8"},
        {"phaseKey": "BUILD", "label": "Build Spécifique", "startWeek": 10, "endWeek": 19, "focus": "Seuil, FTP & tempo 70.3", "accentHex": "#f97316"},
        {"phaseKey": "PEAK", "label": "Peak Race", "startWeek": 20, "endWeek": max(21, total_weeks - 2), "focus": "Allure course & enchaînements", "accentHex": "#e11d48"},
        {"phaseKey": "TAPER", "label": "Affûtage", "startWeek": max(22, total_weeks - 1), "endWeek": total_weeks, "focus": "Fraîcheur maximale", "accentHex": "#34d399"},
    ]


def build_default_week_sessions(week_number: int = 7) -> list[dict[str, object]]:
    threshold_steps = [
        {"stepNumber": n, "label": f"1000 m #{n}", "targetPace": "4'05/km", "completed": n <= 3}
        for n in range(1, 7)
    ]
    return [
        {"id": "sess-mon-swim", "weekNumber": week_number, "weekdayIndex": 0, "weekdayLabel": "LUN", "sport": "SWIM", "title": "Natation Technique", "subtitle": "2 400 m · Éducatifs CSS", "durationMin": 50, "targetPaceLabel": "1'52/100m", "plannedTrimp": 58.0, "status": "DONE", "steps": []},
        {"id": "sess-tue-run", "weekNumber": week_number, "weekdayIndex": 1, "weekdayLabel": "MAR", "sport": "RUN", "title": "Seuil Piste · 6 × 1000 m", "subtitle": "Récup 90s trot · Cadence 182 spm", "durationMin": 65, "targetPaceLabel": "4'12/km", "plannedTrimp": 112.0, "status": "PLANNED", "steps": threshold_steps},
        {"id": "sess-wed-bike", "weekNumber": week_number, "weekdayIndex": 2, "weekdayLabel": "MER", "sport": "BIKE", "title": "Home Trainer Sweet Spot", "subtitle": "3 × 15 min @ 88–92% FTP", "durationMin": 75, "targetPaceLabel": "204 W", "plannedTrimp": 94.0, "status": "PLANNED", "steps": []},
        {"id": "sess-thu-str", "weekNumber": week_number, "weekdayIndex": 3, "weekdayLabel": "JEU", "sport": "STRENGTH", "title": "Renfo & Mobilité", "subtitle": "Chaîne postérieure + gainage", "durationMin": 45, "targetPaceLabel": "RPE 6/10", "plannedTrimp": 42.0, "status": "PLANNED", "steps": []},
        {"id": "sess-fri-swim", "weekNumber": week_number, "weekdayIndex": 4, "weekdayLabel": "VEN", "sport": "SWIM", "title": "Aérobie Continue", "subtitle": "3 000 m · 10×200 m allure 70.3", "durationMin": 60, "targetPaceLabel": "1'55/100m", "plannedTrimp": 68.0, "status": "PLANNED", "steps": []},
        {"id": "sess-sat-brick", "weekNumber": week_number, "weekdayIndex": 5, "weekdayLabel": "SAM", "sport": "BRICK", "title": "Sortie Longue + Brick", "subtitle": "3h vélo endurance + 25 min CAP", "durationMin": 205, "targetPaceLabel": "4'28/km", "plannedTrimp": 195.0, "status": "PLANNED", "steps": []},
        {"id": "sess-sun-rest", "weekNumber": week_number, "weekdayIndex": 6, "weekdayLabel": "DIM", "sport": "REST", "title": "Récupération Active", "subtitle": "Marche / étirements / sauna", "durationMin": 30, "targetPaceLabel": "Z1", "plannedTrimp": 12.0, "status": "PLANNED", "steps": []},
    ]


def compute_load_mix_pct(sessions: list[dict[str, object]]) -> dict[str, int]:
    totals = {"swim": 0.0, "bike": 0.0, "run": 0.0, "strength": 0.0}
    for s in sessions:
        trimp = float(s.get("plannedTrimp", 0.0))  # type: ignore[arg-type]
        sport = str(s.get("sport", "REST"))
        if sport == "SWIM":
            totals["swim"] += trimp
        elif sport == "BIKE":
            totals["bike"] += trimp
        elif sport == "BRICK":
            totals["bike"] += trimp * 0.72
            totals["run"] += trimp * 0.28
        elif sport == "RUN":
            totals["run"] += trimp
        else:
            totals["strength"] += trimp
    total = max(1.0, sum(totals.values()))
    return {k: int(round((v / total) * 100.0)) for k, v in totals.items()}
