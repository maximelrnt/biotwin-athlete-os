from dataclasses import dataclass
import numpy as np

@dataclass(frozen=True)
class BanisterImpulseModel:
    tau_fitness: float = 42.0
    tau_fatigue: float = 7.0
    k1: float = 1.0
    k2: float = 2.0

    def compute_daily_readiness(self, historical_trimp: list[float]) -> float:
        days = len(historical_trimp)
        if days == 0:
            return 0.0
        fitness = float(np.sum([t * np.exp(-(days - i) / self.tau_fitness) for i, t in enumerate(historical_trimp)]))
        fatigue = float(np.sum([t * np.exp(-(days - i) / self.tau_fatigue) for i, t in enumerate(historical_trimp)]))
        return float(self.k1 * fitness - self.k2 * fatigue)
