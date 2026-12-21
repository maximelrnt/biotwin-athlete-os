# Guide de Déploiement Vercel & Intégration Portfolio — BioTwin Athlete OS v3

Ce guide décrit les étapes exactes pour déployer **BioTwin Athlete OS** sur **Vercel** (monorepo `pnpm`) et l'intégrer proprement dans un **nouveau projet portfolio personnel séparé**.

---

## 1. Déploiement en 2 minutes sur Vercel (GitHub → Vercel)

1. Connecte-toi sur [vercel.com/new](https://vercel.com/new) et importe le dépôt GitHub `maximelrnt/biotwin-athlete-os`.
2. **Root Directory** : sélectionne **`apps/web`** (obligatoire pour la détection Next.js dans un monorepo `pnpm`, en laissant activée l'option *« Include source files outside of the Root Directory in the Build Step »*). Le fichier [apps/web/vercel.json](../../apps/web/vercel.json) pilote tout automatiquement :
   - `installCommand`: `cd ../.. && corepack pnpm install --frozen-lockfile`
   - `buildCommand`: `cd ../.. && corepack pnpm --filter web build`
   - `outputDirectory`: `.next`
   - **Headers & CORS intégrés** : `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` + `Access-Control-Allow-Origin: *` sur `/portfolio-manifest.json` et `/portfolio/*` (prêt pour ton futur portfolio parent).
3. **Node.js Version** : `20.x` LTS (ou `22.x`).
4. **Variables d'environnement** (voir [.env.example](../../.env.example)) :
   | Variable | Obligatoire ? | Valeur recommandée (Portfolio Demo) | Rôle |
   | :--- | :--- | :--- | :--- |
   | `NEXT_PUBLIC_ENGINE_URL` | Non | *(laisser vide)* | Active automatiquement le fallback démo déterministe Next.js (`modules/demo-fallback/`) |
   | `NEXT_PUBLIC_PORTFOLIO_URL` | Non | *(vide au début, puis `https://ton-portfolio.vercel.app`)* | Affiche « ← Portfolio » / « ← Retour au Portfolio » (validé `https://` ou `http://`) |
   | `NEXT_PUBLIC_SITE_URL` | Non | *(auto-détecté sur Vercel)* | Surclasse `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` pour SEO, sitemap & OpenGraph |
   | `BIOTWIN_REQUIRE_AUTH` | Non | `false` | Laisse `/app?demo=1` libre d'accès pour les recruteurs |
   | `BIOTWIN_SESSION_SECRET` | Si auth active | Chaîne aléatoire `>= 32` caractères | Signature HMAC-SHA256 des cookies `HttpOnly` |
   | `DATABASE_URL` | Non | *(vide)* | Active la persistance hors mode démo si renseignée |
   | `OAUTH_CLIENT_ID` / `OAUTH_CLIENT_SECRET` | Non | *(vide)* | Active les fournisseurs OAuth externes |
5. Clique sur **Deploy**. Toutes les routes (`/`, `/app`, `/login`, `/signup`, `/reset-password`, `/onboarding`, `/showcase`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, `/portfolio-manifest.json`) fonctionnent immédiatement **sans serveur Python**.

*(Option CLI si tu installes Vercel CLI plus tard : `npx vercel login && npx vercel --prod` depuis la racine du dépôt.)*

---

## 2. Stratégie de Continuité du Backend Python (`services/physiological-engine`)

Le backend FastAPI utilise `SQLite` en mode `WAL`. Sur Vercel, le filesystem serverless est éphémère :

| Option | Persistance SQLite | Effort | Coût / Latence | Recommandation |
| :--- | :--- | :--- | :--- | :--- |
| **A. Vercel Python Functions** | Non (stateless) | Moyen | Faible / Cold start | Uniquement pour des calculs purs sans stockage local |
| **B. API FastAPI externe** (Fly.io / Railway / Render) via `NEXT_PUBLIC_ENGINE_URL` | Oui (volume persistant) | Moyen | Faible / Rapide | **Idéal en prod multi-utilisateurs** (définir `CORS_ORIGINS=https://ton-domaine.vercel.app`) |
| **C. Fallback Démo Déterministe Next.js** | En mémoire client / profil 70.3 | Zéro | **Nul / Instantané** | **Défaut recommandé pour le Portfolio Vercel** |

---

## 3. Connecter BioTwin à ton Futur Portfolio Séparé

Architecture recommandée : **2 projets indépendants** (voir [PARENT_PORTFOLIO_BLUEPRINT.md](./PARENT_PORTFOLIO_BLUEPRINT.md)) :
- `maximelrnt/biotwin-athlete-os` → `https://biotwin-athlete-os.vercel.app` (ce dépôt)
- `maximelrnt/portfolio` *(nouveau projet)* → `https://maximelrnt.vercel.app`

Ton portfolio lit directement :
- **Manifeste JSON CORS-enabled** : `https://<domaine-biotwin>/portfolio-manifest.json`
- **Captures optimisées** : `https://<domaine-biotwin>/portfolio/*.png`
- **Étude de cas recruteur** : `https://<domaine-biotwin>/showcase`
- **Démo live sans compte** : `https://<domaine-biotwin>/app?demo=1`

---

## 4. Checklist de Validation Avant Mise en Ligne

- [x] `services/physiological-engine/.venv/Scripts/python.exe -m pytest -v` (**34 passed**)
- [x] `corepack pnpm --filter web exec tsc --noEmit` (**exit 0**, `0 any`)
- [x] `corepack pnpm --filter web build` (**18/18 pages + middleware**)
- [x] `vercel.json` avec headers sécurité + CORS cross-origin sur `/portfolio-manifest.json` et `/portfolio/*`
- [x] `main.py` FastAPI CORS sécurisé via `CORS_ORIGINS` (plus de wildcard `*` + credentials)
- [x] `NEXT_PUBLIC_SITE_URL` auto-détecté sur Vercel & `NEXT_PUBLIC_PORTFOLIO_URL` validé (`http://`/`https://`)
