import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from './listFiles.mjs';

/**
 * Scans Python API files for FastAPI route decorators and returns Markdown bullet lines.
 */
export function scanFastApiRoutes(rootDir) {
  const apiRoot = path.join(rootDir, 'services/physiological-engine/src/interfaces');
  const { files } = listFiles(apiRoot, rootDir);
  const routes = [];
  const prefixRegex = /([a-zA-Z0-9_]+)\s*=\s*APIRouter\([^)]*prefix\s*=\s*['"]([^'"]+)['"]/g;
  const routeRegex =
    /@(app|router|[a-zA-Z0-9_]+_router)\.(get|post|put|delete|patch)\(\s*['"]([^'"]+)['"][\s\S]*?\)\s*(?:async\s+)?def\s+([a-zA-Z0-9_]+)/g;

  for (const relFile of files) {
    if (!relFile.endsWith('.py')) continue;
    const content = fs.readFileSync(path.join(rootDir, relFile), 'utf8');
    const prefixes = Object.fromEntries([...content.matchAll(prefixRegex)].map((m) => [m[1], m[2]]));
    for (const match of content.matchAll(routeRegex)) {
      const fullPath = `${prefixes[match[1]] ?? ''}${match[3]}`;
      routes.push(`- \`${match[2].toUpperCase()} ${fullPath}\` → \`${match[4]}()\` (\`${relFile}\`)`);
    }
  }

  return routes.length > 0 ? routes : ['- *Aucune route FastAPI détectée*'];
}
