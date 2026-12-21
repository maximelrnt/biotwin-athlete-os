from datetime import date, timedelta


def compute_habit_metrics(
    habits: list[dict[str, object]],
    checkins_by_habit: dict[str, dict[str, int]],
    hrv_by_date: dict[str, float],
    today: date | None = None,
) -> list[dict[str, object]]:
    """Compute consecutive streaks and next-day HRV rMSSD delta per habit."""
    d_today = today or date.today()
    today_iso = d_today.isoformat()
    results: list[dict[str, object]] = []

    for hab in habits:
        hid = str(hab["habitId"])
        hist = checkins_by_habit.get(hid, {})
        completed_today = bool(hist.get(today_iso, 0))

        streak = 0
        for offset in range(0, 30):
            day_iso = (d_today - timedelta(days=offset)).isoformat()
            if offset == 0 and not hist.get(day_iso, 0):
                continue
            if hist.get(day_iso, 0):
                streak += 1
            else:
                break

        with_vals: list[float] = []
        without_vals: list[float] = []
        for day_iso, comp in hist.items():
            try:
                next_day = (date.fromisoformat(day_iso) + timedelta(days=1)).isoformat()
            except ValueError:
                continue
            if next_day in hrv_by_date:
                (with_vals if comp else without_vals).append(hrv_by_date[next_day])

        if with_vals and without_vals:
            delta = (sum(with_vals) / len(with_vals)) - (sum(without_vals) / len(without_vals))
        else:
            delta = float(hab.get("baseDelta", 2.0))  # type: ignore[arg-type]

        results.append(
            {
                "habitId": hid,
                "label": str(hab["label"]),
                "category": str(hab["category"]),
                "completedToday": completed_today,
                "streakDays": streak,
                "hrvDeltaMs": round(delta, 1),
            }
        )
    return results


def compute_life_balance_axes(habits: list[dict[str, object]], readiness_score: float) -> list[dict[str, object]]:
    done_ratio = sum(1 for h in habits if h["completedToday"]) / max(1, len(habits))
    return [
        {"axis": "SLEEP", "label": "Sommeil", "score": int(min(98, 72 + done_ratio * 22)), "colorHex": "#a78bfa"},
        {"axis": "CHARGE", "label": "Charge", "score": int(max(45, min(96, 74 + readiness_score * 0.45))), "colorHex": "#f97316"},
        {"axis": "NUTRITION", "label": "Nutrition", "score": int(min(97, 68 + done_ratio * 26)), "colorHex": "#34d399"},
        {"axis": "RECOVERY", "label": "Récupération", "score": int(max(42, min(95, 70 + readiness_score * 0.55))), "colorHex": "#38bdf8"},
        {"axis": "DISCIPLINE", "label": "Discipline", "score": int(min(99, 64 + done_ratio * 32)), "colorHex": "#f472b6"},
    ]
