import { defaultLocale, locales, localizedPath } from '#shared/locales'
import { getPageUrl, getSiteRoot } from '#shared/utils/site'

type PageSeo = {
  path: string
  title: () => string
  description: () => string
  type?: 'CollectionPage' | 'ItemPage'
  image?: string
  imageAlt?: string
  breadcrumbs?: { name: () => string; path: string }[]
}

export function usePageSeo(page: PageSeo) {
  const config = useRuntimeConfig()
  const { t, locale } = useI18n()
  const activeLocale = computed(() => locales.find(item => item.code === locale.value) ?? locales[0])
  const root = getSiteRoot(config.public.siteUrl, config.app.baseURL)
  const canonical = computed(() => root && getPageUrl(root, localizedPath(page.path, activeLocale.value.code)))
  const socialImage = computed(() => {
    const suffix = activeLocale.value.code === defaultLocale ? '' : `-${activeLocale.value.code}`
    return root && getPageUrl(root, `/portada-social${suffix}.jpg`)
  })
  const coverAlt = () => t('site.cover')

  useSeoMeta({
    title: page.title,
    description: page.description,
    robots: root ? 'index, follow, max-image-preview:large' : 'noindex, follow',
    ogType: 'website',
    ogLocale: () => activeLocale.value.language.replace('-', '_'),
    ogLocaleAlternate: () => locales.filter(item => item.code !== activeLocale.value.code).map(item => item.language.replace('-', '_')),
    ogSiteName: () => t('site.name'),
    ogTitle: page.title,
    ogDescription: page.description,
    ogUrl: canonical,
    ogImage: socialImage,
    ogImageAlt: root ? coverAlt : undefined,
    ogImageType: root ? 'image/jpeg' : undefined,
    ogImageWidth: root ? 1200 : undefined,
    ogImageHeight: root ? 630 : undefined,
    twitterCard: root ? 'summary_large_image' : undefined,
    twitterTitle: page.title,
    twitterDescription: page.description,
    twitterImage: socialImage,
    twitterImageAlt: root ? coverAlt : undefined,
  })

  if (!root) return

  useHead(() => {
    const { code, language } = activeLocale.value
    const url = getPageUrl(root, localizedPath(page.path, code))
    const homepage = getPageUrl(root, localizedPath('/', code))
    const image = page.image ? getPageUrl(root, page.image) : socialImage.value
    const website = {
      '@type': 'WebSite', '@id': `${homepage}#website`, url: homepage, name: t('site.name'), inLanguage: language,
    }
    const breadcrumbs = page.breadcrumbs && {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: page.breadcrumbs.map(({ name, path }, index) => ({
        '@type': 'ListItem', position: index + 1, name: name(), item: getPageUrl(root, localizedPath(path, code)),
      })),
    }
    const webpage = {
      '@type': page.type ?? 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title(),
      description: page.description(),
      inLanguage: language,
      isPartOf: { '@id': website['@id'] },
      ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image, caption: page.imageAlt ?? coverAlt() } } : {}),
      ...(breadcrumbs ? { breadcrumb: { '@id': breadcrumbs['@id'] } } : {}),
    }

    return {
      link: [
        { rel: 'canonical', href: url },
        ...locales.map(item => ({
          rel: 'alternate' as const, hreflang: item.language, href: getPageUrl(root, localizedPath(page.path, item.code)),
        })),
        { rel: 'alternate', hreflang: 'x-default', href: getPageUrl(root, localizedPath(page.path, defaultLocale)) },
      ],
      script: [{
        key: 'page-structured-data',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': breadcrumbs ? [website, webpage, breadcrumbs] : [website, webpage],
        }).replace(/</g, '\\u003c'),
      }],
    }
  })
}
