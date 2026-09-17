import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Injects analytics/verification tags from env vars so no site-specific
// values are hardcoded into the HTML entry points. Runs on every entry
// (main/japan/about) since transformIndexHtml fires per HTML file built.
// Any var left blank is simply skipped.
function analyticsTagsPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'inject-analytics-tags',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [];

      if (env.VITE_GSC_VERIFICATION) {
        tags.push({
          tag: 'meta',
          attrs: { name: 'google-site-verification', content: env.VITE_GSC_VERIFICATION },
          injectTo: 'head-prepend',
        });
      }

      if (env.VITE_GA_MEASUREMENT_ID) {
        tags.push(
          {
            tag: 'script',
            attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${env.VITE_GA_MEASUREMENT_ID}` },
            injectTo: 'head',
          },
          {
            tag: 'script',
            children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${env.VITE_GA_MEASUREMENT_ID}');`,
            injectTo: 'head',
          },
        );
      }

      if (env.VITE_PLAUSIBLE_DOMAIN) {
        tags.push({
          tag: 'script',
          attrs: {
            defer: true,
            'data-domain': env.VITE_PLAUSIBLE_DOMAIN,
            src: env.VITE_PLAUSIBLE_SRC || 'https://plausible.io/js/script.js',
          },
          injectTo: 'head',
        });
      }

      if (env.VITE_UMAMI_WEBSITE_ID) {
        tags.push({
          tag: 'script',
          attrs: {
            defer: true,
            src: env.VITE_UMAMI_SRC || 'https://cloud.umami.is/script.js',
            'data-website-id': env.VITE_UMAMI_WEBSITE_ID,
          },
          injectTo: 'head',
        });
      }

      return tags;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [react(), analyticsTagsPlugin(env)],
    server: {
      port: 3000,
      host: true,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        input: {
          main: resolve(process.cwd(), 'index.html'),
          japan: resolve(process.cwd(), 'japan/index.html'),
          about: resolve(process.cwd(), 'about/index.html'),
        },
      },
    },
  };
});
