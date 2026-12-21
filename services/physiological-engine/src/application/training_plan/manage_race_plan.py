from datetime import date, timedelta
from src.domain.training_plan.periodization_builder import (
    build_default_week_sessions,
    build_macrocycle_phases,
    compute_load_mix_pct,
)
from src.infrastructure.persistence.sqlite.race_plan_repository import RacePlanRepository


def get_race_plan_overview(repo: RacePlanRepository) -> dict[str, object]:
    repo.ensure_goal("goal-70-3", "Sub-5:00 · Triathlon 70.3", (date.today() + timedelta(weeks=20)).isoformat(), 7, 27)
    repo.upsert_sessions_ignore(build_default_week_sessions(7))
    goal = repo.get_goal() or {
        "goalId": "goal-70-3",
        "goalName": "Sub-5:00 · Triathlon 70.3",
        "raceDate": (date.today() + timedelta(weeks=20)).isoformat(),
        "currentWeek": 7,
        "totalWeeks": 27,
    }
    sessions = repo.list_sessions()
    return {
        **goal,
        "retestWeeks": [4, 10, 16],
        "phases": build_macrocycle_phases(int(goal["totalWeeks"])),  # type: ignore[arg-type]
        "weeklySessions": sessions,
        "testedZones": repo.get_tested_zones(),
        "loadMixPct": compute_load_mix_pct(sessions),
    }


def update_tested_zones(
    repo: RacePlanRepository,
    ftp_watts: int,
    threshold_pace_label: str,
    threshold_hr_bpm: int,
    css_swim_label: str,
) -> dict[str, object]:
    if not (100 <= ftp_watts <= 550):
        raise ValueError("FTP invalide (100 à 550 W).")
    if not (110 <= threshold_hr_bpm <= 215):
        raise ValueError("FC seuil invalide (110 à 215 bpm).")
    return repo.save_tested_zones(ftp_watts, threshold_pace_label.strip(), threshold_hr_bpm, css_swim_label.strip())


def toggle_session_step(
    repo: RacePlanRepository,
    session_id: str,
    step_number: int,
    completed: bool,
) -> dict[str, object]:
    sessions = repo.list_sessions()
    target = next((s for s in sessions if s["id"] == session_id), None)
    if not target:
        raise ValueError(f"Séance introuvable : {session_id}")
    steps = list(target["steps"])  # type: ignore[arg-type]
    found = False
    for st in steps:
        if int(st["stepNumber"]) == step_number:
            st["completed"] = completed
            found = True
    if not found:
        raise ValueError(f"Intervalle #{step_number} introuvable.")
    all_done = len(steps) > 0 and all(bool(st["completed"]) for st in steps)
    next_status = "DONE" if all_done else "PLANNED"
    updated = repo.update_session_steps(session_id, steps, next_status)
    if not updated:
        raise ValueError("Échec de la mise à jour de séance.")
    return updated
