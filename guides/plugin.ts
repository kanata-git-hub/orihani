import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import { NAV_LINKS } from '../src/constants/data';
import { guides } from './content';
import { guideUrl, origin, renderGuide } from './Page';

const logo = '오리 - 로고_브라운(화이트).png';
const pages = new Map(guides.map(guide => [guideUrl(guide.id), guide]));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...pages.keys()].map(path => `  <url><loc>${origin + path}</loc></url>`).join('\n')}
</urlset>
`;

// Serve real documents, including the answers and citations, without loading the React app.
export default function clinicGuides(): Plugin {
  let icon: string;
  let building = false;
  return {
    name: 'clinic-guides',
    configResolved(config) { building = config.command === 'build'; },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0] ?? '';
        const page = pages.get(path.replace(/index\.html$/, ''));
        if (!page && path !== '/sitemap.xml') return next();
        res.setHeader('Content-Type', (page ? 'text/html' : 'application/xml') + '; charset=utf-8');
        res.end(page ? renderGuide(page, encodeURI('/src/' + logo)) : sitemap);
      });
    },
    buildStart() {
      if (pages.size !== guides.length) this.error('Duplicate clinic guide URL');
      for (const { id } of NAV_LINKS) {
        if (!pages.has(guideUrl(id.replace(/^clinic-/, '')))) this.error('Missing guide for ' + id);
      }
      if (building) {
        icon = this.emitFile({ type: 'asset', name: logo, source: readFileSync('src/' + logo) });
      }
    },
    generateBundle() {
      const href = encodeURI('/' + this.getFileName(icon));
      for (const [path, guide] of pages) {
        this.emitFile({ type: 'asset', fileName: path.slice(1) + 'index.html', source: renderGuide(guide, href) });
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}
