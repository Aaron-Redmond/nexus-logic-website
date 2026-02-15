import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://www.nexuslogic.com.au',
  integrations: [tailwind()],
});
