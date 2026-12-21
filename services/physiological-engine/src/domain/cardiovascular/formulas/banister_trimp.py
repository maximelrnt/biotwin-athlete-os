import math

class BanisterTrimpCalculator:
    @staticmethod
    def calculate_trimp(duration_min: float, hr_avg: float, hr_rest: float, hr_max: float, is_male: bool = True) -> float:
        delta_hr = (hr_avg - hr_rest) / (hr_max - hr_rest)
        factor = 1.92 if is_male else 1.67
        return duration_min * delta_hr * 0.64 * math.exp(factor * delta_hr)
