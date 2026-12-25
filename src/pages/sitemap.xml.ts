import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { site } from '../data/site';
import { defaultLocale, locales, localizedPath, type Locale } from '../i18n/locales';

export const GET: APIRoute = () => {
  const base = site.url;
  const paths = [
    '/',
    '/projects',
    ...projects.map(({ slug }) => `/projects/${slug}`),
    '/downloads',
    '/lab',
  ];
  const urls = paths
    .flatMap((path) => {
      const alternates = locales.map((locale) => ({
        locale,
        url: `${base}${localizedPath(locale as Locale, path)}`,
      }));
      const fallback = `${base}${localizedPath(defaultLocale, path)}`;
      return alternates.map(({ url }) => {
        const links = alternates
          .map(
            (alternate) =>
              `<xhtml:link rel="alternate" hreflang="${alternate.locale}" href="${alternate.url}"/>`,
          )
          .concat(`<xhtml:link rel="alternate" hreflang="x-default" href="${fallback}"/>`)
          .join('');
        return `  <url><loc>${url}</loc>${links}</url>`;
      });
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
};
