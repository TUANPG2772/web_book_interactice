import {mkdir,writeFile} from 'node:fs/promises';
import {createWriteStream} from 'node:fs';
import {finished} from 'node:stream/promises';
import PDFDocument from 'pdfkit';
import SVGtoPDF from 'svg-to-pdfkit';
import {Resvg} from '@resvg/resvg-js';
import {resources,packs,lessons,lessonSvg} from '../src/phase5-content.js';
import {svgArt} from '../src/art.js';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(x,y,t,size=12,weight='normal')=>'<text x="'+x+'" y="'+y+'" font-family="Helvetica,Arial,sans-serif" font-size="'+size+'" font-weight="'+weight+'" fill="#292522">'+esc(t)+'</text>';
function lines(x,y,t,max=42,size=12,gap=15){
 const words=t.split(/\s+/);let line='',all=[];for(const word of words){if(line.length+word.length+1>max&&line){all.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)all.push(line);
 return all.map((v,i)=>text(x,y+i*gap,v,size)).join('');
}
function nested(svg,x,y,w,h){return svg.replace(/<svg\b[^>]*>/,'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+(svg.match(/viewBox="([^"]+)"/)?.[1]||'0 0 400 420')+'" preserveAspectRatio="xMidYMid meet">');}
const box=(x,y,w,h,stroke='#382f2b',dash='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="none" stroke="'+stroke+'" stroke-width="1.4"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
function base(r,inner){return '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="780" viewBox="0 0 600 780"><rect width="600" height="780" fill="white"/>'+text(24,31,'HOMEPILATO STUDIO  /  '+r.type.toUpperCase(),12,'bold')+text(24,64,r.title,24,'bold')+text(24,84,r.theme+'  •  '+r.level+'  •  For personal use',11)+'<path d="M24 96H576" stroke="#292522" stroke-width="1.5"/>'+inner+'<path d="M24 737H576" stroke="#292522"/>'+text(24,755,'Original studio activity • not a printed-book excerpt',10)+text(24,771,'homepilato.store  |  Free for personal use.',10)+'</svg>';}
function artwork(r){return base(r,nested(svgArt(r.art,{uid:'print-'+r.id}),24,112,552,610));}
function lessonPage(r){let inner='';r.steps.forEach((s,i)=>{const col=i%2,row=Math.floor(i/2),x=25+col*280,y=108+row*225;inner+=box(x,y,270,213)+text(x+10,y+21,'STEP '+(i+1),12,'bold')+nested(lessonSvg(r,i+1),x+15,y+29,240,132)+lines(x+10,y+174,s,41,11,12);});inner+=box(25,563,550,159,'#999','5 4')+text(37,585,'YOUR TURN  |  Try a different shape or detail.',13,'bold');return base(r,inner);}
function worksheet(r){
 let inner=lines(24,119,r.task,82,13,17);
 if(r.id==='palette-play'){
  ['Main color','Supporting color','Accent color'].forEach((label,i)=>{let x=28+i*185;inner+=text(x,188,label,12,'bold');[0,1,2].forEach((j)=>{inner+=box(x+j*56,201,48,55)+text(x+j*56,270,['Light','Base','Dark'][j],10);});});
  inner+=text(25,298,'Try your palette on the motif.',14,'bold')+nested(svgArt(r.art,{uid:'palette-practice'}),70,309,460,410);
 } else if(r.id==='reef-story'){
  inner+=text(24,174,'Title: _______________________________________________',13);
  ['1  The main character','2  A place to explore','3  A surprising discovery'].forEach((label,i)=>{const y=190+i*178;inner+=box(24,y,552,163)+text(36,y+21,label,13,'bold')+'<path d="M36 '+(y+142)+'H563" stroke="#a3a3a3" stroke-dasharray="4 4"/>';});
 } else if(r.id==='pattern-lab'){
  inner+=text(24,184,'Create four motifs.',13,'bold');
  [0,1,2,3].forEach(i=>inner+=box(24+i*140,197,132,124)+text(35+i*140,215,String(i+1),11));
  inner+=text(24,353,'Repeat your favorite motif and vary every second one.',13,'bold');
  for(let row=0;row<4;row++)for(let col=0;col<6;col++)inner+=box(24+col*92,367+row*78,88,74,'#a4a4a4','4 4');
  inner+=text(24,706,'Fabric name: _________________________________________',13);
 } else {
  inner+=text(24,180,'Front illustration',13,'bold')+nested(svgArt(r.art,{uid:'card-winter'}),171,186,270,252)+text(24,450,'FOLD HERE',10,'bold')+'<path d="M24 461H576" stroke="#777" stroke-dasharray="6 5"/>'+text(24,490,'Your greeting:',13,'bold')+box(24,504,552,210,'#aaa','4 4');
 }
 return base(r,inner);
}
const render=r=>r.type==='Coloring page'?artwork(r):r.type==='Drawing lesson'?lessonPage(r):worksheet(r);
const dest='dist/assets';
await Promise.all(['printables','lessons','worksheets','social'].map(p=>mkdir(dest+'/'+p,{recursive:true})));
for(const r of lessons)for(let i=1;i<=4;i++)await writeFile(dest+'/lessons/'+r.id+'-'+i+'.svg',lessonSvg(r,i));
const pages=new Map(resources.map(r=>[r.id,render(r)]));
for(const r of resources){
 if(r.type==='Creative worksheet')await writeFile(dest+'/worksheets/'+r.id+'.svg',pages.get(r.id));
 const socialSvg=r.type==='Coloring page'?svgArt(r.art,{colored:true,uid:'social-'+r.id}):r.type==='Drawing lesson'?lessonSvg(r):pages.get(r.id);
 const resvg=new Resvg(socialSvg,{fitTo:{mode:'width',value:700},background:'#ffffff'});
 await writeFile(dest+'/social/'+r.id+'.png',resvg.render().asPng());
}
for(const size of ['A4','LETTER']){
 const name=size.toLowerCase();
 const make=async(id,items)=>{
  const doc=new PDFDocument({size,margin:0,autoFirstPage:false,compress:true,info:{Title:'HomePilato – '+id.replaceAll('-',' '),Author:'HomePilato Studio'}});
  const stream=createWriteStream(dest+'/printables/'+id+'-'+name+'.pdf');doc.pipe(stream);
  for(const r of items){doc.addPage({size,margin:0});const w=doc.page.width,h=doc.page.height,scale=Math.min((w-48)/600,(h-48)/780);SVGtoPDF(doc,pages.get(r.id),(w-600*scale)/2,(h-780*scale)/2,{width:600*scale,height:780*scale,preserveAspectRatio:'xMidYMid meet',warningCallback:()=>{}});}
  doc.end();await finished(stream);
 };
 for(const r of resources)await make(r.id,[r]);for(const pack of packs)await make('pack-'+pack.id,pack.items);
}
console.log('Built '+resources.length+' individual printable resources in two paper sizes and '+packs.length+' PDF packs.');
