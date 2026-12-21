from dataclasses import dataclass


@dataclass(frozen=True)
class ProviderDescriptor:
    id: str
    label: str
    tagline: str
    categories: tuple[str, ...]
    enabled_methods: tuple[str, ...]
    accent_hex: str


PROVIDER_CATALOG: tuple[ProviderDescriptor, ...] = (
    ProviderDescriptor(
        id="STRAVA",
        label="Strava",
        tagline="Activités outdoor & segments communautaires",
        categories=("WORKOUTS",),
        enabled_methods=("API_TOKEN", "REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#fc4c02",
    ),
    ProviderDescriptor(
        id="GARMIN",
        label="Garmin Connect",
        tagline="Montres GPS multi-sports & VFC nocturne",
        categories=("WORKOUTS", "HRV"),
        enabled_methods=("REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#007cc3",
    ),
    ProviderDescriptor(
        id="APPLE_HEALTH",
        label="Apple Santé",
        tagline="Écosystème Apple Watch & biomarqueurs quotidiens",
        categories=("WORKOUTS", "HRV"),
        enabled_methods=("REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#ff2d55",
    ),
    ProviderDescriptor(
        id="OURA",
        label="Oura Ring",
        tagline="Anneau de récupération nocturne, VFC & fréquence de repos",
        categories=("HRV", "WORKOUTS"),
        enabled_methods=("API_TOKEN", "REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#d4af37",
    ),
    ProviderDescriptor(
        id="WHOOP",
        label="WHOOP",
        tagline="Strain cardiovasculaire continu & récupération autonome",
        categories=("HRV", "WORKOUTS"),
        enabled_methods=("API_TOKEN", "REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#00f19f",
    ),
    ProviderDescriptor(
        id="POLAR",
        label="Polar Flow",
        tagline="Cardiofréquencemètres de précision & Nightly Recharge",
        categories=("WORKOUTS", "HRV"),
        enabled_methods=("API_TOKEN", "REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#d32f2f",
    ),
    ProviderDescriptor(
        id="COROS",
        label="COROS",
        tagline="Montres d'endurance trail, piste & charge EvoLab",
        categories=("WORKOUTS", "HRV"),
        enabled_methods=("REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#38bdf8",
    ),
    ProviderDescriptor(
        id="ZWIFT",
        label="Zwift",
        tagline="Home-trainer cyclisme & course virtuelle haute intensité",
        categories=("WORKOUTS",),
        enabled_methods=("REMOTE_URL", "CSV_UPLOAD", "SAMPLE_SYNC"),
        accent_hex="#f97316",
    ),
)

DEFAULT_HRV_PRIORITY: list[str] = [
    "OURA",
    "WHOOP",
    "GARMIN",
    "POLAR",
    "APPLE_HEALTH",
    "COROS",
    "STRAVA",
    "ZWIFT",
]

DEFAULT_WORKOUT_PRIORITY: list[str] = [
    "GARMIN",
    "COROS",
    "POLAR",
    "STRAVA",
    "ZWIFT",
    "APPLE_HEALTH",
    "WHOOP",
    "OURA",
]
