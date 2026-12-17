export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:')
    ? path
    : `${base}/${path.replace(/^\//, '')}`;
}
