import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from './listFiles.mjs';
import { findEmptyDirs } from './findEmptyDirs.mjs';

/**
 * Scans Python domain/application/infrastructure layers for classes and empty layer folders.
 */
export function scanDomainModels(rootDir) {
  const pyRoot = path.join(rootDir, 'services/physiological-engine/src');
  const { files, dirs } = listFiles(pyRoot, rootDir);
  const items = [];
  const classRegex = /^class\s+([A-Za-z0-9_]+)/gm;

  for (const relFile of files) {
    if (!relFile.endsWith('.py') || relFile.endsWith('__init__.py') || relFile.includes('/interfaces/')) {
      continue;
    }
    const content = fs.readFileSync(path.join(rootDir, relFile), 'utf8');
    const classes = [...content.matchAll(classRegex)].map((m) => `\`${m[1]}\``);
    const label = classes.length > 0 ? classes.join(', ') : 'module sans classe';
    items.push(`- ${label} (\`${relFile}\`)`);
  }

  for (const relDir of findEmptyDirs(files, dirs)) {
    items.push(`- *Dossier préparé (vide)* : \`${relDir}/\``);
  }

  return items.length > 0 ? items : ['- *Aucun modèle détecté*'];
}
