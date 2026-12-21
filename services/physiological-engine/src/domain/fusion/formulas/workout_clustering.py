from src.domain.fusion.models.raw_records import RawWorkoutRecord


def cluster_overlapping_workouts(records: list[RawWorkoutRecord]) -> list[list[RawWorkoutRecord]]:
    deduped: dict[tuple[str, str], RawWorkoutRecord] = {}
    for rec in records:
        deduped[(rec.provider, rec.external_id)] = rec

    grouped: dict[tuple[str, str], list[RawWorkoutRecord]] = {}
    for rec in deduped.values():
        grouped.setdefault((rec.date, rec.sport), []).append(rec)

    clusters: list[list[RawWorkoutRecord]] = []
    for key in sorted(grouped.keys(), key=lambda k: (k[0], k[1])):
        sorted_group = sorted(
            grouped[key],
            key=lambda w: (w.duration_min, w.provider, w.external_id),
        )
        current_cluster: list[RawWorkoutRecord] = []
        for workout in sorted_group:
            if not current_cluster:
                current_cluster.append(workout)
                continue
            d_a = current_cluster[0].duration_min
            d_b = workout.duration_min
            tolerance = max(15.0, 0.25 * max(d_a, d_b))
            if abs(d_a - d_b) <= tolerance:
                current_cluster.append(workout)
            else:
                clusters.append(current_cluster)
                current_cluster = [workout]
        if current_cluster:
            clusters.append(current_cluster)

    return clusters
