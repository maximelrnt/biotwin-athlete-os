/**
 * Filters directory paths that contain neither files nor subdirectories.
 */
export function findEmptyDirs(files, dirs) {
  return dirs.filter(
    (relDir) =>
      !files.some((f) => f.startsWith(`${relDir}/`)) &&
      !dirs.some((d) => d.startsWith(`${relDir}/`)),
  );
}
