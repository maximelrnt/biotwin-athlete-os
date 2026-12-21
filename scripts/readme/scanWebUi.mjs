import path from 'node:path';
import { listFiles } from './listFiles.mjs';
import { findEmptyDirs } from './findEmptyDirs.mjs';

/**
 * Scans apps/web/src for Next.js routes, React components, and prepared empty UI layers.
 */
export function scanWebUi(rootDir) {
  const webRoot = path.join(rootDir, 'apps/web/src');
  const { files, dirs } = listFiles(webRoot, rootDir);
  const items = files.filter((f) => f.endsWith('.tsx')).map((relFile) => `- \`${relFile}\``);

  for (const relDir of findEmptyDirs(files, dirs)) {
    items.push(`- *Dossier préparé (vide)* : \`${relDir}/\``);
  }

  return items.length > 0 ? items : ['- *Aucun composant détecté*'];
}
