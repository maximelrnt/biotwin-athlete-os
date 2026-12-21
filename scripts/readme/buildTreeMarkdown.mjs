/**
 * Formats collected directories and files into a readable directory tree markdown block.
 */
export function buildTreeMarkdown(rootName, entries) {
  const root = {};

  for (const dirPath of entries.dirs) {
    let curr = root;
    for (const part of dirPath.split('/')) {
      if (!curr[part]) curr[part] = {};
      curr = curr[part];
    }
  }

  for (const filePath of entries.files) {
    const parts = filePath.split('/');
    let curr = root;
    for (let i = 0; i < parts.length - 1; i += 1) {
      if (!curr[parts[i]]) curr[parts[i]] = {};
      curr = curr[parts[i]];
    }
    curr[parts[parts.length - 1]] = null;
  }

  const lines = [`${rootName}/`];
  const sortKeys = (node) =>
    Object.keys(node).sort((a, b) => {
      const aIsDir = node[a] !== null;
      const bIsDir = node[b] !== null;
      if (aIsDir !== bIsDir) return aIsDir ? -1 : 1;
      return a.localeCompare(b);
    });

  const stack = [];
  const topKeys = sortKeys(root);
  for (let i = topKeys.length - 1; i >= 0; i -= 1) {
    stack.push({ name: topKeys[i], value: root[topKeys[i]], prefix: '', isLast: i === topKeys.length - 1 });
  }

  while (stack.length > 0) {
    const { name, value, prefix, isLast } = stack.pop();
    const connector = isLast ? '└── ' : '├── ';
    const suffix = value !== null ? '/' : '';
    lines.push(`${prefix}${connector}${name}${suffix}`);

    if (value !== null) {
      const childKeys = sortKeys(value);
      const childPrefix = `${prefix}${isLast ? '    ' : '│   '}`;
      for (let i = childKeys.length - 1; i >= 0; i -= 1) {
        stack.push({
          name: childKeys[i],
          value: value[childKeys[i]],
          prefix: childPrefix,
          isLast: i === childKeys.length - 1,
        });
      }
    }
  }

  return ['```text', ...lines, '```'].join('\n');
}
