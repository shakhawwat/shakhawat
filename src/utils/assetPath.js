// Resolves a path inside /public against the Vite base (works under GitHub Pages subpaths).
export const assetPath = (p) => {
  if (!p) return ''
  if (/^(https?:)?\/\//.test(p) || p.startsWith('data:')) return p
  return import.meta.env.BASE_URL + p.replace(/^\/+/, '')
}
// Keep only published items, sorted by `order`.
export const visible = (list = []) =>
  list.filter((i) => i.published !== false).sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
