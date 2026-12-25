import {mkdir,cp,rm,readFile,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {renderMarkup} from '../src/app.js';
import {routes,sitemapRoutes,routePath,metaFor,SITE_ORIGIN,htmlEscape} from '../src/seo.js';
import {ADVANCED_PAGES} from '../src/advanced-art.js';
import {DETAILED_PAGES} from '../src/detailed-art.js';
import {svgArt} from '../src/art.js';

await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const path of ['src','assets'])await cp(path,`dist/${path}`,{recursive:true});
const template=await readFile('index.html','utf8');
const esc=htmlEscape;
function renderDocument(route){
 const m=metaFor(route);
 if(route.startsWith('books/'))renderMarkup('books');
 let html=template.replace(/<title>[^<]*<\/title>/,`<title>${esc(m.title)}</title>`);
 const set=(attr,key,value)=>{const re=new RegExp('<meta '+attr+'="'+key+'" content="[^"]*">');html=html.replace(re,`<meta ${attr}="${key}" content="${esc(value)}">`);};
 set('name','description',m.description);set('name','robots',m.noindex?'noindex, follow':'index, follow');
 for(const [key,val] of Object.entries({title:m.title,description:m.description,url:m.canonical,image:m.image,type:'website'}))set('property','og:'+key,val);
 for(const [key,val] of Object.entries({title:m.title,description:m.description,image:m.image}))set('name','twitter:'+key,val);
 html=html.replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${esc(m.canonical)}">`);
 html=html.replace('<script type="application/ld+json" id="structured-data">[]</script>',`<script type="application/ld+json" id="structured-data">${JSON.stringify(m.structured).replace(/</g,'\\u003c')}</script>`);
 html=html.replace('<main id="main" tabindex="-1"></main>',`<main id="main" tabindex="-1" data-static-route="${esc(route)}">${renderMarkup(route)}</main>`);
 return html;
}
for(const route of [...routes,'404']){
 const output=route==='404'?'dist/404.html':join('dist',route,'index.html');
 await mkdir(dirname(output),{recursive:true});
 await writeFile(output,renderDocument(route));
}
const ArtDir='dist/assets/art';await mkdir(ArtDir,{recursive:true});
for(const id of Object.keys({...DETAILED_PAGES,...ADVANCED_PAGES})){
 for(const colored of [false,true]){
  const svg=svgArt(id,{colored,uid:'thumb-'+id});
  await writeFile(join(ArtDir,id+'-'+(colored?'color':'line')+'.svg'),svg);
 }
}
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map(route=>'  <url><loc>'+SITE_ORIGIN+routePath(route)+'</loc></url>').join('\n')}\n</urlset>\n`);
console.log(`Built ${routes.length} static routes + 404, ${Object.keys({...DETAILED_PAGES,...ADVANCED_PAGES}).length*2} lazy-loadable artwork previews, sitemap and robots.txt.`);

await import('./phase5-printables.mjs');
