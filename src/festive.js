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

  decoration.append(snow, tree, toggle);
  doc.body.appendChild(decoration);
  update();
  return decoration;
}
