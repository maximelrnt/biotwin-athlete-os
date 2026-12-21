# Checklist de Cadrage & Validation Utilisateur — BioTwin Athlete OS v2

> **Mode d'emploi :** J'ai pré-coché `[x]` les choix recommandés (ceux qui donnent le meilleur rendu visuel & technique par rapport aux 5 vidéos tout en restant 100 % fluides pour un modèle léger en tokens).  
> Tu peux modifier directement les cases dans ce fichier **ou** simplement me répondre dans le chat les numéros que tu veux changer (ou dire **"Go avec les choix pré-cochés"**).

---

## 1. Identité Visuelle & Thèmes (Inspiré des Reels #1, #2, #3, #4)
- [x] **Q1.1 — Système Multi-Thèmes en direct (5 thèmes)** : Intégrer le sélecteur en haut à droite (`Glass` par défaut avec flou alpin translucide, `Night` télémétrie pro, `Kinetic` lueur terracotta/orange & chiffres LED, `Editorial` prune/ivoire serif, `Calm` mode clair minimaliste suisse).
- [ ] *Alternative Q1.1* : Se concentrer sur 2 thèmes uniquement (`Glass` sombre + `Calm` clair) pour réduire le CSS.
- [x] **Q1.2 — Langue de l'interface** : **Français intégral** avec terminologie scientifique précise (*Readiness, VFC rMSSD, CTL/ATL/TSB, ACWR, Seuil, Allure*) — cohérent avec le reste du repo et le Reel #4.
- [ ] *Alternative Q1.2* : Anglais intégral (style Reel #1 `@krudd.jr` *"Recovery is on track"*), ou sélecteur bilingue `FR / EN`.

## 2. Le "Wow Factor" 3D & Multi-Agents (Inspiré des Reels #3 & #5)
- [x] **Q2.1 — Jumeau Numérique 3D Interactif (Reel #3 `@_fojciko`)** : Silhouette anatomique 3D en nuage de points & wireframe bioluminescent sur l'écran d'accueil, qui **pulse au rythme exact de la FC de repos**, réagit au passage de la souris (dispersion chromatique RGB) et colore les zones musculaires selon la fatigue sportive calculée par Python.
- [ ] *Alternative Q2.1* : Remplacer le corps humain 3D par une sphère/cœur abstrait 3D en particules.
- [x] **Q2.2 — Mode Signature "X-Ray / Multi-Agents" (Reel #5 `ignitrondev.space`)** : Dock flottant en bas permettant d'activer la vue architecte : règles en pixels, boîtes Figma bleues `#0D99FF` (`W × H` + badge DDD `atom/molecule/organism`) et **8 curseurs d'agents autonomes animés** (`Garmin Sync`, `Oura HRV`, `Banister Solver`, `ACWR Guard`...) qui inspectent et assemblent l'interface en direct (`Tour / 1x / 2x`).
- [ ] *Alternative Q2.2* : Désactiver le mode X-Ray multi-agents et garder uniquement l'application sportive pure.
- [x] **Q2.3 — Preloader Cinématique (Reel #3)** : Écran d'initialisation minimaliste noir/néon ultra-rapide (`< 1s`, affiché une seule fois par session + bouton passer) au lancement.

## 3. Profondeur Sportive, Habitudes & IA (Inspiré des Reels #1, #2, #4)
- [x] **Q3.1 — Profil Sportif de Démo Pré-chargé (1-Click Portfolio Ready)** : Pré-remplir au premier lancement un profil **Triathlon 70.3 / Ironman & Course à pied** sur 42 jours (avec chevauchements Garmin + Strava + Oura, bloc de 27 semaines *"Sub-5:00 · Semaine 7"*, séance fractionné `6 × 1000 m · 4'05/km` en affichage LED Dot-Matrix, météo 7 jours, nutrition et habitudes) pour que **tous les graphiques soient spectaculaires dès l'ouverture**, tout en restant 100 % modifiables avec tes propres CSV/liens.
- [ ] *Alternative Q3.1* : Démarrer sur une base 100 % vide tant qu'aucune app n'est connectée.
- [x] **Q3.2 — Module Nutrition & Habitudes + "Ta Semaine, en Une Lettre" (Reels #1 & #2)** : Combiner l'anneau calorique/protéines, la règle glucidique intra-effort (`60 → 90 g/h`), les habitudes quotidiennes (`Hydratation 0/8`, `Magnésium`, `Mobilité`) corrélées à la VFC du lendemain, et la **lettre hebdomadaire narrative personnalisée** générée par le moteur Python (sans dépendre d'une clé API payante).
- [x] **Q3.3 — Module `Brain` (Graphe de Connaissances — Reel #1)** : Graphe interactif Force-Directed reliant tes notes, séances clés, alertes VFC et habitudes + barre de requêtes physiologiques locale (avec connecteur optionnel vers une clé API LLM si tu veux brancher Gemini/Claude plus tard).

## 4. Protocole d'Exécution Continue sur 2 Semaines (Autonomie & Modèle Économe)
- [x] **Q4.1 — Gestion des Pull Requests pendant le run autonome ("tu travailles tant que ce n'est pas fini")** :
  - Chaque Sprint (Jours 1–2, 3–4, ..., 13–14) est développé dans un **worktree isolé** (`feat/s01-...` → `feat/s07-...`), poussé sur GitHub avec ouverture/mise à jour de PR propre, **et chaque Sprint suivant repart de la branche du Sprint précédent (Stacked PRs)**. Ainsi, l'agent **ne se bloque jamais** en attendant une validation humaine intermédiaire et livre les 14 jours d'un trait sans toucher directement à `main` !
- [ ] *Alternative Q4.1* : Autoriser l'agent à merger lui-même chaque PR sur `main` via `gh pr merge --squash` dès que `pytest` + `tsc` + `next build` sont à 100 % verts.
- [x] **Q4.2 — Validation finale par le navigateur intégré** : À la fin de chaque Sprint pair (J2, J4, J6, J8, J10, J12, J14), lancer brièvement FastAPI + Next.js, vérifier visuellement le rendu et l'absence d'erreur console, capturer une preuve, puis éteindre proprement les serveurs avant d'enchaîner le Sprint suivant.
