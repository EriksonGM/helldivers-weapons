export const siteName = 'Arsenal de Helldivers 2'

export function getSiteRoot(siteUrl: string, baseURL: string) {
  try {
    const url = new URL(siteUrl)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return
    return new URL(baseURL, url.origin)
  } catch {
    return
  }
}

export function getPageUrl(siteRoot: URL, path: string) {
  return new URL(path.replace(/^\//, ''), siteRoot).href
}

export function weaponPath(id: string) {
  return `/armas/${encodeURIComponent(id)}`
}
