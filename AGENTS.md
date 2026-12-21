# Workspace Agent Rules

Toutes les règles d'architecture, de typage et de mise à jour automatique du `README.md` définies dans `.antigravityrules` doivent être appliquées à chaque modification (y compris l'exécution de `node scripts/readme/sync.mjs` et la mise à jour des sections `PROGRESS` / `PROGRESS-LOG` dans `README.md`).

@[.antigravityrules](.antigravityrules)

## Skills locaux disponibles (Phase v3)
Découverts automatiquement via `.agents/skills.json` (`skills/*/SKILL.md`). Lire le skill concerné **avant** toute tâche du domaine :
- `skills/competitive-ux-researcher/SKILL.md` — Benchmark Strava, Garmin Connect, Zwift, Apple Fitness+
- `skills/figma-design-system-enforcer/SKILL.md` — 5 thèmes, `tabular-nums`, LED Dot-Matrix, `#0D99FF` & `test_codebase_rules.py`
- `skills/conversion-landing-craft/SKILL.md` — Hero Cover Page interactive, double CTA Démo/Auth, zéro dark pattern
- `skills/auth-and-demo-architect/SKILL.md` — Auth Next.js 14 (cookies `HttpOnly`, middleware) + Mode Démo hybride
- `skills/agentic-ux-critic/SKILL.md` — Auto-critique UX en 2 passes (`docs/v3/AGENT_WORKLOG.md`)
- `skills/vercel-monorepo-deployer/SKILL.md` — `vercel.json`, `.env.example`, fallback démo Python, SEO/OG
- `skills/portfolio-case-study-builder/SKILL.md` — Vue `/showcase`, `portfolio-manifest.json`, `NEXT_PUBLIC_PORTFOLIO_URL`

## Mémoire persistante
Relire `docs/v3/AGENT_WORKLOG.md` en début de session s'il existe.
