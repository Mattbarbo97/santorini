import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile, rm } from 'node:fs/promises';

const origin = 'https://santorini-ten.vercel.app/';
const brand = 'Santorini Sistemas de Informação';
const renderDir = '.ssi-render';

// A mesma árvore React gera o HTML inicial e a interface interativa.
await build({
  configFile: false, plugins: [react()],
  build: { ssr: 'src/main.tsx', outDir: renderDir, emptyOutDir: true }
});
const renderPage = slug => import(`../${renderDir}/main.js?page=${slug}`);
const { products, settings } = await renderPage('home');
const urls = [];
const org = {
  '@type': 'Organization', '@id': origin + '#empresa', name: brand, alternateName: 'SSI',
  url: origin, logo: origin + 'images/ssi-escuro.webp',
  address: { '@type': 'PostalAddress', addressLocality: 'Jacareí', addressRegion: 'SP', addressCountry: 'BR' },
  sameAs: ['https://www.google.com/maps?cid=16265856197232404930'],
  ...(/^55\d{10,11}$/.test(settings.whatsapp) && { telephone: '+' + settings.whatsapp })
};
const website = {
  '@type': 'WebSite', '@id': origin + '#website', url: origin,
  name: brand, alternateName: 'Santorini SSI', inLanguage: 'pt-BR', publisher: { '@id': org['@id'] }
};
const service = {slug:'dev-sob-demanda', name:'Dev sob demanda', title:'Santorini',
  intro:'Desenvolvimento por horas mensais para integrações, automações e melhorias de sistemas.'};
for (const product of [null, ...products, service]) {
  const slug = product?.slug ?? 'home';
  const folder = product ? slug + '/' : '';
  const file = 'dist/' + folder + 'index.html';
  const template = await readFile(file, 'utf8');
  const placeholder = `<div id="root" data-page="${slug}"></div>`;
  if (!template.includes(placeholder)) throw new Error('Raiz da página ausente em ' + file);
  const { default: App } = await renderPage(slug);
  const html = renderToString(createElement(App));
  if (!html.includes('<h1>') || (product === service ? !html.includes('Dev sob') : product && !html.includes(product.title))) {
    throw new Error('Conteúdo ausente em ' + file);
  }
  const url = origin + folder;
  urls.push(url);
  const image = origin + 'images/' + (product === service ? 'ssi-institucional' : product?.slug ?? 'ssi-institucional') + '.webp';
  const page = {
    '@type': product ? 'WebPage' : 'CollectionPage', '@id': url + '#pagina', url,
    name: product ? product.name + ' | ' + product.title : brand, inLanguage: 'pt-BR',
    isPartOf: { '@id': website['@id'] }, publisher: { '@id': org['@id'] }, image,
    ...(product === service ? {description:service.intro, mainEntity:{
      '@type':'Service', name:service.name, provider:{'@id':org['@id']}, url
    }} : product ? {description: product.intro} : {
      mainEntity: {
        '@type': 'ItemList', name: 'Sistemas da Santorini',
        itemListElement: products.map((p,i) => ({
          '@type': 'ListItem', position: i+1, name: p.name, url: origin + p.slug + '/'
        }))
      }
    })
  };
  const data = JSON.stringify({'@context':'https://schema.org','@graph':[org, website, page]}).replaceAll('<','\\u003c');
  const head = `  <link rel="canonical" href="${url}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="${brand}" />
  <meta property="og:image" content="${image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">${data}</script>
</head>`;
  await writeFile(file, template.replace('</head>', () => head)
    .replace(placeholder, () => placeholder.replace('</div>', () => html + '</div>')));
}
const entries = urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`);
await writeFile('dist/robots.txt', `User-agent: *
Allow: /
Sitemap: ${origin}sitemap.xml
`);
await rm(renderDir, {recursive:true,force:true});
console.log('Páginas pré-renderizadas e incluídas no sitemap:', urls.length);
