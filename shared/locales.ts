export const defaultLocale = 'es'

export const locales = [
  { code: 'es', language: 'es-ES', name: 'Español', file: 'es.ts' },
  { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
  { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.ts' },
  { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.ts' },
] as const

export type LocaleCode = typeof locales[number]['code']

export function localizedPath(path: string, code: LocaleCode) {
  if (code === defaultLocale) return path
  return path === '/' ? `/${code}` : `/${code}${path}`
}
