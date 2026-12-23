// Local-only Winter Scene Maker. User images are never sent to the server.
import {downloadPNG, printImage} from './creative-export.js';
export const MAKER_BOOK='how-to-draw-winter-things';
export const MAKER_SCENES=[
{id:'village',name:'Snowy Village'},
{id:'forest',name:'Christmas Forest'},
{id:'cabin',name:'Cozy Cabin'},
{id:'park',name:'Snowman Park'}];
const CW=1240,CH=1754;
export function makerSection(b){
 if(!b||b.id!==MAKER_BOOK)return '';
 return '<section class="scene-feature section"><span class="eyebrow">FREE CREATIVE TOOL</span><h2>Bring your drawing to life!</h2><p><strong>Scan your drawing • Add to a themed background • Print &amp; color</strong></p><p>Take a photo of your drawing, remove the white paper, create a winter scene and print your art. Everything is processed on your device.</p><a class="button dark" href="/scene-maker/'+MAKER_BOOK+'/">Scan your drawing <span>↗</span></a><div class="scene-feature-steps"><span>01 Snap a photo</span><span>02 Remove paper</span><span>03 Choose a scene</span><span>04 Print &amp; color</span></div></section>';
}
export function makerPage(b){
 if(!b||b.id!==MAKER_BOOK)return '';
 return '<section class="scene-maker section" id="scene-maker"><a class="text-link" href="/books/'+MAKER_BOOK+'/">← Back to the book</a><h1>Winter Wonderland Maker</h1><p class="scene-intro">Scan your drawing • Add to a themed background • Print &amp; color</p><p class="scene-privacy">Your drawings stay on your device. No account, upload or server storage.</p><div class="scene-layout"><aside class="scene-controls"><div class="scene-panel"><h2>1. Scan your drawing</h2><label class="scene-upload">Scan your drawing<input id="scene-camera" type="file" accept="image/png,image/jpeg,image/webp" capture="environment"></label><label class="scene-upload scene-upload-light">Upload from device<input id="scene-file" type="file" accept="image/png,image/jpeg,image/webp"></label><p>Use clear dark outlines on plain white paper (PNG, JPG or WebP; maximum 12 MB).</p></div><div class="scene-panel"><h2>2. Remove white background</h2><label for="scene-threshold">Paper cleanup <output id="scene-value">235</output></label><input id="scene-threshold" type="range" min="170" max="252" value="235"><label><input type="checkbox" id="scene-crisp" checked> Enhance dark outlines</label><div class="scene-actions"><button id="scene-apply" type="button">Apply cleanup</button></div><p>Check the result. White areas inside your drawing may also become transparent.</p></div><div class="scene-panel"><h2>3. Choose a winter scene</h2><div class="scene-choices">'+MAKER_SCENES.map(function(s,i){return '<button type="button" data-scene="'+s.id+'" aria-pressed="'+String(i===0)+'">'+s.name+'</button>';}).join('')+'</div><label><input id="scene-bw" type="checkbox"> Black &amp; white coloring page</label><p>Select a drawing in the preview to resize, rotate, duplicate or remove it.</p></div><div class="scene-panel"><h2>4. Print &amp; color</h2><div class="scene-actions"><button type="button" id="scene-save">Download PNG</button><button type="button" id="scene-print">Print / Save PDF</button><button type="button" id="scene-reset">Clear drawings</button></div><label for="scene-paper">Paper size</label><select id="scene-paper"><option value="A4">A4</option><option value="Letter">US Letter</option></select><p>For PDF, select “Save as PDF” in the print dialog. Your artwork fits the page without stretching.</p></div></aside><div class="scene-preview"><strong>Live scene preview</strong><span id="scene-count">0 drawings</span><div class="scene-actions scene-history"><button id="scene-undo" type="button" disabled>↶ Undo</button><button id="scene-redo" type="button" disabled>↷ Redo</button></div><label for="scene-selection">Selected drawing</label><select id="scene-selection"><option value="-1">None</option></select><div class="scene-actions scene-quick-upload"><button id="scene-quick-camera" type="button">Scan photo</button><button id="scene-quick-file" type="button">Add drawing</button></div><div class="scene-actions"><button type="button" id="scene-less" disabled>Smaller</button><button type="button" id="scene-more" disabled>Larger</button><button type="button" id="scene-turn" disabled>Rotate</button><button type="button" id="scene-copy" disabled>Duplicate</button><button type="button" id="scene-remove" disabled>Remove</button></div><p id="scene-status" aria-live="polite" role="status"></p><canvas id="scene-canvas" width="1240" height="1754" tabindex="0" aria-label="Winter scene editor. Drag drawings or use arrow keys to move the selected drawing." aria-describedby="scene-keyboard"></canvas><small id="scene-keyboard">Drag a drawing to move it, or select it above and use the arrow keys. Shift + arrow moves farther.</small><small>Original winter-themed background illustrations; not pages from the book.</small></div></div></section>';
}
function tree(x,y,k,bw){
 const fill=bw?'#fff':'#4ead88';
 return '<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M-9 0h18v80H-9Z" stroke="#324b63" stroke-width="6" fill="#ad876f"/><path d="M0-150L-65-65h29l-43 68H79L36-65h29Z" fill="'+fill+'" stroke="#324b63" stroke-width="8" stroke-linejoin="round"/><path d="M-48-58q46 15 95-2M-57-1q55 15 113 0" stroke="'+(bw?'#324b63':'#eefcff')+'" stroke-width="8" fill="none"/></g>';
}
function house(x,y,bw){
 return '<g transform="translate('+x+' '+y+')"><rect x="0" y="0" width="310" height="270" fill="'+(bw?'#fff':'#f4d1b1')+'" stroke="#354d69" stroke-width="8"/><path d="M-25 15L154-148 330 15Z" fill="'+(bw?'#fff':'#7e9bb5')+'" stroke="#354d69" stroke-width="8"/><path d="M-20 14L154-142 326 14" stroke="'+(bw?'#354d69':'#fff')+'" stroke-width="19" fill="none"/><rect x="130" y="155" width="67" height="115" fill="'+(bw?'#fff':'#b47768')+'" stroke="#354d69" stroke-width="7"/><rect x="25" y="95" width="72" height="64" fill="'+(bw?'#fff':'#ffe2a1')+'" stroke="#354d69" stroke-width="7"/><rect x="215" y="95" width="72" height="64" fill="'+(bw?'#fff':'#ffe2a1')+'" stroke="#354d69" stroke-width="7"/><path d="M61 95v64m190-64v64" stroke="#354d69" stroke-width="5"/></g>';
}
function snowman(x,y,bw){
 return '<g transform="translate('+x+' '+y+')"><ellipse cy="110" rx="100" ry="118" fill="#fff" stroke="#364e68" stroke-width="8"/><circle cy="-54" r="70" fill="#fff" stroke="#364e68" stroke-width="8"/><path d="M-65-100h131v23H-65Z M-43-155h88v55H-43Z" fill="'+(bw?'#fff':'#d86c8f')+'" stroke="#364e68" stroke-width="7"/><circle cx="-25" cy="-62" r="5"/><circle cx="23" cy="-62" r="5"/><path d="M-10-41l65 10-64 13Z" fill="'+(bw?'#fff':'#ff9f55')+'" stroke="#364e68" stroke-width="4"/><path d="M-21-15q20 20 43 0M-90 46l-75-55M90 46l78-54" stroke="#364e68" stroke-width="7" fill="none" stroke-linecap="round"/><circle cy="70" r="7" fill="#364e68"/><circle cy="120" r="7" fill="#364e68"/></g>';
}
export function winterSceneSvg(scene,bw){
 const sky=bw?'#fff':'#ddf1fa',hill=bw?'#fff':'#f7fdff';
 let art='';
 if(scene==='forest')art=tree(140,1270,2.1,bw)+tree(460,1240,1.6,bw)+tree(1000,1280,2.1,bw)+snowman(680,1510,bw);
 else if(scene==='cabin')art=tree(135,1270,1.7,bw)+house(350,1120,bw)+tree(1040,1300,1.7,bw)+snowman(920,1500,bw);
 else if(scene==='park')art=tree(145,1300,1.7,bw)+tree(1040,1300,1.7,bw)+snowman(470,1450,bw)+snowman(820,1560,bw);
 else art=tree(150,1260,1.8,bw)+house(425,1100,bw)+tree(1090,1280,1.6,bw)+snowman(260,1510,bw);
 let flakes='';if(!bw)for(let i=0;i<32;i++)flakes+='<circle cx="'+((i*239+47)%CW)+'" cy="'+((i*173+40)%900)+'" r="'+(i%4+3)+'" fill="#fff"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+CW+'" height="'+CH+'" viewBox="0 0 '+CW+' '+CH+'"><rect width="'+CW+'" height="'+CH+'" fill="'+sky+'"/><circle cx="990" cy="260" r="93" fill="'+(bw?'#fff':'#fff0b8')+'" stroke="#aecad9" stroke-width="5"/><path d="M0 1030L240 670l240 300 200-410 240 390 160-280 160 240" fill="none" stroke="#accddd" stroke-width="9"/><path d="M0 1125Q310 920 660 1130T1240 1100V1754H0Z" fill="'+hill+'" stroke="#a2c8d9" stroke-width="8"/>'+flakes+art+'<rect x="30" y="30" width="1180" height="1694" rx="23" stroke="#b3d1e0" stroke-width="5" fill="none"/></svg>';
}
export function cleanPaperPixels(data,limit=235,crisp=true){
 const a=data.data;
 for(let i=0;i<a.length;i+=4){
  const low=Math.min(a[i],a[i+1],a[i+2]),high=Math.max(a[i],a[i+1],a[i+2]);
  if(low>=limit&&high-low<27)a[i+3]=0;
  else if(low>limit-40&&high-low<23)a[i+3]=Math.round(a[i+3]*Math.max(0,(limit-low)/40));
  if(crisp&&low<150&&high-low<26){a[i]=a[i+1]=a[i+2]=Math.round(low*.8);}
 }
 return data;
}
export function mountMaker(root,view=window){
 const canvas=root.querySelector('#scene-canvas');if(!canvas)return ()=>{};
 const ctx=canvas.getContext('2d'), doc=root.ownerDocument, pick=id=>root.querySelector('#'+id);
 const state={scene:'village',bw:false,items:[],selected:-1,drag:null,background:null,pending:null,active:true,busy:false,seq:0};
 const past=[],future=[],MAX_HISTORY=18,MAX_ITEMS=16;
 const message=s=>{if(state.active)pick('scene-status').textContent=s;};
 const snapshot=()=>({scene:state.scene,bw:state.bw,selected:state.selected,items:state.items.map(a=>({...a}))});
 function remember(before=snapshot()){past.push(before);if(past.length>MAX_HISTORY)past.shift();future.length=0;}
 function current(){return state.items[state.selected];}
 function redraw(withOutline=true){
  if(!state.active)return;
  ctx.fillStyle='#fff';ctx.fillRect(0,0,CW,CH);
  if(state.background){if(state.bw)ctx.filter='grayscale(1) contrast(1.5)';ctx.drawImage(state.background,0,0,CW,CH);ctx.filter='none';}
  state.items.forEach((item,i)=>{ctx.save();ctx.translate(item.x,item.y);ctx.rotate(item.a);if(state.bw)ctx.filter='grayscale(1) contrast(1.5)';ctx.drawImage(item.image,-item.w/2,-item.h/2,item.w,item.h);ctx.filter='none';if(withOutline&&i===state.selected){ctx.strokeStyle='#d2378e';ctx.lineWidth=6;ctx.setLineDash([12,8]);ctx.strokeRect(-item.w/2,-item.h/2,item.w,item.h);}ctx.restore();});
 }
 function loadScene(){
  const img=new view.Image();state.pending=img;state.background=null;buttons();redraw();
  img.onload=()=>{if(!state.active||state.pending!==img)return;state.background=img;state.pending=null;buttons();redraw();};
  img.onerror=()=>{if(state.pending!==img)return;state.pending=null;buttons();message('Scene could not be loaded. Choose another background.');};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(winterSceneSvg(state.scene,state.bw));
 }
 function buttons(syncCleanup=true){
  if(!state.active)return;
  const a=current(),busy=state.busy,selected=!!a;
  ['scene-less','scene-more','scene-turn','scene-remove','scene-apply','scene-threshold','scene-crisp'].forEach(id=>pick(id).disabled=busy||!selected);
  pick('scene-copy').disabled=busy||!selected||state.items.length>=MAX_ITEMS;
  pick('scene-undo').disabled=busy||!past.length;pick('scene-redo').disabled=busy||!future.length;
  pick('scene-reset').disabled=busy||!state.items.length;
  pick('scene-save').disabled=pick('scene-print').disabled=busy||!state.background;
  pick('scene-quick-file').disabled=pick('scene-quick-camera').disabled=pick('scene-file').disabled=pick('scene-camera').disabled=busy||state.items.length>=MAX_ITEMS;
  pick('scene-selection').disabled=busy||!state.items.length;
  pick('scene-bw').checked=state.bw;pick('scene-bw').disabled=busy;
  root.querySelectorAll('[data-scene]').forEach(x=>{x.disabled=busy;x.setAttribute('aria-pressed',String(x.dataset.scene===state.scene));});
  pick('scene-count').textContent=state.items.length+' drawing'+(state.items.length===1?'':'s');
  const select=pick('scene-selection');
  if(select.options.length!==state.items.length+1||Array.from(select.options).slice(1).some((o,i)=>o.textContent!==state.items[i].name)){
   select.replaceChildren(new view.Option('None','-1'),...state.items.map((x,i)=>new view.Option(x.name,String(i))));
  }
  select.value=String(state.selected);
  if(syncCleanup){pick('scene-threshold').value=a?.threshold??235;pick('scene-value').textContent=pick('scene-threshold').value;pick('scene-crisp').checked=a?.crisp??true;}
 }
 function restore(s){
  const reload=state.scene!==s.scene||state.bw!==s.bw||!state.background;
  Object.assign(state,s,{items:s.items.map(a=>({...a})),drag:null});
  buttons();if(reload)loadScene();else redraw();
 }
 function undo(){if(state.busy||!past.length)return;future.push(snapshot());restore(past.pop());message('Last change undone.');}
 function redo(){if(state.busy||!future.length)return;past.push(snapshot());restore(future.pop());message('Change restored.');}
 function edit(fn,label){if(state.busy)return;remember();fn();buttons();redraw();if(label)message(label);}
 async function cleaned(src,threshold,crisp){
  const copy=new view.ImageData(new Uint8ClampedArray(src.data),src.width,src.height);
  cleanPaperPixels(copy,threshold,crisp);
  const work=doc.createElement('canvas');work.width=copy.width;work.height=copy.height;
  work.getContext('2d').putImageData(copy,0,0);
  // Canvas itself is an immutable image source; avoid a second encode/decode.
  return work;
 }
 async function apply(){
  const a=current();if(!a||state.busy)return;
  const threshold=+pick('scene-threshold').value,crisp=pick('scene-crisp').checked;
  if(threshold===a.threshold&&crisp===a.crisp){message('Cleanup is already applied. Adjust the slider first.');return;}
  state.busy=true;buttons(false);
  try{const image=await cleaned(a.source,threshold,crisp);if(!state.active)return;remember();Object.assign(a,{image,threshold,crisp});redraw();message('Cleanup applied to '+a.name+'.');}
  catch{message('Cleanup failed. Try again.');}
  finally{state.busy=false;buttons();}
 }
 async function decode(file){
  let bmp,url;
  try{
   if(typeof view.createImageBitmap==='function'){try{bmp=await view.createImageBitmap(file);}catch{}}
   if(!bmp){url=view.URL.createObjectURL(file);bmp=new view.Image();await new Promise((yes,no)=>{bmp.onload=yes;bmp.onerror=no;bmp.src=url;});}
   const width=bmp.width||bmp.naturalWidth,height=bmp.height||bmp.naturalHeight;
   if(!width||!height)throw Error('Empty image');
   const ratio=Math.min(1,1000/Math.max(width,height)),work=doc.createElement('canvas');
   work.width=Math.max(1,Math.round(width*ratio));work.height=Math.max(1,Math.round(height*ratio));
   const context=work.getContext('2d',{willReadFrequently:true});context.drawImage(bmp,0,0,work.width,work.height);
   return context.getImageData(0,0,work.width,work.height);
  }finally{bmp?.close?.();if(url)view.URL.revokeObjectURL(url);}
 }
 async function upload(file){
  if(!file||state.busy)return;
  if(!(/^image\/(png|jpeg|webp)$/i.test(file.type)||(!file.type&&/\.(png|jpe?g|webp)$/i.test(file.name)))||file.size>12*1024*1024){message('Choose PNG, JPG or WebP up to 12 MB. For iPhone HEIC photos, export as JPG first.');return;}
  if(state.items.length>=MAX_ITEMS){message('You can add up to 16 drawings. Remove one to add more.');return;}
  state.busy=true;buttons();message('Opening drawing…');
  try{
   const source=await decode(file),image=await cleaned(source,235,true);
   if(!state.active)return;
   remember();const scale=Math.min(500/source.width,750/source.height,.75),w=source.width*scale,h=source.height*scale;
   state.items.push({name:'Drawing '+(++state.seq),source,image,x:CW/2,y:CH*.68,w,h,a:0,threshold:235,crisp:true});state.selected=state.items.length-1;redraw();message('Drawing ready! Drag it into place.');
  }catch{message('Could not open this photo. Try another JPG, PNG or WebP.');}
  finally{state.busy=false;buttons();}
 }
 ['scene-file','scene-camera'].forEach(id=>pick(id).addEventListener('change',e=>{const file=e.target.files?.[0];e.target.value='';upload(file);}));
 pick('scene-quick-file').addEventListener('click',()=>pick('scene-file').click());pick('scene-quick-camera').addEventListener('click',()=>pick('scene-camera').click());
 pick('scene-threshold').addEventListener('input',e=>{pick('scene-value').textContent=e.target.value;});
 pick('scene-apply').addEventListener('click',apply);
 pick('scene-undo').addEventListener('click',undo);pick('scene-redo').addEventListener('click',redo);
 pick('scene-selection').addEventListener('change',e=>{state.selected=+e.target.value;buttons();redraw();});
 root.querySelectorAll('[data-scene]').forEach(btn=>btn.addEventListener('click',()=>{if(state.busy||state.scene===btn.dataset.scene)return;remember();state.scene=btn.dataset.scene;buttons();loadScene();}));
 pick('scene-bw').addEventListener('change',e=>{if(state.busy)return;remember();state.bw=e.target.checked;buttons();loadScene();});
 function move(a,x,y){a.x=Math.max(0,Math.min(CW,x));a.y=Math.max(0,Math.min(CH,y));}
 const actions={
  'scene-less':()=>{const a=current();if(a&&Math.max(a.w,a.h)>65){a.w*=.85;a.h*=.85;}},
  'scene-more':()=>{const a=current();if(a&&Math.max(a.w,a.h)<CH){a.w*=1.15;a.h*=1.15;}},
  'scene-turn':()=>{const a=current();if(a)a.a+=Math.PI/12;},
  'scene-copy':()=>{const a=current();if(a&&state.items.length<MAX_ITEMS){const copy={...a,name:'Drawing '+(++state.seq)};move(copy,a.x+65,a.y+65);state.items.push(copy);state.selected=state.items.length-1;}},
  'scene-remove':()=>{if(state.selected>=0)state.items.splice(state.selected,1);state.selected=-1;},
  'scene-reset':()=>{state.items=[];state.selected=-1;message('Drawings cleared. Undo to restore them.');}
 };
 Object.entries(actions).forEach(([id,fn])=>pick(id).addEventListener('click',()=>edit(fn)));
 function position(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*CW/r.width,y:(e.clientY-r.top)*CH/r.height};}
 canvas.addEventListener('pointerdown',e=>{
  if(state.busy||state.drag||e.button>0)return;
  const p=position(e);state.selected=-1;
  for(let i=state.items.length-1;i>=0;i--){const a=state.items[i],dx=p.x-a.x,dy=p.y-a.y,cs=Math.cos(-a.a),sn=Math.sin(-a.a);if(Math.abs(dx*cs-dy*sn)<=a.w/2&&Math.abs(dx*sn+dy*cs)<=a.h/2){state.selected=i;break;}}
  if(current()){state.drag={id:e.pointerId,dx:current().x-p.x,dy:current().y-p.y,before:snapshot(),moved:false};canvas.setPointerCapture?.(e.pointerId);}
  buttons();redraw();
 });
 canvas.addEventListener('pointermove',e=>{const d=state.drag,a=current();if(!d||d.id!==e.pointerId||!a)return;const p=position(e),x=p.x+d.dx,y=p.y+d.dy;if(Math.abs(x-a.x)+Math.abs(y-a.y)<1)return;move(a,x,y);d.moved=true;redraw();});
 function endDrag(e){const d=state.drag;if(!d||d.id!==e.pointerId)return;state.drag=null;if(d.moved)remember(d.before);buttons();redraw();}
 ['pointerup','pointercancel','lostpointercapture'].forEach(e=>canvas.addEventListener(e,endDrag));
 canvas.addEventListener('keydown',e=>{
  if(state.busy)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return;}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){e.preventDefault();redo();return;}
  const a=current(),delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!a||!delta)return;
  e.preventDefault();const step=e.shiftKey?45:12;edit(()=>move(a,a.x+delta[0]*step,a.y+delta[1]*step));
 });
 function exportCanvas(){redraw(false);const output=doc.createElement('canvas');output.width=CW;output.height=CH;output.getContext('2d').drawImage(canvas,0,0);redraw();return output;}
 pick('scene-save').addEventListener('click',()=>{try{downloadPNG(exportCanvas(),'homepilato-winter-scene');message('PNG ready to download.');}catch{message('Could not export PNG.');}});
 pick('scene-print').addEventListener('click',()=>{try{printImage(exportCanvas().toDataURL('image/png'),pick('scene-paper').value,'Winter Scene',view);message('Use the print dialog to print or save PDF.');}catch{message('Printing failed. Allow pop-ups or download PNG instead.');}});
 loadScene();buttons();message('Choose a scene and scan your drawing.');
 return ()=>{state.active=false;state.items=[];past.length=future.length=0;state.pending=null;};
}
