---
name: auth-and-demo-architect
description: >-
  Architects clean Next.js 14 authentication (login, signup, password reset, 3-step onboarding,
  HttpOnly session cookies, middleware) paired with a resilient Portfolio-First hybrid Demo/Guest
  adapter that falls back gracefully without DB/OAuth env vars. Use when implementing auth or guest mode.
---

# Auth and Demo Architect — BioTwin Athlete OS

## Contexte Stack
- `apps/web` : Next.js 14 App Router (`middleware.ts`, Route Handlers, Server/Client Components), `@biotwin/shared-types` pour tous les DTOs d'auth/session.
- `services/physiological-engine` : FastAPI + SQLite WAL (`athlete_id` déjà présent dans toutes les tables pour le cloisonnement multi-utilisateurs).
- Contrainte critique : `zero fetch()` dans `presentation/` (tout transit via `infrastructure/adapters/` + `application/hooks/`), `<= 120` lignes/fichier, zéro `any`.

## Checklist opérationnelle
1. **Définir le contrat DTO partagé** : créer les types de session, utilisateur, erreur et mode (`AUTH | DEMO`) dans `packages/shared-types/src/auth/`.
2. **Construire un adapter hybride (`AUTH` / `DEMO`)** :
   - Détecter explicitement la présence des variables d'environnement DB/OAuth côté serveur.
   - **Règle Portfolio-First** : si DB/OAuth sont absentes (ex. preview Vercel), basculer automatiquement et sans erreur sur un profil athlète réaliste pré-chargé en mode `DEMO` local avec bandeau informatif discret.
3. **Implémenter les 4 écrans essentiels** : Connexion, Inscription, Mot de passe oublié (flux clair sans énumération d'emails) et **Onboarding en 3 étapes** (objectif course, zones/FC repos, sources connectées ou démo).
4. **Sécuriser les sessions** : cookies **`HttpOnly`**, `SameSite=Lax`, `Secure` en production, expiration définie, jamais de token sensible stocké en `localStorage`.
5. **Valider strictement client et serveur** : validation des schémas sur chaque entrée (email, mot de passe, redirections internes uniquement pour bloquer l'open-redirect).
6. **Protéger les routes avec `middleware.ts`** : laisser publics `/`, `/showcase`, `/login`, `/signup`, `/reset-password` et le mode `DEMO` ; isoler strictement les endpoints privés par `athlete_id`.
7. **Couvrir par tests** : tester le mode `DEMO` sans variables d'env, la création/invalidation de session, les erreurs de validation et le cloisonnement entre `athlete_id`.

## Critères de validation (Quality Gate)
- L'application démarre et fonctionne en 1 clic (`Mode Démo`) **sans aucune variable DB/OAuth configurée** (zéro crash 500, zéro écran bloquant).
- Les sessions réelles utilisent des cookies `HttpOnly` validés côté serveur + `middleware.ts` propre.
- Aucun secret ni token exposé côté client ou commité dans le dépôt (`.env.example` documenté uniquement).
- `pytest -v`, `tsc --noEmit` et `pnpm --filter web build` : **100 % verts**.
