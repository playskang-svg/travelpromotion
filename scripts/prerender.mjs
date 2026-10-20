import { createServer } from 'vite';
import { renderToString } from 'react-dom/server';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

const PAGES = [
  {
    name: 'root',
    distHtml: path.resolve(DIST_DIR, 'index.html'),
    modulePath: '/src/pages/DirectoryHubPage.tsx',
    componentName: 'DirectoryHubPage',
    heroImage: null,
  },
  {
    name: 'japan',
    distHtml: path.resolve(DIST_DIR, 'japan/index.html'),
    modulePath: '/src/pages/JapanPage.tsx',
    componentName: 'JapanPage',
    heroImage: '/assets/hero-travel.webp',
  },
  {
    name: 'vietnam',
    distHtml: path.resolve(DIST_DIR, 'vietnam/index.html'),
    modulePath: '/src/pages/VietnamPage.tsx',
    componentName: 'VietnamPage',
    heroImage: '/assets/vietnam-danang.webp',
  },
  {
    name: 'bali',
    distHtml: path.resolve(DIST_DIR, 'bali/index.html'),
    modulePath: '/src/pages/BaliPage.tsx',
    componentName: 'BaliPage',
    heroImage: '/assets/resort-bali.webp',
  },
  {
    name: 'about',
    distHtml: path.resolve(DIST_DIR, 'about/index.html'),
    modulePath: '/src/pages/AboutPage.tsx',
    componentName: 'AboutPage',
    heroImage: '/assets/hero-travel.webp',
  },
  {
    name: 'hongkong',
    distHtml: path.resolve(DIST_DIR, 'hongkong/index.html'),
    modulePath: '/src/pages/HongKongPage.tsx',
    componentName: 'HongKongPage',
    heroImage: '/assets/hero-travel.webp',
  },
  {
    name: 'taiwan',
    distHtml: path.resolve(DIST_DIR, 'taiwan/index.html'),
    modulePath: '/src/pages/TaiwanPage.tsx',
    componentName: 'TaiwanPage',
    heroImage: '/assets/hero-travel.webp',
  },
];

async function runPrerender() {
  console.log('--- Starting Pre-rendering and Critical Inlining ---');

  // 1. Find built CSS file in dist/assets
  const assetsDir = path.resolve(DIST_DIR, 'assets');
  const cssFile = fs.readdirSync(assetsDir).find((f) => f.endsWith('.css'));
  if (!cssFile) {
    throw new Error('No built CSS file found in dist/assets');
  }
  const cssPath = path.resolve(assetsDir, cssFile);
  let cssContent = fs.readFileSync(cssPath, 'utf8');

  // Ensure no jpg references remain in CSS
  cssContent = cssContent.replace(/hero-travel\.jpg/g, 'hero-travel.webp');

  console.log(`Loaded CSS: ${cssFile} (${(cssContent.length / 1024).toFixed(1)} KB)`);

  // 2. Spin up lightweight Vite SSR runner
  const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    for (const page of PAGES) {
      if (!fs.existsSync(page.distHtml)) {
        console.warn(`File not found: ${page.distHtml}, skipping`);
        continue;
      }

      console.log(`Rendering [${page.name}] from ${page.modulePath}...`);
      const mod = await server.ssrLoadModule(page.modulePath);
      const Component = mod[page.componentName];
      let renderedHtml = renderToString(React.createElement(Component));

      // Standardize HTML attributes
      renderedHtml = renderedHtml.replace(/fetchPriority="high"/g, 'fetchpriority="high"');
      renderedHtml = renderedHtml.replace(/hero-travel\.jpg/g, 'hero-travel.webp');

      let html = fs.readFileSync(page.distHtml, 'utf8');

      // 1. Inject rendered HTML into #root
      const rootRegex = /<div id="root">([\s\S]*?)<\/div>/;
      if (rootRegex.test(html)) {
        html = html.replace(rootRegex, `<div id="root">${renderedHtml}</div>`);
      }

      // 2. Inline critical CSS into <head> and remove render-blocking <link rel="stylesheet">
      const cssLinkRegex = new RegExp(`<link rel="stylesheet"[^>]*href="/assets/${cssFile.replace('.', '\\.')}"[^>]*>`, 'g');
      html = html.replace(cssLinkRegex, `<style>${cssContent}</style>`);

      // 3. Remove all Google Fonts links (we inline @font-face with font-display: swap)
      html = html.replace(/<link[^>]*fonts\.googleapis\.com[^>]*>\s*/g, '');
      html = html.replace(/<link[^>]*fonts\.gstatic\.com[^>]*>\s*/g, '');
      html = html.replace(/<noscript><\/noscript>/g, '');

      // 4. Move module scripts to end of <body> to eliminate head parsing delay
      const moduleScriptRegex = /<script type="module"[^>]*src="\/assets\/[^"]*"[^>]*><\/script>/g;
      const scriptMatches = html.match(moduleScriptRegex) || [];
      html = html.replace(moduleScriptRegex, '');
      const scriptsToAppend = scriptMatches.map(s => s.replace('<script type="module"', '<script type="module" async')).join('\n    ');
      html = html.replace('</body>', `    ${scriptsToAppend}\n  </body>`);

      // 5. Ensure LCP image preload is at the top of <head>
      html = html.replace(/<link rel="preload" as="image"[^>]*>/g, '');
      if (page.heroImage) {
        html = html.replace(
          '<head>',
          `<head>\n    <link rel="preload" as="image" href="${page.heroImage}" type="image/webp" fetchpriority="high" />`
        );
      }

      // 6. Replace any remaining .jpg with .webp in head meta tags
      html = html.replace(/hero-travel\.jpg/g, 'hero-travel.webp');

      fs.writeFileSync(page.distHtml, html, 'utf8');
      console.log(`Successfully generated static ${page.distHtml} (${(html.length / 1024).toFixed(1)} KB)`);
    }
  } finally {
    await server.close();
  }

  console.log('--- Pre-rendering Completed Successfully ---');
}

runPrerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
