# Competitive Conversion Matrix — BioTwin Athlete OS v3

> **Date d'audit :** 2026-12-20 · **Panel :** Strava, Garmin Connect / Connect+, Zwift / Zwift+, Apple Fitness+.  
> **Principe :** Tarifs publics vérifiés par recherche web (2025–2026). Tout élément dépendant d'une région/matériel spécifique est signalé.

---

## 1. Tarifs Publics & Modèles Freemium

| Critère | Strava | Garmin Connect / Connect+ | Zwift / Zwift+ | Apple Fitness+ | **BioTwin Athlete OS** *(concept v3)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Prix mensuel** | `$11.99 / mois` (US) | Connect+ `$6.99 / €8.99 / £6.99` | `$19.99 / €19.99` · Zwift+ `$29.99 / €29.99` | `$9.99 / £9.99` | **Démo 0 €** · Concept Pro `9 € / mois` *(sans paiement réel)* |
| **Prix annuel** | `$79.99 / an` (Famille `$139.99`, Étudiant `$39.99`) | `$69.99 / €89.99 / £69.99` | `$199.99 / €199.99` · Zwift+ `$299.99` | `$79.99 / an` (ou Apple One Premier) | Concept Pro `79 € / an` *(vitrine portfolio)* |
| **Tier gratuit permanent** | Oui (GPS, feed social, Top 10 segments, log 30 j) | **Oui et très complet** (toutes métriques natives) | **Non** (14 j essai mensuel uniquement) | Non (anneaux iOS gratuits ; 3 mois avec achat matériel) | **Oui** (Mode Démo 1 clic + Hub multi-sources + métriques de base) |
| **Essai gratuit** | Offres promotionnelles variables `[À vérifier]` | 30 jours (Connect+) | 14 jours (formule mensuelle) | 1 mois standard / 3 mois matériel neuf | Accès immédiat sans compte ni carte bancaire |

---

## 2. Architecture des Menus & Hiérarchie d'Information

| Application | Navigation principale | Ratio "Aujourd'hui vs Progression vs Social" | Force ergonomique | Limite / Friction majeure |
| :--- | :--- | :--- | :--- | :--- |
| **Strava** | Bottom bar 5 onglets (*Accueil*, *Cartes*, *Enregistrer*, *Groupes*, *Vous*) | **50 % Social / 25 % Cartes / 25 % Charge** | Accès ultra-rapide au feed et au bouton central d'enregistrement | L'analyse de forme est noyée dans l'onglet *Vous* et bloquée par le paywall |
| **Garmin Connect** | Bottom bar personnalisable (*Accueil*, *Défis*, *Calendrier*, *Flux*, *Plus*) | **45 % Aujourd'hui / 40 % Progression / 15 % Social** | *Morning Report* et tuiles personnalisables centrées sur le jour J | **Surcharge dense** de sous-menus (5 niveaux de profondeur), courbe d'apprentissage élevée |
| **Zwift** | Écran d'accueil tuiles horizontales (Mondes, Entraînements, Événements) + Companion app | **70 % Action temps réel / 20 % Progression XP / 10 % Social** | Sentiment immédiat de jeu, lancement séance en 2 clics | Aucune vue globale récupération/sommeil/nutrition hors home trainer |
| **Apple Fitness+** | App *Forme* (3 onglets : *Résumé*, *Fitness+*, *Partage*) | **40 % Aujourd'hui (Anneaux) / 50 % Catalogue guidé / 10 % Social** | Clarté éditoriale exemplaire, zéro jargon technique | Écosystème fermé Apple ; trop peu profond pour un triathlète/marathonien analytique |
| **BioTwin OS v2/v3** | Rail latéral frosted persistant (8 icônes `OsModuleId`) + dock mobile | **35 % Cockpit Jumeau 3D / 45 % Science & Plan / 20 % Sync & Brain** | Vision holistique unifiée + 5 thèmes live + X-Ray `#0D99FF` | À améliorer en Phase 4 : résumé matinal en 3s + explications pédagogiques des métriques |

---

## 3. Les "Aha! Moments" Payants & Déclencheurs Psychologiques

| App | "Aha! Moments" clés | Déclencheur psychologique principal | Placement du Paywall |
| :--- | :--- | :--- | :--- |
| **Strava** | **Relative Effort**, **Fitness & Freshness**, filtres segments, itinéraires intelligents, historique illimité | **Aversion à la perte** (historique bloqué à 30 j) + **statut social / compétition** | Inline sur chaque sortie sous forme de graphe flouté/verrouillé |
| **Garmin Connect+** | Gratuit : *Body Battery*, *Training Readiness*, *Morning Report*, *VO2max*, prédictions. Payant : **Active Intelligence (IA)**, nutrition, dashboards personnalisés, cartes 3D | **Clarté décisionnelle quotidienne** (*"Suis-je prêt aujourd'hui ?"*) + **confort IA tout-en-un** | Upsell doux additionnel (ne retire aucune métrique historique gratuite) |
| **Zwift** | Immersion 3D temps réel, XP/niveaux, défis collectifs, *Zwift Coach IA* (`Zwift+`) | **Progression immédiate gamifiée** + **effet de communauté synchrone** | Mur d'entrée après 14 jours d'essai (engagement matériel fort) |
| **Apple Fitness+** | Anneaux à fermer chaque jour, **Burn Bar**, narration éditoriale motivante, plans sur-mesure | **Habitude quotidienne gratifiante** (*streak* visuel) + **friction zéro** | Bandeau intégré au système iOS / bundle Apple One Premier |

---

## 4. Frustrations Utilisateurs → Opportunités BioTwin Athlete OS (Priorisées)

| Priorité | Friction observée chez les 4 leaders | Avantage natif BioTwin | Traduction concrète v3 (PR cible) |
| :--- | :--- | :--- | :--- |
| **P0** | Paywall agressif sur ses propres données brutes (**Strava**) ou absence d'accès sans carte (**Zwift**) | **Portfolio-First & transparence** : données multi-apps et métriques clés accessibles gratuitement | Hero Cover Page avec **double CTA** : *Explorer en Mode Démo* (1 clic, 0 compte) vs *Se connecter* (**Phase 2 · PR #12**) |
| **P0** | Éparpillement entre 3 à 5 apps (montre, vélo, bague, nutrition) et doublons de charge | **Hub 8 sources + Atelier de Fusion** avec déduplication SQLite WAL | Onboarding étape 3 orienté choix de source ou profil démo 70.3 pré-fusionné (**Phase 3 · PR #13**) |
| **P0** | **Densité intimidante** (**Garmin**) vs **manque de profondeur scientifique** (**Apple**) | Modèles sérieux (Banister, `ACWR`, `Dew Point`, `Riegel`) rendus lisibles par le design éditorial | Ajout d'un **Morning Readiness Brief** synthétique en 1 phrase + **tooltips pédagogiques** sur `TRIMP`, `ACWR`, `CTL/ATL/TSB` (**Phase 4 · PR #14**) |
| **P1** | Peu de projection interactive *"Que se passe-t-il si j'augmente mon volume de 15 % ?"* | Moteur Python `pmc_series` + `race_predictor` déjà en place | Ajout d'un **Simulateur d'Objectif / Projection de Charge** interactif (**Phase 4 · PR #14**) |
| **P1** | Expérience visuelle figée (un seul thème sombre ou clair, zéro inspection interactive) | **5 thèmes live**, **Jumeau 3D 5 calques**, **LED Dot-Matrix**, **Ignitron X-Ray `#0D99FF`** | Démo interactive above-the-fold sur `/` + page étude de cas `/showcase` (**Phases 2 & 5B**) |
| **P2** | Narration hebdomadaire froide / générique | `"Ta Semaine, en Une Lettre"` en `Instrument Serif` + corrélation Habitude → VFC | Mise en avant sur l'écran Split-Screen `/login` et le `/showcase` (**Phases 3 & 5B**) |

---

## 5. Sources vérifiées (recherche web 2026-12-20)
- Tarifs & paywall **Strava** : pages tarifaires/comparatifs publics Strava 2025–2026 (`$11.99/mo`, `$79.99/yr`, `Relative Effort`, `Fitness & Freshness`).
- Tarifs & séparation **Garmin Connect / Connect+** : annonces DC Rainmaker / presse spécialisée (`$6.99/mo`, `€8.99/mo`, cœur gratuit conservé).
- Tarifs **Zwift / Zwift+** : grille officielle & presse cycliste (`$19.99/mo`, `€19.99/mo`, *Zwift+* `$29.99/mo`, essai 14 j).
- Tarifs **Apple Fitness+** : site Apple & presse tech (`$9.99/mo`, `$79.99/yr`, 3 mois matériel neuf, Apple One Premier).
