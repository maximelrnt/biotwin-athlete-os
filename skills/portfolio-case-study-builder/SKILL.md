---
name: portfolio-case-study-builder
description: >-
  Prepares BioTwin Athlete OS for seamless integration into a parent personal Vercel portfolio via a
  recruiter/client-ready /showcase case-study route, apps/web/public/portfolio-manifest.json metadata,
  and a configurable NEXT_PUBLIC_PORTFOLIO_URL back link. Use when preparing portfolio showcase assets.
---

# Portfolio Case Study Builder — BioTwin Athlete OS

## Contexte Stack
- Projet destiné à être exposé dans un **portfolio personnel parent sur Vercel** (apps de développement perso, dépassement de soi et apprentissage).
- Atouts démonstratifs à valoriser : 8 modules OS, 5 thèmes live, moteur physiologique Python (Banister, ACWR, Dew Point, Race Predictor), Jumeau 3D anatomique, carte LED Dot-Matrix, overlay `Ignitron X-Ray` (`#0D99FF`) et audit architectural (`<= 120` lignes/fichier, `0 any`).

## Checklist opérationnelle
1. **Créer la route `/showcase` (`apps/web/src/app/showcase/page.tsx`)** :
   - Format étude de cas lisible en 60 secondes par un recruteur/client : *Problème → Architecture → Démo interactive → Décisions techniques → Résultats / Tests → Prochaines étapes*.
   - Réutiliser les tokens `--bt-*`, le switcher des 5 thèmes et des aperçus des 8 modules sans dupliquer de code (`<= 120` lignes par composant).
2. **Générer `apps/web/public/portfolio-manifest.json`** avec un schéma stable et typé :
   - `id`, `title`, `tagline`, `category` (ex. `endurance-tech` / `personal-growth`), `status`, `stack[]`, `highlights[]`, `metrics` (nb modules, nb thèmes, tests pytest, règle 120 lignes), `demoUrl`, `showcasePath` (`/showcase`), `repoUrl`, `screenshots[]`.
3. **Ajouter le lien configurable *"Retour au Portfolio"*** :
   - Lire `process.env.NEXT_PUBLIC_PORTFOLIO_URL`.
   - Afficher le bouton dans la top bar / `/showcase` uniquement si l'URL est définie et valide (`https://` ou `http://` local), sans jamais casser la navigation standalone.
4. **Organiser les captures optimisées** : stocker les visuels dans `apps/web/public/portfolio/` (captures propres des 5 thèmes, du Jumeau 3D, de `Analytics Pro` et de `Ignitron X-Ray`) et les référencer dans `portfolio-manifest.json`.
5. **Garantir l'accès sans compte** : `/showcase` et `/portfolio-manifest.json` doivent être accessibles publiquement (aucun redirect auth) avec les bons en-têtes JSON.
6. **Synchroniser la documentation** : exécuter `pnpm readme:sync` et consigner la mise à jour dans `README.md`.

## Critères de validation (Quality Gate)
- `/showcase` compile et se pré-rend proprement (`next build`), lisible sur mobile et desktop dans les 5 thèmes.
- `apps/web/public/portfolio-manifest.json` est un JSON valide contenant tous les champs requis et des chemins de captures existants.
- `NEXT_PUBLIC_PORTFOLIO_URL` fonctionne en mode présent (lien affiché) et absent (masqué proprement).
- `test_codebase_rules.py`, `tsc --noEmit` et `pnpm --filter web build` : **100 % verts**.
