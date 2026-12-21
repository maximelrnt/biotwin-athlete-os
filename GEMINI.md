# GEMINI.md — Guide de Développement & Bonnes Pratiques Agentiques

Ce document définit les règles d'or, conventions et standards techniques du projet **BioTwin (`bio_athlete`)**.  
Il est conçu pour simplifier le travail des développeurs et agents IA tout en garantissant un niveau de qualité de production, de robustesse mathématique et de maintenabilité logicielle.

---

## 1. 🌿 Règle d'Or Git : Toujours en Branche & Pull Request (PR)

- **Interdiction formelle de commiter directement sur `main`** : La branche `main` représente le code stable, déployable et audité.
- **Branches de fonctionnalités isolées** : Chaque nouveau besoin, correction de bug ou refactorisation doit s'effectuer sur une branche dédiée (`feat/<nom>`, `fix/<nom>`, `refactor/<nom>`).
- **Isolation via Git Worktrees** : Privilégier systématiquement la création d'un worktree isolé pour chaque tâche majeure :
  ```bash
  git worktree add .worktrees/feat-<nom> -b feat/<nom>
  ```
  Cela protège l'espace de travail principal, évite les pollutions de cache/fichiers temporaires et permet des revues étanches.
- **Processus de Pull Request & Revue** :
  1. Implémenter et valider la fonctionnalité avec tests automatisés.
  2. Effectuer une relecture critique (code review) avant soumission.
  3. Intégrer de façon atomique et propre (`squash & merge` ou rebase propre).

---

## 2. 🏗️ Architecture Monorepo & Domain-Driven Design (DDD)

Le dépôt est organisé en monorepo modulaire avec une stricte séparation des responsabilités :
- `packages/shared-types` : Contrats de données TypeScript (DTOs), source unique de vérité partagée entre le frontend et le backend.
- `services/physiological-engine` : Backend de calculs physiologiques (FastAPI, NumPy, SciPy, SQLite).
- `apps/web` : Interface utilisateur web (Next.js 14 App Router, Tailwind CSS).

### Découpage strict des couches (Clean Architecture / DDD) :
1. **`domain/`** :
   - Formules physiologiques pures (Banister TRIMP, Impulse-Response, HRV RMSSD).
   - Entités et règles métier invariantes.
   - **Zéro dépendance d'E/S, zéro appel réseau, zéro accès base de données ou framework web.**
2. **`application/`** :
   - Cas d'usage (orchestration des règles métier, transactions, pipeline de fusion).
   - Coordination entre les repositories et le domaine.
3. **`infrastructure/`** :
   - Connecteurs externes (Strava, Garmin, Oura, WHOOP, Apple Health).
   - Normaliseurs de fichiers (CSV, JSON) et requêtes HTTP distantes sécurisées (SSRF safe).
   - Persistance des données (SQLite avec mode WAL activé).
4. **`interfaces/` (backend) & `presentation/` (frontend)** :
   - Routeurs FastAPI exposant les DTOs standardisés.
   - Composants React découpés selon l'Atomic Design.

---

## 3. 📏 Règle Stricte des 120 Lignes & Granularité

- **Limite absolue : 120 lignes de code maximum par fichier.**
- **Single Responsibility Principle (SRP)** : Un seul composant UI, une seule fonction métier, ou une seule classe par fichier.
- **Interdiction de regrouper** plusieurs composants ou logiques non corrélées dans un même fichier d'implémentation.
- *Bénéfices agentiques et humains* : Élimine les régressions collatérales, optimise le contexte des LLMs, rend la lecture instantanée et facilite les tests unitaires ciblés.

---

## 4. ⚡ Standards Frontend (React, Next.js 14 & Node.js)

- **Node.js & Package Manager** : Node.js 20+ LTS avec `pnpm` (pnpm workspaces).
- **Next.js 14 App Router** : Découpage clair dans `apps/web/src/app` et modules fonctionnels dans `src/modules/`.
- **Atomic Design pour l'UI** :
  - `atoms/` : Composants unitaires sans dépendance complexe (boutons, badges, jauges).
  - `molecules/` : Assemblages cohérents d'atomes (cartes de métrique, champs d'upload).
  - `organisms/` : Blocs fonctionnels complets (panneaux d'onglets, ateliers de fusion).
- **Zéro appel réseau dans les composants graphiques** :
  - Les composants UI ne doivent **jamais** appeler `fetch()` directement.
  - Tout transit réseau passe par des **adapters dédiés** (`apps/web/src/modules/*/application/adapters/`) et des **hooks React personnalisés** (`hooks/`).
- **Typage Strict sans concession** :
  - **Interdiction formelle de `any`**.
  - Tout échange de données avec le backend doit obligatoirement consommer les interfaces issues de `@biotwin/shared-types`.
  - Pas de casts de type arbitraires (`as unknown as ...`) sans validation préalable.
- **Styling & CSS** : Tailwind CSS avec configuration `postcss.config.mjs` présente à la racine de l'application web.

---

## 5. 🐍 Standards Backend (Python, FastAPI & Persistance)

- **Environnement & Runtime** : Python `>=3.12` orchestré par `uv` pour des exécutions déterministes et ultra-rapides.
- **Routeurs allégés (FastAPI)** :
  - Les routeurs ne font aucun calcul mathématique ni orchestration complexe.
  - Ils valident le payload HTTP entrant, délèguent immédiatement à un cas d'usage de la couche `application/`, et retournent un modèle Pydantic conforme au DTO TypeScript partagé.
- **Persistance SQLite Robuste** :
  - Activer systématiquement le mode `WAL` (`PRAGMA journal_mode=WAL;`).
  - Utiliser des requêtes SQL paramétrées (`?`) pour prévenir les injections.
  - Encapsuler systématiquement les connexions dans des context managers (`with` ou `contextlib.closing`) pour éviter les fuites de descripteurs de fichiers sous Windows.
- **Sécurité Réseau (Protection SSRF)** :
  - Tout téléchargement d'URL externe doit faire l'objet d'une validation stricte :
    - Résolution DNS préalable.
    - Rejet absolu des adresses IP privées, réservées ou de bouclage (RFC 1918, RFC 5737, `127.0.0.1`, `::1`).
    - Validation stricte des redirections HTTP (301/302).
    - Limitation de la taille maximale des payloads (ex. 15 Mo) et timeouts courts.

---

## 6. 🧪 Test-Driven Development (TDD) & Vérification Systématique

- **TDD Pragmatique** : Écrire le test unitaire ou d'intégration avant ou en parallèle de l'implémentation.
- **Règle d'Or : "Evidence Before Assertions"** :
  - Ne jamais déclarer une tâche terminée ou un code fonctionnel sans avoir exécuté les commandes de vérification réelles et inspecté leur sortie.
- **Commandes de contrôle obligatoires avant chaque commit / PR** :
  - **Backend** :
    ```bash
    cd services/physiological-engine && uv run pytest -v
    ```
  - **Frontend & TypeScript** :
    ```bash
    pnpm --filter web exec tsc --noEmit
    pnpm --filter web build
    ```

---

## 7. 📝 Traçabilité & Mise à Jour Automatique du `README.md`

Conformément à `.antigravityrules` et `AGENTS.md` :
1. À la fin de chaque modification du codebase, l'agent ou le développeur doit synchroniser le `README.md` :
   ```bash
   node scripts/readme/sync.mjs
   # ou
   pnpm readme:sync
   ```
2. Mettre à jour manuellement :
   - La section `<!-- PROGRESS:START -->` (phase actuelle et coches `[x]`).
   - La section `<!-- PROGRESS-LOG:START -->` en insérant une ligne datée au format `YYYY-MM-DD` décrivant les modifications apportées.
3. **Ne jamais éditer manuellement** les blocs délimités par `<!-- AUTO:*:START -->` et `<!-- AUTO:*:END -->` : ils sont gérés exclusivement par le script de synchronisation.

---

## 8. 🧰 Skills Locaux Disponibles (Phase v3) & Mémoire Persistante

Les 7 skills autonomes du dépôt sont stockés dans `skills/<name>/SKILL.md` et déclarés pour auto-découverte Antigravity dans `.agents/skills.json`. **Lire impérativement le skill concerné avant d'exécuter une tâche de son domaine** :

| Skill | Fichier | Domaine |
| :--- | :--- | :--- |
| `competitive-ux-researcher` | `skills/competitive-ux-researcher/SKILL.md` | Benchmark Strava, Garmin, Zwift, Apple Fitness+ & matrices conversion |
| `figma-design-system-enforcer` | `skills/figma-design-system-enforcer/SKILL.md` | 5 thèmes, `tabular-nums`, grille `4px/8px`, LED, `#0D99FF`, `test_codebase_rules.py` |
| `conversion-landing-craft` | `skills/conversion-landing-craft/SKILL.md` | Page de garde Hero interactive, double CTA Démo/Auth, zéro dark pattern |
| `auth-and-demo-architect` | `skills/auth-and-demo-architect/SKILL.md` | Auth Next.js 14 (`HttpOnly`, middleware) & adapter Démo Portfolio-First |
| `agentic-ux-critic` | `skills/agentic-ux-critic/SKILL.md` | Boucle d'auto-critique UX en 2 passes (`docs/v3/AGENT_WORKLOG.md`) |
| `vercel-monorepo-deployer` | `skills/vercel-monorepo-deployer/SKILL.md` | `vercel.json`, `.env.example`, continuité Python/fallback, SEO/OG |
| `portfolio-case-study-builder` | `skills/portfolio-case-study-builder/SKILL.md` | Vue `/showcase`, `portfolio-manifest.json`, `NEXT_PUBLIC_PORTFOLIO_URL` |

**Mémoire persistante :** en début de chaque session, vérifier et relire `docs/v3/AGENT_WORKLOG.md` s'il existe.
