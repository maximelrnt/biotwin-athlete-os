# CLAUDE.md — BioTwin Athlete OS v2 (Figma MCP & Architecture Guide)

Ce dépôt suit trois documents de référence complémentaires :
1. `AGENTS.md` — Règles de granularité (`<= 120` lignes/fichier), zéro `any`, séparation DDD et synchronisation `README.md`.
2. `GEMINI.md` — Workflow Git en branches/PRs via worktrees isolés, standards React/Next.js 14 & FastAPI/SQLite WAL.
3. `docs/design-system/DESIGN_SYSTEM_RULES.md` — Règles complètes du **Design System 5 thèmes (`GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL`, `CALM`)**, typographie (`tabular-nums`), layout/rail frosted, Data-Viz SVG natifs, **Jumeau 3D anatomique multi-couches**, overlay `Ignitron X-Ray` (`#0D99FF`) et compatibilité vitrine portfolio Vercel.

## Commandes de contrôle obligatoires avant PR
- Backend + audit architectural (`<= 120` lignes, `0 any`, `0 fetch()` dans `presentation/`, `tabular-nums`) :
  ```bash
  cd services/physiological-engine && uv run pytest -v
  ```
- Frontend TypeScript & Next.js build :
  ```bash
  pnpm --filter web exec tsc --noEmit && pnpm --filter web build
  ```
- Synchronisation automatique du README :
  ```bash
  node scripts/readme/sync.mjs
  ```

## Règles Figma MCP rapides
- Toujours utiliser les CSS Custom Properties `--bt-*` (`apps/web/src/app/globals.css`) plutôt que des couleurs codées en dur.
- Respecter strictement la hiérarchie `domain/` → `infrastructure/adapters/` → `application/hooks/` → `presentation/{atoms,molecules,organisms}/`.
- Réserver `#0D99FF` (`--bt-xray`) exclusivement à l'overlay d'inspection `Ignitron X-Ray`.
- Baliser chaque composant majeur avec `data-bt-layer="<Nom>"` et `data-bt-agent="<Agent>"`.
