---
name: agentic-ux-critic
description: >-
  Enforces a mandatory 2-pass UX self-critique loop before closing any screen or PR: logs hypotheses
  and defects in docs/v3/AGENT_WORKLOG.md, checks all 5 themes, responsive breakpoints, empty states,
  and non-expert micro-copy clarity, then applies targeted fixes. Use before finishing any UI task.
---

# Agentic UX Critic — BioTwin Athlete OS

## Contexte Stack
- Interface BioTwin Athlete OS (`apps/web` Next.js 14 + Tailwind, 5 thèmes `GLASS/NIGHT/KINETIC/EDITORIAL/CALM`).
- 8 modules riches en métriques scientifiques (`Readiness`, `VFC rMSSD`, `CTL/ATL/TSB`, `ACWR`, `Monotony`, `Dew Point`, `30→90 g/h`) qui doivent rester compréhensibles par un sportif non-expert.
- Journal persistant : `docs/v3/AGENT_WORKLOG.md`.

## Protocole obligatoire en 2 passes

### Passe 1 — Diagnostic critique (sans modifier le code)
1. **Consigner les hypothèses et objectifs** de l'écran dans `docs/v3/AGENT_WORKLOG.md` (date, branche, module, public cible).
2. **Auditer les 5 thèmes** : vérifier lisibilité, contrastes, bordures et états actifs/inactifs sur `GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL` et `CALM` (clair).
3. **Auditer le responsive** : inspecter mobile (`390×844`), tablette (`768×1024`) et desktop (`1440×900`) — débordements horizontaux, collisions de labels (ex. graphe `Athlete Brain`), cibles tactiles `< 44px`, chevauchement du dock mobile et du dock X-Ray.
4. **Auditer tous les états UI** : état de chargement, **état vide** (0 source connectée), erreur réseau/API, données extrêmes (ex. `+-1.2 ms`, nombres très longs).
5. **Auditer les micro-copies** : vérifier qu'un non-expert comprend chaque KPI et bouton sans deviner le jargon physiologique.
6. **Lister chaque défaut** avec sévérité (`P0` bloquant, `P1` dégradant, `P2` cosmétique) dans `docs/v3/AGENT_WORKLOG.md`.

### Passe 2 — Correction ciblée & re-vérification
7. **Corriger tous les défauts `P0` et `P1`** (et les `P2` rapides) dans une passe dédiée, en respectant `<= 120` lignes/fichier et les tokens `--bt-*`.
8. **Re-vérifier l'écran corrigé** (build + test navigateur/captures si applicable) et marquer chaque point résolu `[x]` dans `docs/v3/AGENT_WORKLOG.md`.

## Critères de validation (Quality Gate)
- `docs/v3/AGENT_WORKLOG.md` contient explicitement la **Passe 1** (diagnostic) et la **Passe 2** (correctifs vérifiés) datées pour la PR/écran.
- Zéro défaut `P0` ou `P1` ouvert (contrastes 5 thèmes, responsive 3 viewports, états vides et micro-copies validés).
- `test_codebase_rules.py`, `tsc --noEmit` et `next build` passent après les corrections.
