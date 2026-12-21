# BioTwin Athlete OS (`biotwin-athlete-os`)

> **Rassemble tes capteurs d'endurance dans un jumeau physiologique 3D qui te dit chaque matin quoi faire — et pourquoi.**

Application monorepo **Next.js 14 (App Router) + Three.js WebGL + FastAPI (Python 3.12+ / NumPy / SciPy / SQLite WAL)** partageant un contrat TypeScript strict unique (`@biotwin/shared-types`).  
Prête pour **déploiement Vercel Portfolio-First** : fonctionne à 100 % avec le moteur Python complet **et** en mode démo déterministe sans serveur backend actif.

---

## ✨ Ce que propose l'application aujourd'hui

| Pilier | Fonctionnalités actuelles (`main` · `PR #1 → #29`) |
| :--- | :--- |
| **Page de garde & Étude de cas** | Hero Cover Page (`/`) interactive (double CTA Démo / Auth, 5 thèmes, toggle X-Ray `#0D99FF`) + étude de cas recruteur (`/showcase`), `portfolio-manifest.json`, SEO & OpenGraph Edge |
| **Navigation par onglets & fenêtres** | Onglets globaux (`GlobalSiteTabs`), onglets de travail dynamiques dans `/app` (`OsWorkspaceTabs`), fenêtres flottantes superposables (`FloatingModuleWindow`), palette `Ctrl+K` (`QuickNavModal`), rail latéral dépliable (`FrostedNavRail`) |
| **Responsive Mobile, Tablette & PC** | Zéro overflow sur `390×844` / `768×1024` / `1440×900`, barre mobile 5 colonnes (`OS / Santé / Pro / LED / Menu`), `viewportFit: 'cover'`, pinch-to-zoom tactile 2 doigts sur le modèle 3D |
| **Personnage 3D WebGL (`Three.js`)** | Corps humain sculpté et articulé avec éclairage studio 3 points : Silhouette (`Homme/Femme/Neutre`), Posture animée (`Neutre/Athlète/Foulée`), Taille (`155–205 cm`), Masse musculaire (`75–135 %`), 6 teints, 5 coiffures, 5 tenues, 5 palettes néon, zoom raycast par zone et calques X-Ray (`Holo / Mesh / Muscle / Cardio / Neuro`) |
| **Studio de Personnalisation (`✦ Studio`)** | 6 fonds d'écran par objectif (`Marathon`, `Triathlon 70.3`, `Trail`, `Récupération`, `Hybride`, `Thème pur`) + import de photo perso compressée (`localStorage`), personnalisation complète de l'avatar 3D et badge athlète |
| **Santé & Sommeil Pro** | `Morning Readiness Brief`, **code couleur officiel Garmin** sur **VO2max** (5 zones Rouge→Violet + jauge) et **FC repos / Seuil (`Z1–Z5`)**, barres empilées **7 nuits** cliquables (`Profond / Léger / Paradoxal / Éveillé`) + **hypnogramme SVG ultradien**, Stress, Body Battery, Prédicteur Riegel |
| **Analytics Pro (100 % SVG)** | Simulateur d'objectif & charge, **Fresque Heatmap 90j compacte `30×3`** avec bascule **`Activité | Intensité`**, courbe PMC (`CTL/ATL/TSB`), Dose-Response, ACWR & Monotonie, Radar 6 axes, Point de rosée / EF, Rose des vents, Fenêtres météo 7j |
| **Popovers explicatifs (`?` / survol)** | Petites fenêtres flottantes (`createPortal`, anti-clipping, survol souris **et** clic/pin mobile) expliquant **13 métriques** (`Monotonie`, `Strain`, `ACWR`, `Dose-Response`, `Point de rosée`, `Radar`, `VO2max`, `Âge physio`, `FC repos`, `Body Battery`, `VFC rMSSD`, `Readiness`, `TRIMP`) |
| **Race Plan, LED & Coach TRIMP** | Macrocycle 27 semaines (`THE BLOCK`), zones éditables avec badges Garmin `Z1–Z5`, carte tactile **Dot-Matrix LED** (`4'12 /km`, `✓ 1..6`), **Mix de charge TRIMP coaché** (5 plans proposés + édition manuelle + **note qualité `/100`**) |
| **Fuel Adaptatif & Athlete Brain** | Calcul dynamique selon poids, séance/durée, volume hebdo & phase (`Base / Build / Peak / Affûtage`) en saisie manuelle locale (`localStorage`) branché sur macros, hydratation et `CarbFuelRule` (`30→90 g/h` dual-source 2:1), habitudes, **Lettre hebdo**, graphe causal force-directed et coach hors-ligne |
| **Hub Multi-Apps & Auth hybride** | 8 sources (`Strava`, `Garmin`, `Apple Santé`, `Oura`, `WHOOP`, `Polar`, `COROS`, `Zwift`), import CSV/JSON & URL anti-SSRF, Atelier de Fusion Banister + VFC (`SQLite WAL`), auth `HttpOnly` HMAC (`/login`, `/signup`, `/reset-password`, `/onboarding` 3 étapes) avec bascule Démo automatique |
| **5 Thèmes & Ignitron X-Ray** | Thèmes sémantiques live (`GLASS`, `NIGHT`, `KINETIC`, `EDITORIAL`, `CALM` clair), `tabular-nums` sur les métriques, overlay d'inspection multi-agents `#0D99FF` (desktop/tablette) |

---

## 🚀 Lancer le projet en local

### 1. Interface Web (mode démo complet sans backend Python)

```bash
corepack pnpm install
corepack pnpm --filter web build
corepack pnpm --filter web start
# Ouvre http://127.0.0.1:3000/ (ou /app?demo=1 pour entrer directement dans l'OS)
```

*(Pour le mode développement avec hot-reload : `corepack pnpm dev:web`.)*

### 2. Moteur Physiologique Python (optionnel — persistance SQLite WAL)

```bash
cd services/physiological-engine
# Sous Windows (après installation uv ou .venv) :
.\.venv\Scripts\python.exe -m uvicorn src.interfaces.api.rest.v1.main:app --reload --port 8000
```

Déclare `NEXT_PUBLIC_ENGINE_URL=http://localhost:8000` dans `.env.local` (voir [.env.example](.env.example)).

### 3. Tests & Contrôles Qualité

```bash
# Backend + Audit d'architecture (<= 120 lignes/fichier, 0 any, 0 fetch() en UI, routes v3, manifeste, tokens CSS)
cd services/physiological-engine
.\.venv\Scripts\python.exe -m pytest -v

# TypeScript strict & Build production
corepack pnpm --filter web exec tsc --noEmit
corepack pnpm --filter web build

# Synchronisation automatique du README.md
node scripts/readme/sync.mjs
```

### 4. Déploiement Vercel & Documentation clé

- Guide complet Vercel & intégration portfolio : [docs/v3/VERCEL_DEPLOY_GUIDE.md](docs/v3/VERCEL_DEPLOY_GUIDE.md) · Blueprint nouveau projet portfolio : [docs/v3/PARENT_PORTFOLIO_BLUEPRINT.md](docs/v3/PARENT_PORTFOLIO_BLUEPRINT.md)
- Mémoire & journal agentique (2 passes UX par PR) : [docs/v3/AGENT_WORKLOG.md](docs/v3/AGENT_WORKLOG.md)
- Règles Design System Figma MCP : [docs/design-system/DESIGN_SYSTEM_RULES.md](docs/design-system/DESIGN_SYSTEM_RULES.md)
- Recherche concurrentielle & positionnement v3 : [docs/v3/COMPETITIVE_CONVERSION_MATRIX.md](docs/v3/COMPETITIVE_CONVERSION_MATRIX.md) · [docs/v3/BIOTWIN_VALUE_PROPOSITION.md](docs/v3/BIOTWIN_VALUE_PROPOSITION.md)

---

## Routes principales (`apps/web`)

| Route | Rôle |
| :--- | :--- |
| `/` | Page de garde Hero interactive (personnage 3D, 5 thèmes, double CTA, 8 modules, grille concept Pro) |
| `/app` | Cockpit **BioTwin Athlete OS** (8 modules, onglets dynamiques, fenêtres flottantes, `Ctrl+K`, `✦ Studio`) |
| `/showcase` | Étude de cas produit & ingénierie prête pour recruteurs / portfolio parent |
| `/login` · `/signup` · `/reset-password` | Authentification hybride `HttpOnly` avec accès invité Démo toujours visible |
| `/onboarding` | Configuration guidée en 3 étapes (objectif, thème live, source / profil d'essai) |
| `/portfolio-manifest.json` | Métadonnées JSON consommables par un portfolio parent Vercel |
| `/opengraph-image` | Image sociale dynamique (Edge runtime) |

---

## 📌 État actuel du projet

<!-- AUTO:STATUS:START -->
| Indicateur | Valeur actuelle |
| :--- | :--- |
| **Branche Git** | `main` |
| **Dernier commit** | f0557ed — feat(showcase): add interactive 4-episode Playlist BioTwin and v3.2.0 manifest (2026-12-21) |
| **Commits / Fichiers actifs** | 3 commit(s) · 299 fichier(s) |
| **Modifications locales en cours** | 0 fichier(s) non commité(s) |
| **Dernière synchronisation** | 2026-12-21 |
<!-- AUTO:STATUS:END -->

---

## 🎯 Avancement & Roadmap

<!-- PROGRESS:START -->
**Phase en cours :** **BioTwin Athlete OS v3 — État nettoyé & prêt pour déploiement Vercel (`PR #1 → #29` · 8 Modules · 5 Thèmes · Personnage 3D Three.js · Sommeil Pro · Garmin Colors · Tooltips · Coach TRIMP · Fuel Adaptatif)**

- [x] Socle monorepo `pnpm`, `@biotwin/shared-types`, FastAPI Python 3.12+ & Next.js 14 (`<= 120` lignes/fichier, `0 any`)
- [x] Phase 1 : Hub multi-apps (8 sources), SQLite WAL, import CSV/URL anti-SSRF/API & Atelier de Fusion (`PR #1`)
- [x] BioTwin Athlete OS v2 : 5 thèmes live, Health Bento, Analytics Pro SVG, Race Plan 27 sem, LED Dot-Matrix, Fueling & Lettre hebdo, Athlete Brain, Ignitron X-Ray `#0D99FF`, Design System Figma MCP (`PR #2 → #9`)
- [x] Skills locaux v3 (`7` skills) & `.agents/skills.json` (`PR #10`)
- [x] Phase v3 (Phases 1 → 6) : Benchmark UX, Hero `/`, Auth hybride & Onboarding 3 étapes, Morning Brief & Simulateur, Config Vercel & Fallback Démo déterministe, Kit Portfolio `/showcase` & manifest JSON, Audit E2E live sans Python (`PR #11 → #17`)
- [x] Navigation Onglets & Fenêtres : `GlobalSiteTabs`, `OsWorkspaceTabs`, `FloatingModuleWindow`, `QuickNavModal` (`Ctrl+K`) & rail latéral dépliable (`PR #18`)
- [x] Zoom 3D par partie du corps + réticule + hit-testing (`PR #19`)
- [x] Format fluide Mobile (`390×844`), Tablette (`768×1024`) & PC (`1440×900`) + pinch-to-zoom 2 doigts (`PR #20`)
- [x] Studio de Personnalisation (`✦ Studio`) : fonds par objectif, photo perso compressée & personnalisation 3D (`PR #21`)
- [x] Personnage humain 3D WebGL (`three`) façon jeu vidéo personnalisable & articulé (`PR #22`)
- [x] Détail Sommeil & Hypnogramme ultradien (`Profond / Léger / Paradoxal / Éveillé`) (`PR #23`)
- [x] Code couleur officiel Garmin sur VO2max & FC cardiaque (`Z1–Z5` / repos) (`PR #24`)
- [x] Popovers explicatifs au survol & clic (`createPortal`) pour 13 métriques (`PR #25`)
- [x] Fresque Heatmap 90j compacte `30×3` avec bascule `Activité | Intensité` (`PR #26`)
- [x] Mix de charge TRIMP coaché (plan proposé + édition manuelle + note qualité `/100`) (`PR #27`)
- [x] Fuel adaptatif (saisie manuelle poids, séance, volume & phase `Base/Build/Peak/Affûtage`) (`PR #28`)
- [x] Nettoyage du code mort (7 fichiers fil de fer 2D supprimés, `twinCamera.ts` allégé, 29 worktrees obsolètes & branches fusionnées purgés, `~9,2 Go` libérés, `.venv` rapatrié à la racine) et refonte `README.md` (`PR #29`)
- [x] Durcissement déploiement Vercel (`vercel.json` sécurité + CORS cross-origin `/portfolio-manifest.json`, auto-détection URL Vercel, validation `NEXT_PUBLIC_PORTFOLIO_URL`, CORS FastAPI sécurisé), manifeste `v3.1.0` + capture sommeil & `PARENT_PORTFOLIO_BLUEPRINT.md` (`PR #30`)
<!-- PROGRESS:END -->

---

## 🗂️ Arborescence du projet

<!-- AUTO:TREE:START -->
```text
biotwin-athlete-os/
├── .agents/
│   └── skills.json
├── .devcontainer/
│   ├── devcontainer.json
│   └── Dockerfile
├── apps/
│   └── web/
│       ├── public/
│       │   ├── portfolio/
│       │   │   ├── sleep-hypnogram.png
│       │   │   ├── twin-cardio-kinetic.png
│       │   │   └── xray-home.png
│       │   └── portfolio-manifest.json
│       ├── src/
│       │   ├── app/
│       │   │   ├── api/
│       │   │   │   └── auth/
│       │   │   │       ├── demo/
│       │   │   │       │   └── route.ts
│       │   │   │       ├── login/
│       │   │   │       │   └── route.ts
│       │   │   │       ├── logout/
│       │   │   │       │   └── route.ts
│       │   │   │       ├── reset/
│       │   │   │       │   └── route.ts
│       │   │   │       ├── session/
│       │   │   │       │   └── route.ts
│       │   │   │       └── signup/
│       │   │   │           └── route.ts
│       │   │   ├── app/
│       │   │   │   └── page.tsx
│       │   │   ├── login/
│       │   │   │   └── page.tsx
│       │   │   ├── onboarding/
│       │   │   │   └── page.tsx
│       │   │   ├── reset-password/
│       │   │   │   └── page.tsx
│       │   │   ├── showcase/
│       │   │   │   └── page.tsx
│       │   │   ├── signup/
│       │   │   │   └── page.tsx
│       │   │   ├── globals.css
│       │   │   ├── layout.tsx
│       │   │   ├── opengraph-image.tsx
│       │   │   ├── page.tsx
│       │   │   ├── robots.ts
│       │   │   └── sitemap.ts
│       │   ├── modules/
│       │   │   ├── analytics-pro/
│       │   │   │   ├── domain/
│       │   │   │   │   └── heatmapActivityColors.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── atoms/
│       │   │   │       │   └── SvgChartGrid.tsx
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── AcwrMonotonyCard.tsx
│       │   │   │       │   ├── AthleteRadarCard.tsx
│       │   │   │       │   ├── BestTrainingWindowsTable.tsx
│       │   │   │       │   ├── CalendarHeatmapCard.tsx
│       │   │   │       │   ├── DewPointScatterCard.tsx
│       │   │   │       │   ├── DoseResponseScatterCard.tsx
│       │   │   │       │   ├── GoalLoadSimulatorCard.tsx
│       │   │   │       │   ├── PmcTimelineCard.tsx
│       │   │   │       │   └── WindRoseCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── AnalyticsProPanel.tsx
│       │   │   ├── athlete-brain/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       └── useAthleteBrain.ts
│       │   │   │   ├── domain/
│       │   │   │   │   └── forceSimulation.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   └── adapters/
│       │   │   │   │       └── brainApiAdapter.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── BrainCoachPromptBar.tsx
│       │   │   │       │   ├── BrainMemoryList.tsx
│       │   │   │       │   └── ForceGraphCanvas.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── AthleteBrainPanel.tsx
│       │   │   ├── auth/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       └── useAuthSession.ts
│       │   │   │   ├── domain/
│       │   │   │   │   └── authValidation.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   ├── adapters/
│       │   │   │   │   │   └── authApiAdapter.ts
│       │   │   │   │   └── serverSession.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── AuthFormCard.tsx
│       │   │   │       │   └── ResetPasswordCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── AuthSplitShell.tsx
│       │   │   │           └── OnboardingWizard.tsx
│       │   │   ├── biomarkers/
│       │   │   │   └── presentation/
│       │   │   │       └── components/
│       │   │   │           └── hrv-analysis/
│       │   │   │               └── atoms/
│       │   │   │                   └── HrvValueDisplay.tsx
│       │   │   ├── connections/
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   └── ProviderCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── ConnectionModal.tsx
│       │   │   │           └── ConnectionsCatalogPanel.tsx
│       │   │   ├── demo-fallback/
│       │   │   │   ├── domain/
│       │   │   │   │   ├── demoAnalyticsData.ts
│       │   │   │   │   ├── demoOsExtraData.ts
│       │   │   │   │   └── demoTwinData.ts
│       │   │   │   └── infrastructure/
│       │   │   │       └── fetchWithDemoFallback.ts
│       │   │   ├── digital-twin-3d/
│       │   │   │   ├── domain/
│       │   │   │   │   ├── twinCamera.ts
│       │   │   │   │   └── twinTypes.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   └── three/
│       │   │   │   │       ├── humanoidAnatomyOverlay.ts
│       │   │   │   │       ├── humanoidLimbs.ts
│       │   │   │   │       ├── humanoidMaterials.ts
│       │   │   │   │       ├── humanoidScene.ts
│       │   │   │   │       ├── humanoidStudioSetup.ts
│       │   │   │   │       └── humanoidTorsoAndHead.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── atoms/
│       │   │   │       │   ├── AnatomicalRegionPill.tsx
│       │   │   │       │   ├── TwinLayerSelector.tsx
│       │   │   │       │   └── TwinZoomControls.tsx
│       │   │   │       ├── molecules/
│       │   │   │       │   └── HeroReadinessBanner.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── BioTwin3dCanvas.tsx
│       │   │   │           └── HomeCockpitPanel.tsx
│       │   │   ├── fusion/
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── ConflictResolutionCard.tsx
│       │   │   │       │   └── PriorityOrderCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── FusionWorkshopPanel.tsx
│       │   │   ├── health-bento/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       └── useEnduranceAnalytics.ts
│       │   │   │   ├── domain/
│       │   │   │   │   ├── garminColorScales.ts
│       │   │   │   │   └── sleepStagesBuilder.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   └── adapters/
│       │   │   │   │       └── analyticsApiAdapter.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── AdaptationHeroCard.tsx
│       │   │   │       │   ├── BodyBatteryGaugeCard.tsx
│       │   │   │       │   ├── MorningReadinessBriefCard.tsx
│       │   │   │       │   ├── RacePredictorCard.tsx
│       │   │   │       │   ├── SleepDetailHypnogramCard.tsx
│       │   │   │       │   ├── SleepSevenNightsCard.tsx
│       │   │   │       │   └── StressBubbleCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── HealthBentoPanel.tsx
│       │   │   ├── landing/
│       │   │   │   ├── domain/
│       │   │   │   │   └── landingContent.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── EngineeringBanner.tsx
│       │   │   │       │   ├── HeroInteractivePreview.tsx
│       │   │   │       │   ├── LandingTopBar.tsx
│       │   │   │       │   ├── ModulesShowcaseGrid.tsx
│       │   │   │       │   └── PricingValueSection.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── LandingCoverPage.tsx
│       │   │   ├── lifestyle-fueling/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       └── useLifestyle.ts
│       │   │   │   ├── domain/
│       │   │   │   │   └── fuelNeedsPlanner.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   └── adapters/
│       │   │   │   │       └── lifestyleApiAdapter.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── CarbFuelRuleCard.tsx
│       │   │   │       │   ├── DailyFuelingRingCard.tsx
│       │   │   │       │   ├── FuelPersonalPlannerCard.tsx
│       │   │   │       │   ├── HabitsChecklistCard.tsx
│       │   │   │       │   ├── LifeBalancePolarCard.tsx
│       │   │   │       │   └── WeeklyLetterCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── LifestylePanel.tsx
│       │   │   ├── os-shell/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       ├── useOsTheme.ts
│       │   │   │   │       └── useWorkspaceWindows.ts
│       │   │   │   ├── domain/
│       │   │   │   │   ├── metricGlossary.ts
│       │   │   │   │   ├── modulePreviews.ts
│       │   │   │   │   └── siteRoutes.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── atoms/
│       │   │   │       │   ├── MetricInfoTooltip.tsx
│       │   │   │       │   ├── NavRailIcon.tsx
│       │   │   │       │   ├── ProConceptBadge.tsx
│       │   │   │       │   └── ThemeSwitcherPill.tsx
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── CinematicPreloader.tsx
│       │   │   │       │   ├── FrostedNavRail.tsx
│       │   │   │       │   ├── GlobalSiteTabs.tsx
│       │   │   │       │   ├── MobileBottomDock.tsx
│       │   │   │       │   ├── ModulePlaceholderCard.tsx
│       │   │   │       │   └── OsWorkspaceTabs.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── AthleteOsShell.tsx
│       │   │   │           ├── FloatingModuleWindow.tsx
│       │   │   │           ├── OsModuleRouter.tsx
│       │   │   │           └── QuickNavModal.tsx
│       │   │   ├── personalization/
│       │   │   │   ├── application/
│       │   │   │   │   └── PersonalizationContext.tsx
│       │   │   │   ├── domain/
│       │   │   │   │   ├── compressImageFile.ts
│       │   │   │   │   ├── personalizationPresets.ts
│       │   │   │   │   └── rpgAvatarPresets.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── atoms/
│       │   │   │       │   ├── AvatarSwatchRow.tsx
│       │   │   │       │   ├── GoalBackdropLayer.tsx
│       │   │   │       │   └── OpenStudioButton.tsx
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── AvatarCustomizerTab.tsx
│       │   │   │       │   └── BackdropCustomizerTab.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── PersonalizationStudioModal.tsx
│       │   │   ├── race-plan/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       └── useRacePlan.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   └── adapters/
│       │   │   │   │       └── racePlanApiAdapter.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── MacrocycleBlockTimeline.tsx
│       │   │   │       │   ├── TestedZonesCard.tsx
│       │   │   │       │   └── WeeklyColumnsGrid.tsx
│       │   │   │       └── organisms/
│       │   │   │           └── RacePlanPanel.tsx
│       │   │   ├── showcase/
│       │   │   │   ├── domain/
│       │   │   │   │   ├── biotwinPlaylist.ts
│       │   │   │   │   └── siteUrls.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── molecules/
│       │   │   │       │   └── PlaylistEpisodeNav.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── ShowcaseCaseStudy.tsx
│       │   │   │           └── ShowcasePlaylistSection.tsx
│       │   │   ├── twin/
│       │   │   │   ├── application/
│       │   │   │   │   └── hooks/
│       │   │   │   │       └── useUnifiedTwin.ts
│       │   │   │   ├── infrastructure/
│       │   │   │   │   └── adapters/
│       │   │   │   │       └── twinApiAdapter.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── atoms/
│       │   │   │       │   └── SourceBadge.tsx
│       │   │   │       ├── molecules/
│       │   │   │       │   └── ReadinessKpiStrip.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── BioTwinWorkspace.tsx
│       │   │   │           └── UnifiedFeedPanel.tsx
│       │   │   ├── workouts-led/
│       │   │   │   ├── domain/
│       │   │   │   │   └── loadMixCoach.ts
│       │   │   │   └── presentation/
│       │   │   │       ├── atoms/
│       │   │   │       │   └── LedMetricDisplay.tsx
│       │   │   │       ├── molecules/
│       │   │   │       │   ├── IntervalStepCircles.tsx
│       │   │   │       │   └── LoadMixDonutCard.tsx
│       │   │   │       └── organisms/
│       │   │   │           ├── TactileIntervalCard.tsx
│       │   │   │           └── WorkoutsOsPanel.tsx
│       │   │   └── xray-agents/
│       │   │       ├── domain/
│       │   │       │   ├── agentTrajectories.ts
│       │   │       │   └── domLayerScanner.ts
│       │   │       └── presentation/
│       │   │           ├── atoms/
│       │   │           │   ├── AgentCursorSprite.tsx
│       │   │           │   └── PixelRulersOverlay.tsx
│       │   │           ├── molecules/
│       │   │           │   ├── AgentControlDock.tsx
│       │   │           │   └── BoundingBoxOverlay.tsx
│       │   │           └── organisms/
│       │   │               └── AgentXRayOverlay.tsx
│       │   └── middleware.ts
│       ├── next-env.d.ts
│       ├── next.config.mjs
│       ├── package.json
│       ├── postcss.config.mjs
│       ├── tailwind.config.ts
│       ├── tsconfig.json
│       └── vercel.json
├── docs/
│   ├── design-system/
│   │   └── DESIGN_SYSTEM_RULES.md
│   ├── superpowers/
│   │   ├── plans/
│   │   │   ├── 2026-11-25-multi-app-connections-fusion.md
│   │   │   ├── 2026-12-19-biotwin-2week-continuous-master-plan.md
│   │   │   ├── DECISION_CHECKLIST.md
│   │   │   └── PROGRESS_TRACKER.md
│   │   └── specs/
│   │       ├── 2026-11-25-multi-app-connections-fusion-design.md
│   │       └── 2026-12-19-biotwin-athlete-os-v2-design.md
│   └── v3/
│       ├── AGENT_WORKLOG.md
│       ├── BIOTWIN_VALUE_PROPOSITION.md
│       ├── COMPETITIVE_CONVERSION_MATRIX.md
│       ├── PARENT_PORTFOLIO_BLUEPRINT.md
│       └── VERCEL_DEPLOY_GUIDE.md
├── packages/
│   └── shared-types/
│       ├── src/
│       │   ├── analytics/
│       │   │   ├── endurance-analytics.dto.ts
│       │   │   └── pmc.dto.ts
│       │   ├── auth/
│       │   │   └── auth.dto.ts
│       │   ├── biomarkers/
│       │   │   └── hrv.dto.ts
│       │   ├── brain/
│       │   │   └── athlete-brain.dto.ts
│       │   ├── connections/
│       │   │   ├── ingestion.dto.ts
│       │   │   └── provider.dto.ts
│       │   ├── fusion/
│       │   │   ├── conflict.dto.ts
│       │   │   └── fusion-strategy.dto.ts
│       │   ├── lifestyle/
│       │   │   └── lifestyle.dto.ts
│       │   ├── os/
│       │   │   ├── navigation.dto.ts
│       │   │   ├── personalization.dto.ts
│       │   │   └── theme.dto.ts
│       │   ├── race-plan/
│       │   │   └── race-plan.dto.ts
│       │   ├── training/
│       │   │   └── workout.dto.ts
│       │   ├── twin/
│       │   │   ├── anatomical-load.dto.ts
│       │   │   └── unified-twin.dto.ts
│       │   └── index.ts
│       └── package.json
├── scripts/
│   └── readme/
│       ├── buildStackMarkdown.mjs
│       ├── buildTreeMarkdown.mjs
│       ├── findEmptyDirs.mjs
│       ├── listFiles.mjs
│       ├── readGitInfo.mjs
│       ├── replaceSection.mjs
│       ├── scanDomainModels.mjs
│       ├── scanFastApiRoutes.mjs
│       ├── scanSharedTypes.mjs
│       ├── scanWebUi.mjs
│       └── sync.mjs
├── services/
│   └── physiological-engine/
│       ├── src/
│       │   ├── application/
│       │   │   ├── analytics/
│       │   │   │   └── get_endurance_analytics.py
│       │   │   ├── brain/
│       │   │   │   └── manage_athlete_brain.py
│       │   │   ├── connections/
│       │   │   │   ├── disconnect_provider.py
│       │   │   │   └── ingest_provider_data.py
│       │   │   ├── fusion/
│       │   │   │   ├── save_fusion_override.py
│       │   │   │   └── save_fusion_preferences.py
│       │   │   ├── lifestyle/
│       │   │   │   └── manage_lifestyle.py
│       │   │   ├── training_plan/
│       │   │   │   └── manage_race_plan.py
│       │   │   └── twin/
│       │   │       └── build_twin_snapshot.py
│       │   ├── domain/
│       │   │   ├── analytics/
│       │   │   │   ├── anatomical_load.py
│       │   │   │   ├── athlete_profile.py
│       │   │   │   ├── environmental_efficiency.py
│       │   │   │   ├── pmc_series.py
│       │   │   │   ├── race_predictor.py
│       │   │   │   └── workload_ratios.py
│       │   │   ├── brain/
│       │   │   │   ├── brain_graph_builder.py
│       │   │   │   └── brain_query_responder.py
│       │   │   ├── cardiovascular/
│       │   │   │   └── formulas/
│       │   │   │       └── banister_trimp.py
│       │   │   ├── connectors/
│       │   │   │   └── provider_catalog.py
│       │   │   ├── fusion/
│       │   │   │   ├── formulas/
│       │   │   │   │   ├── hrv_fusion.py
│       │   │   │   │   ├── twin_readiness_summary.py
│       │   │   │   │   ├── workout_clustering.py
│       │   │   │   │   └── workout_fusion.py
│       │   │   │   ├── models/
│       │   │   │   │   ├── raw_records.py
│       │   │   │   │   └── unified_records.py
│       │   │   │   └── ports/
│       │   │   │       └── biotwin_repository.py
│       │   │   ├── lifestyle/
│       │   │   │   ├── fueling_calculator.py
│       │   │   │   ├── habit_correlation.py
│       │   │   │   └── weekly_letter_generator.py
│       │   │   ├── performance_banister/
│       │   │   │   └── models/
│       │   │   │       └── impulse_response.py
│       │   │   └── training_plan/
│       │   │       └── periodization_builder.py
│       │   ├── infrastructure/
│       │   │   ├── connectors/
│       │   │   │   ├── http/
│       │   │   │   │   ├── live_api_fetcher.py
│       │   │   │   │   └── safe_url_fetcher.py
│       │   │   │   ├── normalizers/
│       │   │   │   │   ├── payload_normalizer.py
│       │   │   │   │   └── trimp_estimator.py
│       │   │   │   └── sample/
│       │   │   │       ├── demo_os_seeder.py
│       │   │   │       └── sample_datasets.py
│       │   │   └── persistence/
│       │   │       └── sqlite/
│       │   │           ├── brain_repository.py
│       │   │           ├── lifestyle_repository.py
│       │   │           ├── race_plan_repository.py
│       │   │           ├── schema.py
│       │   │           └── sqlite_biotwin_repository.py
│       │   └── interfaces/
│       │       └── api/
│       │           └── rest/
│       │               └── v1/
│       │                   ├── routers/
│       │                   │   ├── analytics_router.py
│       │                   │   ├── brain_router.py
│       │                   │   ├── lifestyle_router.py
│       │                   │   ├── race_plan_router.py
│       │                   │   └── twin_router.py
│       │                   ├── schemas/
│       │                   │   ├── analytics_schemas.py
│       │                   │   ├── brain_schemas.py
│       │                   │   ├── lifestyle_schemas.py
│       │                   │   ├── race_plan_schemas.py
│       │                   │   └── twin_requests.py
│       │                   └── main.py
│       ├── tests/
│       │   ├── architecture/
│       │   │   └── test_codebase_rules.py
│       │   ├── domain/
│       │   │   ├── test_anatomical_load.py
│       │   │   ├── test_endurance_analytics.py
│       │   │   └── test_fusion_engine.py
│       │   ├── infrastructure/
│       │   │   ├── test_payload_normalizer.py
│       │   │   └── test_sqlite_repository.py
│       │   └── interfaces/
│       │       ├── test_analytics_api.py
│       │       ├── test_brain_api.py
│       │       ├── test_lifestyle_api.py
│       │       ├── test_race_plan_api.py
│       │       └── test_twin_api.py
│       ├── pyproject.toml
│       └── uv.lock
├── skills/
│   ├── agentic-ux-critic/
│   │   └── SKILL.md
│   ├── auth-and-demo-architect/
│   │   └── SKILL.md
│   ├── competitive-ux-researcher/
│   │   └── SKILL.md
│   ├── conversion-landing-craft/
│   │   └── SKILL.md
│   ├── figma-design-system-enforcer/
│   │   └── SKILL.md
│   ├── portfolio-case-study-builder/
│   │   └── SKILL.md
│   └── vercel-monorepo-deployer/
│       └── SKILL.md
├── .antigravityrules
├── .env.example
├── .gitignore
├── AGENTS.md
├── CLAUDE.md
├── GEMINI.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
└── vercel.json
```
<!-- AUTO:TREE:END -->

---

## 🔍 Inventaire technique automatique

<!-- AUTO:INVENTORY:START -->
### Routes API (`services/physiological-engine`)
- `GET /api/v1/analytics/pro` → `get_analytics_pro()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/analytics_router.py`)
- `GET /api/v1/brain` → `get_brain()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/brain_router.py`)
- `POST /api/v1/brain/notes` → `post_brain_note()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/brain_router.py`)
- `POST /api/v1/brain/query` → `post_brain_query()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/brain_router.py`)
- `GET /api/v1/lifestyle` → `get_lifestyle()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/lifestyle_router.py`)
- `POST /api/v1/lifestyle/habits/toggle` → `post_toggle_habit()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/lifestyle_router.py`)
- `PUT /api/v1/lifestyle/hydration` → `put_hydration()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/lifestyle_router.py`)
- `GET /api/v1/race-plan` → `get_race_plan()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/race_plan_router.py`)
- `PUT /api/v1/race-plan/zones` → `put_race_plan_zones()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/race_plan_router.py`)
- `PATCH /api/v1/race-plan/sessions/{session_id}/steps` → `patch_session_step()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/race_plan_router.py`)
- `POST /api/v1/os/seed-demo` → `post_seed_demo()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/race_plan_router.py`)
- `GET /api/v1/twin/snapshot` → `get_twin_snapshot()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/twin_router.py`)
- `POST /api/v1/connections/{provider}/ingest` → `post_provider_ingest()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/twin_router.py`)
- `DELETE /api/v1/connections/{provider}` → `delete_provider_connection()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/twin_router.py`)
- `PUT /api/v1/fusion/preferences` → `put_fusion_preferences()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/twin_router.py`)
- `PUT /api/v1/fusion/overrides` → `put_fusion_override()` (`services/physiological-engine/src/interfaces/api/rest/v1/routers/twin_router.py`)
- `GET /health` → `health_check()` (`services/physiological-engine/src/interfaces/api/rest/v1/main.py`)
- `POST /api/v1/readiness` → `compute_readiness()` (`services/physiological-engine/src/interfaces/api/rest/v1/main.py`)

### Modèles & Couches Python (`services/physiological-engine`)
- module sans classe (`services/physiological-engine/src/application/analytics/get_endurance_analytics.py`)
- module sans classe (`services/physiological-engine/src/application/brain/manage_athlete_brain.py`)
- module sans classe (`services/physiological-engine/src/application/connections/disconnect_provider.py`)
- module sans classe (`services/physiological-engine/src/application/connections/ingest_provider_data.py`)
- module sans classe (`services/physiological-engine/src/application/fusion/save_fusion_override.py`)
- module sans classe (`services/physiological-engine/src/application/fusion/save_fusion_preferences.py`)
- module sans classe (`services/physiological-engine/src/application/lifestyle/manage_lifestyle.py`)
- module sans classe (`services/physiological-engine/src/application/training_plan/manage_race_plan.py`)
- module sans classe (`services/physiological-engine/src/application/twin/build_twin_snapshot.py`)
- module sans classe (`services/physiological-engine/src/domain/analytics/anatomical_load.py`)
- module sans classe (`services/physiological-engine/src/domain/analytics/athlete_profile.py`)
- module sans classe (`services/physiological-engine/src/domain/analytics/environmental_efficiency.py`)
- `PmcPoint` (`services/physiological-engine/src/domain/analytics/pmc_series.py`)
- `RacePredictionPoint` (`services/physiological-engine/src/domain/analytics/race_predictor.py`)
- `WorkloadRatioMetrics` (`services/physiological-engine/src/domain/analytics/workload_ratios.py`)
- module sans classe (`services/physiological-engine/src/domain/brain/brain_graph_builder.py`)
- module sans classe (`services/physiological-engine/src/domain/brain/brain_query_responder.py`)
- `BanisterTrimpCalculator` (`services/physiological-engine/src/domain/cardiovascular/formulas/banister_trimp.py`)
- `ProviderDescriptor` (`services/physiological-engine/src/domain/connectors/provider_catalog.py`)
- module sans classe (`services/physiological-engine/src/domain/fusion/formulas/hrv_fusion.py`)
- module sans classe (`services/physiological-engine/src/domain/fusion/formulas/twin_readiness_summary.py`)
- module sans classe (`services/physiological-engine/src/domain/fusion/formulas/workout_clustering.py`)
- module sans classe (`services/physiological-engine/src/domain/fusion/formulas/workout_fusion.py`)
- `RawWorkoutRecord`, `RawHrvRecord`, `FusionOverride` (`services/physiological-engine/src/domain/fusion/models/raw_records.py`)
- `OverlapConflict`, `UnifiedWorkout`, `UnifiedHrv`, `TwinSummary` (`services/physiological-engine/src/domain/fusion/models/unified_records.py`)
- `BioTwinRepository` (`services/physiological-engine/src/domain/fusion/ports/biotwin_repository.py`)
- module sans classe (`services/physiological-engine/src/domain/lifestyle/fueling_calculator.py`)
- module sans classe (`services/physiological-engine/src/domain/lifestyle/habit_correlation.py`)
- module sans classe (`services/physiological-engine/src/domain/lifestyle/weekly_letter_generator.py`)
- `BanisterImpulseModel` (`services/physiological-engine/src/domain/performance_banister/models/impulse_response.py`)
- module sans classe (`services/physiological-engine/src/domain/training_plan/periodization_builder.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/connectors/http/live_api_fetcher.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/connectors/http/safe_url_fetcher.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/connectors/normalizers/payload_normalizer.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/connectors/normalizers/trimp_estimator.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/connectors/sample/demo_os_seeder.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/connectors/sample/sample_datasets.py`)
- `BrainRepository` (`services/physiological-engine/src/infrastructure/persistence/sqlite/brain_repository.py`)
- `LifestyleRepository` (`services/physiological-engine/src/infrastructure/persistence/sqlite/lifestyle_repository.py`)
- `RacePlanRepository` (`services/physiological-engine/src/infrastructure/persistence/sqlite/race_plan_repository.py`)
- module sans classe (`services/physiological-engine/src/infrastructure/persistence/sqlite/schema.py`)
- `SqliteBioTwinRepository` (`services/physiological-engine/src/infrastructure/persistence/sqlite/sqlite_biotwin_repository.py`)

### Types partagés (`@biotwin/shared-types`)
- `RadarAxisDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `DewPointSampleDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `DewPointRegressionDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `WindRoseSectorDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `WeatherWindowDayDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `SleepNightDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `StressSampleDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `HealthBentoSummaryDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `CalendarHeatmapDayDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `DoseResponsePointDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `EnduranceAnalyticsDto` (*interface*, `packages/shared-types/src/analytics/endurance-analytics.dto.ts`)
- `PmcPointDto` (*interface*, `packages/shared-types/src/analytics/pmc.dto.ts`)
- `AcwrZone` (*type*, `packages/shared-types/src/analytics/pmc.dto.ts`)
- `WorkloadRatiosDto` (*interface*, `packages/shared-types/src/analytics/pmc.dto.ts`)
- `RacePredictionDto` (*interface*, `packages/shared-types/src/analytics/pmc.dto.ts`)
- `AuthMode` (*type*, `packages/shared-types/src/auth/auth.dto.ts`)
- `AthleteGoalType` (*type*, `packages/shared-types/src/auth/auth.dto.ts`)
- `AuthSessionDto` (*interface*, `packages/shared-types/src/auth/auth.dto.ts`)
- `AuthActionResponseDto` (*interface*, `packages/shared-types/src/auth/auth.dto.ts`)
- `HeartRateVariabilityReadingDto` (*interface*, `packages/shared-types/src/biomarkers/hrv.dto.ts`)
- `BrainNodeKind` (*type*, `packages/shared-types/src/brain/athlete-brain.dto.ts`)
- `BrainNodeDto` (*interface*, `packages/shared-types/src/brain/athlete-brain.dto.ts`)
- `BrainEdgeDto` (*interface*, `packages/shared-types/src/brain/athlete-brain.dto.ts`)
- `BrainNoteDto` (*interface*, `packages/shared-types/src/brain/athlete-brain.dto.ts`)
- `AthleteBrainDto` (*interface*, `packages/shared-types/src/brain/athlete-brain.dto.ts`)
- `BrainQueryResponseDto` (*interface*, `packages/shared-types/src/brain/athlete-brain.dto.ts`)
- `IngestConnectionRequestDto` (*interface*, `packages/shared-types/src/connections/ingestion.dto.ts`)
- `IngestionStatsDto` (*interface*, `packages/shared-types/src/connections/ingestion.dto.ts`)
- `ProviderId` (*type*, `packages/shared-types/src/connections/provider.dto.ts`)
- `DataCategory` (*type*, `packages/shared-types/src/connections/provider.dto.ts`)
- `IngestionMethod` (*type*, `packages/shared-types/src/connections/provider.dto.ts`)
- `ProviderDescriptorDto` (*interface*, `packages/shared-types/src/connections/provider.dto.ts`)
- `ProviderConnectionDto` (*interface*, `packages/shared-types/src/connections/provider.dto.ts`)
- `RawWorkoutCandidateDto` (*interface*, `packages/shared-types/src/fusion/conflict.dto.ts`)
- `RawHrvCandidateDto` (*interface*, `packages/shared-types/src/fusion/conflict.dto.ts`)
- `OverlapConflictDto` (*interface*, `packages/shared-types/src/fusion/conflict.dto.ts`)
- `FusionStrategy` (*type*, `packages/shared-types/src/fusion/fusion-strategy.dto.ts`)
- `FusionPreferencesDto` (*interface*, `packages/shared-types/src/fusion/fusion-strategy.dto.ts`)
- `UpdateFusionPreferencesDto` (*interface*, `packages/shared-types/src/fusion/fusion-strategy.dto.ts`)
- `SetFusionOverrideDto` (*interface*, `packages/shared-types/src/fusion/fusion-strategy.dto.ts`)
- `FuelingProtocolDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `DailyNutritionDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `HabitItemDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `LifeBalanceAxisDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `WeeklyLetterDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `LifestyleOverviewDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `ToggleHabitRequestDto` (*interface*, `packages/shared-types/src/lifestyle/lifestyle.dto.ts`)
- `OsModuleId` (*type*, `packages/shared-types/src/os/navigation.dto.ts`)
- `OsNavItemDto` (*interface*, `packages/shared-types/src/os/navigation.dto.ts`)
- `GoalBackdropId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarBuildId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarPaletteId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarBodyTypeId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarSkinToneId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarHairStyleId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarHairColorId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarOutfitId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarOutfitColorId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `AvatarPoseId` (*type*, `packages/shared-types/src/os/personalization.dto.ts`)
- `BioTwinPersonalizationDto` (*interface*, `packages/shared-types/src/os/personalization.dto.ts`)
- `BioTwinThemeId` (*type*, `packages/shared-types/src/os/theme.dto.ts`)
- `BioTwinThemeMetaDto` (*interface*, `packages/shared-types/src/os/theme.dto.ts`)
- `TestedZonesDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `MacrocyclePhaseDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `IntervalStepDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `PlannedSessionDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `RacePlanOverviewDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `UpdateTestedZonesRequestDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `DemoSeedResultDto` (*interface*, `packages/shared-types/src/race-plan/race-plan.dto.ts`)
- `SportType` (*type*, `packages/shared-types/src/training/workout.dto.ts`)
- `StructuredWorkoutDto` (*interface*, `packages/shared-types/src/training/workout.dto.ts`)
- `AnatomicalRegionId` (*type*, `packages/shared-types/src/twin/anatomical-load.dto.ts`)
- `AnatomicalRegionLoadDto` (*interface*, `packages/shared-types/src/twin/anatomical-load.dto.ts`)
- `AnatomicalLoadDto` (*interface*, `packages/shared-types/src/twin/anatomical-load.dto.ts`)
- `UnifiedWorkoutDto` (*interface*, `packages/shared-types/src/twin/unified-twin.dto.ts`)
- `UnifiedHrvDto` (*interface*, `packages/shared-types/src/twin/unified-twin.dto.ts`)
- `TwinSummaryKpisDto` (*interface*, `packages/shared-types/src/twin/unified-twin.dto.ts`)
- `UnifiedTwinSnapshotDto` (*interface*, `packages/shared-types/src/twin/unified-twin.dto.ts`)
- `MutationSnapshotResponseDto` (*interface*, `packages/shared-types/src/twin/unified-twin.dto.ts`)

### Interface Web (`apps/web`)
- `apps/web/src/app/app/page.tsx`
- `apps/web/src/app/login/page.tsx`
- `apps/web/src/app/onboarding/page.tsx`
- `apps/web/src/app/reset-password/page.tsx`
- `apps/web/src/app/showcase/page.tsx`
- `apps/web/src/app/signup/page.tsx`
- `apps/web/src/app/layout.tsx`
- `apps/web/src/app/opengraph-image.tsx`
- `apps/web/src/app/page.tsx`
- `apps/web/src/modules/analytics-pro/presentation/atoms/SvgChartGrid.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/AcwrMonotonyCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/AthleteRadarCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/BestTrainingWindowsTable.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/CalendarHeatmapCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/DewPointScatterCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/DoseResponseScatterCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/GoalLoadSimulatorCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/PmcTimelineCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/molecules/WindRoseCard.tsx`
- `apps/web/src/modules/analytics-pro/presentation/organisms/AnalyticsProPanel.tsx`
- `apps/web/src/modules/athlete-brain/presentation/molecules/BrainCoachPromptBar.tsx`
- `apps/web/src/modules/athlete-brain/presentation/molecules/BrainMemoryList.tsx`
- `apps/web/src/modules/athlete-brain/presentation/molecules/ForceGraphCanvas.tsx`
- `apps/web/src/modules/athlete-brain/presentation/organisms/AthleteBrainPanel.tsx`
- `apps/web/src/modules/auth/presentation/molecules/AuthFormCard.tsx`
- `apps/web/src/modules/auth/presentation/molecules/ResetPasswordCard.tsx`
- `apps/web/src/modules/auth/presentation/organisms/AuthSplitShell.tsx`
- `apps/web/src/modules/auth/presentation/organisms/OnboardingWizard.tsx`
- `apps/web/src/modules/biomarkers/presentation/components/hrv-analysis/atoms/HrvValueDisplay.tsx`
- `apps/web/src/modules/connections/presentation/molecules/ProviderCard.tsx`
- `apps/web/src/modules/connections/presentation/organisms/ConnectionModal.tsx`
- `apps/web/src/modules/connections/presentation/organisms/ConnectionsCatalogPanel.tsx`
- `apps/web/src/modules/digital-twin-3d/presentation/atoms/AnatomicalRegionPill.tsx`
- `apps/web/src/modules/digital-twin-3d/presentation/atoms/TwinLayerSelector.tsx`
- `apps/web/src/modules/digital-twin-3d/presentation/atoms/TwinZoomControls.tsx`
- `apps/web/src/modules/digital-twin-3d/presentation/molecules/HeroReadinessBanner.tsx`
- `apps/web/src/modules/digital-twin-3d/presentation/organisms/BioTwin3dCanvas.tsx`
- `apps/web/src/modules/digital-twin-3d/presentation/organisms/HomeCockpitPanel.tsx`
- `apps/web/src/modules/fusion/presentation/molecules/ConflictResolutionCard.tsx`
- `apps/web/src/modules/fusion/presentation/molecules/PriorityOrderCard.tsx`
- `apps/web/src/modules/fusion/presentation/organisms/FusionWorkshopPanel.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/AdaptationHeroCard.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/BodyBatteryGaugeCard.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/MorningReadinessBriefCard.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/RacePredictorCard.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/SleepDetailHypnogramCard.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/SleepSevenNightsCard.tsx`
- `apps/web/src/modules/health-bento/presentation/molecules/StressBubbleCard.tsx`
- `apps/web/src/modules/health-bento/presentation/organisms/HealthBentoPanel.tsx`
- `apps/web/src/modules/landing/presentation/molecules/EngineeringBanner.tsx`
- `apps/web/src/modules/landing/presentation/molecules/HeroInteractivePreview.tsx`
- `apps/web/src/modules/landing/presentation/molecules/LandingTopBar.tsx`
- `apps/web/src/modules/landing/presentation/molecules/ModulesShowcaseGrid.tsx`
- `apps/web/src/modules/landing/presentation/molecules/PricingValueSection.tsx`
- `apps/web/src/modules/landing/presentation/organisms/LandingCoverPage.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/molecules/CarbFuelRuleCard.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/molecules/DailyFuelingRingCard.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/molecules/FuelPersonalPlannerCard.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/molecules/HabitsChecklistCard.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/molecules/LifeBalancePolarCard.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/molecules/WeeklyLetterCard.tsx`
- `apps/web/src/modules/lifestyle-fueling/presentation/organisms/LifestylePanel.tsx`
- `apps/web/src/modules/os-shell/presentation/atoms/MetricInfoTooltip.tsx`
- `apps/web/src/modules/os-shell/presentation/atoms/NavRailIcon.tsx`
- `apps/web/src/modules/os-shell/presentation/atoms/ProConceptBadge.tsx`
- `apps/web/src/modules/os-shell/presentation/atoms/ThemeSwitcherPill.tsx`
- `apps/web/src/modules/os-shell/presentation/molecules/CinematicPreloader.tsx`
- `apps/web/src/modules/os-shell/presentation/molecules/FrostedNavRail.tsx`
- `apps/web/src/modules/os-shell/presentation/molecules/GlobalSiteTabs.tsx`
- `apps/web/src/modules/os-shell/presentation/molecules/MobileBottomDock.tsx`
- `apps/web/src/modules/os-shell/presentation/molecules/ModulePlaceholderCard.tsx`
- `apps/web/src/modules/os-shell/presentation/molecules/OsWorkspaceTabs.tsx`
- `apps/web/src/modules/os-shell/presentation/organisms/AthleteOsShell.tsx`
- `apps/web/src/modules/os-shell/presentation/organisms/FloatingModuleWindow.tsx`
- `apps/web/src/modules/os-shell/presentation/organisms/OsModuleRouter.tsx`
- `apps/web/src/modules/os-shell/presentation/organisms/QuickNavModal.tsx`
- `apps/web/src/modules/personalization/application/PersonalizationContext.tsx`
- `apps/web/src/modules/personalization/presentation/atoms/AvatarSwatchRow.tsx`
- `apps/web/src/modules/personalization/presentation/atoms/GoalBackdropLayer.tsx`
- `apps/web/src/modules/personalization/presentation/atoms/OpenStudioButton.tsx`
- `apps/web/src/modules/personalization/presentation/molecules/AvatarCustomizerTab.tsx`
- `apps/web/src/modules/personalization/presentation/molecules/BackdropCustomizerTab.tsx`
- `apps/web/src/modules/personalization/presentation/organisms/PersonalizationStudioModal.tsx`
- `apps/web/src/modules/race-plan/presentation/molecules/MacrocycleBlockTimeline.tsx`
- `apps/web/src/modules/race-plan/presentation/molecules/TestedZonesCard.tsx`
- `apps/web/src/modules/race-plan/presentation/molecules/WeeklyColumnsGrid.tsx`
- `apps/web/src/modules/race-plan/presentation/organisms/RacePlanPanel.tsx`
- `apps/web/src/modules/showcase/presentation/molecules/PlaylistEpisodeNav.tsx`
- `apps/web/src/modules/showcase/presentation/organisms/ShowcaseCaseStudy.tsx`
- `apps/web/src/modules/showcase/presentation/organisms/ShowcasePlaylistSection.tsx`
- `apps/web/src/modules/twin/presentation/atoms/SourceBadge.tsx`
- `apps/web/src/modules/twin/presentation/molecules/ReadinessKpiStrip.tsx`
- `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`
- `apps/web/src/modules/twin/presentation/organisms/UnifiedFeedPanel.tsx`
- `apps/web/src/modules/workouts-led/presentation/atoms/LedMetricDisplay.tsx`
- `apps/web/src/modules/workouts-led/presentation/molecules/IntervalStepCircles.tsx`
- `apps/web/src/modules/workouts-led/presentation/molecules/LoadMixDonutCard.tsx`
- `apps/web/src/modules/workouts-led/presentation/organisms/TactileIntervalCard.tsx`
- `apps/web/src/modules/workouts-led/presentation/organisms/WorkoutsOsPanel.tsx`
- `apps/web/src/modules/xray-agents/presentation/atoms/AgentCursorSprite.tsx`
- `apps/web/src/modules/xray-agents/presentation/atoms/PixelRulersOverlay.tsx`
- `apps/web/src/modules/xray-agents/presentation/molecules/AgentControlDock.tsx`
- `apps/web/src/modules/xray-agents/presentation/molecules/BoundingBoxOverlay.tsx`
- `apps/web/src/modules/xray-agents/presentation/organisms/AgentXRayOverlay.tsx`
<!-- AUTO:INVENTORY:END -->

---

## 🛠️ Stack technique & Commandes

<!-- AUTO:STACK:START -->
- **Environnement isolé** : BioTwin Monorepo Sandbox (ports exposés : `3000`, `8000`)
- **Frontend (`apps/web`)** : `@biotwin/shared-types@workspace:*`, `@types/three@^0.187.0`, `next@14.2.5`, `react@^18`, `react-dom@^18`, `three@^0.187.0`
- **Backend (`services/physiological-engine`)** : Python `>=3.12` — `fastapi>=0.115.0`, `uvicorn>=0.30.0`, `pydantic>=2.8.0`, `numpy>=1.26.0`, `scipy>=1.13.0`

### Commandes disponibles
- `pnpm dev:web` : `pnpm --filter web dev`
- `pnpm dev:engine` : `cd services/physiological-engine && uv run uvicorn src.interfaces.api.rest.v1.main:app --reload --host 0.0.0.0 --port 8000`
- `pnpm readme:sync` : `node scripts/readme/sync.mjs`
<!-- AUTO:STACK:END -->

> **Automatisation :** Les sections encadrées par `<!-- AUTO:* -->` sont régénérées automatiquement par `node scripts/readme/sync.mjs` (ou `pnpm readme:sync`) à chaque modification du dépôt afin que ce `README.md` reflète toujours l'état réel du code.

---

## 📝 Journal des modifications & Suivi détaillé

<!-- PROGRESS-LOG:START -->
- **2026-12-21** — Playlist BioTwin Interactive & Audit E2E Final (`v3.2.0`) : Ajout de la **Playlist BioTwin** en 4 chapitres interactifs sur `/showcase` (`#os`, `#twin3d`, `#xray` avec toggle live Ignitron X-Ray `#0D99FF`, `#letter` éditorial), déclaration `playlist` dans `portfolio-manifest.json`, extension de `test_codebase_rules.py`, intégration dans `maximelrnt/portfolio` et validation E2E navigateur complète (`0` erreur console / `0` 4xx-5xx).
- **2026-12-21** — Fix Vercel `NEXT_NO_VERSION` (monorepo `pnpm`) : Ajout de `apps/web/vercel.json` (`installCommand`/`buildCommand` via `cd ../..`, `outputDirectory: ".next"`, headers sécurité + CORS) et mise à jour de `docs/v3/VERCEL_DEPLOY_GUIDE.md` (`Root Directory = apps/web`).
- **2026-12-20** — Durcissement Vercel & Blueprint Portfolio (`PR #30`) : Headers sécurité & CORS cross-origin sur `/portfolio-manifest.json` et `/portfolio/*` dans `vercel.json`, helper `siteUrls.ts` (auto-détection `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` & validation `NEXT_PUBLIC_PORTFOLIO_URL`), CORS FastAPI piloté par `CORS_ORIGINS`, manifeste `v3.1.0` + 3e capture `sleep-hypnogram.png`, `/showcase` actualisé et `docs/v3/PARENT_PORTFOLIO_BLUEPRINT.md`.
- **2026-12-20** — Nettoyage global & README cohérent (`PR #29`) : Suppression des 7 fichiers morts du rendu fil de fer 2D (`twinBodySilhouette`, `twinGeometry`, `twinInternalAnatomy`, `twinLayerRenderers`, `twinOrganRenderer`, `twinProjection`, `twinRenderer`), allègement de `twinCamera.ts`, rapatriement de `.venv` à la racine, purge de 29 worktrees obsolètes (`~9,2 Go` libérés) + 29 branches locales fusionnées, et refonte du `README.md` reflétant exactement l'état actuel (`PR #1 → #29`).
- **2026-12-20** — Fuel Adaptatif & Données Perso (`PR #28`) : Ajout de `fuelNeedsPlanner.ts` et `FuelPersonalPlannerCard` (saisie manuelle poids, séance/durée, volume hebdo et phase `Base/Build/Peak/Affûtage` sauvegardée en `localStorage`) câblés en direct dans `LifestylePanel`.
- **2026-12-20** — Mix de Charge TRIMP Interactif (`PR #27`) : Ajout de `loadMixCoach.ts` et refonte de `LoadMixDonutCard` (5 plans proposés, volume & répartition éditables manuellement auto-équilibrés à 100%, note qualité `/100` et conseil coach en direct).
- **2026-12-20** — Fresque Heatmap 90j Compacte & Activités (`PR #26`) : Refonte de `CalendarHeatmapCard` en fresque horizontale `30×3` avec `heatmapActivityColors.ts` et bascule `Activité | Intensité`.
- **2026-12-20** — Popovers Explicatifs au Survol & au Clic (`PR #25`) : Refonte de `MetricInfoTooltip` (portail `fixed` anti-clipping, hover + clic/pin, cible & conseil) et création de `metricGlossary.ts` (13 métriques).
- **2026-12-20** — Codes Couleur Garmin (`PR #24`) : Ajout de `garminColorScales.ts` appliqué sur VO2max (`Supérieur` Violet + jauge 5 segments), FC repos et FC Seuil (`Z1–Z5`).
- **2026-12-20** — Détail Sommeil & Hypnogramme (`PR #23`) : Barres empilées 4 phases cliquables (`SleepSevenNightsCard`) + `SleepDetailHypnogramCard` et `sleepStagesBuilder.ts`.
- **2026-12-20** — Personnage 3D WebGL Three.js (`PR #22`) : Remplacement du fil de fer par un personnage humain 3D sculpté et articulé personnalisable façon jeu vidéo (`humanoidScene.ts`, `AvatarCustomizerTab.tsx`).
- **2026-12-20** — Studio de Personnalisation (`PR #21`) : `PersonalizationProvider`, `GoalBackdropLayer`, `PersonalizationStudioModal`, compression image JPEG `1280px`.
- **2026-12-20** — Format Mobile, Tablette & PC (`PR #20`) : Zéro overflow `390×844`/`768×1024`/`1440×900`, `MobileBottomDock` 5 colonnes, pinch-to-zoom 2 doigts sur le 3D, `viewportFit: 'cover'`.
- **2026-12-20** — Zoom 3D par partie du corps (`PR #19`) : `TwinZoomControls.tsx`, presets caméra & réticule de focus.
- **2026-12-20** — Navigation Onglets & Fenêtres (`PR #18`) : `GlobalSiteTabs`, `OsWorkspaceTabs`, `FloatingModuleWindow`, `QuickNavModal` (`Ctrl+K`) et rail latéral dépliable.
- **2026-12-20** — BioTwin Athlete OS v3 (`PR #10 → #17`) : 7 skills locaux, recherche concurrentielle, Hero `/`, Auth hybride & Onboarding, `MorningReadinessBrief` & `GoalLoadSimulator`, config Vercel & Fallback Démo, `/showcase` & `portfolio-manifest.json`, audit E2E & `VERCEL_DEPLOY_GUIDE.md`.
- **2026-12-20** — BioTwin Athlete OS v2 (`PR #2 → #9`) : 5 thèmes live, moteur endurance Python, Analytics Pro SVG, Race Plan 27 sem, LED Dot-Matrix, Fueling & Lettre hebdo, Athlete Brain, Ignitron X-Ray `#0D99FF` et Design System Rules Figma MCP.
- **2026-11-26** — Phase 1 (`PR #1`) : Hub multi-apps (8 sources), SQLite WAL, ingestion CSV/URL anti-SSRF/API et Atelier de Fusion.
- **2026-11-11** — Initialisation du monorepo (`biotwin-athlete-os`), automatisation `README.md` (`scripts/readme/sync.mjs`) et socle FastAPI / Next.js 14.
<!-- PROGRESS-LOG:END -->

### Derniers commits Git

<!-- AUTO:GITLOG:START -->
- `f0557ed` (2026-12-21) — feat(showcase): add interactive 4-episode Playlist BioTwin and v3.2.0 manifest
- `d894c96` (2026-12-21) — fix(vercel): add apps/web/vercel.json for pnpm monorepo Next.js detection
- `702146b` (2026-12-21) — feat: BioTwin Athlete OS v3.1 (initial public release)
<!-- AUTO:GITLOG:END -->
