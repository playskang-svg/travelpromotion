// dist 안의 모든 HTML 에 GA4·Clarity 추적 코드를 </head> 앞에 한 번만 넣는다(noindex 페이지 제외).
import fs from 'node:fs';
import path from 'node:path';

const GA_ID = 'G-9PP0J2YFQ4';
const CLARITY_ID = 'zcyhr9o4qp';
const MARK = '<!-- tracking:ga4+clarity -->';
const TRACKING = `${MARK}
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');</script>
<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");</script>
`;

const dist = path.resolve(process.cwd(), 'dist');
let added = 0, skipped = 0;
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) {
      let html = fs.readFileSync(p, 'utf8');
      if (html.includes(MARK) || /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html) || !html.includes('</head>')) { skipped++; continue; }
      html = html.replace('</head>', `${TRACKING}</head>`);
      fs.writeFileSync(p, html, 'utf8');
      added++;
    }
  }
}
walk(dist);
console.log(`tracking injected: ${added} files, skipped ${skipped}`);
