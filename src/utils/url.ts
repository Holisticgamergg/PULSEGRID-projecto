export function normalizeHttpUrl(input: string): string {
  const clean = input.trim().replace(/\/$/, '');
  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    return clean;
  }
  return `http://${clean}`;
}

export function toWsUrl(httpUrl: string, token?: string): string {
  const base = httpUrl.replace(/^https/, 'wss').replace(/^http/, 'ws');
  const wsBase = base.endsWith('/ws') ? base : `${base}/ws`;
  if (token) {
    return `${wsBase}?token=${encodeURIComponent(token)}`;
  }
  return wsBase;
}
