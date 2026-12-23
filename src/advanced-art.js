// Original ornamental artwork for the Advanced collection.
// All ornaments are closed SVG regions with stable, individually paintable IDs.
export const ADVANCED_PAGES={
 'lotus-mandala':{title:'Celestial lotus mandala',book:'cozy-love-valentines-coloring-book',caption:'Layered lotus petals, jewel motifs and intricate radial ornament'},
 'moonlit-owl':{title:'Moonlit woodland owl',book:'k-pop-warrior-coloring-book',caption:'An ornamental owl surrounded by moon phases, leaves and blossoms'},
 'koi-lotus-pond':{title:'Koi and lotus sanctuary',book:'how-to-draw-everything-ocean',caption:'Two patterned koi, water lilies and flowing botanical details'},
 'art-nouveau-butterfly':{title:'Art Nouveau butterfly',book:'how-to-draw-fashion',caption:'An ornate symmetrical butterfly framed by botanical stained glass'},
 'royal-peacock':{title:'Royal peacock garden',book:'how-to-draw-fashion',caption:'Radiant feather eyes, jewel tones and floral ornamental borders'},
 'enchanted-elephant':{title:'Enchanted elephant medallion',book:'how-to-draw-everything-chibi',caption:'Intricate ear mosaics, floral details and jeweled forehead ornaments'},
 'ocean-turtle-mosaic':{title:'Ocean turtle mosaic',book:'how-to-draw-everything-ocean',caption:'A sea turtle with concentric shell jewels, ocean flowers and patterned flippers'},
 'dream-balloon':{title:'Dreamscape balloon tapestry',book:'how-to-draw-vehicles',caption:'A jewel-filled balloon floating over ornamental clouds and flowering hills'}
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
 // A tile is a closed annular wedge. Its inset gemstone and bead sit well
 // inside the tile, so borders and every ornamental cell remain colorable.
 const tile=(id,lo,hi,a,b,t,fill,gem='cream',bead='gold')=>{
  const q=(rad,deg)=>pt(rad,deg);
  p(id,'M'+q(lo,a)+'L'+q(hi,a)+'A'+hi+' '+hi+' 0 0 1 '+q(hi,b)+'L'+q(lo,b)+'A'+lo+' '+lo+' 0 0 0 '+q(lo,a)+'Z',fill,t);
  const mid=(a+b)/2,rad=(lo+hi)/2,rot=t+' rotate('+mid+')';
  const w=Math.min((hi-lo)*.28,rad*Math.sin((b-a)*Math.PI/360)*.47);
  e(id+'-gem',rad,0,(hi-lo)*.30,w,gem,rot);
  if(w>=3.5&&!id.startsWith('shell-rim-'))e(id+'-bead',rad,0,(hi-lo)*.15,w*.55,bead,rot);
 };
 const palette2=['teal','rose','gold','violet','blue','mint','coral'];
 function borderBeads(id,x1,y1,x2,y2,count){
  for(let i=0;i<count;i++){const k=(i+.5)/count,x=N(x1+(x2-x1)*k),y=N(y1+(y2-y1)*k);e(id+'-'+i,x,y,3.8,3.8,palette2[i%palette2.length]);}
 }
 if(kind==='royal-peacock'){
  frame('peacock-frame','deep');
  p('peacock-arch','M34 383V197Q34 42 200 33Q366 42 366 197V383Z','cream');
  const T='translate(200 233)';
  // A radial fan with separate feather borders, inner eyes and fine veins.
  for(let i=0;i<18;i++){
   const a=-119+i*14, t=T+' rotate('+a+')', hue=palette2[i%palette2.length];
   p('fan-feather-'+i,'M0 -52C-16 -90-24 -137 0 -168C24 -137 16 -90 0 -52Z',hue,t);
   p('fan-vein-'+i,'M0 -67Q-11 -103 0 -153Q11 -103 0 -67Z','mint',t);
   e('fan-eye-outer-'+i,0,-134,10.5,17,'gold',t);
   e('fan-eye-inner-'+i,0,-134,6.8,11,'deep',t);
   e('fan-eye-core-'+i,0,-134,3.4,6.2,'rose',t);
   if(i>0&&i<17)jewel('fan-tip-'+i,0,-157,3.4,5.2,'cream',t);
   jewel('fan-base-'+i,0,-91,3.3,9,'teal',t);
   stroke('M-10 -117L-16 -128M10 -117L16 -128M-6 -100L-12 -109M6 -100L12 -109',t,.8);
  }
  for(let i=0;i<13;i++){
   const a=-108+i*18,t=T+' rotate('+a+')';
   p('inner-plume-'+i,'M0 -28Q-15 -53 -9 -83Q0 -105 9 -83Q15 -53 0 -28Z',i%2?'blue':'teal',t);
   jewel('inner-plume-eye-'+i,0,-77,6.2,11.2,i%2?'amber':'violet',t);
   e('inner-plume-core-'+i,0,-77,3,4.8,'cream',t);
   if(i!==5&&i!==6)e('inner-plume-line-'+i,0,-57,3.3,5.5,'mint',t);
  }
  // Ground and decorative botanical margins.
  p('peacock-perch','M33 344Q111 329 181 351Q278 336 367 349V383H33Z','sand');
  for(let j=0;j<2;j++){const t=j?'translate(400 0) scale(-1 1)':'';
   p('peacock-vine-'+j,'M49 379Q74 336 50 292L55 290Q83 339 55 382Z','darkleaf',t);
   [[53,363,-15,-15],[63,344,18,-12],[60,327,-15,-15],[55,309,15,-11]].forEach((x,i)=>leaf('peacock-leaf-'+j+'-'+i,...x,'leaf',t));
   blossom('peacock-flower-'+j,79,365,16,'rose',8,t);
   blossom('peacock-bud-'+j,47,292,10,'gold',6,t);
  }
  // Central bird: graceful neck, crown and distinct overlapping breast scales.
  p('peacock-body','M184 214Q164 231 163 272Q153 320 200 344Q236 344 237 307Q229 280 214 261Q205 242 208 215Z','deep');
  p('peacock-wing','M184 272Q166 296 189 323Q213 335 224 306Q219 285 184 272Z','teal');
  for(let i=0;i<5;i++){const y=285+i*7.1, x=191+i*1.8; p('wing-strip-'+i,'M'+(x-9)+' '+y+'Q'+x+' '+(y-6)+' '+(x+15)+' '+(y-1)+'Q'+(x+7)+' '+(y+5)+' '+(x-9)+' '+y+'Z',palette2[i]);}
  p('peacock-neck','M178 251Q170 213 177 179Q186 161 203 170Q218 180 205 200Q197 216 208 245Q190 258 178 251Z','blue');
  for(let i=0;i<4;i++){const y=207+i*10; e('neck-jewel-'+i,190,y,5.5,4,'gold');}
  e('bird-face',192,176,18,18,'teal');p('beak','M205 172L225 178 205 183Z','amber');e('bird-eye',198,173,5.2,5.2,'cream');e('bird-pupil',199,173,2.2,2.2,'ink');
  for(let i=0;i<5;i++){const x=176+i*8; stroke('M192 160Q'+x+' 150 '+x+' 139','',1.15);e('crest-gem-'+i,x,137+Math.abs(i-2)*2,3.5,5.7,'gold');}
  p('leg-l','M189 337L185 356 177 360 193 360 195 339Z','gold');p('leg-r','M207 338L212 356 222 360 207 360 202 340Z','gold');
  borderBeads('perch-beads',115,371,285,371,14);
 }
 if(kind==='enchanted-elephant'){
  frame('elephant-frame','rose');
  p('elephant-field','M34 382V155Q34 61 200 31Q366 61 366 155V382Z','cream');
  // Decorative border around the animal (top arch and bottom floral garland).
  for(let i=4;i<11;i++){const a=-170+i*11.4,[dx,dy]=pol(150,a);star('elephant-sky-'+i,200+dx,193+dy,5,i%2?'gold':'rose');}
  borderBeads('elephant-base',48,387,352,387,27);
  for(let side=0;side<2;side++){
   const t=side?'translate(400 0) scale(-1 1)':'';
   p('elephant-ear-'+side,'M142 119Q82 57 48 109Q25 142 47 227Q65 294 118 314Q147 303 162 254L167 154Z','violet',t);
   p('ear-inner-'+side,'M140 135Q90 85 60 125Q44 148 60 219Q75 272 115 290Q137 274 144 244L151 154Z','rose',t);
   // Concentric decorative floral medallions on each ear.
   const U=(t?t+' ':'')+'translate(94 193)';
   e('ear-disc-'+side,94,193,44,56,'deep',t);
   for(let i=0;i<16;i++)tile('ear-tile-'+side+'-'+i,18,42,i*22.5,(i+1)*22.5,U,palette2[(i+side)%7],'cream','gold');
   blossom('ear-flower-'+side,94,193,18,'pink',8,t);
   [[78,123],[53,164],[58,224],[74,260],[101,273]].forEach(([x,y],i)=>jewel('ear-rim-'+side+'-'+i,x,y,5,8,'gold',t));
   // Lower carved flower and foliage.
   p('elephant-corner-stem-'+side,'M44 366Q65 338 109 324L112 329Q68 345 51 369Z','darkleaf',t);
   [[53,353,-11,-16],[63,344,10,-15],[76,339,-9,-17],[94,331,9,-12],[100,335,16,15]].forEach((a,i)=>leaf('elephant-corner-leaf-'+side+'-'+i,...a,'leaf',t));
   blossom('elephant-corner-blossom-'+side,75,368,17,'pink',8,t);
   blossom('elephant-bloom-small-'+side,113,356,12,'gold',6,t);
  }
  // Broad forehead, cheeks and downturned trunk.
  p('elephant-head','M200 82Q151 80 132 128Q115 165 130 221Q142 249 170 250Q178 270 177 300Q174 331 193 359Q213 379 241 357Q252 346 244 334Q237 325 231 336Q222 348 209 337Q198 325 204 303L224 251Q258 248 270 221Q285 165 268 128Q249 80 200 82Z','blue');
  p('forehead-panel','M200 96Q163 99 148 136Q139 159 151 178L200 208 249 178Q261 159 252 136Q237 99 200 96Z','gold');
  for(let i=0;i<12;i++){const t='translate(200 145) rotate('+(i*30)+')';petal('forehead-petal-'+i,8,41,10,i%2?'teal':'rose',t,'cream');}
  e('forehead-gem-ring',200,145,10,10,'deep');e('forehead-gem',200,145,5.5,5.5,'rose');
  for(let side=0;side<2;side++){
   const t=side?'translate(400 0) scale(-1 1)':'';
   p('elephant-eye-panel-'+side,'M136 189Q154 173 176 193Q157 209 139 204Z','cream',t);
   e('elephant-eye-'+side,154,193,5.4,7,'ink',t);e('elephant-glint-'+side,152,190,1.8,2,'white',t);
   stroke('M136 185Q155 167 176 187',t,1.3);
   p('tusk-'+side,'M161 231Q130 259 126 283Q151 274 173 241Z','white',t);
   [[144,211],[153,222],[166,217],[175,229]].forEach(([x,y],i)=>jewel('cheek-jewel-'+side+'-'+i,x,y,3.5,5.6,i%2?'rose':'gold',t));
  }
  for(let i=0;i<9;i++){const y=210+i*13;let x=200-i*.95;const w=12-i*.36;
   p('trunk-band-'+i,'M'+N(x-w)+' '+y+'Q'+x+' '+(y+5)+' '+N(x+w)+' '+y+'L'+N(x+w-1)+' '+(y+5)+'Q'+x+' '+(y+10)+' '+N(x-w+1)+' '+(y+5)+'Z',palette2[i%7]);
   if(i<8)e('trunk-bead-'+i,x,y+10,3.1,3.2,'gold');
  }
  e('trunk-tip',240,345,4,5,'deep');
 }
 if(kind==='ocean-turtle-mosaic'){
  frame('ocean-frame','deep');
  r('sea-field',30,31,340,358,17,'blue');
  // Seaweed and an underwater floral border.
  for(let side=0;side<2;side++){const t=side?'translate(400 0) scale(-1 1)':'';
   p('kelp-'+side,'M55 378Q35 315 62 267Q78 239 49 208L55 204Q90 240 69 275Q45 320 62 378Z','darkleaf',t);
   [[55,362,-18,-20],[54,338,20,-18],[54,315,-18,-20],[63,291,17,-15],[72,269,17,-23],[67,244,-15,-20],[57,224,-14,-13]].forEach((a,i)=>leaf('kelp-leaf-'+side+'-'+i,...a,i%2?'mint':'leaf',t));
   blossom('sea-bloom-'+side,81,356,18,'coral',8,t);
   blossom('sea-bloom-upper-'+side,54,89,14,'rose',7,t);
   for(let i=0;i<9;i++)e('sea-bubble-'+side+'-'+i,43+(i%3)*10,115+i*9,2.6+(i%3)*.7,2.6+(i%3)*.7,'white',t);
   // Four flowing flippers, each with patterned mosaic cells.
   p('front-flipper-'+side,'M135 135Q82 102 69 135Q59 159 92 208Q112 223 136 198L151 165Z','teal',t);
   p('back-flipper-'+side,'M143 273Q87 278 93 321Q98 338 132 317L159 294Z','mint',t);
   [[89,145],[100,150],[83,162],[96,169],[109,165],[97,185],[111,184],[108,202],[123,192]].forEach(([x,y],i)=>{if(i<6)jewel('flipper-tile-'+side+'-'+i,x,y,4.8,7.3,palette2[i%7],t);});
   [[110,299],[119,290],[122,308],[137,293]].forEach(([x,y],i)=>{if(i<3)jewel('rear-tile-'+side+'-'+i,x,y,4.5,6.5,palette2[i%7],t);});
  }
  p('turtle-tail','M189 303Q180 338 200 354Q220 337 211 303Z','leaf');
  p('turtle-head','M175 128Q158 114 163 85Q169 56 200 55Q231 56 237 85Q242 114 225 128Z','mint');
  for(let i=0;i<5;i++)jewel('head-pattern-'+i,180+i*10,79+Math.abs(i-2)*3,3.8,5.4,'gold');
  e('turtle-eye-left',176,98,7,7,'cream');e('turtle-eye-right',224,98,7,7,'cream');e('left-pupil',176,98,3.2,3.2,'ink');e('right-pupil',224,98,3.2,3.2,'ink');
  stroke('M189 107Q200 113 211 107','',1.4);
  // Mosaic shell: three rings of distinct radial cells, in an oval silhouette.
  const T='translate(200 220) scale(1 1.13)';
  e('shell-border',200,220,98,111,'deep');
  for(let i=0;i<24;i++)tile('shell-rim-'+i,80,96,i*15,(i+1)*15,T,palette2[i%7],'cream','rose');
  for(let i=0;i<16;i++)tile('shell-main-'+i,47,79,i*22.5,(i+1)*22.5,T,palette2[(i+2)%7],'mint','gold');
  for(let i=0;i<12;i++)tile('shell-heart-'+i,17,46,i*30,(i+1)*30,T,palette2[(i+4)%7],'cream','teal');
  e('shell-core',200,220,17,19.2,'gold');blossom('shell-core-flower',200,220,14,'rose',8);
  borderBeads('ocean-floor',124,376,276,376,13);
 }
 if(kind==='dream-balloon'){
  frame('balloon-frame','violet');
  p('sky-panel','M33 383V160Q33 45 200 32Q367 45 367 160V383Z','blue');
  // Stained-glass sunrise and corner rosettes.
  for(let side=0;side<2;side++){const t=side?'translate(400 0) scale(-1 1)':'';
   blossom('sky-rosette-'+side,62,75,19,'rose',9,t);
   for(let i=0;i<6;i++)star('sky-star-'+side+'-'+i,48+((i*13)%37),106+i*26,4+(i%2),'gold',t);
   p('cloud-'+side,'M38 272Q42 253 57 259Q62 244 79 249Q91 237 104 254Q119 250 126 265Q141 268 137 280H38Z','white',t);
   [[47,273],[66,263],[86,255],[105,266],[123,273]].forEach(([x,y],i)=>e('cloud-gem-'+side+'-'+i,x,y,3.7,3.7,'violet',t));
   p('corner-hill-'+side,'M33 383V351Q76 299 131 349L151 383Z','mint',t);
   p('hill-ribbon-'+side,'M33 377Q74 340 128 363L137 376Z','leaf',t);
   blossom('hill-bloom-'+side,68,350,14,'gold',8,t);
   [[44,377,12,-17],[77,372,12,-14],[104,373,-8,-14]].forEach((a,i)=>leaf('hill-leaf-'+side+'-'+i,...a,'darkleaf',t));
  }
  // Curved patchwork balloon: every patch is a closed panel between two
  // adjacent curved latitude/longitude boundaries.
  const levelY=[51,64,84,109,138,168,198,227,252,273];
  const width=[20,61,96,116,122,115,101,80,58,34],cols=9;
  for(let row=0;row<levelY.length-1;row++){
   const y0=levelY[row],y1=levelY[row+1],w0=width[row],w1=width[row+1],ym=(y0+y1)/2;
   const xAt=(w,j)=>N(200+w*(2*j/cols-1));
   for(let j=0;j<cols;j++){
    const a=xAt(w0,j),b=xAt(w0,j+1),c=xAt(w1,j+1),d=xAt(w1,j);
    p('balloon-panel-'+row+'-'+j,'M'+a+' '+y0+'H'+b+'Q'+N((b+c)/2)+' '+ym+' '+c+' '+y1+'H'+d+'Q'+N((d+a)/2)+' '+ym+' '+a+' '+y0+'Z',palette2[(j+row)%7]);
    const x=(a+b+c+d)/4,insideW=(b-a+c-d)/4;
    if(insideW>5&&row<8){
     jewel('balloon-jewel-'+row+'-'+j,N(x),ym,N(insideW*.58),N((y1-y0)*.29),'cream');
     if(row>=2&&row<=6)e('balloon-bead-'+row+'-'+j,N(x),ym,N(insideW*.26),N((y1-y0)*.15),'gold');
    }
   }
  }
  e('balloon-crown',200,51,20,5,'gold');
  r('balloon-neck',166,273,68,14,5,'deep');
  for(let j=0;j<7;j++)e('neck-stud-'+j,174+j*8.5,280,2.8,2.8,'gold');
  p('left-rope','M171 285L181 319H187L177 285Z','sand');p('right-rope','M229 285L219 319H213L223 285Z','sand');
  p('basket','M168 315H232L226 353Q200 362 174 353Z','brown');
  for(let row=0;row<4;row++)for(let j=0;j<6;j++)if(!(row>=2&&(j===2||j===3)))r('basket-weave-'+row+'-'+j,175+j*8.5+(row%2)*2,321+row*7.2,7.2,5.7,1.2,(j+row)%2?'sand':'gold');
  r('basket-top',164,312,72,9,4,'gold');
  blossom('basket-medallion',200,341,9,'rose',6);
  borderBeads('balloon-bottom',147,376,253,376,9);
 }

 const occluded=new Set(['tail-feather-2']);return {regions:regions.filter(x=>!occluded.has(x.id)),details};
}

