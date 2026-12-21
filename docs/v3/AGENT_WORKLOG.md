# BioTwin Athlete OS v3 — Persistent Agent Worklog

> **Mémoire persistante :** Relire ce fichier au démarrage de chaque session v3 (`AGENTS.md` / `.antigravityrules` / `GEMINI.md`).

## Contexte Stratégique
- **Base technique :** BioTwin Athlete OS v2 (`main` @ `62f4c0d`) — **PR #1→#9** fusionnées (8 modules, 5 thèmes, Jumeau 3D anatomique 5 calques, LED Dot-Matrix, Ignitron X-Ray `#0D99FF`, `tabular-nums`, `32/32 pytest`) + **PR #10** fusionnée (7 skills locaux + `.agents/skills.json`).
- **Objectif global v3 :** Transformer l'app en **pièce maîtresse du futur portfolio Vercel**, combinant un effet "waouh" immédiat sans compte (Mode Démo 1 clic), une expérience produit digne des leaders (Strava, Garmin Connect+, Zwift, Apple Fitness+), une auth hybride propre et un déploiement serverless résilient.

## Table de Suivi des Jalons v3

| Jalon | PR GitHub | Branche | Statut | Skills mobilisés |
| :--- | :--- | :--- | :--- | :--- |
| Pré-vol Skills locaux | [PR #10](https://github.com/maximelrnt/bio_athlete/pull/10) | `chore/local-skills-v3` | `MERGED` | — |
| **Phase 1 — Recherche UX & Positionnement** | [PR #11](https://github.com/maximelrnt/bio_athlete/pull/11) | `docs/v3-phase1-competitive-ux` | `MERGED` | `competitive-ux-researcher`, `agentic-ux-critic` |
| **Phase 2 — Hero Cover Page** | [PR #12](https://github.com/maximelrnt/bio_athlete/pull/12) | `feat/v3-phase2-landing` | `MERGED` | `conversion-landing-craft`, `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Phase 3 — Auth Hybride & Onboarding** | [PR #13](https://github.com/maximelrnt/bio_athlete/pull/13) | `feat/v3-phase3-auth-demo` | `MERGED` | `auth-and-demo-architect`, `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Phase 4 — Itérations "Pay-Worthy"** | [PR #14](https://github.com/maximelrnt/bio_athlete/pull/14) | `feat/v3-phase4-payworthy-ux` | `MERGED` | `competitive-ux-researcher`, `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Phase 5A — Config Monorepo Vercel** | [PR #15](https://github.com/maximelrnt/bio_athlete/pull/15) | `feat/v3-phase5a-vercel-config` | `MERGED` | `vercel-monorepo-deployer`, `agentic-ux-critic` |
| **Phase 5B — Kit Portfolio `/showcase`** | [PR #16](https://github.com/maximelrnt/bio_athlete/pull/16) | `feat/v3-phase5b-portfolio-kit` | `MERGED` | `portfolio-case-study-builder`, `vercel-monorepo-deployer`, `agentic-ux-critic` |
| **Phase 6 — Audit, E2E & Livraison** | [PR #17](https://github.com/maximelrnt/bio_athlete/pull/17) | `test/v3-phase6-e2e-audit` | `MERGED` | `figma-design-system-enforcer`, `vercel-monorepo-deployer`, `agentic-ux-critic` |
| **Itération Navigation — Onglets & Fenêtres** | [PR #18](https://github.com/maximelrnt/bio_athlete/pull/18) | `feat/navigation-tabs-windows` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Itération Jumeau 3D — Zoom par Partie du Corps** | [PR #19](https://github.com/maximelrnt/bio_athlete/pull/19) | `feat/twin-3d-region-zoom` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Responsive Mobile & PC — Touch & Overflow Zero** | [PR #20](https://github.com/maximelrnt/bio_athlete/pull/20) | `fix/responsive-mobile-pc` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Studio de Personnalisation — Fond, Photo & Avatar 3D** | [PR #21](https://github.com/maximelrnt/bio_athlete/pull/21) | `feat/personalization-studio` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Personnage 3D WebGL Façon Jeu Vidéo (Three.js)** | [PR #22](https://github.com/maximelrnt/bio_athlete/pull/22) | `feat/rpg-3d-character` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Sommeil Pro — Phases & Hypnogramme Interactif** | [PR #23](https://github.com/maximelrnt/bio_athlete/pull/23) | `feat/sleep-stages-hypnogram` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Codes Couleur Garmin — VO2max & FC Cardiaque** | [PR #24](https://github.com/maximelrnt/bio_athlete/pull/24) | `feat/garmin-color-scales` | `MERGED` | `figma-design-system-enforcer` |
| **Popovers Explicatifs (Survol + Clic) — Glossaire** | [PR #25](https://github.com/maximelrnt/bio_athlete/pull/25) | `feat/metric-hover-popovers` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Heatmap Compacte — Fresque 30×3 & Activités** | [PR #26](https://github.com/maximelrnt/bio_athlete/pull/26) | `feat/compact-heatmap-activities` | `MERGED` | `figma-design-system-enforcer` |
| **Mix de Charge TRIMP — Coach & Note Qualité** | [PR #27](https://github.com/maximelrnt/bio_athlete/pull/27) | `feat/trimp-mix-coach` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Fuel Adaptatif — Données Perso & Prépa** | [PR #28](https://github.com/maximelrnt/bio_athlete/pull/28) | `feat/adaptive-fuel-planner` | `MERGED` | `figma-design-system-enforcer`, `agentic-ux-critic` |
| **Nettoyage Code Mort & Refonte README** | **PR #29** | `chore/cleanup-and-readme-v3` | `OPEN_REVIEW` | `figma-design-system-enforcer` |

---

## Journal — Phase 1 : Recherche Concurrentielle & Positionnement (`2026-12-20`)

### Passe 1 — Recherche factuelle & Hypothèses initiales
- **Skills chargés :** `skills/competitive-ux-researcher/SKILL.md`, `skills/agentic-ux-critic/SKILL.md`.
- **Constat marché (sources web 2025–2026 vérifiées) :**
  - **Strava** verrouille la charge d'entraînement (`Relative Effort`, `Fitness & Freshness`, historique > 30 j) derrière `$11.99/mois` (`$79.99/an`), ce qui frustre les sportifs multi-capteurs.
  - **Garmin Connect** laisse gratuitement ses métriques phares (`Body Battery`, `Training Readiness`, `Morning Report`, `HRV Status`, `VO2max`, `Garmin Coach`), et positionne **Connect+** (`$6.99/mois` / `€8.99/mois`) sur l'IA (*Active Intelligence*), la nutrition et les graphiques avancés.
  - **Zwift** n'a **aucun tier gratuit permanent** (`$19.99 / €19.99 / mois` ; *Zwift+* `$29.99 / €29.99 / mois`), compensé par une immersion temps réel forte et 14 jours d'essai.
  - **Apple Fitness+** (`$9.99/mois` / `$79.99/an`) capitalise sur la simplicité éditoriale, les anneaux d'activité et la *Burn Bar* avec zéro friction matérielle dans l'écosystème Apple.
- **Hypothèse produit BioTwin v3 :** Un sportif d'endurance paie (et un recruteur clique) lorsqu'il passe **d'un mur de chiffres bruts** à **une décision claire du jour en 3 secondes** — d'où la priorité donnée au *Morning Readiness Brief*, au *Simulateur d'Objectif / Projection de Charge*, au Mode Démo 1 clic et à une grille *Free vs Athlete Pro* transparente (sans enfermer la donnée brute de l'utilisateur).

### Passe 2 — Auto-critique & Alignement Stack (Avant clôture Phase 1)
- [x] **Clarté non-expert (`P1`) :** Vérifier que les termes `TRIMP`, `CTL/ATL/TSB`, `ACWR` et `Dew Point` sont systématiquement traduits en bénéfices concrets (*"Charge du jour"*, *"Forme / Fatigue / Fraîcheur"*, *"Risque de surcharge"*, *"Dérive chaleur"*) dans `BIOTWIN_VALUE_PROPOSITION.md` — intégré dans la section Messages & Phase 4 (tooltips obligatoires).
- [x] **Honnêteté tarifaire (`P0`) :** Préciser explicitement que le tarif `9 €/mois · 79 €/an` est un **positionnement conceptuel de démonstration portfolio** (aucun prélèvement ni checkout actif).
- [x] **Cohérence technique du roadmap (`P1`) :** Vérifier la numérotation GitHub — **PR #10** ayant été consommée par `chore/local-skills-v3`, les phases v3 correspondent désormais à **PR #11 → PR #17** (décalage documenté dans la table ci-dessus).
- [x] **Dette technique notée pour Phase 2/4 :** Lors du smoke check PR #9, le bouton `✦ Démo 70.3` mérite un diagnostic (`localhost:8000` vs `127.0.0.1:8000` / feedback toast immédiat) et le graphe `Athlete Brain` doit améliorer l'espacement anti-collision de ses libellés.

---

## Journal — Phase 2 : Hero Cover Page (`2026-12-20`)

### Passe 1 — Structure, Copywriting & Démo Above-the-Fold
- **Skills chargés :** `conversion-landing-craft`, `figma-design-system-enforcer`, `agentic-ux-critic`.
- Page de garde `/` créée (`LandingCoverPage.tsx`) tout en conservant le cockpit complet sur `/app`.
- Démo interactive live dès le premier écran : `BioTwin3dCanvas` lazy-loadé (`ssr: false`), sélecteur 5 calques (`Holo/Mesh/Muscle/Cardio/Neuro`), `ThemeSwitcherPill` (5 thèmes), toggle `Ignitron X-Ray #0D99FF` via `AgentXRayOverlay`.
- Double CTA net (*Explorer l'app (Mode Démo)* → `/app?demo=1` vs *Se connecter / Créer un compte* → `/login`), showcase interactif des 8 modules, tableau transparent `Free vs Athlete Pro (Concept)`, bandeau ingénierie vers `/showcase`.

### Passe 2 — Auto-critique & Corrections ciblées
- [x] **`P1` Débordement vertical Jumeau 3D sur `/` :** `BioTwin3dCanvas` imposait `h-[380px] sm:h-[440px]` dans un wrapper `h-[340px] sm:h-[380px]`. Corrigé via prop optionnelle `className` (`h-[320px] sm:h-[360px]` sur la Hero Cover Page).
- [x] **`P1` Deep-link des 8 cartes vitrine :** Ajout d'un `useEffect` SSR-safe dans `BioTwinWorkspace.tsx` lisant `?module=<OsModuleId>` pour ouvrir directement le module cliqué sur `/`.
- [x] **`P2` Contraste boutons & zones tactiles :** Tous les CTAs principaux respectent `min-h-[44px]`/`min-h-[48px]` et consomment uniquement des tokens CSS `--bt-*` (0 couleur codée en dur dans `modules/landing/`).

---

## Journal — Phase 3 : Auth Hybride & Onboarding 3 étapes (`2026-12-20`)

### Passe 1 — Architecture & Écrans
- **Skills chargés :** `auth-and-demo-architect`, `figma-design-system-enforcer`, `agentic-ux-critic`.
- DTOs partagés `packages/shared-types/src/auth/auth.dto.ts`.
- Adapter hybride `AUTH | DEMO` + cookies signés HMAC-SHA256 `HttpOnly` / `SameSite=Lax` / `Secure` (`serverSession.ts`) + routes `/api/auth/{session,login,signup,reset,demo,logout}` + `middleware.ts`.
- Écrans split-screen adaptés aux 5 thèmes : `/login`, `/signup`, `/reset-password`, `/onboarding` (3 étapes : objectif, thème live, source/démo) avec panneau visuel LED + Lettre + KPIs HRV et bouton **"Accès Invité / Démo Portfolio"** toujours visible.

### Passe 2 — Audit Sécurité & UX
- [x] **`P0` Open-redirect & énumération :** `sanitizeRedirectPath()` bloque les URL externes/`//` ; `/api/auth/reset` renvoie toujours un message neutre.
- [x] **`P0` Résilience Portfolio-First :** Sans `DATABASE_URL` ni `OAUTH_CLIENT_ID`, aucune erreur 500 : la session bascule proprement en mode `DEMO` local avec explication transparente.
- [x] **`P1` Ergonomie tactile :** Tous les inputs et CTAs respectent `min-h-[44px]`/`min-h-[46px]` et la validation client/serveur affiche les messages d'erreur clairs en français.

---

## Journal — Phase 4 : Itérations Produit "Pay-Worthy" (`2026-12-20`)

### Passe 1 — Implémentation des "Aha! Features" (Commit 1 `ab1aad0`)
- Ajout du **`MorningReadinessBriefCard`** (synthèse décisionnelle matinale inspirée de Garmin Morning Report en 3 s).
- Ajout du **`GoalLoadSimulatorCard`** (slider interactif `-20 % → +30 %`, projection temps réel `CTL`, `TSB`, `ACWR` et temps `70.3`, badge `✦ Pro Concept`).
- Ajout du composant **`MetricInfoTooltip`** sur `MorningReadinessBrief`, `GoalLoadSimulator`, `PmcTimelineCard` (`CTL/ATL/TSB`) et `AcwrMonotonyCard` (`ACWR`).

### Passe 2 — 5 Défauts UX / Architecture identifiés & corrigés (Commit 2)
1. [x] **`P0` Dépassement 120 lignes (`AuthFormCard.tsx`, 123 lignes) :** Condensé proprement à `~104` lignes pour repasser `test_all_source_files_respect_120_line_ceiling`.
2. [x] **`P1` Collision mobile `AgentControlDock` ↔ `MobileBottomDock` :** Décalage du dock X-Ray de `bottom-20` à `bottom-[88px] md:bottom-4`.
3. [x] **`P1` Proximité des libellés dans `Athlete Brain` (`forceSimulation.ts`) :** Répulsion augmentée (`2200 → 3400 / distSq`) et longueur de ressort élargie (`108 → 132 px`).
4. [x] **`P1` Échec silencieux du bouton `✦ Démo 70.3` (`BioTwinWorkspace.tsx`) :** Ajout d'un bloc `catch` affichant un message utilisateur clair quand le backend Python est hors-ligne.
5. [x] **`P2` Hauteur tactile insuffisante sur `MobileBottomDock` :** Ajout de `min-h-[44px] justify-center` sur chaque bouton mobile.

---

## Journal — Phase 5A : Config Monorepo Vercel & Fallback Démo (`2026-12-20`)
- [x] `vercel.json`, `apps/web/next.config.mjs` (`transpilePackages: ['@biotwin/shared-types']`), `.env.example`.
- [x] Moteur de secours démo déterministe (`modules/demo-fallback/`) intégré aux 5 adapters : **100 % des 8 modules fonctionnent sur Vercel même sans serveur Python actif**, avec `0` erreur console.
- [x] Lazy-loading `next/dynamic(..., { ssr: false })` sur `BioTwin3dCanvas` et `ForceGraphCanvas`.

---

## Journal — Phase 5B : Kit Portfolio `/showcase`, Manifest & OpenGraph (`2026-12-20`)
- [x] Route `/showcase` prête pour un recruteur/client avec démo interactive du Jumeau 3D, décisions d'architecture, 2 captures réelles (`public/portfolio/`) et lien configurable `NEXT_PUBLIC_PORTFOLIO_URL`.
- [x] `apps/web/public/portfolio-manifest.json` généré et valide (JSON structuré consommable par le portfolio parent Vercel).
- [x] Métadonnées SEO complètes (`layout.tsx`), `robots.ts`, `sitemap.ts` et image dynamique `opengraph-image.tsx` (`runtime = 'edge'`).

---

## Journal — Phase 6 : Audit Architectural Étendu, Guide Vercel & E2E (`2026-12-20`)

### Passe 1 — Renforcement Audit & Déplacement du Gradient LED
- [x] Déplacé le gradient terracotta LED codé en dur de `AuthSplitShell.tsx` vers `.bt-led-surface` dans `globals.css` (`118` lignes).
- [x] Étendu `test_codebase_rules.py` (`99` lignes) avec 2 nouveaux garde-fous : `test_v3_routes_and_portfolio_manifest_valid` (10 routes v3 + `vercel.json` + `.env.example` + intégrité manifest & captures) et `test_v3_modules_use_css_tokens_without_inline_hex_colors` (0 `#hex` inline dans `landing/`, `auth/`, `showcase/`).
- [x] Rédigé `docs/v3/VERCEL_DEPLOY_GUIDE.md` (procédure Vercel, matrice de continuité Python vs fallback démo, intégration `/portfolio-manifest.json`).

### Passe 2 — Vérification Finale E2E Live (sans Python) & Build
- [x] `34/34 pytest` (dont 6 tests d'architecture dans `test_codebase_rules.py`), `tsc --noEmit` (exit 0) et `next build` (18/18 pages + middleware) validés.
- [x] Audit E2E live **sans serveur Python actif** réussi sur `http://127.0.0.1:3000` : `/` → 5 thèmes (`GLASS/NIGHT/KINETIC/EDITORIAL/CALM`) → X-Ray `#0D99FF` → `/app?demo=1` (8 modules peuplés via fallback démo + slider `GoalLoadSimulator` dynamique) → `/login` → `/onboarding` (étapes 1→2→3) → `/showcase` (2 captures `604×377.5 px`) → `/portfolio-manifest.json` (`HTTP 200`). **0 erreur console · 0 réponse HTTP 4xx/5xx.**
- [x] Métrique `pytestPassed` synchronisée à `34` dans `portfolio-manifest.json` et `ShowcaseCaseStudy.tsx`.

---

## Journal — Navigation Onglets & Fenêtres (`2026-12-20`)

### Passe 1 — Implémentation Onglets Globaux, Onglets de Travail & Fenêtres Flottantes
- [x] Ajout de `GlobalSiteTabs` (`Accueil / App OS / Étude de cas / Onboarding / Connexion`) visible desktop & mobile sur `LandingTopBar` et `AthleteOsShell`.
- [x] Ajout de `OsWorkspaceTabs` (onglets dynamiques ouverts, fermeture `×`, pop-out `⧉`, bouton `+ Fenêtre Ctrl+K`), `useWorkspaceWindows` (sync URL `?module=`, raccourcis `Ctrl+K` / `Esc`, max 2 fenêtres), `FloatingModuleWindow` (Onglet `↗` / agrandir `□` / fermer `×`) et `QuickNavModal` (recherche modules + pages).
- [x] `FrostedNavRail` enrichi avec libellés courts visibles en mode compact et toggle dépliable (`» Menu` / `« Réduire`) affichant noms complets, sous-titres et bouton fenêtre `⧉`.
- [x] `MobileBottomDock` enrichi d'un bouton `Menu` ouvrant la palette `QuickNavModal`.

### Passe 2 — Corrections Visuelles Issues du Smoke Check Navigateur
- [x] **`P1` Débordement horizontal & découpe `⧉` dans le rail déplié :** Ajout de `min-w-0` sur le conteneur et le bouton flex, `overflow-x-hidden` sur `<nav>`, `shrink-0` sur l'icône et largeur élargie `228px → 244px` dans `FrostedNavRail.tsx`.
- [x] **`P2` Chevauchement bas de `FloatingModuleWindow` ↔ dock X-Ray :** Marge inférieure relevée à `md:bottom-16` (normal & agrandi) pour dégager proprement le dock `8 agents | X-Ray`.

---

## Journal — Jumeau 3D : Zoom Interactif par Partie du Corps (`2026-12-20`)

### Passe 1 — Caméra Lerp, Hit-Testing, Réticule & HUD Zoom
- [x] Création de `twinCamera.ts` (presets `Corps entier` `1.0×` + 6 régions : `Tête 3.1×`, `Cardio 2.4×`, `Épaules 2.1×`, `Tronc 2.4×`, `Quads 2.2×`, `Mollets 2.3×`, interpolation lerp fluide).
- [x] Mise à jour de `twinProjection.ts`, `twinLayerRenderers.ts`, `twinOrganRenderer.ts` et `twinRenderer.ts` (centrage sur la zone cible, mise à l'échelle FOV/lignes/organes, réticule circulaire pointillé pulsant, hit-testing `pickRegionAtPoint`).
- [x] Ajout de `TwinZoomControls.tsx` (`Entier..Mollets` + `− / zoom× / + / 1×`), zoom molette (`0.9×→3.8×`), rotation 2D yaw+pitch et synchro directe avec les cartes régionales du cockpit.

### Passe 2 — Vérification Navigateur & Polish
- [x] Audit live sur `/` et `/app?demo=1` (`1440×900`) : `Cardio 2.4×`, `Tête 3.1×`, `Quads 2.1×`, `+/−` et reset `1×` validés, **0 erreur console**, **0 HTTP 4xx/5xx**.
- [x] Ajout de `focusRequestNonce` pour que le clic sur une pilule déjà sélectionnée (ex. `Système Cardio`) zoome aussi immédiatement vers la zone.

---

## Journal — Responsive Mobile, Tablette & PC (`2026-12-20`)

### Passe 1 — Audit Réel `390×844` / `768×1024` / `1440×900`
- [x] Identifié 4 défauts majeurs sur mobile : overflow horizontal `+26 px` (`GlobalSiteTabs` dans l'en-tête `/app`), barre basse tronquant `Sync` & `Menu`, dock flottant `8 agents | X-Ray` masquant le contenu/fenêtres, cibles tactiles `< 34 px` et absence de pinch-to-zoom 3D tactile.
- [x] Identifié 1 défaut tablette : retour à la ligne sur 3 lignes du bouton `"Ouvrir Analytics Pro →"`.

### Passe 2 — Corrections & Re-vérification Live
- [x] `GlobalSiteTabs`, `AthleteOsShell`, `LandingTopBar` et `OsWorkspaceTabs` bornés (`min-w-0`, `overflow-x-clip`, scrollbars masquées).
- [x] `MobileBottomDock` refondu en grille native 5 colonnes (`OS | Santé | Pro | LED | ⊞ Menu` avec safe-area iOS/Android).
- [x] `AgentControlDock` masqué sur mobile (`hidden md:flex`, `z-40`) pour zéro collision avec les cartes ou fenêtres flottantes.
- [x] `BioTwin3dCanvas` équipé de `touchAction: 'none'` + **pinch-to-zoom 2 doigts** ; cibles tactiles agrandies (`ThemeSwitcherPill`, `TwinZoomControls`), `viewportFit: 'cover'` dans `layout.tsx`, `whitespace-nowrap` sur `HeroReadinessBanner`.
- [x] Re-vérifié sur `390×844`, `768×1024` et `1440×900` : **0 overflow horizontal, 0 erreur console, 0 HTTP 4xx/5xx**.

---

## Journal — Studio de Personnalisation (`2026-12-20`)

### Passe 1 — Fond d'écran / Photo perso & Morphing Avatar 3D
- [x] DTO partagé `packages/shared-types/src/os/personalization.dto.ts`, contexte global `PersonalizationProvider` persisté en `localStorage` et couche `GoalBackdropLayer`.
- [x] 6 ambiances par objectif (`Thème pur`, `Marathon`, `Triathlon 70.3`, `Trail`, `Récupération`, `Hybride`) + upload photo perso compressée en JPEG `1280px` + slider opacité.
- [x] Avatar 3D réellement modifiable (`twinProjection.ts`, `twinLayerRenderers.ts`, `twinRenderer.ts`, `BioTwin3dCanvas.tsx`) : morphologies (`Endurance / Athlétique / Puissance`), 5 palettes néon, rotation auto ON/OFF, pulsation cardiaque (`0.4×→1.8×`) et badge personnel.
- [x] Bouton `✦ Studio` intégré dans `LandingTopBar` et `AthleteOsShell`.

### Passe 2 — Vérification Live & Persistance
- [x] Testé sur `http://127.0.0.1:3003/app?demo=1` (`1440×900`) : `Triathlon 70.3` + `55%`, `Puissance`, `Émeraude`, badge `Maxime · Sub-5:00 70.3` — **persistance `localStorage` vérifiée après rechargement**, **0 erreur console**, **0 HTTP 4xx/5xx**.

---

## Journal — Personnage 3D Façon Jeu Vidéo (Three.js WebGL) (`2026-12-20`)

### Passe 1 — Moteur WebGL Three.js & Créateur RPG
- [x] Installation de `three` + `@types/three` et création du moteur procédural lissé (`humanoidMaterials.ts`, `humanoidTorsoAndHead.ts`, `humanoidLimbs.ts`, `humanoidAnatomyOverlay.ts`, `humanoidStudioSetup.ts`, `humanoidScene.ts`).
- [x] Créateur de personnage complet dans `✦ Studio → Avatar 3D` : Silhouette (`Homme/Femme/Neutre`), Posture (`Neutre/Athlète/Foulée`), Taille (`155–205 cm`), Masse musculaire (`75–135%`), 6 teints, 5 coiffures + 6 couleurs, 5 tenues + 6 couleurs, 5 énergies BioTwin, rotation auto et badge.

### Passe 2 — Corrections Issues du Smoke Check Visuel (`3004`)
- [x] **`P0` Erreur console wheel passive :** Listener `wheel` déplacé en natif `{ passive: false }` dans `BioTwin3dCanvas.tsx`.
- [x] **`P1` Direction épaules/hanches :** Inversion de l'angle `rotation.z` des bras (`-0.18 / +0.18`) et hanches (`-0.04 / +0.04`) pour supprimer tout clipping avec le short/torse.
- [x] **`P1` Sculpting lissé & finitions :** Mains arrondies + pouce, baskets galbées à semelle courbe, short arrondi, torse/pectoraux fondus, queue de cheval inclinée vers le bas, yeux translucides en mode X-Ray (`Cardio`/`Neuro`) et anneau scanner affiné (`opacity 0.52`, rayon `0.34`).

---

## Journal — Détail du Sommeil & Hypnogramme Classique (`2026-12-20`)

### Passe 1 — Modèle Ultradien & Barres Empilées
- [x] Création de `sleepStagesBuilder.ts` (calcul déterministe `Profond`, `Léger`, `Paradoxal (REM)`, `Éveillé`, efficacité, cycles 90 min, horaires coucher/lever) sans casser les DTOs existants.
- [x] Refonte de `SleepSevenNightsCard.tsx` en barres empilées 4 phases sélectionnables au clic + légende.
- [x] Création de `SleepDetailHypnogramCard.tsx` (hypnogramme SVG style Oura/Apple Watch + 4 cartes KPI avec durées `1h30`, `%`, cibles et bénéfices).

### Passe 2 — Vérification Live `Glass` & `Calm`
- [x] Audit sur `http://127.0.0.1:3005/app?demo=1&module=HEALTH` (`1440×900`) : passage `Dim` (4 cycles) ↔ `Mer` (5 cycles) fluide, contraste vérifié sur `Glass` et `Calm` clair, **0 erreur console**, **0 HTTP 4xx/5xx**.

---

## Journal — Codes Couleur Garmin (VO2max & FC Cardiaque) (`2026-12-20`)
- [x] Ajout de `garminColorScales.ts` (VO2max 5 zones : Rouge `Faible` → Orange `Moyen` → Vert `Bon` → Bleu `Excellent` → Violet `Supérieur` ; FC repos : Bleu `Athlète` → Vert `Bonne` → Orange `Normale` → Rouge `Élevée` ; Zones FC Z1–Z5 Garmin).
- [x] Appliqué sur `AdaptationHeroCard` (VO2max + mini jauge 5 segments + FC repos), `MorningReadinessBriefCard`, `ReadinessKpiStrip`, `HomeCockpitPanel`, `HeroInteractivePreview` et `TestedZonesCard` (badge zone FC seuil live).

---

## Journal — Popovers Explicatifs au Survol & au Clic (`2026-12-20`)
- [x] Refonte de `MetricInfoTooltip.tsx` en **petite fenêtre flottante via portail `document.body`** déclenchée au **survol souris** ET **épinglable au clic/tap**, auto-positionnée dans le viewport (zéro découpe `overflow-hidden`), fermeture `Esc` / clic extérieur, avec **explication + cible + conseil**.
- [x] Création de `metricGlossary.ts` (13 définitions claires : `Monotonie`, `Contrainte / Strain`, `ACWR`, `Dose-Response`, `Point de rosée`, `Radar 6 axes`, `VO2max`, `Âge physio`, `FC repos`, `Body Battery`, `VFC rMSSD`, `Readiness Banister`, `TRIMP`).
- [x] Câblé sur `AcwrMonotonyCard`, `DoseResponseScatterCard`, `DewPointScatterCard`, `AthleteRadarCard`, `AdaptationHeroCard`, `BodyBatteryGaugeCard` et `ReadinessKpiStrip`.

---

## Journal — Fresque Heatmap Compacte & Couleurs par Activité (`2026-12-20`)
- [x] Création de `heatmapActivityColors.ts` (code couleur par activité : `Course` Orange, `Vélo` Bleu, `Natation` Turquoise, `Renfo / Multi` Violet, `Repos` Gris discret, croisé avec `doseResponse`).
- [x] Refonte de `CalendarHeatmapCard.tsx` en **fresque horizontale compacte `30 × 3`** (`gap-1`, hauteur divisée par ~2.5) avec bascule **`Activité | Intensité`** conservant l'échelle **`Repos → Intense`**.

---

## Journal — Mix de Charge TRIMP Interactif & Note Qualité (`2026-12-20`)
- [x] Création de `loadMixCoach.ts` : 5 plans/objectifs proposés (`70.3`, `Marathon`, `10 km`, `Trail`, `Hybride`), rééquilibrage automatique à `100 %` (`rebalanceMix`) et moteur de notation temps réel `evaluateLoadMix` (`/100`, grade `OPTIMAL/SOLIDE/AJUSTER/RISQUE` et conseil ciblé).
- [x] Refonte de `LoadMixDonutCard.tsx` : sélecteur d'objectif, donut dynamique aligné sur les couleurs sport de la heatmap, slider volume (`200→950 TRIMP`), 4 sliders manuels par sport, bouton `↺ Plan proposé` et carte **Note qualité**.

---

## Journal — Fuel Adaptatif & Saisie Manuelle (`2026-12-20`)
- [x] Création de `fuelNeedsPlanner.ts` : calcul réel des besoins (`glucides/j`, `protéines/j`, `lipides/j`, `kcal/j`, `kcal/sem`, `verres d'eau`, `30→90 g/h` dual-source 2:1 `>= 90 min` & sodium) selon poids, séance du jour + durée, volume hebdo et phase de prépa (`Base/Build/Peak/Affûtage`).
- [x] Création de `FuelPersonalPlannerCard.tsx` (mode manuel local sauvegardé en `localStorage`) et câblage en direct dans `LifestylePanel.tsx` mettant à jour `DailyFuelingRingCard`, `CarbFuelRuleCard` et `HabitsChecklistCard`.

---

## Journal — Nettoyage Code Mort, Worktrees & Refonte README (`2026-12-20`)
- [x] Supprimé les 7 fichiers obsolètes du rendu fil de fer 2D (`twinBodySilhouette`, `twinGeometry`, `twinInternalAnatomy`, `twinLayerRenderers`, `twinOrganRenderer`, `twinProjection`, `twinRenderer`).
- [x] Allégé `twinCamera.ts` à `REGION_ZOOM_SHORTCUTS` (seul export utilisé par `TwinZoomControls.tsx`).
- [x] Rapatrié `services/physiological-engine/.venv` à la racine et purgé 29 worktrees obsolètes (`~9,2 Go` libérés) + 29 branches locales fusionnées.
- [x] Réécrit `README.md` pour présenter fidèlement l'état actuel du projet (`PR #1 → #29`), en conservant tous les blocs `<!-- AUTO:* -->` pilotés par `scripts/readme/sync.mjs`.


## PR #30 — Préparation Vercel Production & Blueprint Portfolio Séparé (`feat/vercel-portfolio-ready` · `OPEN_REVIEW`)
- **Décision architecturale :** Déployer `bio_athlete` en projet Vercel indépendant (`https://<biotwin>.vercel.app`), puis créer un **nouveau projet séparé** (`maximelrnt-portfolio`) consommant `/portfolio-manifest.json` en cross-origin.
- **Hardening Vercel :**
  - `vercel.json` : ajout des headers sécurité (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) + CORS (`Access-Control-Allow-Origin: *`) & `Cache-Control` sur `/portfolio-manifest.json` et `/portfolio/*`.
  - `apps/web/src/modules/showcase/domain/siteUrls.ts` : `getSiteUrl()` auto-détecte `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` (utilisé par `layout.tsx` & `sitemap.ts`) et `getSafePortfolioUrl()` valide strictement `http://`/`https://` (utilisé par `LandingTopBar.tsx` & `ShowcaseCaseStudy.tsx`).
  - `services/physiological-engine/src/interfaces/api/rest/v1/main.py` : CORS piloté par `CORS_ORIGINS` (suppression du wildcard `*` + `allow_credentials=True`).
  - `test_codebase_rules.py` : garde-fous automatisés ajoutés pour `vercel.json` (CORS manifeste) et `main.py` (zéro wildcard CORS).
- **Portfolio Kit :**
  - `apps/web/public/portfolio-manifest.json` mis à jour (`v3.1.0`, Three.js WebGL, Sommeil ultradien, Garmin colors, 13 tooltips, Heatmap 30×3, Coach TRIMP, Fuel adaptatif) + 3e capture `sleep-hypnogram.png`.
  - `ShowcaseCaseStudy.tsx` actualisé (grille 3 colonnes, lien retour portfolio sécurisé, copywriting à jour).
  - `docs/v3/VERCEL_DEPLOY_GUIDE.md` enrichi & `docs/v3/PARENT_PORTFOLIO_BLUEPRINT.md` créé (loader TS prêt à copier).
- **Auto-critique UX (2 passes) :**
  - Passe 1 : `twin-cardio-kinetic.png` + `xray-home.png` + `sleep-hypnogram.png` forment une galerie cohérente 3 colonnes `16:10` sur desktop et empilée proprement sur mobile.
  - Passe 2 : validation `https://`/`http://` sur `NEXT_PUBLIC_PORTFOLIO_URL` + `rel="noopener noreferrer"`, zéro couleur hex codée en dur dans `showcase`/`landing`.


## PR #15–#16 (Complément `/goal`) — Playlist BioTwin Interactive & Audit E2E Final (`v3.2.0`)
- **Objectif :** Compléter la dernière exigence manquante de la Phase v3 : la **Playlist BioTwin** (4 épisodes interactifs) sur `/showcase`, sa déclaration dans `apps/web/public/portfolio-manifest.json` et son rendu dans le projet `maximelrnt/portfolio`.
- **Fichiers livrés :**
  - `apps/web/src/modules/showcase/domain/biotwinPlaylist.ts` (4 épisodes : `01 · BioTwin OS`, `02 · Le Jumeau 3D & la Science Endurance` `#twin3d`, `03 · Mode Ignitron X-Ray (#0D99FF)` `#xray`, `04 · « Ta Semaine, en Une Lettre »` `#letter`).
  - `apps/web/src/modules/showcase/presentation/molecules/PlaylistEpisodeNav.tsx` (navigation sticky 4 épisodes, cibles tactiles `>= 44 px`).
  - `apps/web/src/modules/showcase/presentation/organisms/ShowcasePlaylistSection.tsx` (4 chapitres interactifs + toggle live `biotwin:toggle-xray` pour `#0D99FF`).
  - `apps/web/src/modules/xray-agents/presentation/organisms/AgentXRayOverlay.tsx` (écouteur `biotwin:toggle-xray`).
  - `apps/web/public/portfolio-manifest.json` (`v3.2.0` + tableau `playlist` 4 épisodes).
  - `services/physiological-engine/tests/architecture/test_codebase_rules.py` (assertions `playlist` 4 épisodes + ancres `#os/#twin3d/#xray/#letter`).
  - Dépôt frère `maximelrnt/portfolio` : `PlaylistEpisodesStrip.tsx` + hydratation `manifest.playlist` sur `/projects/[id]`.
- **Auto-critique UX (2 passes `agentic-ux-critic`) :**
  - **Passe 1 (diagnostic) :** `ShowcasePlaylistSection.tsx` dépassait de 4 lignes le plafond architectural (`124` lignes) détecté par `test_all_source_files_respect_120_line_ceiling` ; les ancres avaient besoin de `scroll-mt-36` pour ne pas être masquées par les 2 barres sticky.
  - **Passe 2 (corrections vérifiées) :** `ShowcasePlaylistSection.tsx` raccourci à `106` lignes, `scroll-mt-36` présent sur les 4 sections, `34/34 pytest` verts, `tsc --noEmit` exit `0`, `next build` `18/18` pages, E2E navigateur complet validé (`/` → 5 thèmes → `/app?demo=1` 8 modules → `/login` → `/showcase` 4 épisodes + `X-Ray ON` `8 agents | 14 layers` → Portfolio `/projects/biotwin-athlete-os`), **0 erreur console**, **0 HTTP 4xx/5xx**.
