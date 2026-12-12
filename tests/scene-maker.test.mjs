import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {makerPage,makerSection,MAKER_BOOK,MAKER_SCENES,winterSceneSvg,cleanPaperPixels} from '../src/scene-maker.js';
import {books,visibleBooks} from '../src/data.js';

test('Winter Scene Maker has a dedicated page; other books remain unchanged',()=>{
 const winter=visibleBooks.find(b=>b.id===MAKER_BOOK);
 assert.ok(winter,'Winter Things is still published');
 assert.match(makerSection(winter),/Scan your drawing • Add to a themed background • Print &amp; color/);
 assert.match(makerSection(winter),/Scan your drawing/);
 assert.ok(makerPage(winter).includes('scene-canvas'));
 for(const b of books.filter(b=>b.id!==MAKER_BOOK)){
  assert.equal(makerSection(b),'',b.id);
  assert.equal(makerPage(b),'',b.id);
 }
 assert.equal(books.filter(b=>b.id===MAKER_BOOK).length,1);
});

test('All four winter scene backgrounds are valid stand-alone SVG with monochrome variants',()=>{
 assert.equal(MAKER_SCENES.length,4);
 for(const s of MAKER_SCENES){
  for(const monochrome of [false,true]){
   const xml=winterSceneSvg(s.id,monochrome);
   assert.match(xml,/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
   assert.ok(xml.endsWith('</svg>'));
   assert.match(xml,/width="1240" height="1754"/);
   assert.ok(!xml.includes('undefined'));
   assert.ok(!xml.includes('NaN'));
  }
 }
});

test('Cleanup makes neutral paper transparent and retains dark outlines and colored pixels',()=>{
 const data={
  width:4,height:1,
  data:new Uint8ClampedArray([
   255,255,255,255,
   20,22,24,255,
   240,80,110,255,
   220,220,220,255
  ])
 };
 cleanPaperPixels(data,235,true);
 assert.equal(data.data[3],0,'White paper removed');
 assert.equal(data.data[7],255,'Dark strokes remain');
 assert.equal(data.data[11],255,'Colored details remain opaque');
 assert.ok(data.data[12+3]<255,'Near white gray is softened');
});

test('Scene Maker ships with its stylesheet and does not need a backend',async()=>{
 const css=await readFile(new URL('../src/scene-maker.css',import.meta.url),'utf8');
 const app=await readFile(new URL('../src/app.js',import.meta.url),'utf8');
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
 assert.match(css,/#scene-canvas\{[^}]*touch-action:none/);
 assert.match(app,/makerSection\(b\)/);
 assert.match(app,/makerPage\(b\)/);
 assert.match(app,/closeMaker=mountMaker\(main\)/);
 assert.match(html,/src\/scene-maker\.css/);
 const page=makerPage({id:MAKER_BOOK});
 for(const buttonId of ['scene-camera','scene-file','scene-threshold','scene-apply','scene-bw','scene-save','scene-print','scene-reset']){
  assert.ok(page.includes('id="'+buttonId+'"'),buttonId);
 }
});
