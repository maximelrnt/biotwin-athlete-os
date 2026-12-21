/**
 * Replaces the content between <!-- <tag>:START --> and <!-- <tag>:END --> markers.
 */
export function replaceSection(content, tag, body) {
  const startMarker = `<!-- ${tag}:START -->`;
  const endMarker = `<!-- ${tag}:END -->`;
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    return content;
  }

  const before = content.slice(0, startIdx + startMarker.length);
  const after = content.slice(endIdx);
  return `${before}\n${body.trim()}\n${after}`;
}
