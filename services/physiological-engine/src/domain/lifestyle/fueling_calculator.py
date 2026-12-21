def compute_carb_fuel_rule(duration_min: int, high_intensity: bool = True) -> dict[str, object]:
    """Evidence-based endurance carbohydrate fueling rule (30 -> 90 g/h dual source)."""
    dur = max(0, int(duration_min))
    if dur < 60:
        carbs = 30
        dual = False
        label = "30 g/h · Mono-source"
        sodium = 350
        rationale = "Sortie courte : rinçage glucidique ou petite prise pour stabiliser la glycémie."
    elif dur < 120:
        carbs = 60 if high_intensity else 45
        dual = False
        label = f"{carbs} g/h · Glucose"
        sodium = 550
        rationale = "Effort intermédiaire : maintien des réserves glycogéniques avant le seuil."
    else:
        carbs = 90 if high_intensity else 75
        dual = True
        label = "60 → 90 g/h · Dual-source 2:1"
        sodium = 750
        rationale = "Sortie longue 70.3 : ratio glucose/fructose 2:1 pour maximiser l’absorption intestinale."

    return {
        "sessionDurationMin": dur,
        "carbsPerHourGrams": carbs,
        "label": label,
        "dualSource": dual,
        "sodiumMgPerHour": sodium,
        "rationale": rationale,
    }
