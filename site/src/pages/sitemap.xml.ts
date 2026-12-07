import type { APIRoute } from 'astro'
import { LOCALES, localeUrl } from '../lib/i18n'
import { projects } from '../data/projects'

/**
 * Sitemap écrit à la main pour pouvoir porter les alternates xhtml:link.
 * Chaque URL déclare toutes ses versions linguistiques — c'est ce qui
 * permet à Google d'indexer les deux langues plutôt qu'une seule.
 */

const BASE_PATHS = [
  { path: '/', priority: '1.0' },
  { path: '/projects/', priority: '0.9' },
  { path: '/about/', priority: '0.8' },
  { path: '/resume/', priority: '0.8' },
  { path: '/contact/', priority: '0.7' },
  ...projects.map((project) => ({ path: `/projects/${project.slug}/`, priority: '0.8' })),
]

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` doit être défini dans astro.config.mjs')

  const lastmod = new Date().toISOString().slice(0, 10)

  const urls = BASE_PATHS.flatMap(({ path, priority }) =>
    LOCALES.map((locale) => {
      const alternates = LOCALES.map(
        (other) =>
          `    <xhtml:link rel="alternate" hreflang="${other}" href="${escape(localeUrl(other, path, site))}" />`
      )
      alternates.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(localeUrl('en', path, site))}" />`
      )

      return [
        '  <url>',
        `    <loc>${escape(localeUrl(locale, path, site))}</loc>`,
        ...alternates,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n')
    })
  )

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
