// Original, region-based coloring scenes. Each fillable shape has a unique stable ID.
// A consistent 400 x 420 drawing surface keeps the same coloring and export workflow.
export const DETAILED_PAGES={
 'winter-village':{title:'Snowy village market',book:'how-to-draw-winter-things',caption:'Snowy cottages, fir trees and festive stalls'},
 'ocean-reef':{title:'Secret coral garden',book:'how-to-draw-everything-ocean',caption:'Tropical fish, shells, coral and a curious turtle'},
 'kawaii-bakery':{title:'Little bunny bakery',book:'how-to-draw-kawaii',caption:'A cozy café filled with cupcakes and tiny treasures'},
 'fashion-studio':{title:'Fashion atelier',book:'how-to-draw-fashion',caption:'A patterned dress, wardrobe and accessories'},
 'space-adventure':{title:'Across the galaxy',book:'how-to-draw-vehicles',caption:'Rocket, rover, planets and a starry lunar landscape'},
 'enchanted-garden':{title:'Enchanted flower garden',book:'how-to-draw-everything-chibi',caption:'Butterflies, a mushroom home and blooming flowers'}
};
const C={rose:'#e99ab9',pink:'#f5c0d3',peach:'#ffc28e',yellow:'#f7da79',cream:'#fff2ca',mint:'#9ad5ba',green:'#68b891',blue:'#9bcde7',navy:'#7a9dbf',lav:'#b7a8d9',purple:'#9683b7',brown:'#ad836d',sand:'#e3be98',white:'#fffdf8',red:'#d7737b',teal:'#5fbbb9'};
export function detailedArtwork(kind){
 if(!DETAILED_PAGES[kind])return null;
 const regions=[];let details='';
 const add=(tag,attrs,id,color)=>regions.push({tag,attrs,id,color:C[color]||color});
 const p=(id,d,color)=>add('path',{d},id,color);
 const e=(id,cx,cy,rx,ry,color)=>add('ellipse',{cx,cy,rx,ry},id,color);
 const r=(id,x,y,width,height,rx,color)=>add('rect',{x,y,width,height,rx},id,color);
 const line=(d,width=1.7)=>{details+='<path d="'+d+'" fill="none" stroke-width="'+width+'"/>';};
 const dot=(x,y,rad=2)=>{details+='<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="#302d33" stroke="none"/>';};
 const star=(id,x,y,a=10,color='yellow')=>p(id,'M'+x+' '+(y-a)+' L'+(x+a*.3)+' '+(y-a*.3)+' '+(x+a)+' '+y+' '+(x+a*.3)+' '+(y+a*.3)+' '+x+' '+(y+a)+' '+(x-a*.3)+' '+(y+a*.3)+' '+(x-a)+' '+y+' '+(x-a*.3)+' '+(y-a*.3)+'Z',color);
 const leaf=(id,x,y,dx,dy,color='mint')=>p(id,'M'+x+' '+y+' Q'+(x+dx*.25-dy*.28)+' '+(y+dy*.25+dx*.28)+' '+(x+dx)+' '+(y+dy)+' Q'+(x+dx*.75+dy*.28)+' '+(y+dy*.75-dx*.28)+' '+x+' '+y+'Z',color);
 const flower=(id,x,y,s,color='rose',center='yellow',rot=0)=>{
  // Petals meet the centre without covering each other.
  for(let i=0;i<6;i++){const a=rot+i*Math.PI/3,px=x+Math.cos(a)*s*.69,py=y+Math.sin(a)*s*.69;
   const attrs={cx:px.toFixed(2),cy:py.toFixed(2),rx:(s*.48).toFixed(2),ry:(s*.30).toFixed(2),transform:'rotate('+(a*180/Math.PI).toFixed(2)+' '+px.toFixed(2)+' '+py.toFixed(2)+')'};
   add('ellipse',attrs,id+'-petal-'+(i+1),color);
  }e(id+'-center',x,y,s*.31,s*.31,center);
 };
 const fir=(id,x,y,s,color='green')=>{
  r(id+'-trunk',x-s*.095,y-s*.12,s*.19,s*.23,2,'brown');
  p(id+'-lower','M'+x+' '+(y-s*.78)+' L'+(x-s*.48)+' '+y+' Q'+x+' '+(y+s*.09)+' '+(x+s*.48)+' '+y+'Z',color);
  p(id+'-middle','M'+x+' '+(y-s*1.08)+' L'+(x-s*.38)+' '+(y-s*.29)+' Q'+x+' '+(y-s*.2)+' '+(x+s*.38)+' '+(y-s*.29)+'Z','mint');
  p(id+'-top','M'+x+' '+(y-s*1.35)+' L'+(x-s*.28)+' '+(y-s*.61)+' Q'+x+' '+(y-s*.52)+' '+(x+s*.28)+' '+(y-s*.61)+'Z',color);
 };
 const window=(id,x,y,w,h)=>{r(id+'-frame',x,y,w,h,3,'sand');r(id+'-left',x+3,y+4,w/2-4,h-8,1,'blue');r(id+'-right',x+w/2+1,y+4,w/2-4,h-8,1,'blue');};
 const gift=(id,x,y,w,h,color)=>{r(id+'-box',x,y,w,h,3,color);r(id+'-ribbon',x+w*.42,y,w*.16,h,0,'yellow');r(id+'-lid',x-3,y-4,w+6,9,2,color);p(id+'-bow-left','M'+(x+w/2)+' '+(y-4)+' Q'+(x+w*.13)+' '+(y-24)+' '+(x+w*.1)+' '+(y-13)+' Q'+(x+w*.15)+' '+(y-5)+' '+(x+w/2)+' '+(y-4)+'Z','rose');p(id+'-bow-right','M'+(x+w/2)+' '+(y-4)+' Q'+(x+w*.87)+' '+(y-24)+' '+(x+w*.9)+' '+(y-13)+' Q'+(x+w*.85)+' '+(y-5)+' '+(x+w/2)+' '+(y-4)+'Z','rose');};
 if(kind==='winter-village'){
  e('winter-moon',318,48,27,27,'cream');
  [[42,45,8],[102,57,12],[173,39,7],[244,78,9],[361,106,7]].forEach((q,i)=>star('snow-star-'+i,...q,'blue'));
  p('far-mountain','M13 151 L76 82 139 151 210 69 294 151 334 113 386 151V194H13Z','blue');
  p('mountain-snow-one','M43 118 L76 82 112 119 92 113 77 127 64 113Z','white');
  p('mountain-snow-two','M168 118 L210 69 254 114 230 109 210 126 192 110Z','white');
  p('snow-hill','M13 187 Q101 143 185 198 T386 178 V405 H13Z','white');
  p('village-path','M180 250 Q300 287 229 330 Q185 354 307 405H150 Q85 362 151 327 Q220 294 129 250Z','cream');
  fir('pine-left',52,253,62);fir('pine-right',347,240,68);fir('pine-back',278,178,42,'navy');
  // Cottage: substantial facade, two windows, a panelled front door and tiled snow roof.
  r('cottage-wall',83,159,132,132,4,'peach');r('cottage-chimney',177,106,22,44,3,'red');
  r('chimney-snow',174,103,29,10,3,'white');
  p('cottage-roof','M70 165 L149 96 228 165 Z','red');
  p('roof-snow','M70 165 L149 96 228 165 212 162 194 146 179 145 149 118 119 145 103 148 87 163Z','white');
  e('attic-frame',149,141,13,13,'sand');e('attic-glass',149,141,8,8,'blue');
  window('cottage-window-left',93,185,39,35);window('cottage-window-right',165,185,39,35);
  p('cottage-door','M132 290 V247 Q149 229 166 247V290Z','mint');
  r('door-panel',138,256,22,28,2,'green');e('door-knob',160,250,4,4,'yellow');
  r('step',123,285,53,10,2,'sand');r('cottage-trim',83,224,132,7,1,'cream');
  line('M96 236h20m-17 9h19m66-9h20m-20 10h18');
  // Mini market stall with striped awning, shelves and hot cocoa.
  r('stall-back',250,232,104,91,4,'sand');r('stall-counter',244,300,116,23,3,'brown');
  r('stall-post-left',248,218,10,84,2,'brown');r('stall-post-right',346,218,10,84,2,'brown');
  p('stall-canopy','M244 203H361L369 228Q361 241 353 231Q344 242 335 231Q326 242 317 231Q308 242 299 231Q290 242 281 231Q272 242 263 231Q254 241 244 231Z','red');
  [260,296,332].forEach((x,i)=>p('awning-stripe-'+i,'M'+x+' 203h14l4 27q-8 9-15 0Z','cream'));
  r('stall-sign',267,244,70,18,3,'mint');line('M275 253h10m4 0h10m4 0h10m4 0h12');
  [269,302,335].forEach((x,i)=>{if(i!==1)e('cup-handle-'+i,x+13,280,7,7,'yellow');r('cocoa-cup-'+i,x-9,271,21,22,4,['blue','pink','lav'][i]);e('cocoa-top-'+i,x+1,271,10,4,'brown');});
  gift('gift-one',45,322,33,30,'mint');gift('gift-two',84,342,39,38,'lav');
  // Snowman foreground, mittens, buttons, scarf and hat.
  p('snowman-arm-left','M297 344l-25-18 3-4 29 16Z','brown');
  p('snowman-arm-right','M342 340l26-19 3 6-25 20Z','brown');
  e('snowman-body',319,363,33,39,'white');e('snowman-head',319,314,28,26,'white');
  r('snowman-hat',298,279,42,21,4,'navy');r('snowman-hat-band',298,291,42,8,1,'rose');r('snowman-brim',290,299,58,8,3,'purple');
  r('snowman-scarf',292,333,54,12,5,'rose');p('scarf-tail','M335 341l13 26-15 5-10-30Z','red');
  p('carrot','M319 317 l19 4-19 5Z','peach');dot(309,310);dot(327,310);line('M308 327q11 8 19 0');
  [351,365,379].forEach((y,i)=>e('snowman-button-'+i,319,y,4,4,'navy'));
  line('M22 389q28-8 50 0m61-10q21-8 35-1m190-8q16-7 29 0');
 }
 if(kind==='ocean-reef'){
  // Layered water with fish at different scales.
  p('sea-floor','M14 337Q88 319 149 342T271 332T386 340V405H14Z','sand');
  line('M18 367q40-10 64 0m43 19q30-10 57 0m86-9q40-10 72 0');
  const fish=(id,x,y,s,body='peach')=>{
   p(id+'-tail','M'+(x-s*.7)+' '+y+' L'+(x-s*1.25)+' '+(y-s*.5)+' L'+(x-s*1.25)+' '+(y+s*.5)+'Z','rose');
   p(id+'-upper-fin','M'+(x-s*.4)+' '+(y-s*.28)+' Q'+x+' '+(y-s*.95)+' '+(x+s*.5)+' '+(y-s*.28)+'Z','yellow');
   e(id+'-body',x,y,s*.8,s*.45,body);
   p(id+'-stripe-a','M'+(x-s*.36)+' '+(y-s*.40)+' Q'+(x-s*.12)+' '+y+' '+(x-s*.36)+' '+(y+s*.40)+' Q'+(x-s*.12)+' '+(y+s*.45)+' '+(x+s*.04)+' '+(y+s*.44)+' Q'+(x+s*.2)+' '+y+' '+(x+s*.04)+' '+(y-s*.44)+'Z','cream');
   p(id+'-fin','M'+(x+s*.03)+' '+y+' Q'+(x-s*.32)+' '+(y-s*.24)+' '+(x-s*.24)+' '+(y+s*.13)+'Z','yellow');
   e(id+'-eye',x+s*.45,y-s*.1,Math.max(4,s*.10),Math.max(4,s*.11),'white');dot(x+s*.45,y-s*.1,Math.max(1.5,s*.035));
  };
  fish('clown-fish',106,105,54,'peach');fish('reef-fish',300,111,41,'teal');fish('small-fish',342,203,34,'lav');
  // Turtle shell is a cluster of visibly closed, separately colorable plates.
  p('turtle-back-fin','M132 239Q90 241 101 274Q121 283 150 249Z','mint');
  p('turtle-front-fin','M230 251Q264 265 247 299Q226 293 216 261Z','green');
  p('turtle-far-fin','M166 193Q146 159 124 170Q122 196 146 217Z','mint');
  e('turtle-head',267,213,33,27,'mint');e('turtle-eye',279,207,5,6,'white');dot(280,207,2);line('M279 226q8 3 13-3');
  e('turtle-shell',177,223,78,54,'green');
  p('shell-center','M177 184L209 201 205 235 177 254 145 235 145 201Z','mint');
  p('shell-top','M133 185Q177 164 222 186L209 201 177 184 145 201Z','yellow');
  p('shell-left','M116 194Q99 223 116 246L145 235V201L133 185Z','teal');
  p('shell-right','M222 186Q253 200 253 225Q253 245 226 255L205 235 209 201Z','teal');
  p('shell-bottom-left','M116 246Q138 274 177 277V254L145 235Z','mint');
  p('shell-bottom-right','M177 254V277Q209 276 226 255L205 235Z','yellow');
  // Coral, branching seaweed, starfish and shells.
  [[30,334,-14,-47],[38,338,10,-70],[42,338,30,-40],[58,339,16,-60],[344,350,-18,-75],[354,350,10,-64],[364,349,19,-37]].forEach((q,i)=>leaf('seaweed-'+i,...q,i%2?'green':'mint'));
  p('coral-pink','M80 350V316Q67 297 62 275Q60 264 70 266L85 293V264Q85 253 95 257L101 294Q111 275 121 278Q129 283 119 296L106 316V350Z','rose');
  p('coral-orange','M284 352V318L270 303Q254 275 263 273Q276 269 288 302L295 278Q299 265 308 272Q316 276 305 306Q325 287 331 299Q334 309 309 321V352Z','peach');
  const shell=(id,x,y,s,col)=>{p(id+'-shell','M'+(x-s)+' '+y+' Q'+(x-s*1.1)+' '+(y-s)+' '+x+' '+(y-s)+' Q'+(x+s*1.1)+' '+(y-s)+' '+(x+s)+' '+y+' Q'+x+' '+(y+s*.4)+' '+(x-s)+' '+y+'Z',col);
   line('M'+x+' '+(y+s*.08)+'l'+(-s*.58)+' '+(-s*.87)+'M'+x+' '+(y+s*.08)+'v'+(-s*.96)+'M'+x+' '+(y+s*.08)+'l'+(s*.58)+' '+(-s*.87));};
  shell('shell-left',140,377,23,'lav');shell('shell-right',253,379,19,'pink');
  p('starfish','M191 324 l10 16 19-4-10 16 12 15-20 0-11 17-7-18-19-4 15-12-7-18 16 9Z','yellow');e('starfish-center',191,354,7,7,'peach');
  [[44,167,7],[57,143,10],[41,115,5],[342,55,11],[363,78,6],[292,154,7],[227,103,8],[214,76,5]].forEach((q,i)=>e('bubble-'+i,q[0],q[1],q[2],q[2],'blue'));
  [[90,389,5],[322,384,7],[48,374,4],[232,395,4]].forEach((q,i)=>e('pebble-'+i,q[0],q[1],q[2]*1.4,q[2],'navy'));
 }
 if(kind==='kawaii-bakery'){
  // Storefront frame. Counter and shelves act as visual structure, not a single giant fill.
  r('bakery-wall',23,88,354,306,12,'cream');
  r('bakery-sign',85,24,230,55,12,'rose');r('bakery-sign-inset',96,34,208,35,9,'white');
  // Hand-lettered decorative title is not an interactive region.
  details+='<text x="200" y="58" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="bold" fill="#302d33" stroke="none">BUNNY BAKERY</text>';
  p('awning','M25 82H375L387 119Q375 139 363 122Q348 139 333 122Q318 139 303 122Q288 139 273 122Q258 139 243 122Q228 139 213 122Q198 139 183 122Q168 139 153 122Q138 139 123 122Q108 139 93 122Q78 139 63 122Q48 139 33 122Q17 134 13 119Z','pink');
  for(let i=0;i<6;i++){const x=41+i*57;p('awning-panel-'+i,'M'+x+' 82h27l-2 37q-12 12-26 0Z','cream');}
  r('window-frame',42,153,95,111,5,'sand');r('window-view',49,160,81,97,4,'blue');
  p('window-hill','M49 218Q83 192 130 230V257H49Z','mint');
  r('window-cross-v',86,160,7,97,2,'white');r('window-cross-h',49,203,81,7,2,'white');
  r('shelf-top',261,167,96,9,3,'brown');r('shelf-bottom',261,235,96,9,3,'brown');
  const jar=(id,x,y,col)=>{r(id+'-glass',x,y,28,32,6,col);r(id+'-lid',x-2,y-6,32,9,3,'sand');e(id+'-label',x+14,y+17,8,7,'cream');};
  jar('jam',266,136,'red');jar('honey',304,136,'yellow');
  const cupcake=(id,x,y,s,icing='pink')=>{
   p(id+'-wrapper','M'+(x-s*.48)+' '+y+'H'+(x+s*.48)+'L'+(x+s*.33)+' '+(y+s*.60)+'H'+(x-s*.33)+'Z','sand');
   p(id+'-frosting','M'+(x-s*.55)+' '+y+' Q'+(x-s*.64)+' '+(y-s*.22)+' '+(x-s*.32)+' '+(y-s*.32)+' Q'+(x-s*.34)+' '+(y-s*.59)+' '+(x-s*.05)+' '+(y-s*.60)+' Q'+(x+s*.0)+' '+(y-s*.89)+' '+(x+s*.17)+' '+(y-s*.65)+' Q'+(x+s*.44)+' '+(y-s*.60)+' '+(x+s*.32)+' '+(y-s*.33)+' Q'+(x+s*.64)+' '+(y-s*.24)+' '+(x+s*.55)+' '+y+'Z',icing);
   e(id+'-cherry',x+s*.11,y-s*.74,Math.max(4,s*.13),Math.max(4,s*.13),'red');
   line('M'+(x-s*.18)+' '+(y+s*.08)+'l'+(s*.06)+' '+(s*.43)+'M'+(x+s*.18)+' '+(y+s*.08)+'l'+(-s*.06)+' '+(s*.43));
  };
  cupcake('shelf-cupcake-one',277,221,23,'lav');cupcake('shelf-cupcake-two',328,221,23,'mint');
  // Bunny baker behind counter.
  e('bunny-ear-left',169,175,17,38,'white');e('bunny-ear-right',221,175,17,38,'white');
  e('bunny-inner-left',169,176,7,24,'pink');e('bunny-inner-right',221,176,7,24,'pink');
  e('bunny-body',195,269,42,49,'mint');
  e('bunny-head',195,220,52,46,'white');
  p('bunny-chef-hat','M158 193Q139 182 149 164Q159 150 176 161Q178 140 196 143Q215 141 221 161Q244 150 249 170Q252 185 232 193Z','white');
  r('bunny-hat-band',160,188,70,13,4,'cream');
  e('bunny-cheek-left',164,233,7,4,'rose');e('bunny-cheek-right',225,233,7,4,'rose');dot(177,220,3);dot(213,220,3);line('M190 232q5 6 10 0');
  p('apron','M174 252H216L230 295H160Z','pink');r('apron-pocket',178,273,34,15,5,'rose');
  r('counter-front',36,306,328,79,7,'sand');r('counter-top',29,292,342,20,5,'brown');
  for(let i=0;i<4;i++){r('counter-panel-'+i,46+i*79,322,70,51,4,i%2?'mint':'cream');r('counter-panel-inset-'+i,53+i*79,329,56,37,4,i%2?'white':'pink');}
  e('cake-plate',100,286,49,9,'blue');r('cake-layer',62,255,76,28,6,'peach');p('cake-icing','M62 254Q100 244 138 254V266Q128 276 119 265Q109 275 99 265Q88 275 78 265Q69 275 62 266Z','rose');
  [78,100,122].forEach((x,i)=>e('cake-berry-'+i,x,248,7,6,'red'));
  cupcake('counter-cupcake',289,281,29,'pink');cupcake('counter-cupcake-two',330,282,21,'lav');
 }
 if(kind==='fashion-studio'){
  // Boutique interior with a balanced portrait composition.
  r('shop-wall',22,34,356,364,11,'cream');p('floor','M22 329H378V398H22Z','sand');
  for(let row=0;row<2;row++){const y=329+row*34.5;for(let i=0;i<4;i++){const x=22+i*89;r('floor-tile-'+row+'-'+i,x,y,89,34.5,0,(row+i)%2?'cream':'sand');}}
  r('wardrobe-frame',38,57,91,218,8,'brown');r('wardrobe-inner',45,65,77,202,4,'white');
  r('wardrobe-rail',50,80,67,7,3,'sand');
  p('hanging-blouse','M79 99l-20 9-10 32 14 6 7-18v43h31v-43l7 18 14-6-10-32-20-9Z','mint');
  p('blouse-collar','M79 99l7 14 7-14 8 4-15 22-15-22Z','white');line('M86 125v5m0 33v3');
  [135,146,157].forEach((y,i)=>e('blouse-button-'+i,86,y,4,4,'yellow'));
  r('wardrobe-shelf',45,180,77,7,2,'brown');
  p('folded-knit-bottom','M55 211Q80 201 112 211v19H55Z','lav');p('folded-knit-top','M52 196Q82 185 115 196v19H52Z','pink');line('M61 202h45M61 221h44');
  p('hat-brim','M49 251Q83 236 119 251Q83 267 49 251Z','yellow');p('hat-crown','M64 250L69 224Q86 218 101 224L106 250Z','peach');r('hat-band',66,239,38,8,2,'rose');
  // Full-size dress form, elegant tiered skirt and pattern panels.
  e('dress-form-top',200,76,15,18,'sand');
  r('mannequin-neck',193,80,14,23,4,'sand');
  p('mannequin-shoulders','M194 98Q177 104 166 114L154 145Q171 157 183 154L218 154Q231 157 247 145L234 114Q223 104 206 98Z','sand');
  p('dress-bodice','M171 109L184 116Q200 142 216 116L229 109Q228 141 219 155L216 185H184L181 155Q172 141 171 109Z','lav');
  p('bodice-panel','M184 116Q200 142 216 116L211 157 207 180H193L189 157Z','pink');
  p('dress-skirt','M183 183H217Q228 212 252 235Q278 262 287 313Q200 351 113 313Q122 262 148 235Q172 212 183 183Z','lav');
  p('skirt-panel-left','M183 184H194Q177 236 168 324Q139 320 115 313Q124 262 148 235Q171 212 183 184Z','pink');
  p('skirt-panel-center','M194 184H206Q220 238 232 324Q200 337 168 324Q180 238 194 184Z','cream');
  p('skirt-panel-right','M206 184H217Q229 212 252 235Q277 262 285 313Q261 320 232 324Q221 238 206 184Z','pink');
  p('dress-waistband','M181 177H219L222 193Q200 199 178 193Z','purple');
  p('waist-bow-left','M200 185Q171 158 166 180Q163 196 200 188Z','rose');
  p('waist-bow-right','M200 185Q229 158 234 180Q237 196 200 188Z','rose');
  e('waist-bow-knot',200,187,7,7,'yellow');
  [[199,235,13],[200,280,16],[148,284,11],[252,284,11],[199,310,10]].forEach((q,i)=>flower('dress-floral-'+i,...q,i%2?'rose':'lav','yellow'));
  line('M138 306q12-32 22-53M262 306q-12-32-22-53');
  r('dress-form-stand',195,340,10,36,2,'brown');e('dress-form-foot',200,377,37,9,'sand');
  // Mirror and accessories in the right alcove.
  r('mirror-frame',280,59,77,176,33,'yellow');r('mirror-glass',287,67,63,160,29,'blue');
  line('M299 113l35-35M302 126l37-37M300 201l34-34',2);
  e('mirror-bow-center',318,58,6,6,'rose');p('mirror-bow-left','M317 58Q294 33 292 52Q294 65 317 58Z','pink');p('mirror-bow-right','M320 58Q341 33 343 52Q341 65 320 58Z','pink');
  r('accessory-table',296,267,64,13,4,'brown');r('table-leg-left',303,279,8,69,2,'sand');r('table-leg-right',345,279,8,69,2,'sand');
  p('handbag-handle','M308 258V247Q328 226 348 247V258H341V248Q328 237 315 248V258Z','brown');
  r('handbag',302,250,52,29,7,'rose');p('handbag-flap','M302 252h52l-10 14h-32Z','pink');r('bag-clasp',324,261,8,8,2,'yellow');
  p('shoe-one','M285 365Q294 337 305 345L311 358Q320 363 332 366V375H281Z','purple');p('shoe-two','M321 384Q330 357 341 363L347 375Q356 380 368 382V391H317Z','rose');
 }
 if(kind==='space-adventure'){
  // Vast negative space around a lively spaceship, satellite and lunar rover.
  e('ringed-planet',70,75,31,26,'lav');
  p('planet-ring','M15 86Q34 61 72 60Q114 54 126 67Q134 83 83 93Q35 105 15 86ZM33 84Q49 89 79 82Q107 76 111 70Q86 68 60 74Q38 79 33 84Z','yellow');
  e('planet-mars',321,60,34,34,'peach');
  e('mars-crater-1',310,48,10,8,'sand');e('mars-crater-2',337,68,7,10,'sand');e('mars-crater-3',307,81,5,4,'sand');
  [[139,52,9],[250,44,8],[363,139,9],[42,154,8],[90,178,8],[274,140,8],[351,221,7],[32,240,7]].forEach((q,i)=>star('galaxy-star-'+i,...q,'yellow'));
  // Friendly retro rocket, with portholes, stripes and engine panels.
  p('rocket-flame-outer','M173 244Q156 285 200 327Q244 285 227 244Z','peach');
  p('rocket-flame-inner','M187 246Q182 280 200 301Q218 279 213 246Z','yellow');
  p('rocket-left-fin','M159 164Q121 177 118 234L161 216Z','red');
  p('rocket-right-fin','M241 164Q279 177 282 234L239 216Z','red');
  p('rocket-body','M160 230Q130 145 200 64Q270 145 240 230Z','blue');
  p('rocket-tip','M169 113Q179 89 200 64Q221 89 231 113Z','rose');
  p('rocket-band','M153 137Q200 150 247 137L251 155Q200 167 149 155Z','cream');
  e('porthole-rim',200,180,30,30,'navy');e('porthole-glass',200,180,22,22,'mint');
  line('M186 178l21-15m-18 23l16-12');
  r('rocket-panel',179,217,42,14,4,'lav');[190,200,210].forEach((x,i)=>e('rocket-light-'+i,x,224,3,3,i%2?'rose':'yellow'));
  p('rocket-nozzle','M166 229H234L225 251H175Z','purple');
  // Satellite in orbit with individually coloured solar cells.
  r('solar-left-frame',31,210,64,30,3,'navy');r('solar-right-frame',305,152,64,30,3,'navy');
  for(let i=0;i<3;i++){r('solar-left-cell-'+i,35+i*19,214,16,22,1,'blue');r('solar-right-cell-'+i,309+i*19,156,16,22,1,'blue');}
  r('satellite-link',85,221,22,7,2,'sand');r('satellite-body',96,211,19,29,4,'lav');p('satellite-dish','M98 209Q110 189 124 205Q112 218 98 209Z','cream');
  r('satellite-two-link',293,163,19,7,2,'sand');r('satellite-two-body',281,153,22,30,4,'lav');p('satellite-two-dish','M280 151Q292 132 303 149Q292 161 280 151Z','cream');
  p('lunar-ground','M14 339Q93 305 177 344T386 328V406H14Z','sand');e('crater-left',56,369,24,10,'cream');e('crater-right',330,385,34,12,'cream');e('crater-mini',127,390,13,5,'cream');
  // Six-wheel moon rover, visible cargo and antenna.
  r('rover-platform',223,351,106,18,4,'navy');r('rover-cab',241,319,48,35,5,'yellow');
  r('rover-window',249,325,32,17,3,'blue');r('rover-cargo',293,331,28,22,3,'lav');
  r('rover-antenna',264,294,5,26,1,'brown');e('antenna-tip',266,292,5,5,'rose');
  [238,274,310].forEach((x,i)=>{e('rover-tire-'+i,x,372,13,13,'purple');e('rover-rim-'+i,x,372,7,7,'cream');e('rover-hub-'+i,x,372,3,3,'navy');});
  p('lunar-flag','M87 324H117L110 338 117 352H87Z','rose');r('lunar-pole',82,321,5,50,1,'brown');
 }
 if(kind==='enchanted-garden'){
  // Mushroom cottage centred around a winding garden path.
  p('garden-lawn','M14 297Q83 279 145 305T270 296T386 300V406H14Z','mint');
  p('garden-path','M185 275Q179 309 219 330Q256 354 190 406H116Q186 359 160 331Q132 310 162 275Z','cream');
  p('mushroom-stem','M142 174Q139 235 118 293Q200 310 282 293Q261 233 258 174Z','sand');
  p('mushroom-cap','M58 181Q85 65 199 62Q313 65 342 181Q201 212 58 181Z','red');
  [[107,147,17,13],[144,105,17,15],[198,89,14,12],[254,113,18,16],[292,155,22,13],[200,154,24,18]].forEach((q,i)=>e('mushroom-spot-'+i,...q,'cream'));
  p('mushroom-cap-trim','M58 181Q201 212 342 181L331 195Q200 226 69 195Z','rose');
  p('cottage-door','M172 296V253Q172 229 200 229Q228 229 228 253V296Z','brown');
  p('cottage-door-inset','M180 295V255Q180 238 200 238Q220 238 220 255V295Z','peach');e('cottage-door-knob',212,268,3.5,3.5,'yellow');
  window('mushroom-window-l',131,223,33,32);window('mushroom-window-r',236,223,33,32);
  r('door-step',164,292,72,10,4,'sand');
  // Butterfly with paired, patterned wings.
  const butterfly=(id,x,y,s)=>{
   p(id+'-left-top','M'+x+' '+y+'Q'+(x-s*1.4)+' '+(y-s*1.55)+' '+(x-s*1.2)+' '+(y-s*.12)+'Q'+(x-s*.7)+' '+(y+s*.25)+' '+x+' '+y+'Z','lav');
   p(id+'-right-top','M'+x+' '+y+'Q'+(x+s*1.4)+' '+(y-s*1.55)+' '+(x+s*1.2)+' '+(y-s*.12)+'Q'+(x+s*.7)+' '+(y+s*.25)+' '+x+' '+y+'Z','rose');
   p(id+'-left-lower','M'+x+' '+y+'Q'+(x-s*1.4)+' '+(y+s*.12)+' '+(x-s*.85)+' '+(y+s*.78)+'Q'+(x-s*.35)+' '+(y+s*1.0)+' '+x+' '+y+'Z','pink');
   p(id+'-right-lower','M'+x+' '+y+'Q'+(x+s*1.4)+' '+(y+s*.12)+' '+(x+s*.85)+' '+(y+s*.78)+'Q'+(x+s*.35)+' '+(y+s*1.0)+' '+x+' '+y+'Z','lav');
   e(id+'-wing-mark-left',x-s*.72,y-s*.43,s*.26,s*.20,'yellow');e(id+'-wing-mark-right',x+s*.72,y-s*.43,s*.26,s*.20,'yellow');
   e(id+'-body',x,y,s*.12,s*.56,'brown');
   line('M'+(x-2)+' '+(y-s*.47)+'q-5-13-11-14M'+(x+2)+' '+(y-s*.47)+'q5-13 11-14');
  };
  butterfly('butterfly-left',52,77,25);butterfly('butterfly-right',344,63,25);
  star('magic-star-one',133,40,8);star('magic-star-two',250,37,8);star('magic-star-three',357,122,8);
  // Tall garden flowers arranged around the house; ample closed regions.
  [[53,247,22,'rose'],[85,277,19,'lav'],[317,252,23,'yellow'],[352,285,20,'pink'],[44,346,21,'peach'],[88,360,19,'lav'],[284,350,21,'rose'],[344,360,20,'yellow']].forEach(([x,y,s,col],i)=>{
    p('flower-stem-'+i,'M'+(x-2)+' '+y+'Q'+(x-5)+' '+(y+28)+' '+(x-1)+' '+(y+43)+'H'+(x+3)+'Q'+(x+4)+' '+(y+28)+' '+(x+2)+' '+y+'Z','green');
    leaf('flower-leaf-a-'+i,x,y+27,-17,-9,'green');leaf('flower-leaf-b-'+i,x,y+32,18,-11,'mint');
    flower('garden-bloom-'+i,x,y,s,col,'cream',Math.PI/6);
  });
  // Two little snails on the path's edge.
  p('snail-body','M230 367Q235 348 245 353L249 365Q274 363 283 377Q251 387 225 377Z','peach');
  e('snail-shell',258,356,17,17,'lav');line('M258 346q13 0 12 11q-1 9-11 9q-7 0-7-7q0-5 5-5'); dot(243,358,2);line('M240 352l-5-8m10 8l4-9');
  e('snail-two-shell',107,387,10,10,'pink');p('snail-two-body','M92 391Q91 379 97 377L103 387Q115 387 121 395H92Z','yellow');
 }
 // Fully occluded pieces are omitted from the interactive region list.
 const covered=new Set(['pine-right-trunk','pine-back-trunk','flower-leaf-b-5','flower-leaf-a-6','floor']);
 return {regions:regions.filter(x=>!covered.has(x.id)),details};
}
