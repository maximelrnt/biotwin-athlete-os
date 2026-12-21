from dataclasses import dataclass
import math
import numpy as np


@dataclass(frozen=True)
class WorkloadRatioMetrics:
    acwr: float
    zone: str
    monotony: float
    strain: float
    weekly_load: float
    acute_load: float
    chronic_load: float


def _classify_acwr(acwr: float) -> str:
    if acwr < 0.8:
        return "UNDERTRAINED"
    if acwr <= 1.3:
        return "SWEET_SPOT"
    if acwr <= 1.5:
        return "CAUTION"
    return "DANGER"


def compute_acwr_and_monotony(daily_trimp: list[float]) -> WorkloadRatioMetrics:
    """Compute Acute:Chronic Workload Ratio and Foster Monotony & Strain with safe cold-start clamps."""
    clean = [
        max(0.0, float(x)) if math.isfinite(x) else 0.0
        for x in daily_trimp
    ]
    if not clean:
        return WorkloadRatioMetrics(
            acwr=0.0,
            zone="UNDERTRAINED",
            monotony=0.0,
            strain=0.0,
            weekly_load=0.0,
            acute_load=0.0,
            chronic_load=0.0,
        )

    last_7 = clean[-7:]
    last_28 = clean[-28:]
    acute_load = float(np.mean(last_7))
    chronic_raw = float(np.mean(last_28))
    chronic_safe = max(chronic_raw, 10.0)
    acwr = round(acute_load / chronic_safe, 2)

    weekly_load = float(np.sum(last_7))
    padded_7 = ([0.0] * max(0, 7 - len(last_7))) + last_7
    std_7 = float(np.std(padded_7, ddof=0))
    monotony_raw = acute_load / max(std_7, 5.0)
    monotony = round(min(monotony_raw, 10.0), 2)
    strain = round(weekly_load * monotony, 1)

    return WorkloadRatioMetrics(
        acwr=acwr,
        zone=_classify_acwr(acwr),
        monotony=monotony,
        strain=strain,
        weekly_load=round(weekly_load, 1),
        acute_load=round(acute_load, 1),
        chronic_load=round(chronic_raw, 1),
    )
