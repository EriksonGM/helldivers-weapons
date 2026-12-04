import { defineEventHandler, setResponseHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import { getPageUrl, getSiteRoot } from '#shared/utils/site'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const root = getSiteRoot(config.public.siteUrl, config.app.baseURL)
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')

  const robots = 'User-agent: *\nAllow: /\n'
  return root ? `${robots}Sitemap: ${getPageUrl(root, '/sitemap.xml')}\n` : robots
})
