import {extraRoutes,resourceMetadata} from './phase5-content.js';
import {visibleBooks} from './data.js';
export const SITE_ORIGIN='https://www.homepilato.store';
export const MAKER_ROUTE='scene-maker/how-to-draw-winter-things';
export const routePath=route=>route?'/'+route.replace(/^\/+|\/+$/g,'')+'/':'/';
export const assetUrl=value=>typeof value==='string'&&value.startsWith('./assets/')?value.slice(1):value;
export const htmlEscape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const siteName='Homepilato Studio';
const homeDescription='Explore Homepilato Studio’s coloring and step-by-step drawing books for kids, teens and adults. Try interactive coloring, find a favorite book and print original art.';
const sectionMeta={
 '': ['Coloring & Drawing Books for Creative Minds',homeDescription],
 books:['Explore All Coloring & Drawing Books','Browse nine original coloring and drawing books by age, theme and book type. Discover K-pop, kawaii, ocean, fashion, winter and vehicles.'],
 'how-to-draw':['How to Draw Books for Kids','Discover step-by-step drawing books featuring vehicles, ocean wonders, chibi animals, kawaii characters, fashion and winter activities.'],
 activities:['Free Coloring Pages & Creative Tools','Color 12 original detailed and advanced illustrations online, mix RGB colors, create gradients and textures, print blank pages or build a winter scene.'],
 about:['Our Story','Meet Homepilato Studio and discover our original coloring and step-by-step drawing books for curious minds.'],
 privacy:['Privacy','Learn how Homepilato Studio keeps wishlist, coloring and uploaded drawing data on your device.'],
 wishlist:['Your Wishlist','Your saved Homepilato Studio books, stored locally on your device.'],
 [MAKER_ROUTE]:['Winter Wonderland Maker','Scan a drawing, remove the paper background, arrange artwork in a winter scene, and download or print it. Your images stay on your device.']
};
export const routes=['','books','how-to-draw','activities','about','privacy','wishlist',MAKER_ROUTE,...visibleBooks.map(b=>'books/'+b.id),...extraRoutes];
export const sitemapRoutes=routes.filter(r=>r!=='wishlist');
export function readRoute(loc){
 const h=loc.hash||'';
 const legacy=h.startsWith('#/');
 const raw=(legacy?h.slice(2):loc.pathname.replace(/^\/+|\/+$/g,''));
 const [encoded,legacyQuery='']=raw.split('?');
 let route;
 try{route=decodeURIComponent(encoded).replace(/\/+$/g,'');}catch{route='404';}
 return {route,query:legacy?legacyQuery:(loc.search||'').replace(/^\?/,''),legacy,anchor:!legacy?h:''};
}
export function metaFor(route){
 const b=route.startsWith('books/')?visibleBooks.find(x=>route==='books/'+x.id):null;
 const extra=resourceMetadata(route);
 const known=Object.hasOwn(sectionMeta,route)||!!b||!!extra;
 const [title,description]=b?[b.fullTitle||b.title,b.description]:extra||sectionMeta[route]||['Page Not Found','This page is not available. Browse the Homepilato Studio collection.'];
 const path=routePath(known?route:'404'),canonical=SITE_ORIGIN+path;
 const image=SITE_ORIGIN+(b?assetUrl(b.coverImage):extra?extra[2]:route==='activities'?'/assets/social/ocean-reef.png':assetUrl(visibleBooks[0].coverImage));
 const noindex=!known||route==='wishlist';
 const data=[];
 if(route==='')data.push({'@context':'https://schema.org','@type':'WebSite',name:siteName,url:SITE_ORIGIN+'/'},{'@context':'https://schema.org','@type':'Organization',name:siteName,url:SITE_ORIGIN+'/'});
 if(route==='books'||route==='how-to-draw'){
  const list=visibleBooks.filter(x=>route==='books'||x.category==='How to Draw');
  data.push({'@context':'https://schema.org','@type':'ItemList',itemListElement:list.map((x,i)=>({'@type':'ListItem',position:i+1,url:SITE_ORIGIN+routePath('books/'+x.id),name:x.fullTitle||x.title}))});
 }
 if(b)data.push({'@context':'https://schema.org','@type':'Book',name:b.fullTitle||b.title,description:b.description,url:canonical,image,genre:b.category,...(b.author?{author:{'@type':'Organization',name:b.author}}:{}),...(b.amazonUrl?{sameAs:b.amazonUrl}:{})},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:SITE_ORIGIN+'/'},{'@type':'ListItem',position:2,name:'All books',item:SITE_ORIGIN+'/books/'},{'@type':'ListItem',position:3,name:b.title,item:canonical}]});
 return {title:title+' | '+siteName,description,canonical,image,noindex,structured:data};
}
export function applyMetadata(doc,route){
 const m=metaFor(route);
 doc.title=m.title;
 const set=(selector,attribute,val)=>doc.querySelector(selector)?.setAttribute(attribute,val);
 set('meta[name="description"]','content',m.description);
 set('link[rel="canonical"]','href',m.canonical);
 set('meta[name="robots"]','content',m.noindex?'noindex, follow':'index, follow');
 for(const [key,value] of Object.entries({title:m.title,description:m.description,url:m.canonical,image:m.image,type:'website'}))set('meta[property="og:'+key+'"]','content',value);
 for(const [key,value] of Object.entries({title:m.title,description:m.description,image:m.image}))set('meta[name="twitter:'+key+'"]','content',value);
 const json=doc.querySelector('#structured-data');if(json)json.textContent=JSON.stringify(m.structured);
}
