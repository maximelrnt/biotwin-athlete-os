---
name: vercel-monorepo-deployer
description: >-
  Prepares and validates production deployment of the BioTwin pnpm monorepo on Vercel, including
  vercel.json, .env.example, Python physiological-engine continuity with deterministic Next.js demo
  fallback, WebGL 3D lazy-loading, SEO/OpenGraph, and clean pnpm build. Use for deployment tasks.
---

# Vercel Monorepo Deployer — BioTwin Athlete OS

## Contexte Stack
- Monorepo `pnpm` : `apps/web` (Next.js `14.2.5`, `@biotwin/shared-types@workspace:*`), `packages/shared-types`, `services/physiological-engine` (FastAPI Python 3.12+, NumPy, SciPy, SQLite WAL).
- Note critique Vercel : SQLite local n'est pas persistant sur un filesystem serverless éphémère ; le backend Python doit donc suivre une stratégie explicite de continuité + fallback démo.

## Checklist opérationnelle
1. **Configurer `vercel.json` et le root directory** : cibler proprement `apps/web` (`installCommand` `pnpm install --frozen-lockfile`, `buildCommand` construisant `@biotwin/shared-types` puis `web`, compatibilité workspace `pnpm`).
2. **Documenter `.env.example`** : lister `NEXT_PUBLIC_ENGINE_URL`, `NEXT_PUBLIC_PORTFOLIO_URL` et les éventuelles clés DB/OAuth optionnelles — zéro secret réel dans Git.
3. **Assurer la continuité du moteur Python `services/physiological-engine`** :
   - Documenter et câbler la cible prod (API Python externe dédiée **ou** Vercel Python Functions stateless).
   - Implémenter un **fallback déterministe via Next.js API Routes** servant le profil démo 70.3 réaliste si `NEXT_PUBLIC_ENGINE_URL` est absent ou injoignable en preview/production.
4. **Optimiser le bundle et le SSR** : charger le Jumeau 3D (`BioTwin3dCanvas`) et le graphe `Athlete Brain` en lazy-loading (`next/dynamic` avec `{ ssr: false }`) et protéger tout accès `window` / `localStorage` / `sessionStorage`.
5. **Configurer SEO & partage social** : métadonnées `title`/`description`/`metadataBase` dans `apps/web/src/app/layout.tsx`, `robots.ts`/`sitemap.ts` et image dynamique `apps/web/src/app/opengraph-image.tsx` reflétant l'identité BioTwin.
6. **Valider les headers de sécurité & CORS** : restreindre les origines CORS du backend Python en production et vérifier l'absence de mixed-content HTTP/HTTPS.
7. **Exécuter un build production propre** : vérifier `corepack pnpm --filter web exec tsc --noEmit` et `corepack pnpm --filter web build` sans erreur ni warning critique.

## Critères de validation (Quality Gate)
- `vercel.json` et `.env.example` présents, valides et cohérents avec le workspace `pnpm`.
- L'app démarre en mode démo même sans backend Python actif grâce au fallback déterministe Next.js.
- `opengraph-image.tsx` et métadonnées SEO configurées ; Jumeau 3D lazy-loadé sans erreur SSR.
- `pnpm --filter web exec tsc --noEmit`, `pnpm --filter web build` et `pytest -v` : **100 % verts**.
