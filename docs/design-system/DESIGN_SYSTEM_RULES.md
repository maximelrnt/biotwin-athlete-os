# BioTwin Athlete OS v2 — Design System Rules (Figma MCP & Vercel Portfolio)

> **Source de vérité technique :** Monorepo `bio_athlete` (`main`).  
> Ce document formalise l'architecture visuelle, les 5 thèmes sémantiques, la typographie (`tabular-nums`), le layout/rail frosted, les graphiques SVG natifs, le **Jumeau Numérique 3D anatomique multi-couches**, l'overlay `Ignitron X-Ray` (`#0D99FF`) et la structure de la future vitrine portfolio Vercel.

## 1. Frameworks & Architecture
- **Monorepo** : `pnpm` workspaces (`apps/web`, `packages/shared-types`, `services/physiological-engine`).
- **Frontend** : Next.js `14.2.5` (App Router), React `18`, TypeScript `5` (`strict`), Tailwind CSS `3` + CSS Custom Properties (`[data-theme]`).
- **Backend** : Python `>=3.12`, FastAPI, Pydantic v2, NumPy, SciPy, SQLite3 (`WAL`).
- **Data-Viz & 3D** : Zéro librairie tierce — SVG natif responsive + HTML5 `<canvas>` 2D/3D (SSR-safe).
- **Couches** : `domain/` → `infrastructure/adapters/` → `application/hooks/` → `presentation/{atoms,molecules,organisms}/`.

## 2. Multi-Thèmes (5 Collections / Modes Figma)
Tokens définis dans `apps/web/src/app/globals.css` (`[data-theme="..."]`) et typés dans `packages/shared-types/src/os/theme.dto.ts` :
- **`GLASS` (défaut)** : surfaces translucides frosted (`backdrop-filter: blur(18px)`), bordure `1px` lumineuse cyan (`--bt-accent: #38bdf8`).
- **`NIGHT`** : fond `#050508` anti-fatigue oculaire, accents violet/cyan (`#a78bfa` / `#22d3ee`).
- **`KINETIC`** : contrastes dynamiques chauds terracotta/teal (`#f97316` / `#2dd4bf`) pour séances et intervalles.
- **`EDITORIAL`** : ambiance magazine sobre (`#d4a373` / `#8ab17d`) pour `"Ta Semaine, en Une Lettre"`.
- **`CALM`** : unique mode clair (`#eef4f8`), apaisant et désaturé pour la VFC, le sommeil et le bilan polaire.
- Token d'inspection réservé : **`--bt-xray: #0d99ff;`**.

## 3. Typographie & Données Chiffrées
Polices Google chargées dans `apps/web/src/app/layout.tsx` :
- `--font-sans` : `Plus Jakarta Sans` (UI, structure, navigation).
- `.font-serif-editorial` (`--font-serif`) : `Instrument Serif` (titres éditoriaux, hero d'accueil, lettre hebdomadaire).
- `.font-mono-tech` (`--font-mono`) : `JetBrains Mono` + **`font-variant-numeric: tabular-nums;`** obligatoire pour toute métrique physiologique (VFC `rMSSD`, FC repos, `TRIMP`, `CTL/ATL/TSB`, `ACWR`, allures `4'12/km`, compteurs `1..6`, dosages `30→90 g/h`).
- **LED Dot-Matrix** : trame `radial-gradient(5px 5px)` + halo terracotta sur `LedMetricDisplay.tsx`.

## 4. Layout, Navigation & Icônes
- **Grille 4px / 8px** : conteneur `max-w-[1480px]`, cartes Bento `rounded-3xl`, sous-cartes `rounded-2xl`, contrôles `rounded-full`.
- **Rail frosted desktop** : `w-[74px] sticky top-4 rounded-3xl` (`FrostedNavRail.tsx`) pour les 8 modules `OsModuleId` (`HOME`, `HEALTH`, `ANALYTICS`, `WORKOUTS`, `RACE_PLAN`, `FUELING_HABITS`, `BRAIN`, `CONNECTIONS_FUSION`).
- **Dock mobile** : `fixed bottom-3` avec zones tactiles minimales `min-w-[44px]` (`MobileBottomDock.tsx`).
- **Icônes** : SVG inline `24×24`, `strokeWidth: 1.8`, centralisées dans `NavRailIcon.tsx` (`var(--bt-accent)` actif).

## 5. Jumeau Numérique 3D Anatomique Multi-Couches (`digital-twin-3d/`)
Silhouette humaine sculptée (proportions tête/cou/thorax/taille/bassin/membres galbés) avec **5 calques commutables** :
1. **`HOLOGRAM` (`Holo`)** : enveloppe translucide cyan-bleue à contour Fresnel + grille fine + cœur battant.
2. **`WIREFRAME` (`Mesh`)** : maillage filaire anatomique dense haute précision.
3. **`MUSCULAR` (`Muscle`)** : stries et groupes musculaires colorés par fatigue réelle (`<0.38` émeraude, `0.38–0.72` ambre, `>0.72` corail).
4. **`VASCULAR` (`Cardio`)** : réseau artériel/veineux ramifié + cœur battant (`restingHrBpm / 60` Hz) + poumons translucides.
5. **`NEURAL` (`Neuro`)** : cerveau/SNC lumineux (corrélé VFC), colonne vertébrale, côtes, bassin et articulations genoux.
- **Interaction** : rotation libre par glisser-déposer, clic régional, dispersion chromatique RGB au survol du curseur.

## 6. Overlay `"Ignitron X-Ray"` & Contraintes d'Audit
- Couleur imposée **`#0D99FF`** (`--bt-xray`) pour bounding boxes, badges `W×H` et règles `px`.
- 8 agents nommés (`ShellAgent`, `BioAgent`, `ScienceAgent`, `TwinAgent`, `CoachAgent`, `LedAgent`, `HabitAgent`, `BrainAgent`).
- Attributs requis sur les composants majeurs : `data-bt-layer="<Nom>"` et `data-bt-agent="<Agent>"`.
- Vérifications automatisées dans `services/physiological-engine/tests/architecture/test_codebase_rules.py` : `<= 120` lignes/fichier, `0 any`, `0 fetch()` dans `presentation/`, présence des 5 thèmes + `--bt-xray` + `tabular-nums`.

## 7. Compatibilité Portfolio Vercel
La future route `/portfolio` réutilisera directement les tokens `--bt-*`, le switcher des 5 thèmes, la grille de 8 cartes issue de `modulePreviews.ts`, le Jumeau 3D multi-couches et l'overlay `Ignitron X-Ray`.
