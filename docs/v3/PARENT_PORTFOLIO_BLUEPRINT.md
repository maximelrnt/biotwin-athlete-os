# Blueprint — Nouveau Projet Portfolio Parent (`maximelrnt-portfolio`)

> **Recommandation d'architecture :** Déploie **BioTwin Athlete OS** en projet Vercel autonome (`bio_athlete`), puis crée un **nouveau dépôt séparé** (`maximelrnt-portfolio`) qui agrège tes apps dynamiquement via leur fichier `/portfolio-manifest.json`.  
> Avantage : chaque app évolue, se teste et se déploie indépendamment sans jamais casser ton portfolio.

---

## 1. Structure minimale du nouveau projet

```text
maximelrnt-portfolio/
├── package.json              # Next.js 14/15 + Tailwind CSS + TypeScript
├── src/
│   ├── lib/
│   │   └── projects.ts       # Liste des URLs déployées + fetch manifest JSON
│   ├── components/
│   │   ├── HeroIntro.tsx     # Identité, thème "Développement perso / Dépassement de soi / Tech"
│   │   └── ProjectCard.tsx   # Carte consommant le manifeste + lien Démo / Étude de cas
│   └── app/
│       └── page.tsx          # Grille des projets + À propos + Contact
└── .env.example              # NEXT_PUBLIC_BIOTWIN_URL=https://biotwin-athlete-os.vercel.app
```

---

## 2. Contrat TypeScript prêt à copier (`src/lib/projects.ts`)

```ts
export interface PortfolioScreenshot {
  src: string;
  alt: string;
}

export interface PortfolioManifest {
  id: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  version: string;
  stack: string[];
  highlights: string[];
  metrics: Record<string, number>;
  demoUrl: string;
  showcasePath: string;
  repoUrl: string;
  screenshots: PortfolioScreenshot[];
}

export interface HydratedProject extends PortfolioManifest {
  baseUrl: string;
  fullDemoUrl: string;
  fullShowcaseUrl: string;
}

const PROJECT_URLS = [
  process.env.NEXT_PUBLIC_BIOTWIN_URL ?? 'https://biotwin-athlete-os.vercel.app',
  // Ajoute tes prochains projets ici :
  // 'https://mon-projet-2.vercel.app',
];

export async function loadPortfolioProjects(): Promise<HydratedProject[]> {
  const results = await Promise.allSettled(
    PROJECT_URLS.map(async (rawUrl) => {
      const baseUrl = rawUrl.replace(/\/+$/, '');
      const res = await fetch(`${baseUrl}/portfolio-manifest.json`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`Manifest unreachable: ${baseUrl}`);
      const manifest = (await res.json()) as PortfolioManifest;
      return {
        ...manifest,
        baseUrl,
        fullDemoUrl: `${baseUrl}${manifest.demoUrl}`,
        fullShowcaseUrl: `${baseUrl}${manifest.showcasePath}`,
        screenshots: manifest.screenshots.map((s) => ({
          ...s,
          src: `${baseUrl}${s.src}`,
        })),
      };
    }),
  );

  return results
    .filter((r): r is PromiseFulfilledResult<HydratedProject> => r.status === 'fulfilled')
    .map((r) => r.value);
}
```

---

## 3. Boucle complète (2 liens croisés)

1. Déploie `maximelrnt/biotwin-athlete-os` sur Vercel → récupère son URL (ex. `https://biotwin-athlete-os.vercel.app`).
2. Crée le nouveau projet `maximelrnt-portfolio` sur Vercel avec `NEXT_PUBLIC_BIOTWIN_URL=https://biotwin-athlete-os.vercel.app`.
3. Ajoute ensuite `NEXT_PUBLIC_PORTFOLIO_URL=https://<ton-portfolio>.vercel.app` dans les variables Vercel de **BioTwin** pour faire apparaître automatiquement le bouton **« ← Retour au Portfolio »** sur `/` et `/showcase`.
