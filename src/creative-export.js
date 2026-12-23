// Export local artwork only. Print uses a fresh window and a fixed paper size.
export async function svgToCanvas(svg){
 const image=new Image(),url=URL.createObjectURL(new Blob([svg.replace('<svg ','<svg width="1800" height="1890" ')],{type:'image/svg+xml'}));
 try{await new Promise((ok,no)=>{image.onload=ok;image.onerror=no;image.src=url;});
 const canvas=document.createElement('canvas');canvas.width=1800;canvas.height=1890;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);return canvas;
 }finally{URL.revokeObjectURL(url);}
}
export function downloadPNG(canvas,name){
 const a=canvas.ownerDocument.createElement('a');a.download=name+'.png';a.href=canvas.toDataURL('image/png');canvas.ownerDocument.body.appendChild(a);a.click();a.remove();
}
export function printImage(url,paper,title,view=window){
 const format=paper==='Letter'?'Letter':'A4',dimensions=format==='Letter'?['215.9mm','279.4mm']:['210mm','297mm'];
 const w=view.open('','_blank');if(!w)throw Error('Popup blocked');
 const d=w.document;d.open();d.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Print artwork</title><style>@page{size:'+format+' portrait;margin:0}*{box-sizing:border-box}body{margin:0;background:white}.sheet{width:'+dimensions[0]+';height:'+dimensions[1]+';padding:8mm;display:flex;align-items:center;justify-content:center}img{display:block;max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain} @media screen{body{display:grid;justify-content:center}.sheet{max-width:100vw}}</style></head><body><div class="sheet"></div></body></html>');d.close();d.title=title;const img=d.createElement('img');img.alt=title;img.onload=()=>{w.focus();w.print();};img.onerror=()=>{d.body.textContent='Could not prepare artwork. Close this window and try again.';};d.querySelector('.sheet').appendChild(img);img.src=url;try{w.opener=null;}catch{}
}
