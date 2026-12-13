import { defineConfig } from 'astro/config';
import { site } from './src/site.config.mjs';

export default defineConfig({
  site: site.url,
  build: { format: 'directory' },
  integrations: [{
    name: 'site-motion',
    hooks: {
      'astro:config:setup'({ injectScript }) {
        injectScript('page', `
          if (document.querySelector('[data-story]')) import('/src/scripts/capability-story.js');
          if (document.querySelector('[data-scroll-art]')) import('/src/scripts/scroll-art.js');
        `);
      },
    },
  }],
});
