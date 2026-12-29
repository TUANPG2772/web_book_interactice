import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,existsSync} from 'node:fs';
import {visibleBooks,pageNames} from '../src/data.js';
import {routes,routePath,readRoute,metaFor,sitemapRoutes,SITE_ORIGIN} from '../src/seo.js';
import {svgArt} from '../src/art.js';
import {ADVANCED_PAGES} from '../src/advanced-art.js';
import {DETAILED_PAGES} from '../src/detailed-art.js';

test('clean URLs, legacy hash and in-page anchors preserve route and query',()=>{
 assert.deepEqual(readRoute(new URL('https://example.com/books/?theme=Vehicles')),{route:'books',query:'theme=Vehicles',legacy:false,anchor:''});
 assert.deepEqual(readRoute(new URL('https://example.com/#/books?theme=Vehicles')),{route:'books',query:'theme=Vehicles',legacy:true,anchor:''});
 assert.equal(readRoute(new URL('https://example.com/activities/#main')).route,'activities');
 assert.equal(routePath('books/foo'),'/books/foo/');
 assert.equal(metaFor('wishlist').noindex,true);assert.equal(metaFor('books/k-pop-chibi-coloring-book').noindex,true);
 assert.equal(new Set(routes.map(r=>metaFor(r).title)).size,routes.length);
});

test('prerendered routes ship content, crawlable links, valid metadata and real assets',()=>{
 execFileSync(process.execPath,['scripts/build.mjs']);
 for(const r of routes){
  const html=readFileSync('dist/'+(r?r+'/':'')+'index.html','utf8');
  assert.match(html,/<main id="main" tabindex="-1" data-static-route="/);
  assert.match(html,/<h1[ >]/);
  assert.ok(html.includes('href="'+metaFor(r).canonical+'"'));
  assert.ok(!html.includes('href="#/'));
  const json=html.match(/<script type="application\/ld\+json" id="structured-data">([^<]*)<\/script>/)[1];assert.deepEqual(JSON.parse(json),metaFor(r).structured);
 }
 for(const b of visibleBooks){
  const html=readFileSync('dist/books/'+b.id+'/index.html','utf8');
  assert.ok(html.includes(b.amazonUrl));assert.ok(html.includes(b.countLabel));assert.ok(html.includes('class="product-buy')||html.includes('class="button dark product-buy'));
  for(const sample of b.interiorPreviews||[])assert.ok(existsSync('dist/'+sample.src.replace(/^\.\//,'')));
  const stem=b.coverImage.split('/').at(-1).replace(/\.webp$/,'');assert.ok(existsSync('dist/assets/covers/responsive/'+stem+'-360.webp'));assert.ok(existsSync('dist/assets/covers/responsive/'+stem+'-720.webp'));
 }
 for(const id of Object.keys({...ADVANCED_PAGES,...DETAILED_PAGES}))for(const mode of ['line','color'])assert.ok(existsSync('dist/assets/art/'+id+'-'+mode+'.svg'));
 const xml=readFileSync('dist/sitemap.xml','utf8');for(const r of sitemapRoutes)assert.ok(xml.includes(SITE_ORIGIN+routePath(r)));assert.doesNotMatch(xml,/wishlist|k-pop-chibi-coloring-book|#\//);
 const maker=readFileSync('dist/scene-maker/how-to-draw-winter-things/index.html','utf8');assert.match(maker,/id="scene-maker"/);
 const notFound=readFileSync('dist/404.html','utf8');assert.match(notFound,/noindex, follow/);assert.match(notFound,/Page not found/);
});

test('advanced artwork labels match current display names and keyboard requires one Tab stop',()=>{
 const id='royal-peacock';
 assert.ok(svgArt(id).includes(pageNames[id]+' illustration'));
 const svg=svgArt(id,{interactive:true});assert.equal((svg.match(/tabindex="0"/g)||[]).length,1);
 assert.match(svg,/tabindex="-1"/);
 assert.ok(!Object.hasOwn(ADVANCED_PAGES,'dream-balloon'));
});
