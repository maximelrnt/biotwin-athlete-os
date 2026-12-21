from datetime import date
from src.application.analytics.get_endurance_analytics import get_endurance_analytics
from src.domain.lifestyle.fueling_calculator import compute_carb_fuel_rule
from src.domain.lifestyle.habit_correlation import (
    compute_habit_metrics,
    compute_life_balance_axes,
)
from src.domain.lifestyle.weekly_letter_generator import generate_weekly_letter
from src.infrastructure.persistence.sqlite.lifestyle_repository import LifestyleRepository
from src.infrastructure.persistence.sqlite.sqlite_biotwin_repository import SqliteBioTwinRepository


def get_lifestyle_overview(
    lifestyle_repo: LifestyleRepository,
    twin_repo: SqliteBioTwinRepository,
) -> dict[str, object]:
    today = date.today()
    lifestyle_repo.ensure_defaults(today)
    habits_raw, checkins = lifestyle_repo.list_habits_with_checkins()
    hrv_map = lifestyle_repo.list_hrv_by_date()
    habits = compute_habit_metrics(habits_raw, checkins, hrv_map, today)
    nut = lifestyle_repo.get_nutrition(today.isoformat())

    analytics = get_endurance_analytics(twin_repo)
    bento = analytics["healthBento"]
    ratios = analytics["workloadRatios"]
    readiness = float(bento["readinessScore"])  # type: ignore[index,arg-type]
    latest_rmssd = bento["latestRmssdMs"]  # type: ignore[index]
    acwr = float(ratios["acwr"])  # type: ignore[index,arg-type]

    return {
        "nutrition": {
            "date": today.isoformat(),
            "proteinGrams": nut["proteinGrams"],
            "proteinTargetGrams": 195,
            "carbsGrams": nut["carbsGrams"],
            "carbsTargetGrams": 380,
            "hydrationGlasses": nut["hydrationGlasses"],
            "hydrationTargetGlasses": 8,
            "fuelRule": compute_carb_fuel_rule(135, high_intensity=True),
        },
        "habits": habits,
        "lifeBalance": compute_life_balance_axes(habits, readiness),
        "weeklyLetter": generate_weekly_letter(readiness, latest_rmssd, acwr, habits),  # type: ignore[arg-type]
    }
