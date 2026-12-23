// Region-based brush styles. Stored RGB hex strings from older releases remain valid.
// Textures are vector overlays: no network assets, canvas dependencies or destructive rasterization.
export const MATERIALS=['smooth','marker','pencil','crayon','watercolor'];
export const FILL_TYPES=['solid','linear','radial'];
export const BRUSH_DEFAULT=Object.freeze({primary:'#f3a8c7',secondary:'#91cde5',type:'solid',angle:45,material:'smooth',strength:80});
export const isHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const clamp=(n,min,max,fallback)=>Number.isFinite(Number(n))?Math.max(min,Math.min(max,Number(n))):fallback;
export function rgbToHex(r,g,b){return '#'+[r,g,b].map(n=>Math.round(clamp(n,0,255,0)).toString(16).padStart(2,'0')).join('');}
export function hexToRgb(hex){const s=isHex(hex)?hex:'#000000';return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16));}
export function normalizePaint(v){
 if(isHex(v))return {...BRUSH_DEFAULT,primary:v.toLowerCase(),secondary:v.toLowerCase()};
 if(!v||typeof v!=='object'||!isHex(v.primary))return null;
 return {primary:v.primary.toLowerCase(),secondary:isHex(v.secondary)?v.secondary.toLowerCase():v.primary.toLowerCase(),type:FILL_TYPES.includes(v.type)?v.type:'solid',angle:Math.round(clamp(v.angle,0,360,45)),material:MATERIALS.includes(v.material)?v.material:'smooth',strength:Math.round(clamp(v.strength,0,100,80))};
}
export function serializePaint(v){
 const p=normalizePaint(v);if(!p)return '#ffffff';
 if(p.type==='solid'&&(p.material==='smooth'||p.strength===0))return p.primary;
 return p;
}
export function samePaint(a,b){
 const one=normalizePaint(a),two=normalizePaint(b);if(!one||!two)return false;
 if(one.primary!==two.primary||one.type!==two.type||one.material!==two.material)return false;
 if(one.type!=='solid'&&(one.secondary!==two.secondary||(one.type==='linear'&&one.angle!==two.angle)))return false;
 return one.material==='smooth'||one.strength===two.strength;
}
function noise(n){let t=(n*1664525+1013904223)>>>0;t^=t>>>16;t=Math.imul(t,2246822519);return (t>>>0)/4294967296;}
function flecks(count,w,h,opacity,large=false){
 return Array.from({length:count},(_,i)=>{const k=i*11+10,x=(noise(k)*w).toFixed(2),y=(noise(k+1)*h).toFixed(2),r=(.22+noise(k+2)*(large?1.4:.65)).toFixed(2),o=(.05+noise(k+3)*opacity).toFixed(2);return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(i%6===0?'#4a3859':'#ffffff')+'" opacity="'+o+'"/>';}).join('');
}
export function materialPattern(material,id){
 const head=(w,h,transform='')=>'<pattern id="'+id+'" patternUnits="userSpaceOnUse" width="'+w+'" height="'+h+'"'+(transform?' patternTransform="'+transform+'"':'')+'>';
 if(material==='pencil')return head(12,12,'rotate(-28)')+'<path d="M1 -1V13M5 -1V13M9 -1V13" stroke="#554264" stroke-width=".6" opacity=".23"/><path d="M3 -1V13M7 -1V13M11 -1V13" stroke="white" stroke-width=".9" opacity=".28"/>'+flecks(18,12,12,.20)+'</pattern>';
 if(material==='crayon')return head(30,30,'rotate(18)')+'<path d="M-3 3l35-1M-2 11l35 2M-2 21l35-1M-1 28l35 2" stroke="#fff" stroke-width="1.5" opacity=".24" stroke-linecap="round"/><path d="M-2 7H32M-1 17H32M-2 25H32" stroke="#594363" stroke-width="1.6" opacity=".12"/>'+flecks(92,30,30,.53,true)+'</pattern>';
 if(material==='marker')return head(26,26,'rotate(-28)')+'<rect x="0" width="26" height="8" fill="#fff" opacity=".12"/><rect x="0" y="8" width="26" height="2" fill="#403053" opacity=".15"/><path d="M0 18H26" stroke="white" stroke-width="1" opacity=".12"/></pattern>';
 if(material==='watercolor'){
  // Wash shapes overlap softly and are clipped to the individual color region.
  return '<radialGradient id="'+id+'-light"><stop offset="0%" stop-color="#ffffff" stop-opacity=".48"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient><radialGradient id="'+id+'-dark"><stop offset="0%" stop-color="#574967" stop-opacity=".23"/><stop offset="100%" stop-color="#574967" stop-opacity="0"/></radialGradient><pattern id="'+id+'" patternUnits="objectBoundingBox" width="1" height="1" patternContentUnits="objectBoundingBox"><ellipse cx=".18" cy=".19" rx=".47" ry=".41" fill="url(#'+id+'-light)"/><ellipse cx=".77" cy=".68" rx=".53" ry=".42" fill="url(#'+id+'-dark)"/><ellipse cx=".37" cy=".81" rx=".45" ry=".33" fill="url(#'+id+'-light)"/><path d="M-.04 .02Q.27 -.09 .53 .13T.97 .13L1 .44Q.65 .51 .45 .33T-.04 .28Z" fill="#fff" opacity=".12"/><path d="M-.04 .48Q.19 .33 .41 .55T1 .48L1 .71Q.71 .83 .44 .67T0 .73Z" fill="#fff" opacity=".10"/><path d="M-.03 .93Q.22 .77 .49 .90T1 .82V1H0Z" fill="#463354" opacity=".12"/><ellipse cx=".22" cy=".18" rx=".21" ry=".12" fill="#fff" opacity=".12"/><ellipse cx=".78" cy=".72" rx=".22" ry=".17" fill="#fff" opacity=".12"/><path d="M-.01 .94Q.24 .79 .49 .90T1 .82" fill="none" stroke="#554163" stroke-width=".012" opacity=".14"/></pattern>';
 }
 return '';
}
function gradientDef(p,id){
 if(p.type==='radial')return '<radialGradient id="'+id+'" cx="35%" cy="30%" r="83%"><stop offset="0%" stop-color="'+p.primary+'"/><stop offset="100%" stop-color="'+p.secondary+'"/></radialGradient>';
 const rad=p.angle*Math.PI/180,dx=Math.sin(rad)*50,dy=-Math.cos(rad)*50;
 return '<linearGradient id="'+id+'" x1="'+(50-dx).toFixed(2)+'%" y1="'+(50-dy).toFixed(2)+'%" x2="'+(50+dx).toFixed(2)+'%" y2="'+(50+dy).toFixed(2)+'%"><stop offset="0%" stop-color="'+p.primary+'"/><stop offset="100%" stop-color="'+p.secondary+'"/></linearGradient>';
}
export function paintMarkup(value,id,patternPrefix,materials){
 const p=normalizePaint(value)||normalizePaint('#ffffff');
 let defs='',fill=p.primary,overlay='';
 if(p.type!=='solid'){defs=gradientDef(p,id);fill='url(#'+id+')';}
 if(p.material!=='smooth'&&p.strength>0){materials.add(p.material);overlay='fill="url(#'+patternPrefix+'-'+p.material+')" opacity="'+(p.strength/100).toFixed(2)+'" stroke="none" pointer-events="none" aria-hidden="true"';}
 return {defs,fill,overlay};
}
export function brushPreview(value){
 const used=new Set(),p=paintMarkup(value,'brush-gradient','brush-texture',used);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 44" aria-hidden="true"><defs>'+p.defs+[...used].map(x=>materialPattern(x,'brush-texture-'+x)).join('')+'</defs><rect x="1" y="1" width="118" height="42" rx="7" fill="'+p.fill+'"/>'+(p.overlay?'<rect x="1" y="1" width="118" height="42" rx="7" '+p.overlay+'/>':'')+'<rect x="1" y="1" width="118" height="42" rx="7" fill="none" stroke="#302d33" stroke-opacity=".24"/></svg>';
}
