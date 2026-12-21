import math

from src.domain.cardiovascular.formulas.banister_trimp import BanisterTrimpCalculator


def compute_workout_trimp(duration_min: float, hr_avg: float | None, intensity_zone: int) -> float:
    safe_dur = duration_min if math.isfinite(duration_min) and duration_min > 0.0 else 0.0
    if safe_dur == 0.0:
        return 0.0
    clamped_zone = max(1, min(5, intensity_zone))
    if hr_avg is not None and math.isfinite(hr_avg) and hr_avg > 50.0:
        clamped_hr = min(hr_avg, 190.0)
        return round(
            BanisterTrimpCalculator.calculate_trimp(safe_dur, clamped_hr, 50.0, 190.0),
            1,
        )
    multipliers = (0.8, 1.2, 1.8, 2.5, 3.3)
    return round(safe_dur * multipliers[clamped_zone - 1], 1)
