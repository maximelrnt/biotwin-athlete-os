import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from './listFiles.mjs';

/**
 * Scans packages/shared-types for exported TypeScript interfaces and type aliases.
 */
export function scanSharedTypes(rootDir) {
  const typesRoot = path.join(rootDir, 'packages/shared-types/src');
  const { files } = listFiles(typesRoot, rootDir);
  const declarations = [];
  const typeRegex = /export\s+(interface|type)\s+([A-Za-z0-9_]+)/g;

  for (const relFile of files) {
    if (!relFile.endsWith('.ts')) continue;
    const content = fs.readFileSync(path.join(rootDir, relFile), 'utf8');
    for (const match of content.matchAll(typeRegex)) {
      declarations.push(`- \`${match[2]}\` (*${match[1]}*, \`${relFile}\`)`);
    }
  }

  return declarations.length > 0 ? declarations : ['- *Aucun DTO déclaré*'];
}
