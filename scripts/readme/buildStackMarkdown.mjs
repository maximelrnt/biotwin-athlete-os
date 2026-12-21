import fs from 'node:fs';
import path from 'node:path';

/**
 * Reads root package.json, web package.json, pyproject.toml, and devcontainer.json to build stack docs.
 */
export function buildStackMarkdown(rootDir) {
  const rootPkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  const webPkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'apps/web/package.json'), 'utf8'));
  const devcontainer = JSON.parse(fs.readFileSync(path.join(rootDir, '.devcontainer/devcontainer.json'), 'utf8'));
  const pyproject = fs.readFileSync(path.join(rootDir, 'services/physiological-engine/pyproject.toml'), 'utf8');

  const pyVersionMatch = pyproject.match(/requires-python\s*=\s*"([^"]+)"/);
  const pyDepsBlock = pyproject.match(/dependencies\s*=\s*\[([\s\S]*?)\]/);
  const pyDeps = pyDepsBlock ? [...pyDepsBlock[1].matchAll(/"([^"]+)"/g)].map((m) => `\`${m[1]}\``) : [];

  const scriptLines = Object.entries(rootPkg.scripts || {}).map(
    ([name, cmd]) => `- \`pnpm ${name}\` : \`${cmd}\``,
  );

  const webDeps = Object.entries(webPkg.dependencies || {}).map(([k, v]) => `\`${k}@${v}\``);
  const ports = (devcontainer.forwardPorts || []).map((p) => `\`${p}\``).join(', ');

  return [
    `- **Environnement isolé** : ${devcontainer.name || 'Dev Container'} (ports exposés : ${ports || 'aucun'})`,
    `- **Frontend (\`apps/web\`)** : ${webDeps.join(', ')}`,
    `- **Backend (\`services/physiological-engine\`)** : Python \`${pyVersionMatch?.[1] || '>=3.12'}\` — ${pyDeps.join(', ')}`,
    '',
    '### Commandes disponibles',
    ...scriptLines,
  ].join('\n');
}
