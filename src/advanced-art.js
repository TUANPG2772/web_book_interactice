// Original ornamental artwork for the Advanced collection.
// All ornaments are closed SVG regions with stable, individually paintable IDs.
export const ADVANCED_PAGES={
 'lotus-mandala':{title:'Celestial lotus mandala',book:'cozy-love-valentines-coloring-book',caption:'Layered lotus petals, jewel motifs and intricate radial ornament'},
 'moonlit-owl':{title:'Moonlit woodland owl',book:'k-pop-warrior-coloring-book',caption:'An ornamental owl surrounded by moon phases, leaves and blossoms'},
 'koi-lotus-pond':{title:'Koi and lotus sanctuary',book:'how-to-draw-everything-ocean',caption:'Two patterned koi, water lilies and flowing botanical details'},
 'art-nouveau-butterfly':{title:'Art Nouveau butterfly',book:'how-to-draw-fashion',caption:'An ornate symmetrical butterfly framed by botanical stained glass'},
 'royal-peacock':{title:'Botanical folding fan',book:'how-to-draw-fashion',caption:'A painted folding fan with flowing radial petals, floral ornament and silk tassel'},
 'enchanted-elephant':{title:'Art Nouveau iris window',book:'how-to-draw-everything-chibi',caption:'A floral stained-glass rosette with lilies and curved ornamental borders'}
};
const colors={ink:'#342d3e',cream:'#fff1c7',white:'#fdfbf0',gold:'#e5b956',amber:'#f6cf7b',coral:'#e57985',rose:'#da95b9',pink:'#f1b8ce',plum:'#9d6da5',violet:'#b0a2d5',blue:'#78b7d8',deep:'#6684ae',teal:'#67b7b4',mint:'#9bceb2',leaf:'#64a78c',darkleaf:'#4c8479',sand:'#d9bb91',brown:'#ac826e',peach:'#efb08a'};
const N=v=>Number(v.toFixed(2));
const pol=(r,a)=>[N(r*Math.cos(a*Math.PI/180)),N(r*Math.sin(a*Math.PI/180))];
const pt=(r,a)=>pol(r,a).join(' ');
export function advancedArtwork(kind){
 if(!ADVANCED_PAGES[kind])return null;
 const regions=[];let details='';
 const shape=(tag,id,attrs,color,transform='')=>regions.push({tag,id,attrs:transform?{...attrs,transform}:attrs,color:colors[color]||color});
 const p=(id,d,color,transform='')=>shape('path',id,{d},color,transform);
 const e=(id,cx,cy,rx,ry,color,transform='')=>shape('ellipse',id,{cx,cy,rx,ry},color,transform);
 const r=(id,x,y,width,height,rx,color,transform='')=>shape('rect',id,{x,y,width,height,rx},color,transform);
 const stroke=(d,transform='',width=1.1)=>{details+='<path d="'+d+'"'+(transform?' transform="'+transform+'"':'')+' fill="none" stroke-width="'+width+'" stroke-linecap="round"/>';};
 const dot=(x,y,R=1.6,transform='')=>{details+='<circle cx="'+x+'" cy="'+y+'" r="'+R+'"'+(transform?' transform="'+transform+'"':'')+' fill="#302d33" stroke="none"/>';};
 const leaf=(id,x,y,dx,dy,col='leaf',t='')=>{p(id,'M'+x+' '+y+' Q'+N(x+dx*.23-dy*.3)+' '+N(y+dy*.23+dx*.3)+' '+N(x+dx)+' '+N(y+dy)+' Q'+N(x+dx*.74+dy*.3)+' '+N(y+dy*.74-dx*.3)+' '+x+' '+y+'Z',col,t);stroke('M'+N(x+dx*.18)+' '+N(y+dy*.18)+'L'+N(x+dx*.78)+' '+N(y+dy*.78),t,.85);};
 const blossom=(id,x,y,s,col='rose',petals=6,t='')=>{
  for(let i=0;i<petals;i++){const a=i*360/petals,transform=(t?t+' ':'')+'translate('+x+' '+y+') rotate('+a+')';
   p(id+'-petal-'+i,'M0 0Q'+(-s*.45)+' '+(-s*.48)+' '+(-s*.24)+' '+(-s*.85)+'Q0 '+(-s*1.1)+' '+(s*.24)+' '+(-s*.85)+'Q'+(s*.45)+' '+(-s*.48)+' 0 0Z',col,transform);
  }e(id+'-centre',x,y,s*.29,s*.29,'gold',t);
 };
 const jewel=(id,x,y,w,h,col='gold',t='')=>{
  p(id,'M'+x+' '+(y-h)+'Q'+(x+w)+' '+(y-h*.23)+' '+(x+w)+' '+y+'Q'+(x+w*.75)+' '+(y+h*.62)+' '+x+' '+(y+h)+'Q'+(x-w*.75)+' '+(y+h*.62)+' '+(x-w)+' '+y+'Q'+(x-w)+' '+(y-h*.23)+' '+x+' '+(y-h)+'Z',col,t);
 };
 const star=(id,x,y,s,col='gold',t='')=>p(id,'M'+x+' '+(y-s)+'Q'+(x+s*.23)+' '+(y-s*.23)+' '+(x+s)+' '+y+'Q'+(x+s*.23)+' '+(y+s*.23)+' '+x+' '+(y+s)+'Q'+(x-s*.23)+' '+(y+s*.23)+' '+(x-s)+' '+y+'Q'+(x-s*.23)+' '+(y-s*.23)+' '+x+' '+(y-s)+'Z',col,t);
 function petal(id,base,tip,w,col,t,inner){
  p(id,'M0 '+(-base)+'C'+(-w*.9)+' '+(-base-9)+' '+(-w)+' '+(-tip+22)+' 0 '+(-tip)+'C'+w+' '+(-tip+22)+' '+(w*.9)+' '+(-base-9)+' 0 '+(-base)+'Z',col,t);
  if(inner){const lo=base+5,hi=tip-13,iw=w*.42;p(id+'-inner','M0 '+(-lo)+'Q'+(-iw)+' '+(-hi+10)+' 0 '+(-hi)+'Q'+iw+' '+(-hi+10)+' 0 '+(-lo)+'Z',inner,t);}
 }
 const frame=(id,col='gold')=>{
  r(id+'-outer',14,14,372,392,21,col);
  r(id+'-inner',22,22,356,376,16,'cream');
  // Outer band remains colorable; inset region is the illustration's ground.
 };
 if(kind==='lotus-mandala'){
  // Symmetric concentric layers without opaque hidden elements.
  const T='translate(200 210)';
  e('outer-halo',200,210,185,185,'deep');
  e('outer-ring',200,210,179,179,'cream');
  // Thirty-two alternating arched stained-glass tiles form a gemstone wreath.
  for(let i=0;i<32;i++){const angle=i*360/32,t=T+' rotate('+angle+')';
   p('rim-tile-'+i,'M-16 -158 Q-18 -171 0 -178Q18 -171 16 -158Q0 -151 -16 -158Z',i%2?'gold':'violet',t);
   e('rim-inset-'+i,0,-167,4.7,5.7,i%2?'coral':'teal',t);
  }
  e('inside-halo',200,210,154,154,'blue');
  // Broad pointed petals with nested elongated lacelike details.
  for(let i=0;i<16;i++){const t=T+' rotate('+(i*22.5)+')';
   petal('lotus-outer-'+i,81,155,31,i%2?'rose':'teal',t,i%2?'cream':'mint');
   jewel('outer-jewel-'+i,0,-119,5.5,10,i%2?'gold':'deep',t);
   leaf('outer-side-left-'+i,-9,-104,-10,-18,i%2?'pink':'leaf',t);
   leaf('outer-side-right-'+i,9,-104,10,-18,i%2?'pink':'leaf',t);
  }
  // Subtle faceted heart ring between the large outer petals and center.
  e('middle-disc',200,210,91,91,'gold');
  for(let i=0;i<16;i++){const t=T+' rotate('+(i*22.5+11.25)+')';
   petal('middle-petal-'+i,39,92,16,i%2?'violet':'coral',t,i%2?'white':'peach');
   jewel('middle-inset-'+i,0,-65,3.8,7.1,i%2?'deep':'gold',t);
  }
  e('center-ring',200,210,45,45,'mint');
  for(let i=0;i<12;i++){const t=T+' rotate('+(i*30)+')';petal('heart-petal-'+i,12,45,9.6,i%2?'pink':'teal',t,i%2?'cream':'blue');}
  e('heart-circle',200,210,13,13,'gold');
  e('heart-core',200,210,7,7,'coral');
  // Tiny celestial motifs fill the page corners without competing with the mandala.
  [[33,35],[367,35],[33,385],[367,385]].forEach(([x,y],j)=>{
   star('corner-star-'+j,x,y,12,'gold');
   const sx=x<200?1:-1,sy=y<210?1:-1;
   leaf('corner-leaf-a-'+j,x+sx*2,y+sy*12,sx*25,sy*26,'teal');
   leaf('corner-leaf-b-'+j,x+sx*12,y+sy*2,sx*26,sy*25,'rose');
   e('corner-bead-'+j,x+sx*22,y+sy*12,4,4,'violet');
  });
 }
 if(kind==='moonlit-owl'){
  // Tall Art Nouveau panel; borders of tiny stars and a crescent frame the owl.
  r('owl-background',18,16,364,388,23,'cream');
  p('arch-field','M42 384V184Q42 34 200 29Q358 34 358 184V384Z','deep');
  p('inner-night','M52 374V184Q52 47 200 41Q348 47 348 184V374Z','blue');
  e('moon-disc',200,83,36,36,'amber');e('moon-shadow',214,72,26,26,'cream');
  for(let i=1;i<12;i++){const a=195+i*13.7,[x,y]=pol(130,a);star('arch-star-'+i,200+x,183+y,4.5+(i%3),i%2?'gold':'white');}
  [[74,146,6],[306,162,6],[87,225,5],[313,225,5],[86,285,5],[314,276,5]].forEach((a,i)=>star('sky-speck-'+i,...a,'gold'));
  // Ornamental branches and leaf sprays occupy the side margins.
  for(let side=0;side<2;side++){
   const t=side?'translate(400 0) scale(-1 1)':'';
   p('side-vine-'+side,'M64 349Q37 267 71 205Q88 167 67 118L73 115Q97 168 79 207Q45 270 72 348Z','brown',t);
   [[64,317,-15,-24],[62,293,17,-25],[63,268,-16,-25],[69,244,17,-25],[75,221,-16,-22],[82,197,15,-24],[81,174,-19,-21],[77,151,15,-23],[70,131,-13,-19]].forEach((a,i)=>leaf('vine-leaf-'+side+'-'+i,...a,i%2?'mint':'leaf',t));
   blossom('vine-bloom-'+side,67,105,13,'rose',6,t);blossom('vine-bloom-low-'+side,67,320,13,'pink',6,t);
  }
  // Tail feathers sit behind the body and extend to a carved branch.
  for(let i=0;i<7;i++){const x=158+i*13.8,t='rotate('+((i-3)*5)+' '+x+' 292)';
   p('tail-feather-'+i,'M'+(x-9)+' 278Q'+(x-15)+' 319 '+x+' 353Q'+(x+15)+' 319 '+(x+9)+' 278Z',i%2?'violet':'teal',t);
   stroke('M'+x+' 329V338',t,1);
  }
  p('owl-body','M117 147Q108 192 113 238Q124 311 200 328Q276 311 287 238Q292 192 283 147Q200 103 117 147Z','sand');
  p('owl-belly','M145 188Q200 176 255 188Q271 238 253 272Q230 313 200 316Q170 313 147 272Q129 238 145 188Z','cream');
  // Individual chest feathers: a dense scalloped mosaic with thin interior creases.
  const rowWidths=[5,6,7,7,6,5,3];
  rowWidths.forEach((n,row)=>{if(row===0)return;const y=197+row*16.4,gap=15.1,x0=200-(n-1)*gap/2;
   for(let j=0;j<n;j++){const x=x0+j*gap;
    p('chest-feather-'+row+'-'+j,'M'+(x-7.3)+' '+y+'Q'+(x-6)+' '+(y-4)+' '+x+' '+(y-3)+'Q'+(x+6)+' '+(y-4)+' '+(x+7.3)+' '+y+'Q'+(x+6)+' '+(y+11)+' '+x+' '+(y+14)+'Q'+(x-6)+' '+(y+11)+' '+(x-7.3)+' '+y+'Z',['cream','amber','pink','sand','violet'][(row+j)%5]);
    stroke('M'+x+' '+(y+1)+'q-1.7 4 0 8','',.7);
   }
  });
  // Each wing has a large elegant contour, layered coverts, and long primaries.
  for(let side=0;side<2;side++){
   const t=side?'translate(400 0) scale(-1 1)':'';
   p('wing-base-'+side,'M120 173Q84 201 94 264Q103 302 145 314Q167 269 153 222Q145 187 120 173Z','deep',t);
   const long=[[110,246,123,302],[119,238,134,308],[128,235,145,304],[137,235,153,290]];
   long.forEach(([x,y,ex,ey],i)=>{p('wing-primary-'+side+'-'+i,'M'+(x-6)+' '+y+'Q'+(x-12)+' '+(y+25)+' '+ex+' '+ey+'Q'+(ex+11)+' '+(ey-28)+' '+(x+6)+' '+y+'Z',['violet','teal','mint','rose'][i],t);stroke('M'+x+' '+(y+6)+'Q'+x+' '+(y+27)+' '+ex+' '+(ey-10),t,.8);});
   [[111,190,9],[125,190,9],[103,209,8],[118,209,9],[134,210,9],[105,227,8],[121,227,9],[137,228,8]].forEach(([x,y,w],i)=>{
    p('wing-covert-'+side+'-'+i,'M'+(x-w)+' '+y+'Q'+x+' '+(y-11)+' '+(x+w)+' '+y+'Q'+(x+w)+' '+(y+12)+' '+x+' '+(y+18)+'Q'+(x-w)+' '+(y+12)+' '+(x-w)+' '+y+'Z',i%3===0?'gold':i%2?'mint':'violet',t);
    jewel('wing-jewel-'+side+'-'+i,x,y+4,2.7,5.3,'cream',t);
   });
  }
  // Crown and eyes: symmetrical feather tufts, detailed rings and a warm beak.
  p('owl-head','M112 154Q99 119 112 89L145 109Q170 95 200 104Q230 95 255 109L288 89Q301 119 288 154Q286 191 255 205Q200 220 145 205Q114 191 112 154Z','brown');
  p('left-ear-tuft','M113 93Q120 121 153 120L133 109Z','amber');
  p('right-ear-tuft','M287 93Q280 121 247 120L267 109Z','amber');
  for(let side=0;side<2;side++){const t=side?'translate(400 0) scale(-1 1)':'';
   p('facial-disc-'+side,'M151 116Q185 110 197 151Q196 183 177 196Q154 205 132 188Q109 169 120 143Q127 126 151 116Z','cream',t);
   e('eye-ring-'+side,157,157,27,28,'gold',t);
   for(let i=0;i<12;i++){const a=i*30,[dx,dy]=pol(21,a);jewel('eye-bead-'+side+'-'+i,157+dx,157+dy,3.3,5.1,i%2?'rose':'violet',(t?t+' ':'')+'rotate('+a+' '+(157+dx)+' '+(157+dy)+')');}
   e('iris-'+side,157,157,15.4,16.4,'teal',t);e('pupil-'+side,157,157,8.5,10,'ink',t);e('eye-glint-'+side,154,153,3.2,3.2,'white',t);
   p('brow-feather-'+side,'M128 129Q151 110 190 142Q176 119 149 117Q137 118 128 129Z','violet',t);
   [[130,181],[144,192],[161,194],[177,184]].forEach(([x,y],i)=>jewel('face-mark-'+side+'-'+i,x,y,3.6,5.1,i%2?'peach':'rose',t));
  }
  p('owl-beak','M200 168Q211 175 207 187L200 199 193 187Q189 175 200 168Z','amber');
  for(let i=0;i<5;i++){const x=180+i*10;jewel('brow-jewel-'+i,x,119+Math.abs(2-i)*4,4.4,7.6,i%2?'rose':'gold');}
  // Branch and little engraved rings form a stable base for the illustration.
  p('branch','M35 344Q110 329 175 342Q270 350 365 333L369 354Q275 374 173 357Q108 349 35 365Z','brown');
  stroke('M45 352Q97 340 158 350M220 356Q286 364 353 344','',1.35);
  for(let side=0;side<2;side++){const x=side?229:171;for(let i=0;i<3;i++)p('talon-'+side+'-'+i,'M'+(x+i*9-3)+' 339q-2-12 3-15q5-2 7 7v14q-2 7-7 1Z','gold');}
  [[94,370],[306,370]].forEach(([x,y],i)=>blossom('branch-flower-'+i,x,y,14,'rose',7));
 }
 if(kind==='koi-lotus-pond'){
  // Fine asymmetrical pond composition: interleaved fish, lily pads, flowers and ripples.
  r('pond-border',18,18,364,384,24,'deep');
  r('pond-water',26,26,348,368,18,'blue');
  const ripple=(id,x,y,rx,ry)=>{e(id+'-outer',x,y,rx,ry,'teal');e(id+'-inner',x,y,rx-3.3,ry-3.3,'blue');};
  // Ripple shapes are intentionally placed at edges, leaving the koi as focal points.
  ripple('upper-ripple',297,61,43,20);ripple('lower-ripple',90,365,49,21);ripple('small-ripple',349,244,17,12);
  const lily=(id,x,y,s,rotation=0)=>{
   const t='translate('+x+' '+y+') rotate('+rotation+')';
   p(id+'-pad','M0 0L'+s+' '+(-s*.15)+'A'+s+' '+s*.72+' 0 1 1 '+(s*.78)+' '+(-s*.5)+'Z','leaf',t);
   for(let i=0;i<7;i++){const a=35+i*40,[xe,ye]=pol(s*.76,a);stroke('M0 0Q'+N(xe*.64)+' '+N(ye*.39)+' '+xe+' '+N(ye*.72),t,.8);}
   if(!['pad-top','pad-bottom'].includes(id))e(id+'-dew',-s*.27,-s*.26,s*.14,s*.12,'mint',t);
  };
  lily('pad-top',93,73,37,-25);lily('pad-left',53,184,24,25);lily('pad-bottom',300,351,40,145);lily('pad-right',343,284,22,-25);
  // Lotus has multi-tier petals with inset tear shapes.
  function lotus(id,x,y,s){
   const T='translate('+x+' '+y+')';
   function lobe(i,n,tag,base,tip,w,col,innerCol,offset=0){
    const t=T+' rotate('+(i*360/n+offset)+')',h=tip-base;
    p(id+'-'+tag+'-'+i,'M0 '+(-base)+'C'+N(-w)+' '+N(-base-h*.28)+' '+N(-w*.86)+' '+N(-tip+h*.27)+' 0 '+(-tip)+'C'+N(w*.86)+' '+N(-tip+h*.27)+' '+N(w)+' '+N(-base-h*.28)+' 0 '+(-base)+'Z',col,t);
    if(innerCol&&h>14){const b=base+4,t2=tip-5,iw=w*.37; p(id+'-'+tag+'-centre-'+i,'M0 '+(-b)+'Q'+N(-iw)+' '+N(-(b+t2)/2)+' 0 '+(-t2)+'Q'+N(iw)+' '+N(-(b+t2)/2)+' 0 '+(-b)+'Z',innerCol,t);}
   }
   for(let i=0;i<10;i++)lobe(i,10,'outer',s*.42,s,s*.31,i%2?'rose':'pink','cream');
   for(let i=0;i<7;i++)lobe(i,7,'inner',s*.15,s*.61,s*.24,i%2?'violet':'coral',null,25);
   e(id+'-heart',x,y,s*.22,s*.22,'gold');
   for(let i=0;i<6;i++){const [dx,dy]=pol(s*.12,i*60);dot(x+dx,y+dy,Math.max(.8,s*.027));}
  }
  lotus('lotus-one',87,63,32);lotus('lotus-two',312,358,34);lotus('lotus-mini',59,295,24);
  function koi(id,cx,cy,rotation,base,pattern){
   const T='translate('+cx+' '+cy+') rotate('+rotation+')';
   // Graceful almond-shaped fins and split fan tail.
   p(id+'-tail-left','M0 53Q-39 68-50 95Q-25 92-14 112Q6 97 6 65Z','rose',T);
   p(id+'-tail-right','M0 53Q39 68 50 95Q25 92 14 112Q-6 97-6 65Z','gold',T);
   for(let s of [-1,1])for(let i=0;i<4;i++){const dx=s*(12+i*8);stroke('M0 65Q'+N(dx*.68)+' 78 '+dx+' '+(93+i%2*5),T,.9);}
   p(id+'-pectoral-left','M-23 -25Q-70 -10-59 37Q-39 32-22 7Z',pattern,T);
   p(id+'-pectoral-right','M23 -25Q70 -10 59 37Q39 32 22 7Z',pattern,T);
   for(let s of [-1,1])for(let i=0;i<4;i++)stroke('M'+(s*25)+' -12Q'+(s*(35+i*3))+' '+(i*4)+' '+(s*(45+i*3))+' '+(18+i*4),T,.85);
   p(id+'-body','M0 -77Q39 -74 35 -36Q34 17 16 45Q10 55 8 66H-8Q-10 55-16 45Q-34 17-35 -36Q-39 -74 0 -77Z',base,T);
   // Separate scales taper from a generous shoulder to narrower tail rows.
   const widths=[25,29,28,27,24,19,14],steps=[3,4,4,4,3,3,2];
   for(let row=0;row<widths.length;row++){
    const n=steps[row],half=widths[row],y=-31+row*11.5,gap=half*2/n;
    for(let j=0;j<n;j++){const x=-half+gap*(j+.5),w=gap*.47;
     p(id+'-scale-'+row+'-'+j,'M'+N(x-w)+' '+y+'Q'+x+' '+N(y-5)+' '+N(x+w)+' '+y+'Q'+N(x+w*.8)+' '+N(y+9)+' '+x+' '+N(y+12)+'Q'+N(x-w*.8)+' '+N(y+9)+' '+N(x-w)+' '+y+'Z',(row+j)%5===0?pattern:(row+j)%3===0?'cream':base,T);
     stroke('M'+N(x-w*.48)+' '+N(y+3)+'Q'+x+' '+N(y+7)+' '+N(x+w*.48)+' '+N(y+3),T,.7);
    }
   }
   p(id+'-head-mark','M0 -75Q20 -71 21 -57Q5 -47-6 -56Q-15 -65 0 -75Z',pattern,T);
   e(id+'-eye-left',-22,-54,5.6,5.6,'cream',T);e(id+'-eye-right',22,-54,5.6,5.6,'cream',T);dot(-22,-54,2.1,T);dot(22,-54,2.1,T);
   stroke('M-9 -73Q0 -77 9 -73M-11 -75q-10-10-17-3M11 -75q10-10 17-3',T,1.25);
   jewel(id+'-head-jewel',0,-45,5.8,8.2,'gold',T);
  }
  koi('koi-left',120,176,-28,'cream','coral');
  koi('koi-right',276,239,155,'gold','teal');
  // Reeds, buds, and smaller floating botanical pieces in the negative spaces.
  [[46,343,-4,-21],[39,343,-8,-20],[52,344,17,-17],[350,96,-13,40],[360,96,-5,43],[341,104,7,31],[199,359,-15,-27],[201,363,7,-38],[206,364,19,-23]].forEach((a,i)=>leaf('aquatic-leaf-'+i,...a,i%2?'mint':'leaf'));
  [[73,112,4],[48,134,5],[334,113,5],[346,128,3.8],[195,72,7],[215,88,4],[174,369,5],[232,375,6],[141,357,5]].forEach(([x,y,s],i)=>e('bubble-'+i,x,y,s,s,'white'));
  [[217,56,12],[190,341,11],[346,329,10],[53,239,9]].forEach(([x,y,s],i)=>blossom('floating-flower-'+i,x,y,s,'pink',6));
  stroke('M110 38Q144 43 163 35M116 45Q144 51 164 43M330 186q23 8 36-7M334 192q21 6 30-5M35 255q20-7 27 1M145 383q20-5 35-1M243 45q13 7 27 3','',1.1);
 }
 if(kind==='art-nouveau-butterfly'){
  // Glass-panel composition with carved frame and a symmetrical botanical butterfly.
  frame('glass-frame');
  p('glass-arch','M35 380V165Q35 56 200 36Q365 56 365 165V380Z','blue');
  p('glass-central-light','M47 372V168Q47 68 200 47Q353 68 353 168V372Z','cream');
  // Concentric top halo, shaped panels and a low floral frame.
  e('glass-sun-outer',200,91,39,39,'gold');e('glass-sun-inner',200,91,29,29,'amber');
  for(let i=0;i<12;i++){const [dx,dy]=pol(34,i*30);e('glass-sun-gem-'+i,200+dx,91+dy,3.4,3.4,i%2?'violet':'coral');}
  for(let side=0;side<2;side++){
   const t=side?'translate(400 0) scale(-1 1)':'';
   p('upper-glass-panel-'+side,'M49 166Q53 97 116 70L151 112Q87 126 61 170Z','teal',t);
   p('glass-panel-ribbon-'+side,'M53 146Q75 96 116 80L129 96Q79 121 65 155Z','mint',t);
   p('side-glass-panel-'+side,'M46 177Q70 170 84 188L81 278Q64 301 46 299Z','violet',t);
   p('glass-lower-panel-'+side,'M46 309Q92 297 122 340L111 372H46Z','mint',t);
   // Upper wings: flowing scalloped outer silhouette, inner veins and jewels.
   p('upper-wing-'+side,'M195 203Q155 115 81 119Q55 123 62 151Q67 173 57 182Q49 205 74 221Q61 247 92 255Q114 279 149 251Q178 240 195 203Z','violet',t);
   p('upper-wing-inner-'+side,'M187 201Q152 134 89 131Q74 131 76 147Q82 173 69 183Q62 198 88 215Q78 234 101 243Q126 259 148 239Q174 224 187 201Z','rose',t);
   p('wing-vein-top-'+side,'M181 194Q143 157 95 143Q88 155 103 169Q139 179 181 194Z','pink',t);
   p('wing-vein-mid-'+side,'M183 201Q133 180 83 183Q75 196 98 207Q140 214 183 201Z','teal',t);
   p('wing-vein-low-'+side,'M183 207Q141 222 100 220Q92 234 110 241Q150 241 183 207Z','mint',t);
   // Fine Art Nouveau cells in each broad wing compartment.
   [[94,143,7,10,-44],[106,151,6,9,-42],[118,158,6,9,-35],[130,165,6,8,-34],[142,171,5,8,-29],[92,195,6,9,-78],[107,195,6,9,-77],[123,197,6,9,-76],[139,199,6,8,-74],[153,200,5,7,-70],[110,230,5,8,-100],[126,229,6,9,-105],[141,225,6,9,-112],[155,218,5,8,-120]].forEach(([x,y,w,h,a],i)=>jewel('wing-cell-'+side+'-'+i,x,y,w,h,i%3===0?'gold':i%2?'cream':'blue',(t?t+' ':'')+'rotate('+a+' '+x+' '+y+')'));
   [[68,148],[63,181],[75,216],[89,242],[112,251],[133,246]].forEach(([x,y],i)=>e('upper-edge-bead-'+side+'-'+i,x,y,3.9,3.9,i%2?'gold':'cream',t));
   // Lower wings in a second organic panel, ornamented with stylized eye spots.
   p('lower-wing-'+side,'M189 211Q151 234 131 256Q99 275 98 307Q94 334 120 337Q137 359 159 339Q178 347 184 322Q195 296 198 243Z','deep',t);
   p('lower-wing-inner-'+side,'M188 228Q163 246 143 265Q114 284 111 304Q109 323 127 323Q141 342 157 326Q171 332 178 313Q191 282 188 228Z','teal',t);
   p('lower-wing-band-'+side,'M123 298Q138 270 173 250Q166 290 142 317Q131 318 123 298Z','gold',t);
   p('lower-eye-'+side,'M144 286Q130 278 123 295Q121 309 137 317Q158 313 161 297Q157 286 144 286Z','violet',t);
   e('lower-iris-'+side,141,301,10,10,'rose',t);e('lower-pupil-'+side,141,301,4,5,'cream',t);
   [[160,265,5,9,31],[168,254,4,8,32],[155,276,4,7,24],[174,287,4.8,9,15],[168,307,4,8,25],[161,321,4,7,35]].forEach(([x,y,w,h,a],i)=>jewel('lower-cell-'+side+'-'+i,x,y,w,h,i%2?'rose':'mint',(t?t+' ':'')+'rotate('+a+' '+x+' '+y+')'));
   [[109,303],[112,319],[126,332],[147,336],[169,326]].forEach(([x,y],i)=>e('lower-edge-bead-'+side+'-'+i,x,y,3.5,3.5,i%2?'gold':'cream',t));
   // Botanical ornaments follow an S-curve outside the butterfly.
   p('botanical-stem-'+side,'M67 358Q87 293 65 255Q56 235 55 218L62 217Q64 240 73 254Q98 300 75 359Z','darkleaf',t);
   [[73,343,-22,-13],[80,324,17,-17],[81,302,-19,-18],[77,281,17,-18],[68,260,-18,-14],[62,241,14,-17]].forEach((q,i)=>leaf('glass-leaf-'+side+'-'+i,...q,i%2?'mint':'leaf',t));
   blossom('glass-blossom-'+side,72,357,19,'rose',8,t);
   blossom('glass-small-blossom-'+side,101,365,12,'gold',7,t);
   blossom('glass-top-blossom-'+side,126,72,15,'rose',7,t);
  }
  // Body and antennae remain centered and unobscured.
  e('butterfly-abdomen',200,255,11,45,'deep');
  for(let i=0;i<7;i++){let y=220+i*10;p('abdomen-segment-'+i,'M191 '+y+'Q200 '+(y-3)+' 209 '+y+'L208 '+(y+7)+'Q200 '+(y+10)+' 192 '+(y+7)+'Z',i%2?'teal':'gold');}
  e('butterfly-thorax',200,199,14,28,'violet');jewel('thorax-jewel',200,198,7,13,'gold');
  e('butterfly-head',200,173,10,12,'deep');dot(196,171,2);dot(204,171,2);
  stroke('M196 164Q171 124 153 137Q146 147 159 151M204 164Q229 124 247 137Q254 147 241 151','',1.8);
  e('antenna-l',159,151,3.7,3.7,'gold');e('antenna-r',241,151,3.7,3.7,'gold');
  jewel('bottom-center-jewel',200,367,13,20,'rose');
  for(let i=0;i<5;i++){let x=172+i*14;e('bottom-jewel-'+i,x,390,4.6,4.6,i%2?'teal':'gold');}
 }
 // The revised collection uses distinct silhouettes and balanced Art Nouveau
 // ornament, not overlapped grids. Large negative spaces are intentional.
 const newKinds=['royal-peacock','enchanted-elephant'];
 const shades=['rose','gold','teal','violet','blue','mint'];
 const mirror='translate(400 0) scale(-1 1)';
 const branch=(id,x,y,dx,dy,t='')=>{
   // A single continuous stem, with closed leaves arranged progressively.
   p(id+'-stem',`M${x-2} ${y} Q${x+dx*.42-5} ${y+dy*.53} ${x+dx-2} ${y+dy} L${x+dx+2} ${y+dy} Q${x+dx*.42+5} ${y+dy*.53} ${x+2} ${y} Z`,'darkleaf',t);
   for(let j=1;j<=4;j++){
    const f=j/5, bx=N(x+dx*f),by=N(y+dy*f);
    leaf(id+'-leaf-l-'+j,bx,by,-13,-14,'leaf',t);
    leaf(id+'-leaf-r-'+j,bx,by-8,14,-15,'mint',t);
   }
 };
 const panel=(id,x=25,y=25,w=350,h=370)=>{
   r(id+'-frame',x,y,w,h,19,'deep');
   r(id+'-paper',x+7,y+7,w-14,h-14,14,'cream');
 };
 // A flower with staggered elegant curled petals, a separate inner crown,
 // and fine non-interactive creases contained in its visible petal shapes.
 function bloom(id,x,y,s,hue='rose',n=8,t=''){
  const u=(t?t+' ':'')+'translate('+x+' '+y+')';
  for(let i=0;i<n;i++){
   const a=i*360/n, v=u+' rotate('+a+')';
   p(id+'-petal-'+i,`M0 ${-s*.23} C${-s*.36} ${-s*.42} ${-s*.35} ${-s*.86} 0 ${-s} C${s*.33} ${-s*.84} ${s*.36} ${-s*.42} 0 ${-s*.23}Z`,hue,v);
   if(s>=25)p(id+'-petal-inset-'+i,`M0 ${-s*.39} Q${-s*.12} ${-s*.62} 0 ${-s*.82} Q${s*.12} ${-s*.62} 0 ${-s*.39}Z`,i%2?'pink':'cream',v);
  }
  e(id+'-crown',x,y,s*.25,s*.25,'gold',t);
  if(s>=24)e(id+'-center',x,y,s*.12,s*.12,'amber',t);
 }
 if(kind==='royal-peacock'){
  // A hand-crafted Art Nouveau folding fan. The open fan is a continuous
  // silhouette, split into radial panels with floral insets and slim ribs.
  panel('fan');
  p('fan-arch','M42 375V165Q42 54 200 38Q358 54 358 165V375Z','cream');
  const T='translate(200 263)';
  const fanStart=-168,fanEnd=-12,count=12;
  const arc=(lo,hi,a,b)=>'M'+pt(lo,a)+'L'+pt(hi,a)+'A'+hi+' '+hi+' 0 0 1 '+pt(hi,b)+'L'+pt(lo,b)+'A'+lo+' '+lo+' 0 0 0 '+pt(lo,a)+'Z';
  // The outer fan body and decorative continuous edge.
  p('fan-shell',arc(30,163,fanStart,fanEnd),'deep',T);
  for(let i=0;i<count;i++){
   const a=fanStart+i*(fanEnd-fanStart)/count,b=fanStart+(i+1)*(fanEnd-fanStart)/count,mid=(a+b)/2;
   const U=T+' rotate('+(mid+90)+')';
   const hue=shades[i%shades.length];
   p('fan-panel-'+i,arc(67,153,a,b),hue,T);
   p('fan-rim-panel-'+i,arc(153,163,a,b),i%2?'gold':'violet',T);
   p('fan-inner-panel-'+i,arc(37,67,a,b),i%2?'mint':'cream',T);
   // Carefully inset leaves occupy one panel; they don't collide with ribs
   // or adjacent shapes. The tip and inset follow the radial direction.
   p('fan-petal-'+i,'M0 -78Q-9 -102 0 -143Q9 -102 0 -78Z','cream',U);
   p('fan-petal-inset-'+i,'M0 -88Q-4.8 -111 0 -134Q4.8 -111 0 -88Z',i%2?'rose':'teal',U);
   e('fan-tip-jewel-'+i,0,-147,3.4,3.4,'gold',U);
   for(let side=0;side<2;side++){const q=side?1:-1; e('fan-side-ornament-'+i+'-'+side,q*10.3,-127,2.45,6.3,i%2?'cream':'gold',U);}
   jewel('fan-rib-jewel-'+i,0,-53,3.8,8,i%2?'teal':'rose',U);
   e('fan-edge-stud-'+i,0,-158,3.2,3.2,'cream',U);
  }
  // Folded wooden sticks converge neatly at a single pivot.
  for(let i=0;i<13;i++){
   const a=fanStart+i*(fanEnd-fanStart)/count,t=T+' rotate('+(a+90)+')';
   p('fan-wood-rib-'+i,'M-1.7 0L-1.1 -36H1.1L1.7 0Z','brown',t);
  }
  e('fan-pivot',200,263,12,12,'gold');e('fan-pivot-inset',200,263,6,6,'rose');
  p('fan-tassel-loop','M197 274Q180 288 197 301L203 301Q220 288 203 274L201 279Q210 289 201 295Q191 289 199 279Z','gold');
  p('fan-tassel','M191 301H209Q217 328 218 353Q200 362 182 353Q183 328 191 301Z','rose');
  for(let i=0;i<5;i++){const x=191+i*4.5;stroke('M'+x+' 312Q'+x+' 337 '+(x-3)+' 352','',.8);}
  r('tassel-cap',188,299,24,10,4,'gold');
  // Antique botanical design in the field above and below the fan.
  for(let side=0;side<2;side++){
   const t=side?mirror:'';
   bloom('fan-upper-bloom-'+side,111,70,18,'rose',7,t);
   leaf('fan-upper-leaf-'+side,128,68,22,-6,'leaf',t);
   leaf('fan-upper-leaf-low-'+side,95,75,-21,7,'mint',t);
   p('fan-bottom-stem-'+side,'M80 360Q105 298 156 319L153 324Q108 307 87 360Z','darkleaf',t);
   [[87,347,-15,-15],[96,335,2,-18],[108,321,8,-20],[124,319,-1,-21],[143,322,14,18]].forEach((a,i)=>leaf('fan-bottom-leaf-'+side+'-'+i,...a,i%2?'leaf':'mint',t));
   bloom('fan-bottom-bloom-'+side,85,359,18,'violet',7,t);
   bloom('fan-bottom-bud-'+side,132,347,15,'rose',6,t);
  }
  jewel('fan-top-center',200,65,11,15,'gold');
 }
 if(kind==='enchanted-elephant'){
  // Luxury Art Nouveau floral window. Replaces the visually awkward elephant
  // with a deliberately symmetric, curved stained-glass composition.
  panel('iris');
  p('iris-arch','M44 373V163Q44 62 200 39Q356 62 356 163V373Z','blue');
  p('iris-inner-window','M61 353V166Q61 77 200 56Q339 77 339 166V353Z','cream');
  const T='translate(200 178)';
  e('rose-window-rim',200,178,94,94,'deep');
  e('rose-window-field',200,178,87,87,'gold');
  for(let i=0;i<12;i++){
    const t=T+' rotate('+(i*30)+')';
    petal('window-outer-petal-'+i,45,87,19,i%2?'violet':'teal',t,'cream');
    jewel('window-jewel-'+i,0,-70,4.6,8.1,i%2?'gold':'rose',t);
  }
  e('rose-window-heart-ring',200,178,44,44,'mint');
  for(let i=0;i<10;i++){const t=T+' rotate('+(i*36)+')';petal('window-heart-'+i,10,45,12,i%2?'rose':'violet',t,'pink');}
  e('window-heart-center',200,178,12,12,'gold');e('window-heart-dot',200,178,6,6,'rose');
  for(let side=0;side<2;side++){
   const t=side?mirror:'';
   // Two elegant lilies rising from the bottom with expressive asymmetry.
   p('iris-side-ribbon-'+side,'M59 350Q41 272 79 205L88 208Q55 271 70 350Z','deep',t);
   [[64,331,-14,-29],[63,306,18,-27],[66,279,-14,-27],[74,252,17,-25],[83,229,-13,-22]].forEach((a,i)=>leaf('iris-ribbon-leaf-'+side+'-'+i,...a,i%2?'mint':'leaf',t));
   bloom('iris-bloom-'+side,106,306,22,'rose',7,t);
   bloom('iris-small-'+side,80,92,17,'violet',7,t);
   p('iris-lily-leaf-'+side,'M128 355Q116 333 145 303Q151 332 128 355Z','leaf',t);
   p('iris-lily-leaf-inner-'+side,'M130 348Q130 332 144 316Q141 334 130 348Z','mint',t);
   leaf('iris-flower-leaf-'+side,130,349,26,7,'darkleaf',t);
   e('iris-side-gem-'+side,52,176,5,11,'gold',t);
  }
  // A second ornate flower in the lower light, completely independent
  // of the circular rose window above.
  p('iris-central-stem','M197 362Q198 334 198 307H202Q202 334 203 362Z','darkleaf');
  leaf('iris-central-leaf-l',198,354,-35,-26,'leaf');
  leaf('iris-central-leaf-r',202,354,35,-26,'leaf');
  bloom('iris-lower-flower',200,319,35,'violet',9);
  for(let i=0;i<9;i++){
   const a=i*40,[dx,dy]=pol(15,a);
   e('iris-flower-stud-'+i,200+dx,319+dy,2.8,2.8,'gold');
  }
  for(let side=0;side<2;side++){const t=side?mirror:'';
   bloom('iris-top-bud-'+side,129,69,10,'gold',6,t);
   leaf('iris-top-leaf-'+side,136,75,12,-12,'leaf',t);
   leaf('iris-bud-leaf-'+side,117,75,-11,9,'mint',t);
  }
  jewel('iris-top-keystone',200,71,8,11,'gold');
  p('base-window-band','M54 361H346V373H54Z','violet');
  for(let i=0;i<16;i++)e('base-window-bead-'+i,65+i*18,367,4,4,i%2?'mint':'gold');
 }
 const occluded=new Set(['tail-feather-2']);return {regions:regions.filter(x=>!occluded.has(x.id)).map(x=>newKinds.includes(kind)?{...x,id:'refined-'+x.id}:x),details};
}

