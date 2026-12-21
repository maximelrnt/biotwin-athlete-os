export interface PlaylistEpisode {
  id: 'os' | 'twin3d' | 'xray' | 'letter';
  episodeNumber: string;
  title: string;
  shortTitle: string;
  anchor: `#${'os' | 'twin3d' | 'xray' | 'letter'}`;
  summary: string;
  highlightMetric: string;
  ctaLabel: string;
  ctaPath: string;
  agent: string;
}

export const BIOTWIN_PLAYLIST: readonly PlaylistEpisode[] = [
  {
    id: 'os',
    episodeNumber: '01',
    title: '01 · BioTwin OS',
    shortTitle: 'BioTwin OS',
    anchor: '#os',
    summary: 'Expérience complète en 8 modules unifiés, 5 thèmes sémantiques en direct et mode Démo sans inscription.',
    highlightMetric: '8 modules · 5 thèmes',
    ctaLabel: 'Explorer en Mode Démo →',
    ctaPath: '/app?demo=1',
    agent: 'ShellAgent',
  },
  {
    id: 'twin3d',
    episodeNumber: '02',
    title: '02 · Le Jumeau 3D & la Science Endurance',
    shortTitle: 'Jumeau 3D & Science',
    anchor: '#twin3d',
    summary: 'Personnage humain 3D WebGL (Three.js) pulsant à la FC de repos couplé aux courbes SVG CTL/ATL/TSB et ACWR.',
    highlightMetric: 'ACWR 1.04 · 49 bpm',
    ctaLabel: 'Ouvrir Analytics Pro →',
    ctaPath: '/app?demo=1',
    agent: 'TwinAgent',
  },
  {
    id: 'xray',
    episodeNumber: '03',
    title: '03 · Mode Ignitron X-Ray (#0D99FF)',
    shortTitle: 'Ignitron X-Ray',
    anchor: '#xray',
    summary: 'Overlay d’inspection temps réel des 8 agents, boîtes englobantes W×H, règles px et audit architectural strict.',
    highlightMetric: '8 agents · ≤ 120 lignes',
    ctaLabel: 'Activer X-Ray en direct',
    ctaPath: '/showcase#xray',
    agent: 'ScienceAgent',
  },
  {
    id: 'letter',
    episodeNumber: '04',
    title: '04 · « Ta Semaine, en Une Lettre »',
    shortTitle: 'La Lettre Hebdo',
    anchor: '#letter',
    summary: 'Narration humaine et éditoriale qui traduit les signaux physiologiques bruts en décisions simples chaque matin.',
    highlightMetric: 'VFC 71.0 ms · +8.4',
    ctaLabel: 'Lire dans BioTwin OS →',
    ctaPath: '/app?demo=1',
    agent: 'EditorialAgent',
  },
];
