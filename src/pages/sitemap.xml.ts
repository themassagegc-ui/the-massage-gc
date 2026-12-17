import type { APIRoute } from 'astro';
import { defaultLocale, localeMeta, locales, pathForLocale } from '../i18n/locales';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://the-massage-gc.pages.dev');
  const lastmod = new Date().toISOString().slice(0, 10);

  const alternates = [
    ...locales.map(
      (code) =>
        `    <xhtml:link rel="alternate" hreflang="${localeMeta[code].htmlLang}" href="${new URL(pathForLocale(code), base).href}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL(pathForLocale(defaultLocale), base).href}" />`,
  ].join('\n');

  const urls = locales
    .map((code) => {
      const loc = new URL(pathForLocale(code), base).href;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
