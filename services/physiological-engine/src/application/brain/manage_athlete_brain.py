from src.application.analytics.get_endurance_analytics import get_endurance_analytics
from src.application.lifestyle.manage_lifestyle import get_lifestyle_overview
from src.domain.brain.brain_graph_builder import build_brain_graph
from src.domain.brain.brain_query_responder import answer_brain_query
from src.infrastructure.persistence.sqlite.brain_repository import BrainRepository
from src.infrastructure.persistence.sqlite.lifestyle_repository import LifestyleRepository
from src.infrastructure.persistence.sqlite.race_plan_repository import RacePlanRepository
from src.infrastructure.persistence.sqlite.sqlite_biotwin_repository import SqliteBioTwinRepository


def _collect_context(db_path):
    brain_repo = BrainRepository(db_path)
    brain_repo.ensure_default_notes()
    notes = brain_repo.list_notes()
    twin_repo = SqliteBioTwinRepository(db_path)
    analytics = get_endurance_analytics(twin_repo)
    lifestyle = get_lifestyle_overview(LifestyleRepository(db_path), twin_repo)
    goal = RacePlanRepository(db_path).get_goal()
    goal_name = str(goal["goalName"]) if goal else "Sub-5:00 · Triathlon 70.3"

    bento = analytics["healthBento"]
    ratios = analytics["workloadRatios"]
    readiness = float(bento["readinessScore"])  # type: ignore[index,arg-type]
    latest_rmssd = bento["latestRmssdMs"]  # type: ignore[index]
    acwr = float(ratios["acwr"])  # type: ignore[index,arg-type]
    habits = list(lifestyle["habits"])  # type: ignore[arg-type]
    nodes, edges = build_brain_graph(readiness, latest_rmssd, acwr, goal_name, habits, notes)  # type: ignore[arg-type]
    return nodes, edges, notes, readiness, latest_rmssd, acwr


def get_athlete_brain(db_path) -> dict[str, object]:
    nodes, edges, notes, _, _, _ = _collect_context(db_path)
    return {"nodes": nodes, "edges": edges, "notes": notes}


def create_brain_note(db_path, content: str) -> dict[str, object]:
    BrainRepository(db_path).add_note(content)
    return get_athlete_brain(db_path)


def run_brain_query(db_path, query: str) -> dict[str, object]:
    nodes, _, _, readiness, latest_rmssd, acwr = _collect_context(db_path)
    return answer_brain_query(query, nodes, readiness, latest_rmssd, acwr)  # type: ignore[arg-type]
