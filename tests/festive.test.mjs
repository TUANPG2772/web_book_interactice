import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Window} from 'happy-dom';
import {initFestive} from '../src/festive.js';

function windowWithMotion(reduced=false, mobile=false) {
  const win = new Window({url:'https://www.homepilato.store/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
  win.matchMedia = query => ({
    matches:query.includes('prefers-reduced-motion') ? reduced : query.includes('max-width') ? mobile : false,
    addEventListener(){},
    removeEventListener(){}
  });
  return win;
}

test('snowfall and tree are decorative, work site-wide and do not duplicate',async()=>{
  const win = windowWithMotion();
  const decor = initFestive(win.document);
  assert.ok(decor);
  assert.equal(decor.id,'holiday-decor');
  assert.equal(decor.querySelectorAll('.holiday-tree svg').length,1);
  const sleigh=decor.querySelector('.holiday-sleigh');
  assert.ok(sleigh,'Santa sleigh should be present');
  assert.equal(sleigh.hidden,false);
  assert.equal(sleigh.getAttribute('aria-hidden'),'true');
  assert.equal(sleigh.querySelectorAll('.holiday-sleigh-art svg').length,1);
  assert.equal(sleigh.querySelectorAll('.holiday-deer-bounce').length,3);
  const snow=decor.querySelector('.holiday-snow');
  assert.equal(snow.hidden,false);
  assert.equal(snow.getAttribute('aria-hidden'),'true');
  assert.equal(decor.querySelectorAll('.holiday-flake').length,39);
  assert.equal(initFestive(win.document),decor);
  assert.equal(win.document.querySelectorAll('#holiday-decor').length,1);
  const toggle=decor.querySelector('.holiday-snow-toggle');
  assert.equal(toggle.getAttribute('aria-pressed'),'true');
  toggle.click();
  assert.equal(snow.hidden,true);
  assert.equal(sleigh.hidden,false,'Snow toggle should not disable Santa');
  assert.equal(win.localStorage.getItem('homepilato-snowfall'),'off');
  assert.equal(toggle.getAttribute('aria-pressed'),'false');
  toggle.click();
  assert.equal(snow.hidden,false);
  assert.equal(win.localStorage.getItem('homepilato-snowfall'),'on');
  await win.happyDOM.abort();
});

test('reduced-motion users receive a static tree but no animated snowfall',async()=>{
  const win=windowWithMotion(true,true);
  const decor=initFestive(win.document);
  const toggle=decor.querySelector('.holiday-snow-toggle');
  assert.equal(decor.querySelectorAll('.holiday-tree svg').length,1);
  assert.equal(decor.querySelector('.holiday-snow').hidden,true);
  assert.equal(decor.querySelector('.holiday-sleigh').hidden,true,'Reduced-motion users must not see the flying sleigh');
  assert.equal(decor.querySelectorAll('.holiday-flake').length,19);
  assert.equal(toggle.disabled,true);
  assert.match(toggle.textContent,/Snow paused/);
  await win.happyDOM.abort();
});

test('holiday styles protect clicks and support reduced motion',async()=>{
  const css=await readFile(new URL('../src/festive.css',import.meta.url),'utf8');
  assert.match(css,/\.holiday-snow\{[^}]*pointer-events:none/);
  assert.match(css,/\.holiday-tree\{[^}]*pointer-events:none/);
  assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
  assert.match(css,/@media\(max-width:600px\)/);
  assert.match(css,/\.holiday-sleigh\{[^}]*pointer-events:none/);
  assert.match(css,/@keyframes holiday-sleigh-route/);
  assert.match(css,/@keyframes holiday-sleigh-face/);
  assert.match(css,/body:has\(dialog\[open\]\) \.holiday-sleigh/);
});
