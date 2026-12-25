import { defineConfig } from 'astro/config';
import localeConfig from './src/i18n/config.json' with { type: 'json' };

// `astro dev` has no Nginx, so it reaches the same sources without cache.
const githubProxy = {
  '/api/github/streak': {
    target: 'https://streak-stats.demolab.com',
    changeOrigin: true,
    rewrite: () => '/?user=SrSpooderman&type=json&timezone=Europe%2FMadrid',
  },
  '/api/github/events': {
    target: 'https://api.github.com',
    changeOrigin: true,
    rewrite: (path) =>
      `/users/SrSpooderman/events/public?per_page=100&page=${path.split('/').at(-1)}`,
  },
};

export default defineConfig({
  site: 'https://www.spoodercore.com',
  output: 'static',
  trailingSlash: 'never',
  vite: { server: { proxy: githubProxy } },
  i18n: {
    locales: localeConfig.locales,
    defaultLocale: localeConfig.defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/es': '/',
    '/about': '/',
    '/es/about': '/',
    '/es/projects': '/projects',
    '/es/downloads': '/downloads',
    '/es/lab': '/lab',
    ...Object.fromEntries(
      [
        'spiderfinance',
        'cliponomicon-api',
        'spiderportfolio',
        'spidertomp3',
        'spiderawake',
        'rehuse',
      ].map((slug) => [`/es/projects/${slug}`, `/projects/${slug}`]),
    ),
  },
});
