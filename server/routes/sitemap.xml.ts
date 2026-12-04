import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import { getPageUrl, getSiteRoot, weaponPath } from '#shared/utils/site'
import { locales, localizedPath } from '#shared/locales'
import catalog from '../../app/data/catalogo.json'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const root = getSiteRoot(config.public.siteUrl, config.app.baseURL)
  if (!root) throw createError({ statusCode: 404, statusMessage: 'Sitemap unavailable' })

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const paths = ['/', '/armas', ...catalog.weapons.map(weapon => weaponPath(weapon.id))]
  const urls = paths.flatMap(path => locales.map(({ code }) => {
    const location = getPageUrl(root, localizedPath(path, code)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    return `  <url><loc>${location}</loc></url>`
  }))
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n')
})
