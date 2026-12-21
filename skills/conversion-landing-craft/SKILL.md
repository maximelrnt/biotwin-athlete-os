---
name: conversion-landing-craft
description: >-
  Designs high-converting BioTwin Hero Cover Pages that engage both endurance athletes and portfolio
  visitors with live interactive demos above the fold, dual CTAs, benefit-driven copy, and zero dark
  patterns. Use when creating or refactoring the landing/cover page or marketing hero.
---

# Conversion Landing Craft — BioTwin Athlete OS

## Contexte Stack
- `apps/web` : Next.js 14 App Router, Tailwind CSS 3, CSS Custom Properties (`--bt-*`), 5 thèmes live (`GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL`, `CALM`).
- Atouts interactifs déjà prêts à exposer dès le premier écran : `ThemeSwitcherPill`, `BioTwin3dCanvas` (Jumeau 3D), `LedMetricDisplay` (`4'12 /km`), `AgentXRayOverlay` (`#0D99FF`), seeder `POST /api/v1/os/seed-demo`.
- Respect strict de `AGENTS.md` (`<= 120` lignes/fichier, zéro `any`, zéro `fetch()` dans `presentation/`).

## Checklist opérationnelle
1. **Concevoir un above-the-fold démontrable** : afficher dès le premier écran (`1440×900` et `390×844`) une promesse claire, un visuel produit vivant et un contrôle interactif réel (switch des 5 thèmes, aperçu Jumeau 3D ou toggle `X-Ray #0D99FF`).
2. **Structurer le double CTA explicite** :
   - CTA primaire : **Explorer en Mode Démo** (accès 1 clic sans friction vers un profil athlète 70.3 pré-chargé).
   - CTA secondaire : **Se connecter / Créer un compte** (parcours authentifié sobre).
3. **Rédiger un copywriting orienté bénéfice** : titres en `Instrument Serif`, sous-titres courts centrés sur les gains athlète (centraliser ses capteurs, lire sa vraie fatigue, structurer sa course) ; zéro jargon non expliqué.
4. **Éliminer tout dark pattern** : aucun faux compte à rebours, aucune case pré-cochée, aucun paywall bloquant la découverte du mode démo, aucune métrique sociale inventée.
5. **Garantir l'attractivité double audience (Sportif + Recruteur)** : afficher de façon discrète la preuve technique (8 modules, 5 thèmes, Python/SciPy + Next.js, audit `<= 120` lignes) sans noyer la promesse produit.
6. **Préserver les performances** : charger le Jumeau 3D en différé si nécessaire (`next/dynamic` `ssr: false`), limiter les animations sous `prefers-reduced-motion`, et éviter tout layout shift (CLS).
7. **Tester sur les 5 thèmes et 3 largeurs** : vérifier le rendu en `GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL`, `CALM` sur mobile (`390px`), tablette (`768px`) et desktop (`1440px`).

## Critères de validation (Quality Gate)
- Démo interactive live présente above-the-fold et fonctionnelle sans compte requis.
- Double CTA (*Explorer en Mode Démo* / *Se connecter*) visible, lisible et accessible clavier/mobile (`>= 44px`).
- Zéro dark pattern, zéro lorem ipsum, zéro couleur codée en dur hors tokens `--bt-*`.
- `pytest -v`, `tsc --noEmit` et `pnpm --filter web build` : **100 % verts**.
