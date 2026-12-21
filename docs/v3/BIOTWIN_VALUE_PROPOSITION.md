# BioTwin Athlete OS — Value Proposition & Positioning (v3)

> **Usage :** Source unique de copywriting pour la **Hero Cover Page (Phase 2)**, le **split-screen `/login` (Phase 3)**, les **badges Pro (Phase 4)** et la **vitrine `/showcase` du portfolio Vercel (Phase 5)**.

---

## 1. Pitch en 1 phrase
> **« Rassemble tous tes capteurs d'endurance dans un jumeau physiologique 3D qui te dit chaque matin quoi faire — et pourquoi. »**

*Variante Portfolio / Recruteur :*  
> **« Un Athlete OS full-stack (Next.js 14, FastAPI, NumPy/SciPy) qui fusionne 8 sources de données sportives en décisions lisibles, 5 thèmes live et un jumeau anatomique 3D multi-couches. »**

---

## 2. Les 3 Piliers de Valeur

| Pilier | Bénéfice athlète | Preuve produit BioTwin |
| :--- | :--- | :--- |
| **1. Une vérité unifiée** | Finis les doublons Strava + Garmin et les contradictions entre ta montre et ta bague de sommeil. | Hub 8 sources (`Strava`, `Garmin`, `Apple Santé`, `Oura`, `WHOOP`, `Polar`, `COROS`, `Zwift`) + Atelier de Fusion déterministe SQLite WAL. |
| **2. La science, traduite en 3 secondes** | Comprendre instantanément si la séance clé du jour est une bonne idée — sans diplôme de physiologie. | Modèle Banister (`CTL/ATL/TSB`), `ACWR`, `Monotony/Strain`, régression thermique `EF vs Dew Point`, `Race Predictor`, *Morning Readiness Brief* & *"Ta Semaine, en Une Lettre"*. |
| **3. Le plaisir tactile & éditorial** | Une interface calme et motivante que tu as envie d'ouvrir au réveil, sur desktop comme sur piste. | **5 thèmes live** (`Glass`, `Night`, `Kinetic`, `Editorial`, `Calm`), **Jumeau 3D 5 calques** (`Holo/Mesh/Muscle/Cardio/Neuro`), carte **LED Dot-Matrix** (`4'12 /km`, `✓ 1..6`) et mode **Ignitron X-Ray `#0D99FF`**. |

---

## 3. Grille "Free vs Athlete Pro" *(Positionnement Concept Portfolio)*

> **Transparence :** Ce projet portfolio ne contient **aucun paiement réel ni dark pattern**. La grille ci-dessous illustre une monétisation éthique alignée sur le marché (Garmin/Strava) — inspirée du principe : *« tes données brutes et ta sécurité physiologique restent gratuites à vie »*.

| Fonctionnalité | **Free (0 € · À vie)** | **Athlete Pro (`9 €/mois · 79 €/an` — *Concept Démo*)** |
| :--- | :---: | :---: |
| Mode Démo 1 clic (profil Triathlon 70.3 pré-chargé) | ✅ | ✅ |
| Hub Multi-Apps (8 sources) & import CSV / URL / API | ✅ | ✅ |
| Déduplication & Atelier de Fusion interactif | ✅ | ✅ |
| KPI essentiels (`VFC rMSSD`, `FC repos`, `Readiness`, `Morning Brief`) | ✅ | ✅ |
| Jumeau Numérique 3D (vue `Holo` & `Mesh`) | ✅ | ✅ |
| 5 thèmes live (`Glass`, `Night`, `Kinetic`, `Editorial`, `Calm`) | ✅ | ✅ |
| Analytics Pro complet (`Heatmap 90j`, `PMC`, `ACWR`, `Dew Point`, `Rose des vents`) | Aperçu 30 j | **Illimité + export** |
| Jumeau 3D complet (`Muscle`, `Cardio`, `Neuro`) | Calque `Holo/Mesh` | **5 calques complets** |
| Macrocycle `THE BLOCK` 27 semaines & **Simulateur d'Objectif** | Plan standard | **Personnalisation + retests** |
| `"Ta Semaine, en Une Lettre"` & corrélations **Habitudes → VFC** | Dernière semaine | **Archives & tendances** |
| `Athlete Brain` (graphe causal + mémoire coach hors-ligne) | 5 notes | **Mémoire illimitée** |

---

## 4. Banque de Copywriting (Prête pour Phase 2 & 3)

### Headlines Hero (au choix / A-B conceptual)
- **Principale (recommandée) :** *« Arrête de lire des graphiques. Pilote ton corps. »*
- **Sous-titre :** *« BioTwin fusionne tes données Strava, Garmin, Oura et Apple Santé en un jumeau physiologique 3D qui éclaire ta forme, ta charge et ta prochaine course. »*
- **Double CTA (sans friction) :**
  - Primaire : **`Explorer l'app (Mode Démo)`** *(sous-label : « 1 clic · sans compte »)*
  - Secondaire : **`Se connecter / Créer un compte`**

### Réponses aux objections (FAQ / micro-copies de réassurance)
- *« Faut-il une montre Garmin ? »* → Non : importe Strava, Apple Santé, Oura, WHOOP, Polar, COROS, Zwift, un CSV, ou explore directement le profil démo 70.3.
- *« Mes données restent-elles privées ? »* → En local, la base SQLite WAL est cloisonnée par `athlete_id` et la protection anti-SSRF filtre toute URL distante.
- *« Je ne comprends pas TRIMP / ACWR / CTL. »* → Chaque métrique scientifique affiche un résumé clair (*Forme*, *Fatigue*, *Fraîcheur*, *Risque de surcharge*) et une infobulle pédagogique.
- *« Et si le serveur Python est arrêté sur la démo Vercel ? »* → Un moteur de secours déterministe en Next.js API Routes assure une démo 100 % fluide sans erreur (Phase 5A).
