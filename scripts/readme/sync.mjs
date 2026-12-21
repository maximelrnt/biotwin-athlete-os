import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { replaceSection } from './replaceSection.mjs';
import { listFiles } from './listFiles.mjs';
import { buildTreeMarkdown } from './buildTreeMarkdown.mjs';
import { scanFastApiRoutes } from './scanFastApiRoutes.mjs';
import { scanSharedTypes } from './scanSharedTypes.mjs';
import { scanDomainModels } from './scanDomainModels.mjs';
import { scanWebUi } from './scanWebUi.mjs';
import { readGitInfo } from './readGitInfo.mjs';
import { buildStackMarkdown } from './buildStackMarkdown.mjs';

/**
 * Synchronizes all <!-- AUTO:* --> sections in README.md from current workspace files and Git state.
 */
export function syncReadme(rootDir) {
  const readmePath = path.join(rootDir, 'README.md');
  let content = fs.readFileSync(readmePath, 'utf8');

  const entries = listFiles(rootDir);
  const git = readGitInfo(rootDir);
  const today = new Date().toISOString().slice(0, 10);

  const statusBody = [
    '| Indicateur | Valeur actuelle |',
    '| :--- | :--- |',
    `| **Branche Git** | \`${git.branch}\` |`,
    `| **Dernier commit** | ${git.latestCommit} |`,
    `| **Commits / Fichiers actifs** | ${git.commitCount} commit(s) · ${entries.files.length} fichier(s) |`,
    `| **Modifications locales en cours** | ${git.modifiedCount} fichier(s) non commité(s) |`,
    `| **Dernière synchronisation** | ${today} |`,
  ].join('\n');

  const inventoryBody = [
    '### Routes API (`services/physiological-engine`)',
    ...scanFastApiRoutes(rootDir),
    '',
    '### Modèles & Couches Python (`services/physiological-engine`)',
    ...scanDomainModels(rootDir),
    '',
    '### Types partagés (`@biotwin/shared-types`)',
    ...scanSharedTypes(rootDir),
    '',
    '### Interface Web (`apps/web`)',
    ...scanWebUi(rootDir),
  ].join('\n');

  content = replaceSection(content, 'AUTO:STATUS', statusBody);
  content = replaceSection(content, 'AUTO:TREE', buildTreeMarkdown(path.basename(rootDir), entries));
  content = replaceSection(content, 'AUTO:INVENTORY', inventoryBody);
  content = replaceSection(content, 'AUTO:STACK', buildStackMarkdown(rootDir));
  content = replaceSection(content, 'AUTO:GITLOG', git.gitLog);

  fs.writeFileSync(readmePath, content, 'utf8');
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile)) {
  const repoRoot = path.resolve(path.dirname(currentFile), '../..');
  syncReadme(repoRoot);
  console.log('README.md synchronized successfully.');
}
