import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adres docelowy strony. Na czas testów strona może działać pod subdomeną,
// ale linki kanoniczne i mapa strony wskazują na domenę główną.
export default defineConfig({
  site: 'https://panwokularach.pl',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
