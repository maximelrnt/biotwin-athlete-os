---
name: competitive-ux-researcher
description: >-
  Benchmarks leading endurance and fitness applications (Strava, Garmin Connect, Zwift, Apple Fitness+)
  to audit navigation, information hierarchy, freemium paywalls, and psychological conversion triggers.
  Use when conducting competitive UX research, defining v3 differentiation, or drafting positioning docs.
---

# Competitive UX Researcher — BioTwin Athlete OS

## Contexte Stack
- Monorepo `pnpm` (`apps/web` Next.js 14 + Tailwind, `packages/shared-types`, `services/physiological-engine` Python 3.12).
- Produit cible : **BioTwin Athlete OS v2/v3** — 8 modules (`HOME`, `HEALTH`, `ANALYTICS`, `WORKOUTS`, `RACE_PLAN`, `FUELING_HABITS`, `BRAIN`, `CONNECTIONS_FUSION`), 5 thèmes live (`GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL`, `CALM`), Jumeau 3D, LED Dot-Matrix, Ignitron X-Ray (`#0D99FF`).
- Référence architecturale : `test_codebase_rules.py` (`<= 120` lignes/fichier, zéro `any`, zéro `fetch()` dans `presentation/`).

## Checklist opérationnelle
1. **Délimiter le panel de référence** : couvrir systématiquement **Strava**, **Garmin Connect**, **Zwift** et **Apple Fitness+**.
2. **Cartographier l'architecture des menus** : relever navigation principale (bottom bar / rail / drawer), profondeur d'accès aux KPI clés et densité cognitive dès le premier écran.
3. **Analyser la hiérarchie d'information** : identifier le ratio données brutes vs synthèses actionnables (*Readiness*, charge, récupération, planification).
4. **Auditer le modèle gratuit vs payant** : lister précisément les fonctionnalités verrouillées, le placement des paywalls, les essais gratuits et le pricing public vérifié (ou signalé `[À vérifier]`).
5. **Identifier les "Aha! Moments" et déclencheurs psychologiques** : preuve sociale, progression/streaks, perte évitée, visualisation immédiate de valeur, personnalisation.
6. **Comparer face à BioTwin** : relier chaque force/faiblesse concurrente à un avantage natif BioTwin (fusion multi-apps transparente, Banister/ACWR/Dew Point, Jumeau 3D, LED Dot-Matrix, mode démo 1 clic).
7. **Produire les deux livrables Markdown actionnables** :
   - `docs/v3/COMPETITIVE_CONVERSION_MATRIX.md` (tableau comparatif complet + opportunités priorisées P0/P1/P2).
   - `docs/v3/BIOTWIN_VALUE_PROPOSITION.md` (promesse centrale, différenciateurs, messages Hero / Portfolio et objections traitées).
8. **Journaliser les hypothèses** : ajouter une synthèse datée dans `docs/v3/AGENT_WORKLOG.md` si le fichier existe.

## Critères de validation (Quality Gate)
- Les 4 applications (**Strava**, **Garmin Connect**, **Zwift**, **Apple Fitness+**) sont couvertes sur tous les axes (menus, hiérarchie, gratuit/payant, paywalls, Aha! Moments).
- Les deux fichiers `docs/v3/COMPETITIVE_CONVERSION_MATRIX.md` et `docs/v3/BIOTWIN_VALUE_PROPOSITION.md` existent, sont factuels et contiennent des recommandations directement traduisibles en tickets v3.
- Aucune donnée tarifaire inventée : toute information non vérifiée est explicitement marquée.
- `pnpm readme:sync` exécuté sans erreur et aucune régression sur `pytest -v`.
