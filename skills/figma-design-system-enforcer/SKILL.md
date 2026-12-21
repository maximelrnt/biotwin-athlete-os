---
name: figma-design-system-enforcer
description: >-
  Enforces BioTwin Athlete OS v2 Figma design system rules before UI commits: 5 live semantic themes,
  tabular-nums on physiological metrics, 4px/8px grid, LED Dot-Matrix tactile styling, and #0D99FF
  Ignitron X-Ray overlay standards. Use before committing or reviewing any apps/web UI change.
---

# Figma Design System Enforcer — BioTwin Athlete OS

## Contexte Stack
- `apps/web` : Next.js 14 App Router, React 18, TypeScript strict, Tailwind CSS 3, CSS Custom Properties dans `apps/web/src/app/globals.css`.
- 5 thèmes sémantiques typés dans `packages/shared-types/src/os/theme.dto.ts` : `GLASS` (défaut), `NIGHT`, `KINETIC`, `EDITORIAL`, `CALM` (clair).
- Polices : `Plus Jakarta Sans` (`--font-sans`), `Instrument Serif` (`.font-serif-editorial`), `JetBrains Mono` (`.font-mono-tech`).
- Signatures visuelles : LED Dot-Matrix (`workouts-led`), Jumeau 3D (`digital-twin-3d`), Ignitron X-Ray `#0D99FF` (`xray-agents`).
- Audit automatisé : `services/physiological-engine/tests/architecture/test_codebase_rules.py`.

## Checklist opérationnelle
1. **Zéro couleur en dur hors tokens/whitelist** : remplacer tout `#hex` arbitraire dans `presentation/` par `--bt-bg`, `--bt-surface`, `--bt-surface-strong`, `--bt-border`, `--bt-text`, `--bt-muted`, `--bt-accent`, `--bt-accent-2`, `--bt-danger`, `--bt-warn`, `--bt-glow`.
2. **Vérifier les 5 thèmes** : tester visuellement ou logiquement le contraste texte/surface sur `GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL` et surtout `CALM` (mode clair).
3. **Imposer `tabular-nums` sur toute donnée chiffrée** : `HRV rMSSD`, `FC repos`, `TRIMP`, `CTL/ATL/TSB`, `ACWR`, `Monotony`, allures `4'12 /km`, compteurs `1..6`, dosages `30→90 g/h` (via `.font-mono-tech` / `font-variant-numeric: tabular-nums`).
4. **Respecter la grille `4px / 8px` et les rayons** : Bento `rounded-3xl`, sous-cartes `rounded-2xl`, inputs `rounded-xl`, pills/étapes `rounded-full`, zones tactiles minimales `>= 44×44px` (`h-11 w-11` / `min-w-[44px]`).
5. **Protéger le style LED Dot-Matrix** : conserver la trame `radial-gradient` et le halo terracotta uniquement sur les cartes d'intervalles tactiles (`workouts-led`).
6. **Réserver `#0D99FF` à Ignitron X-Ray** : ne jamais utiliser `#0D99FF` comme couleur d'accent UI ordinaire ; baliser chaque composant majeur avec `data-bt-layer="<Nom>"` et `data-bt-agent="<Agent>"`.
7. **Respecter la Clean Architecture frontend** : zéro `fetch()` dans `presentation/`, zéro type `any`, DTOs issus de `@biotwin/shared-types`, `<= 120` lignes par fichier.
8. **Exécuter l'audit automatisé** : lancer `test_codebase_rules.py` avant tout commit.

## Critères de validation (Quality Gate)
- `services/physiological-engine/.venv/Scripts/python.exe -m pytest tests/architecture/test_codebase_rules.py -v` (ou `uv run pytest`) : **100 % PASS**.
- `corepack pnpm --filter web exec tsc --noEmit` : **exit 0**.
- Aucune nouvelle couleur hexadécimale non justifiée hors tokens CSS / whitelist documentée.
- Cohérence vérifiée sur les 5 thèmes et absence de régression `tabular-nums` / `#0D99FF`.
