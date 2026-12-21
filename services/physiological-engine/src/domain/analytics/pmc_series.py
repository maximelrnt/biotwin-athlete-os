from dataclasses import dataclass
import math


@dataclass(frozen=True)
class PmcPoint:
    date: str
    trimp: float
    ctl: float
    atl: float
    tsb: float


def compute_pmc_series(
    daily_trimp: list[tuple[str, float]],
    tau_ctl: float = 42.0,
    tau_atl: float = 7.0,
) -> list[PmcPoint]:
    """Compute Banister EWMA Chronic (CTL), Acute (ATL) and Balance (TSB)."""
    if not daily_trimp:
        return []

    alpha_ctl = 1.0 - math.exp(-1.0 / max(tau_ctl, 1.0))
    alpha_atl = 1.0 - math.exp(-1.0 / max(tau_atl, 1.0))

    ctl = 0.0
    atl = 0.0
    series: list[PmcPoint] = []
    for day_str, raw_trimp in sorted(daily_trimp, key=lambda item: item[0]):
        load = max(0.0, float(raw_trimp)) if math.isfinite(raw_trimp) else 0.0
        tsb = ctl - atl
        ctl = ctl + (load - ctl) * alpha_ctl
        atl = atl + (load - atl) * alpha_atl
        series.append(
            PmcPoint(
                date=day_str,
                trimp=round(load, 2),
                ctl=round(ctl, 2),
                atl=round(atl, 2),
                tsb=round(tsb, 2),
            )
        )
    return series
