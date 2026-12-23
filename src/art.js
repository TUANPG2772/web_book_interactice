import {pageNames} from './data.js';
// Original vector demo artwork. Each closed region is independently paintable.
// Replace these with licensed, region-tagged SVG pages when real interiors arrive.
import {advancedArtwork,ADVANCED_PAGES} from './advanced-art.js';
import {paintMarkup,materialPattern} from './paint-style.js';
import {detailedArtwork,DETAILED_PAGES} from './detailed-art.js';
const shape=(tag,attrs,id,color)=>({tag,attrs,id,color});
const E=(cx,cy,rx,ry,id,color)=>shape('ellipse',{cx,cy,rx,ry},id,color);
const P=(d,id,color)=>shape('path',{d},id,color);
const R=(x,y,width,height,rx,id,color)=>shape('rect',{x,y,width,height,rx},id,color);
const faces=(x=200,y=210)=>`<g fill="#302d33" stroke="none"><ellipse cx="${x-28}" cy="${y}" rx="5" ry="7"/><ellipse cx="${x+28}" cy="${y}" rx="5" ry="7"/></g><path d="M${x-8} ${y+18} Q${x} ${y+29} ${x+8} ${y+18}" fill="none"/><g fill="#edb0bc" stroke="none"><ellipse cx="${x-45}" cy="${y+17}" rx="12" ry="6"/><ellipse cx="${x+45}" cy="${y+17}" rx="12" ry="6"/></g>`;
const stars=[P('M62 55 L68 73 L86 79 L68 85 L62 103 L56 85 L38 79 L56 73 Z','star-left','#ffd65a'),P('M330 103 L335 117 L349 122 L335 127 L330 141 L325 127 L311 122 L325 117 Z','star-right','#ffd65a')];
export function artwork(kind){
const scene=advancedArtwork(kind)||detailedArtwork(kind);if(scene)return scene;
let regions=[],details='';
switch(kind){
case 'cat':regions=[P('M274 304 Q357 331 319 263 Q306 247 298 265 Q326 311 274 280Z','tail','#f99b63'),E(200,293,74,69,'body','#f99b63'),P('M119 186 L117 112 Q119 98 132 109 L170 140 Q199 131 230 140 L269 108 Q282 101 282 117 L281 186 Q308 259 201 263 Q96 263 119 186Z','head','#ffd65a'),P('M127 157 L129 126 L155 147Z','ear-left','#f3a8c7'),P('M246 146 L270 125 L270 158Z','ear-right','#f3a8c7'),E(200,300,42,39,'belly','#fff1c5'),E(156,342,30,17,'paw-left','#f99b63'),E(244,342,30,17,'paw-right','#f99b63'),P('M166 269 L195 279 L178 301Z','bow-left','#a5cba6'),P('M234 269 L205 279 L223 301Z','bow-right','#a5cba6'),E(200,282,10,10,'bow-center','#91cde5')];details=faces()+ '<path d="M136 215 L104 209 M136 228 L108 233 M264 215 L296 209 M264 228 L292 233" fill="none"/>';break;
case 'bunny':regions=[E(162,130,24,72,'ear-left','#f3a8c7'),E(235,128,24,74,'ear-right','#f3a8c7'),E(199,294,67,65,'body','#b2a4d4'),E(199,211,90,70,'head','#fff1c5'),E(172,122,8,42,'inner-ear-left','#f99b63'),E(231,119,8,42,'inner-ear-right','#f99b63'),E(200,297,40,35,'belly','#f3a8c7'),E(153,345,28,15,'paw-left','#fff1c5'),E(245,345,28,15,'paw-right','#fff1c5')];details=faces();break;
case 'bear':regions=[E(139,151,34,34,'ear-left','#b88b70'),E(260,151,34,34,'ear-right','#b88b70'),E(200,294,79,70,'body','#b88b70'),E(200,207,92,75,'head','#ffd65a'),E(200,297,48,40,'belly','#fff1c5'),E(147,348,31,18,'paw-left','#b88b70'),E(250,348,31,18,'paw-right','#b88b70'),R(155,258,90,22,10,'scarf','#91cde5')];details=faces();break;
case 'mushroom':regions=[P('M134 223 L125 344 Q200 370 277 344 L264 223Z','stem','#fff1c5'),P('M75 224 Q91 81 202 90 Q310 94 329 224 Q205 258 75 224Z','cap','#e57872'),E(143,163,22,26,'spot-left','#ffd65a'),E(227,133,25,19,'spot-top','#f3a8c7'),E(274,196,28,21,'spot-right','#fff1c5'),P('M178 348 L178 303 Q200 277 223 303 L223 348Z','door','#b88b70'),E(151,274,12,12,'window-left','#91cde5'),E(248,274,12,12,'window-right','#91cde5')];details='<path d="M150 263V285 M140 274H162 M248 263V285 M237 274H259"/><circle cx="212" cy="321" r="3" fill="#302d33"/>';break;
case 'flower':regions=[P('M191 321 Q127 255 105 307 Q119 349 192 337Z','leaf-left','#a5cba6'),P('M206 292 Q266 234 286 279 Q274 319 208 308Z','leaf-right','#a5cba6'),R(191,212,17,151,8,'stem','#a5cba6'),...Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return E(200+65*Math.cos(a),180+65*Math.sin(a),37,37,'petal-'+i,i%2?'#f3a8c7':'#b2a4d4')}),E(200,180,47,47,'center','#ffd65a')];details=faces(200,175);break;
case 'butterfly':regions=[P('M192 214 Q80 74 71 161 Q39 235 164 246 Q43 254 89 322 Q144 377 192 256Z','wing-left','#f3a8c7'),P('M208 214 Q320 74 329 161 Q361 235 236 246 Q357 254 311 322 Q256 377 208 256Z','wing-right','#b2a4d4'),E(123,197,30,35,'spot-left','#ffd65a'),E(279,197,30,35,'spot-right','#91cde5'),E(126,293,23,23,'spot-lower-left','#91cde5'),E(274,293,23,23,'spot-lower-right','#ffd65a'),E(200,254,19,69,'body','#f99b63'),E(200,179,27,27,'head','#ffd65a')];details='<path d="M190 158Q174 117 165 131 M210 158Q227 117 237 131" fill="none"/><circle cx="191" cy="177" r="3"/><circle cx="209" cy="177" r="3"/><path d="M194 188Q200 194 206 188" fill="none"/>';break;
case 'fish':regions=[P('M277 223 L340 167 Q354 222 339 279Z','tail','#f99b63'),P('M149 172 Q201 112 239 172Z','top-fin','#f99b63'),E(194,231,102,69,'body','#91cde5'),P('M192 243 Q225 217 232 245 Q229 279 192 243Z','side-fin','#ffd65a'),E(92,106,15,15,'bubble-one','#b2a4d4'),E(119,139,9,9,'bubble-two','#f3a8c7'),P('M73 360Q49 296 73 310 Q106 327 77 279 Q64 248 83 256 Q128 306 94 360Z','seaweed','#a5cba6')];details='<circle cx="144" cy="215" r="7" fill="#302d33"/><path d="M114 242Q133 255 143 242 M267 206Q283 231 269 259" fill="none"/>';break;
case 'turtle':regions=[E(142,310,27,33,'foot-left','#a5cba6'),E(253,310,27,33,'foot-right','#a5cba6'),E(299,230,42,36,'head','#a5cba6'),E(197,246,94,77,'shell','#ffd65a'),P('M177 210L222 210L248 250L222 287L177 287L150 250Z','shell-center','#a5cba6')];details='<path d="M177 210L155 179 M222 210L245 181 M248 250L289 249 M222 287L242 313 M177 287L152 311 M150 250L105 250" fill="none"/><circle cx="312" cy="222" r="5"/><path d="M311 245Q322 251 328 241" fill="none"/>';break;
case 'octopus':regions=[...Array.from({length:6},(_,i)=>P(`M${122+i*26} 249 Q${105+i*28} 325 ${82+i*43} 338 Q${65+i*49} 369 ${116+i*33} 343 L${146+i*25} 260Z`,'arm-'+i,i%2?'#b2a4d4':'#f3a8c7')),E(200,215,89,88,'head','#b2a4d4')];details=faces();break;
case 'car':regions=[P('M92 247L123 181Q198 160 265 181L294 247Z','roof','#f99b63'),P('M134 193L115 241H187V187Z','window-left','#91cde5'),P('M205 187V241H272L253 192Z','window-right','#91cde5'),R(72,239,253,73,22,'body','#ffd65a'),E(131,313,30,30,'wheel-left','#b2a4d4'),E(266,313,30,30,'wheel-right','#b2a4d4'),R(86,258,24,18,5,'light-left','#fff1c5'),R(288,258,24,18,5,'light-right','#fff1c5')];details='<circle cx="131" cy="313" r="11" fill="white"/><circle cx="266" cy="313" r="11" fill="white"/><path d="M177 288Q202 301 225 288" fill="none"/>';break;
case 'rocket':regions=[P('M160 270Q190 375 203 385Q235 350 240 270Z','flame','#ffd65a'),P('M152 215Q100 245 107 304L164 270Z','fin-left','#e57872'),P('M248 215Q300 245 293 304L236 270Z','fin-right','#e57872'),P('M148 274Q127 155 201 77Q271 153 251 274Z','body','#91cde5'),P('M166 126Q184 91 201 77Q220 97 235 126Z','tip','#f3a8c7'),E(200,194,33,33,'window','#b2a4d4')];details='<path d="M157 251H244"/>';break;
case 'boat':regions=[P('M80 266H326L284 332H129Z','hull','#f99b63'),P('M188 98V253H86Z','sail-left','#91cde5'),P('M207 126L299 253H207Z','sail-right','#ffd65a'),P('M208 92L259 108L208 126Z','flag','#f3a8c7')];details='<path d="M201 86V267 M64 351Q96 329 125 351T186 351T247 351T310 351T354 351" fill="none"/>';break;
default:return artwork('cat');}
return {regions:[...stars,...regions],details};
}
export function svgArt(kind,{colored=false,interactive=false,colors={},uid='art',compare=null,stage=Infinity}={}){
const {regions,details}=artwork(kind),used=new Set(),paintDefs=[];
const attrs=o=>Object.entries(o).map(([k,v])=>`${k}="${v}"`).join(' ');
const shapes=regions.map((s,i)=>{
 const value=colors?.[s.id]??(colored&&i<=stage?s.color:'#ffffff'),p=paintMarkup(value,uid+'-paint-'+i,uid+'-tex',used);
 if(p.defs)paintDefs.push(p.defs);
 const tagAttrs=attrs(s.attrs);
 return `<${s.tag} ${tagAttrs} fill="${p.fill}" ${interactive?`data-region="${s.id}" tabindex="${i===0?0:-1}" role="button" aria-label="Color ${s.id.replaceAll('-',' ')}"`:''}/>${p.overlay?`<${s.tag} ${tagAttrs} ${p.overlay}/>`:''}`;
}).join('');
const coloredShapes=compare!==null?`<g clip-path="url(#${uid}-compare)" pointer-events="none">${regions.map(s=>`<${s.tag} ${attrs(s.attrs)} fill="${s.color}"/>`).join('')}</g>`:'';
const defs=paintDefs.join('')+[...used].map(m=>materialPattern(m,uid+'-tex-'+m)).join('');
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 420" class="art-svg" ${interactive?'role="group" aria-label="Interactive coloring page"':'role="img" aria-label="'+(pageNames[kind]||kind)+' illustration"'}><defs><clipPath id="${uid}-compare"><rect x="0" y="0" width="${(compare??0)*4}" height="420"/></clipPath>${defs}</defs><g stroke="#302d33" stroke-width="${ADVANCED_PAGES[kind]?1.75:DETAILED_PAGES[kind]?2.4:3.5}" stroke-linecap="round" stroke-linejoin="round">${shapes}${coloredShapes}<g pointer-events="none">${details}</g></g></svg>`;
}
