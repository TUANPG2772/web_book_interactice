// Lightweight Christmas decoration for Homepilato Studio.
// Snow is CSS-animated; the tree is an original, resolution-independent SVG.
// The animation never intercepts user input and can be paused at any time.
const STORAGE_KEY = 'homepilato-snowfall';

const TREE = [
  '<svg viewBox="0 0 210 242" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">',
  '<defs><linearGradient id="holiday-pine" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#63e5a4"/><stop offset=".52" stop-color="#20b988"/><stop offset="1" stop-color="#079b79"/></linearGradient>',
  '<linearGradient id="holiday-star" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff4a5"/><stop offset="1" stop-color="#ffd148"/></linearGradient></defs>',
  '<ellipse cx="108" cy="228" rx="95" ry="11" fill="#bac5e9" opacity=".42"/>',
  '<path d="M95 180h27v34q-13 10-27 0z" fill="#c78059" stroke="#493271" stroke-width="4" stroke-linejoin="round"/>',
  '<path d="M105 43 72 88h15l-37 49h21l-45 55q-7 10 8 12h146q13-2 7-12l-47-55h19l-36-49h16z" fill="url(#holiday-pine)" stroke="#493271" stroke-width="5" stroke-linejoin="round"/>',
  '<path d="M83 79 73 92l20-3m28-4 11 16-15-5M61 135l16 2m65-1-18 6M42 184l16-5m112 2-19-10" fill="none" stroke="#b8ffe5" stroke-width="6" stroke-linecap="round"/>',
  '<path d="M61 117q45 23 90-1M50 162q50 26 108-2" stroke="#fce38d" stroke-width="3.5" stroke-linecap="round" fill="none" stroke-dasharray="4 7"/>',
  '<circle cx="82" cy="112" r="7" fill="#fa6b9e" stroke="#493271" stroke-width="2.5"/><circle cx="137" cy="117" r="7" fill="#ffce4f" stroke="#493271" stroke-width="2.5"/>',
  '<circle cx="72" cy="157" r="7" fill="#6d85fa" stroke="#493271" stroke-width="2.5"/><circle cx="149" cy="165" r="8" fill="#fa6b9e" stroke="#493271" stroke-width="2.5"/><circle cx="105" cy="129" r="6" fill="#ffdc55" stroke="#493271" stroke-width="2"/>',
  '<path d="M105 15 113 30l18 3-13 13 3 18-16-8-16 8 3-18-13-13 18-3z" fill="url(#holiday-star)" stroke="#493271" stroke-width="4" stroke-linejoin="round"/>',
  '<path d="m97 30 5-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  '<ellipse cx="93" cy="176" rx="4.6" ry="5.7" fill="#342453"/><ellipse cx="121" cy="176" rx="4.6" ry="5.7" fill="#342453"/>',
  '<circle cx="79" cy="181" r="7" fill="#ff8ba9" opacity=".8"/><circle cx="135" cy="181" r="7" fill="#ff8ba9" opacity=".8"/>',
  '<path d="M102 183q5 8 12 0" stroke="#342453" stroke-width="3" fill="none" stroke-linecap="round"/>',
  '<rect x="17" y="202" width="42" height="29" rx="5" fill="#f47c99" stroke="#493271" stroke-width="3"/>',
  '<path d="M38 204v27M18 213h40" stroke="#fff2a4" stroke-width="6"/>',
  '<path d="M37 203q-17-10-11-16 9-5 14 15 7-19 16-15 6 7-19 16z" fill="#fff2a4" stroke="#493271" stroke-width="2.5"/>',
  '<rect x="153" y="207" width="42" height="25" rx="4" fill="#ffd960" stroke="#493271" stroke-width="3"/>',
  '<path d="M174 208v24m-20-16h41" stroke="#67b9ff" stroke-width="5"/>',
  '<path d="M175 207q-15-12-17-5-1 5 17 5 12-15 17-9 5 7-17 9z" fill="#67b9ff" stroke="#493271" stroke-width="2.5"/>',
  '<path d="M12 232q39 8 80 0 50 7 106 0" stroke="#eef9ff" stroke-width="7" stroke-linecap="round" fill="none"/>',
  '</svg>'
].join('');

// Original Santa and three-reindeer illustration, entirely local and self-contained.
const SLEIGH_SVG = [
  "<svg viewBox=\"0 0 860 230\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">",
  "<defs><linearGradient id=\"santa-scarlet\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#ff7583\"/><stop offset=\"1\" stop-color=\"#d82658\"/></linearGradient><linearGradient id=\"santa-honey\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#f8d5a3\"/><stop offset=\"1\" stop-color=\"#ce9766\"/></linearGradient></defs>",
  "<g fill=\"#fff3b9\" stroke=\"#eecc5c\" stroke-width=\"1.5\"><path d=\"m23 64 4 7 7 3-7 3-4 7-4-7-7-3 7-3z\"/><path d=\"m50 33 3 6 7 3-7 3-3 7-3-7-7-3 7-3z\"/><path d=\"m293 47 4 8 8 4-8 4-4 8-4-8-8-4 8-4z\"/><path d=\"m586 45 4 7 7 4-7 3-4 7-3-7-7-3 7-4z\"/></g>",
  "<path d=\"M11 151q22-7 43 0M7 168q18-5 33-3M13 187q22-1 32 3\" fill=\"none\" stroke=\"#fff6d5\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"2 12\"/>",
  "<g stroke=\"#8c6a55\" fill=\"none\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M288 140Q329 118 355 137\"/><path d=\"M462 129q17-21 48-5\"/><path d=\"M633 132q19-14 43-10\"/></g>",
  "<g transform=\"translate(38 30)\" stroke-linejoin=\"round\">",
  "<path d=\"M34 120Q14 101 23 75q19-39 61-29l38 36-16 54z\" fill=\"#d6ad76\" stroke=\"#453054\" stroke-width=\"5\"/>",
  "<path d=\"M46 54q-13-20-2-25m30 26q-2-28 9-29\" stroke=\"#b98b57\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>",
  "<rect x=\"46\" y=\"85\" width=\"32\" height=\"35\" rx=\"5\" fill=\"#6dcaff\" stroke=\"#453054\" stroke-width=\"3\"/><path d=\"M62 86v33M46 99h32\" stroke=\"#f3eec2\" stroke-width=\"5\"/>",
  "<rect x=\"76\" y=\"88\" width=\"35\" height=\"33\" rx=\"4\" fill=\"#ffc663\" stroke=\"#453054\" stroke-width=\"3\"/><path d=\"M93 89v31M77 99h34\" stroke=\"#f7fbff\" stroke-width=\"4\"/>",
  "<path d=\"M73 107q32-25 83-8 41 6 76 5l-9 43q-85 21-148-7z\" fill=\"url(#santa-scarlet)\" stroke=\"#453054\" stroke-width=\"5\"/>",
  "<path d=\"M76 135q77 22 154 3\" fill=\"none\" stroke=\"#ffde75\" stroke-width=\"8\" stroke-linecap=\"round\"/>",
  "<path d=\"M73 148q-14 29 19 30h133q27 0 31-29\" fill=\"none\" stroke=\"#ffcf63\" stroke-width=\"7\" stroke-linecap=\"round\"/>",
  "<path d=\"M89 179q-7 10-24 10m158-10q20 11 35-2\" fill=\"none\" stroke=\"#453054\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  "<path d=\"M127 105q-8-38 7-56l36 1q21 12 22 50\" fill=\"#de315d\" stroke=\"#453054\" stroke-width=\"4\"/>",
  "<path d=\"M141 92q-8 17-17 10m61-15q16 6 23-14\" fill=\"none\" stroke=\"#f5c5a3\" stroke-width=\"12\" stroke-linecap=\"round\"/>",
  "<ellipse cx=\"165\" cy=\"61\" rx=\"26\" ry=\"27\" fill=\"#ffdabb\" stroke=\"#453054\" stroke-width=\"4\"/>",
  "<path d=\"M138 66q-9 42 28 51 30-4 34-47-12 5-16 0-12 12-22 0-10 11-24-4z\" fill=\"#fffdf5\" stroke=\"#453054\" stroke-width=\"3\"/>",
  "<path d=\"M141 44q12-39 43-32l17 22-57 23z\" fill=\"#ef3d67\" stroke=\"#453054\" stroke-width=\"4\"/>",
  "<path d=\"M138 49q37-14 63-10\" stroke=\"#fff\" stroke-width=\"11\" stroke-linecap=\"round\"/>",
  "<circle cx=\"203\" cy=\"33\" r=\"10\" fill=\"#fff\" stroke=\"#453054\" stroke-width=\"3\"/>",
  "<ellipse cx=\"154\" cy=\"62\" rx=\"3\" ry=\"4\" fill=\"#453054\"/><ellipse cx=\"179\" cy=\"62\" rx=\"3\" ry=\"4\" fill=\"#453054\"/>",
  "<circle cx=\"143\" cy=\"74\" r=\"5\" fill=\"#f1a9a5\"/><circle cx=\"190\" cy=\"74\" r=\"5\" fill=\"#f1a9a5\"/>",
  "<path d=\"M159 79q7 9 14 0\" fill=\"none\" stroke=\"#453054\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  "<path d=\"M202 93q14-4 16-17\" fill=\"none\" stroke=\"#fff7eb\" stroke-width=\"12\" stroke-linecap=\"round\"/>",
  "<circle cx=\"219\" cy=\"73\" r=\"9\" fill=\"#fff\" stroke=\"#453054\" stroke-width=\"3\"/>",
  "</g>",
  "<g transform=\"translate(317 13)\"><g class=\"holiday-deer-bounce\" style=\"--deer-delay:0.00s\"><path d=\"M45 129 35 169M76 127l-2 41M24 130l-7 35M91 129l12 32\" stroke=\"#90633f\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M31 169l13 2M66 170h13M9 166l15 3M98 163l12 4\" stroke=\"#453054\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"59\" cy=\"116\" rx=\"43\" ry=\"26\" fill=\"url(#santa-honey)\" stroke=\"#453054\" stroke-width=\"4\"/><path d=\"M83 120q8-20 12-41\" stroke=\"#d3a16f\" stroke-width=\"24\" stroke-linecap=\"round\"/><ellipse cx=\"109\" cy=\"73\" rx=\"31\" ry=\"25\" fill=\"#e7b885\" stroke=\"#453054\" stroke-width=\"4\"/><path d=\"M92 56 78 34q-7-11-9-28m11 26L59 20m34 12L90 13M108 54l7-22q10-6 13-25m-14 27 19-15\" fill=\"none\" stroke=\"#90663d\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94 50q-9-18-18-12-8 9 7 21m43-3q18-17 22-5 2 11-20 14\" fill=\"#c99170\" stroke=\"#453054\" stroke-width=\"3\"/><ellipse cx=\"130\" cy=\"83\" rx=\"16\" ry=\"13\" fill=\"#f7ddc4\" stroke=\"#453054\" stroke-width=\"3\"/><circle cx=\"139\" cy=\"81\" r=\"5\" fill=\"#58384c\"/><circle cx=\"111\" cy=\"70\" r=\"3.5\" fill=\"#34263d\"/><circle cx=\"100\" cy=\"80\" r=\"6\" fill=\"#f8a9ab\" opacity=\".8\"/><path d=\"M116 91q6 5 11-1\" fill=\"none\" stroke=\"#493271\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M76 104q21 13 30 2\" fill=\"none\" stroke=\"#e64d6f\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"116\" r=\"5\" fill=\"#ffd75b\" stroke=\"#a77339\" stroke-width=\"2\"/><path d=\"M18 107q-15-7-9-18\" fill=\"none\" stroke=\"#916b4c\" stroke-width=\"8\" stroke-linecap=\"round\"/></g></g>",
  "<g transform=\"translate(482 5)\"><g class=\"holiday-deer-bounce\" style=\"--deer-delay:-0.29s\"><path d=\"M45 129 35 169M76 127l-2 41M24 130l-7 35M91 129l12 32\" stroke=\"#90633f\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M31 169l13 2M66 170h13M9 166l15 3M98 163l12 4\" stroke=\"#453054\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"59\" cy=\"116\" rx=\"43\" ry=\"26\" fill=\"url(#santa-honey)\" stroke=\"#453054\" stroke-width=\"4\"/><path d=\"M83 120q8-20 12-41\" stroke=\"#d3a16f\" stroke-width=\"24\" stroke-linecap=\"round\"/><ellipse cx=\"109\" cy=\"73\" rx=\"31\" ry=\"25\" fill=\"#e7b885\" stroke=\"#453054\" stroke-width=\"4\"/><path d=\"M92 56 78 34q-7-11-9-28m11 26L59 20m34 12L90 13M108 54l7-22q10-6 13-25m-14 27 19-15\" fill=\"none\" stroke=\"#90663d\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94 50q-9-18-18-12-8 9 7 21m43-3q18-17 22-5 2 11-20 14\" fill=\"#c99170\" stroke=\"#453054\" stroke-width=\"3\"/><ellipse cx=\"130\" cy=\"83\" rx=\"16\" ry=\"13\" fill=\"#f7ddc4\" stroke=\"#453054\" stroke-width=\"3\"/><circle cx=\"139\" cy=\"81\" r=\"5\" fill=\"#58384c\"/><circle cx=\"111\" cy=\"70\" r=\"3.5\" fill=\"#34263d\"/><circle cx=\"100\" cy=\"80\" r=\"6\" fill=\"#f8a9ab\" opacity=\".8\"/><path d=\"M116 91q6 5 11-1\" fill=\"none\" stroke=\"#493271\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M76 104q21 13 30 2\" fill=\"none\" stroke=\"#e64d6f\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"116\" r=\"5\" fill=\"#ffd75b\" stroke=\"#a77339\" stroke-width=\"2\"/><path d=\"M18 107q-15-7-9-18\" fill=\"none\" stroke=\"#916b4c\" stroke-width=\"8\" stroke-linecap=\"round\"/></g></g>",
  "<g transform=\"translate(647 17)\"><g class=\"holiday-deer-bounce\" style=\"--deer-delay:-0.58s\"><path d=\"M45 129 35 169M76 127l-2 41M24 130l-7 35M91 129l12 32\" stroke=\"#90633f\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M31 169l13 2M66 170h13M9 166l15 3M98 163l12 4\" stroke=\"#453054\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"59\" cy=\"116\" rx=\"43\" ry=\"26\" fill=\"url(#santa-honey)\" stroke=\"#453054\" stroke-width=\"4\"/><path d=\"M83 120q8-20 12-41\" stroke=\"#d3a16f\" stroke-width=\"24\" stroke-linecap=\"round\"/><ellipse cx=\"109\" cy=\"73\" rx=\"31\" ry=\"25\" fill=\"#e7b885\" stroke=\"#453054\" stroke-width=\"4\"/><path d=\"M92 56 78 34q-7-11-9-28m11 26L59 20m34 12L90 13M108 54l7-22q10-6 13-25m-14 27 19-15\" fill=\"none\" stroke=\"#90663d\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94 50q-9-18-18-12-8 9 7 21m43-3q18-17 22-5 2 11-20 14\" fill=\"#c99170\" stroke=\"#453054\" stroke-width=\"3\"/><ellipse cx=\"130\" cy=\"83\" rx=\"16\" ry=\"13\" fill=\"#f7ddc4\" stroke=\"#453054\" stroke-width=\"3\"/><circle cx=\"139\" cy=\"81\" r=\"5\" fill=\"#f85a6a\"/><circle cx=\"111\" cy=\"70\" r=\"3.5\" fill=\"#34263d\"/><circle cx=\"100\" cy=\"80\" r=\"6\" fill=\"#f8a9ab\" opacity=\".8\"/><path d=\"M116 91q6 5 11-1\" fill=\"none\" stroke=\"#493271\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M76 104q21 13 30 2\" fill=\"none\" stroke=\"#e64d6f\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"116\" r=\"5\" fill=\"#ffd75b\" stroke=\"#a77339\" stroke-width=\"2\"/><path d=\"M18 107q-15-7-9-18\" fill=\"none\" stroke=\"#916b4c\" stroke-width=\"8\" stroke-linecap=\"round\"/></g></g>",
  "<g fill=\"#fff6b8\" stroke=\"#f1d481\" stroke-width=\"1.5\"><path d=\"m810 35 4 7 7 4-7 3-4 8-3-8-7-3 7-4z\"/><path d=\"m839 140 3 6 6 3-6 3-3 6-3-6-6-3 6-3z\"/></g>",
  "</svg>",
].join('');

function readEnabled(store) {
  try { return store.getItem(STORAGE_KEY) !== 'off'; } catch { return true; }
}

function saveEnabled(store, enabled) {
  try { store.setItem(STORAGE_KEY, enabled ? 'on' : 'off'); } catch { /* Storage is optional. */ }
}

export function initFestive(doc = document) {
  if (!doc || !doc.body) return null;
  const existing = doc.getElementById('holiday-decor');
  if (existing) return existing;

  const view = doc.defaultView;
  const storage = view && view.localStorage;
  const motion = view && typeof view.matchMedia === 'function'
    ? view.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const mobile = view && typeof view.matchMedia === 'function'
    ? view.matchMedia('(max-width: 600px)').matches : false;

  const decoration = doc.createElement('div');
  decoration.id = 'holiday-decor';
  decoration.className = 'holiday-decor';

  const snow = doc.createElement('div');
  snow.className = 'holiday-snow';
  snow.setAttribute('aria-hidden', 'true');
  const fragments = doc.createDocumentFragment();
  // Stable seeded values make the snowfall look balanced on every load.
  let seed = 14759;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const amount = mobile ? 19 : 39;
  for (let i = 0; i < amount; i++) {
    const flake = doc.createElement('span');
    const crystal = i % 4 === 0;
    flake.className = 'holiday-flake';
    flake.dataset.shape = crystal ? 'crystal' : 'dot';
    if (crystal) flake.textContent = '❄';
    flake.style.setProperty('--flake-left', (3 + random() * 94).toFixed(2) + '%');
    flake.style.setProperty('--flake-size', (crystal ? 10 + random() * 8 : 3 + random() * 5).toFixed(1) + 'px');
    flake.style.setProperty('--flake-duration', (12 + random() * 19).toFixed(1) + 's');
    flake.style.setProperty('--flake-delay', (-random() * 32).toFixed(1) + 's');
    flake.style.setProperty('--flake-drift', ((random() - 0.5) * 150).toFixed(0) + 'px');
    flake.style.setProperty('--flake-opacity', (0.40 + random() * 0.40).toFixed(2));
    fragments.appendChild(flake);
  }
  snow.appendChild(fragments);

  const sleigh = doc.createElement('div');
  sleigh.className = 'holiday-sleigh';
  sleigh.setAttribute('aria-hidden', 'true');
  sleigh.innerHTML = '<div class="holiday-sleigh-art">' + SLEIGH_SVG + '</div>';

  const tree = doc.createElement('div');
  tree.className = 'holiday-tree';
  tree.setAttribute('aria-hidden', 'true');
  tree.innerHTML = TREE;

  const toggle = doc.createElement('button');
  toggle.className = 'holiday-snow-toggle';
  toggle.type = 'button';
  toggle.title = 'Toggle falling snow';

  let enabled = readEnabled(storage);
  const update = () => {
    const reduced = Boolean(motion && motion.matches);
    snow.hidden = !enabled || reduced;
    sleigh.hidden = reduced;
    toggle.disabled = reduced;
    toggle.setAttribute('aria-pressed', String(enabled && !reduced));
    toggle.setAttribute('aria-label', reduced ? 'Snow paused by reduced-motion preference'
      : enabled ? 'Pause falling snow' : 'Resume falling snow');
    toggle.textContent = reduced ? '❄ Snow paused' : enabled ? '❄ Snow on' : '❄ Snow off';
  };

  toggle.addEventListener('click', () => {
    enabled = !enabled;
    saveEnabled(storage, enabled);
    update();
  });
  if (motion && typeof motion.addEventListener === 'function') {
    motion.addEventListener('change', update);
  }

  decoration.append(snow, sleigh, tree, toggle);
  doc.body.appendChild(decoration);
  update();
  return decoration;
}
