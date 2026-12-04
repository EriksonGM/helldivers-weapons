import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import { getPageUrl, getSiteRoot, weaponPath } from '#shared/utils/site'
import catalog from '../../app/data/catalogo.json'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const root = getSiteRoot(config.public.siteUrl, config.app.baseURL)
  if (!root) throw createError({ statusCode: 404, statusMessage: 'Sitemap unavailable' })

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const paths = ['/', '/armas', ...catalog.weapons.map(weapon => weaponPath(weapon.id))]
  const urls = paths.map(path => {
    const location = getPageUrl(root, path).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    return `  <url><loc>${location}</loc></url>`
  })
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n')
})
