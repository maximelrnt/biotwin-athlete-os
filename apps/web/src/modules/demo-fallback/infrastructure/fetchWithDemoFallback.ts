export async function fetchWithDemoFallback<T>(
  url: string,
  init: RequestInit | undefined,
  buildFallback: () => T,
): Promise<T> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    });
    clearTimeout(timer);
    if (!res.ok) return buildFallback();
    return (await res.json()) as T;
  } catch {
    return buildFallback();
  }
}
