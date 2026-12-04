import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adres docelowy strony. Na czas testów strona może działać pod subdomeną,
// ale linki kanoniczne i mapa strony wskazują na domenę główną.
// Mapa strony powstaje dopiero przy starcie (PUBLIC_NOINDEX = "false").
const noindex = process.env.PUBLIC_NOINDEX !== 'false';

export default defineConfig({
  site: 'https://panwokularach.pl',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: noindex ? [] : [sitemap()],
});
