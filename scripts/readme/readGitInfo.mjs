import { execFileSync } from 'node:child_process';

/**
 * Collects current Git branch, commit summary, commit count, and recent commit history.
 */
export function readGitInfo(rootDir) {
  const run = (args) => {
    try {
      return execFileSync('git', ['-c', 'safe.directory=*', ...args], {
        cwd: rootDir,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch {
      return '';
    }
  };

  const branch = run(['rev-parse', '--abbrev-ref', 'HEAD']) || 'N/A';
  const latestCommit = run(['log', '-1', '--format=%h — %s (%cs)']) || 'Aucun commit';
  const commitCount = run(['rev-list', '--count', 'HEAD']) || '0';
  const gitLogRaw = run(['log', '-n', '10', '--format=- `%h` (%cs) — %s']);
  const gitLog = gitLogRaw || '- *Aucun commit enregistré*';
  const dirtyCountRaw = run(['status', '--porcelain']);
  const modifiedCount = dirtyCountRaw ? dirtyCountRaw.split(/\r?\n/).filter(Boolean).length : 0;

  return { branch, latestCommit, commitCount, gitLog, modifiedCount };
}
