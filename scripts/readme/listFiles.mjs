import fs from 'node:fs';
import path from 'node:path';

const IGNORED_NAMES = new Set([
  'node_modules',
  '.git',
  '.venv',
  'venv',
  '.next',
  '__pycache__',
  '.pnpm-store',
  '.pytest_cache',
  '.worktrees',
  '.superpowers',
  'data',
  'dist',
  'out',
]);

/**
 * Recursively collects relative file and directory paths, excluding build and cache artifacts.
 */
export function listFiles(dir, baseDir = dir) {
  const result = { files: [], dirs: [] };
  if (!fs.existsSync(dir)) return result;

  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => {
    if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  for (const entry of entries) {
    if (
      IGNORED_NAMES.has(entry.name) ||
      entry.name.endsWith('.egg-info') ||
      entry.name.endsWith('.tsbuildinfo')
    ) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      result.dirs.push(relPath);
      const nested = listFiles(fullPath, baseDir);
      result.dirs.push(...nested.dirs);
      result.files.push(...nested.files);
    } else {
      result.files.push(relPath);
    }
  }

  return result;
}
