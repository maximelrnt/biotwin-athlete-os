export interface MetricGlossaryEntry {
  label: string;
  explanation: string;
  target: string;
  tip: string;
}

export const METRIC_GLOSSARY = {
  MONOTONY: {
    label: 'Monotonie (Foster)',
    explanation: 'Mesure à quel point tes séances se ressemblent chaque jour sur 7 jours (moyenne / écart-type de la charge). Plus elle est élevée, plus tu répètes le même stress sans récupération variée.',
    target: 'Idéal < 1.5 · Vigilance > 2.0',
    tip: 'Alterne séances faciles, journées de repos et blocs intenses.',
  },
  STRAIN: {
    label: 'Contrainte (Strain)',
    explanation: 'Indicateur global de fatigue hebdomadaire : charge totale sur 7 jours multipliée par la Monotonie. Prédit le risque de fatigue accumulée ou de surentraînement.',
    target: 'Adapté à ton volume habituel',
    tip: 'Si elle explose avec une Monotonie > 2.0, ajoute 1 jour facile.',
  },
  ACWR: {
    label: 'ACWR (Aigu / Chronique)',
    explanation: 'Rapport entre ta charge récente (7 jours) et ton habitude (28 jours). Permet de progresser sans brusquer tes tendons et ton système cardio.',
    target: 'Zone idéale : 0.8 – 1.3',
    tip: 'Au-dessus de 1.5, réduis le volume ou l’intensité cette semaine.',
  },
  DOSE_RESPONSE: {
    label: 'Dose-Response (Charge vs VFC)',
    explanation: 'Compare chaque charge hebdomadaire (TRIMP) à la réaction de ta variabilité cardiaque (ΔVFC). Révèle le seuil exact que ton corps assimile bien.',
    target: 'Points verts au-dessus de 0 %',
    tip: 'Si les points chutent à droite, espace tes grosses semaines.',
  },
  DEW_POINT: {
    label: 'EF vs Point de rosée',
    explanation: 'Mesure ta perte de rendement cardiaque (EF = vitesse ou puissance / FC) quand l’air devient chaud et humide (point de rosée élevé).',
    target: 'Pente proche de 0 = bonne tolérance',
    tip: 'Au-dessus de 16 °C de rosée, ajuste tes allures et ton hydratation.',
  },
  RADAR: {
    label: 'Radar 6 axes',
    explanation: 'Synthèse visuelle de ton profil d’endurance sur 6 dimensions clés (aérobie, seuil, récupération, régularité, résistance, polyvalence).',
    target: 'Forme équilibrée > 65 / 100',
    tip: 'Travaille l’axe le plus creusé pour débloquer ton prochain palier.',
  },
  VO2MAX: {
    label: 'VO2max (Code Garmin)',
    explanation: 'Quantité maximale d’oxygène que ton corps utilise à l’effort (ml/kg/min). Reflète la taille de ton moteur aérobie.',
    target: 'Rouge → Orange → Vert → Bleu → Violet',
    tip: 'Les séances VMA / seuil progressif le font monter durablement.',
  },
  FITNESS_AGE: {
    label: 'Âge physiologique',
    explanation: 'Estimation de l’âge de ta condition cardio comparée à ton âge réel, basée sur ta VO2max, ta FC de repos et ta régularité.',
    target: 'Inférieur à ton âge réel',
    tip: 'Conserver du travail régulier en Z2 maintient un écart favorable.',
  },
  RESTING_HR: {
    label: 'FC de repos (Code Garmin)',
    explanation: 'Fréquence cardiaque la plus basse mesurée au repos/sommeil. Un cœur entraîné bat plus lentement ; une hausse brutale signale fatigue ou stress.',
    target: 'Bleu ≤ 52 · Vert 53–60 · Orange 61–70',
    tip: '+5 bpm sur 2 matins = privilégie le sommeil et la récupération.',
  },
  BODY_BATTERY: {
    label: 'Body Battery',
    explanation: 'Jauge de réserve énergétique (0–100) qui se recharge pendant un bon sommeil / calme et se vide sous l’effet du stress et de l’entraînement.',
    target: 'Réveil > 70 pts',
    tip: 'Sous 40 pts le matin, évite les intervalles maximaux.',
  },
  RMSSD: {
    label: 'VFC rMSSD',
    explanation: 'Variabilité de ta fréquence cardiaque nocturne en ms. Plus elle est haute par rapport à ta moyenne, plus ton système nerveux est frais et prêt.',
    target: 'Proche ou au-dessus de ta référence',
    tip: 'La tendance sur 7 jours compte plus qu’une valeur isolée.',
  },
  READINESS: {
    label: 'Readiness Banister',
    explanation: 'Équilibre entre la forme acquise (Fitness) et la fatigue récente (Fatigue). Positif = jambes fraîches ; très négatif = phase de charge.',
    target: '+2 à +15 pour un jour de course',
    tip: 'En bloc d’entraînement, rester légèrement négatif est normal.',
  },
  TRIMP: {
    label: 'Charge TRIMP',
    explanation: 'Unité de charge physiologique combinant durée d’entraînement et intensité cardiaque exponentielle (méthode de Banister).',
    target: 'Compare tes semaines entre elles',
    tip: 'Les doublons Strava/Garmin sont fusionnés pour éviter le double compte.',
  },
} as const satisfies Record<string, MetricGlossaryEntry>;
