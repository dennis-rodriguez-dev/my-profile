{
// ===== Content: edit these lists to change the page =====
const MORE = [
  { ic: 'book', t: 'CSE Pro Reviewer', d: 'A practice app for the Philippine Civil Service Career Service Professional exam: single-subtest drills and a full timed mock exam, server-side scoring, answer review with explanations, progress tracking and a leaderboard. Admins run a question bank with a review-first import pipeline.', tags: ['Laravel 13', 'Livewire', 'Filament', 'Tailwind', 'Pest'], links: [['Try it live', 'http://18.140.197.82/start'], ['GitHub', 'https://github.com/dennis-rodriguez-dev/cse-pro-reviewer']] },
  { ic: 'heart', t: 'Care Log', d: 'A daily journal for a carer looking after a loved one with dementia, replacing the paper notebook: meals, medicine, bathing, sleep and vital signs, with a dashboard, a vitals chart, search, and reports you can print or save as PDF.', tags: ['Laravel 13', 'Alpine.js', 'Chart.js', 'DomPDF', 'SQLite'], links: [['GitHub', 'https://github.com/dennis-rodriguez-dev/care-log']] },
  { ic: 'chart', t: 'Analytics dashboard for SMEs', d: 'Capstone project (2024 – 2025), backend developer. A Laravel and MySQL backend that brings data from 3 business systems into one platform, with REST APIs that feed unified reports and charts.', tags: ['Laravel', 'MySQL', 'REST APIs'] }
];
const LAYERS = [
  { yr: '2026 – now', t: 'Seedtide', sub: 'Personal project', d: 'Designing and building a 2D sandbox game end to end: the canvas client, the Laravel server that checks every move, live chat, the admin panel and deployment.', c: 'l1' },
  { yr: 'Jan 2025 – now', t: 'Web Developer (part-time)', sub: 'AR PixelCraft · Remote', d: 'Develop and maintain web apps in PHP, Laravel and MySQL, and connect front-end features to the backend through REST APIs. Maintain Java desktop apps with fixes and enhancements. Basic AWS deployment: EC2 and Lightsail instances, RDS databases, snapshots, key pairs and security groups, plus hosting web apps with Amplify, S3 and CloudFront. Work in a team with Git and GitLab; use Claude Code and review, test and debug all AI-written code before release.', c: 'l2' },
  { yr: 'Mar – May 2025', t: 'SEO Intern (OJT)', sub: 'Makerspace Innovhub', d: 'Ran baseline SEO audits when sites were onboarded, applied fixes, then ran follow-up audits to report gains in traffic and page health. Keyword research and on-page and technical SEO, tracked in Google Analytics.', c: 'l3' },
  { yr: '2021 – 2025', t: 'BS Information Technology', sub: 'Universidad de Dagupan · Dagupan City', d: 'Graduated August 2025. Capstone: the backend of a centralized analytics dashboard for SMEs.', c: 'l4' },
  { yr: 'Apr 2019 – May 2021', t: 'Junior Web Developer', sub: 'TMDC IT Solutions', d: 'Built 10+ responsive WordPress websites, customised themes for mobile-friendly, cross-browser layouts, and applied on-page SEO.', c: 'l5' }
];
// skills shown as items in the bag; colours are Seedtide blocks
const SKILLS = [
  ['PHP', 'stone'], ['Laravel', 'lava'], ['MySQL', 'dirt'], ['SQL', 'dirt'], ['JavaScript', 'gold'], ['HTML5', 'lava'], ['CSS3', 'water'], ['Java', 'lava'],
  ['WordPress', 'water'], ['REST APIs', 'grass'], ['MVC', 'stone'], ['Git', 'lava'], ['GitLab', 'gold'], ['GitHub', 'stone'], ['AWS EC2', 'gold'], ['Lightsail', 'water'], ['RDS', 'dirt'], ['Amplify', 'lava'], ['S3', 'grass'], ['CloudFront', 'water'], ['Claude Code', 'gold'],
  ['SEO', 'grass'], ['Google Analytics', 'gold'], ['Search Console', 'water'], ['Responsive design', 'grass'], ['HTML Canvas', 'grass']
];

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ===== little pixel sprites (one letter per pixel) =====
const PAL = { k: '#2a1f3d', g: '#5ec24a', G: '#3fae4a', l: '#9be88a', s: '#3a7d2a', f: '#f1c27d', F: '#d9a560', h: '#6b3e1f', t: '#3fb6c9', T: '#2a8ea0', p: '#5b4785', P: '#3d2e57', w: '#ffffff', y: '#ffc23a', Y: '#ffe28a', d: '#8a5a2b', D: '#6e4520', e: '#ff6b5a', o: '#c8452c', c: '#a6e6f0', r: '#8f8f9a', R: '#6c6c7a', b: '#2b2b33', B: '#45454f' };
const SPR = {
  player: ['.....gg.....', '....gllg....', '.....ss.....', '...hhhhhh...', '..hhhhhhhh..', '..hffffffh..', '..fkffffkf..', '..ffffffff..', '...ffeeff...', '....ffff....', '..tttttttt..', '.ftttttttTf.', '.ftttttttTf.', '..tttttttt..', '..pppppppp..', '..ppp..ppp..', '..ppp..ppp..', '..kkk..kkk..'],
  ava: ['................', '.......gg.......', '......gllg......', '.......ss.......', '....hhhhhhhh....', '...hhhhhhhhhh...', '...hffffffffh...', '...ffkffffkff...', '...ffffffffff...', '....ffeeeeff....', '.....ffffff.....', '...tttttttttt...', '..tttttttttttt..', '..tttttttttttt..', '..tttttttttttt..', '..tttttttttttt..'],
  door: ['yyyyyyyyyy', 'yYYYYYYYYy', 'yYccccccYy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yYcccccccy', 'yyyyyyyyyy'],
  sprout: ['..gg....gg..', '.glgg..gglg.', '.gllgggglgg.', '..ggg.sgg...', '.....ss.....', '.....ss.....'],
  chick: ['...ww...', '..wwwk..', '.wwwwwoy', 'wwwwww..', 'wwwwww..', '.wwww...', '..y.y...'],
  sun: ['....YYYY....', '..YYYYYYYY..', '.YYYYYYYYYY.', '.YYYYYYYYYY.', 'YYYYYYYYYYYY', 'YYYYYYYYYYYY', 'YYYYYYYYYYYY', 'YYYYYYYYYYYY', '.YYYYYYYYYY.', '.YYYYYYYYYY.', '..YYYYYYYY..', '....YYYY....'],
  moon: ['....wwww....', '..wwww......', '.www........', '.www........', 'www.........', 'www.........', 'www.........', 'www.........', '.www........', '.wwww.......', '..wwwww.....', '....wwww....'],
  plot: ['............', '............', '............', '....k..k....', '.....kk.....', '............', 'gggggggggggg', 'dddDdddddDdd', 'dDdddddDdddd', 'ddddDddddddD', 'dddddddDdddd', 'DdddddDddddd'],
  chart: ['............', '..........y.', '.........yy.', '.......yy...', '..t...y.....', '..t.yy......', '..tt...p....', '..tt..pp.t..', '..tt..pp.tt.', '..tt..pp.tt.', '..tt..pp.tt.', 'kkkkkkkkkkkk'],
  site: ['kkkkkkkkkkkk', 'keyYkwwwwwwk', 'kkkkkkkkkkkk', 'kttttttttttk', 'kttttttttttk', 'kwwwwkggggkk', 'kwwwwkggggkk', 'kwwwwkkkkkkk', 'kwwwwkrrrrrk', 'kwwwwkrrrrrk', 'kwwwwkkkkkkk', 'kkkkkkkkkkkk'],
  book: ['............', '.kkkkk.kkkkk', '.kwwwwkwwwwk', '.kwrrwkwrrwk', '.kwwwwkwwwwk', '.kwrrwkwrrwk', '.kwwwwkwwwwk', '.kwrrwkwrrwk', '.kwwwwkwwwwk', '.kkkkkkkkkkk', '......y.....', '......y.....'],
  heart: ['............', '..ee...ee...', '.eeee.eeee..', 'eeYeeeeeeee.', 'eYeeeeeeeee.', 'eeeeeeeeeee.', '.eeeeeeeee..', '..eeeeeee...', '...eeeee....', '....eee.....', '.....e......', '............'],
  sun12: ['....Y..Y....', '.Y........Y.', '....YYYY....', '...YYYYYY...', 'Y.YYYYYYYY.Y', '..YYYYYYYY..', '..YYYYYYYY..', 'Y.YYYYYYYY.Y', '...YYYYYY...', '....YYYY....', '.Y........Y.', '....Y..Y....'],
  moon12: ['....wwww....', '..wwww......', '.www........', '.ww.........', 'www.........', 'www.........', 'www.........', 'www.........', '.ww.........', '.www......w.', '..wwww.www..', '....wwww....']
};
function sprite(g, name, x, y, px, pal) {
  const rows = SPR[name], P = Object.assign({}, PAL, pal || {});
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = r[i]; if (c === '.') continue; g.fillStyle = P[c]; g.fillRect(x + i * px, y + j * px, px, px); } });
}
function icon(cv, name, pal) { const g = cv.getContext('2d'), n = SPR[name][0].length; cv.width = cv.height = n; g.clearRect(0, 0, n, n); sprite(g, name, 0, Math.floor((n - SPR[name].length) / 2), 1, pal); }

// ===== theme =====
const root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
const tb = $('theme');
function themeUI() {
  const dark = isDark();
  icon(tb.querySelector('canvas'), dark ? 'moon12' : 'sun12', dark ? { w: '#f1ecf7' } : null);
  tb.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  const f = document.querySelector('#lcd iframe');
  if (f && f.contentWindow) f.contentWindow.postMessage({ seedtideTheme: dark ? 'dark' : 'light' }, location.origin);
  drawScene();
}
tb.addEventListener('click', () => {
  const t = isDark() ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('pfTheme', t); } catch (e) {}
  themeUI();
});
mq.addEventListener('change', () => { if (!root.dataset.theme) themeUI(); });

// ===== the grove scene =====
const sc = $('scene'), sg = sc.getContext('2d');
let clouds = [], seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function tile(g, kind, x, y, s, dark) {
  const C = {
    dirt: ['#8a5a2b', '#6e4520', '#9c6a36'], stone: ['#8f8f9a', '#6c6c7a', '#a9a9b4'], grass: ['#5ec24a', '#3fae4a', '#9be88a'],
    rock: ['#45454f', '#2b2b33', '#5a5a66']
  }[kind];
  g.fillStyle = C[0]; g.fillRect(x, y, s, s);
  const q = s / 6;
  for (let i = 0; i < 5; i++) { const a = ((x * 7 + y * 13 + i * 31) % 6), b = ((x * 11 + y * 5 + i * 17) % 6); g.fillStyle = i % 2 ? C[1] : C[2]; g.fillRect(x + a * q, y + b * q, q, q); }
  if (kind === 'grass') { g.fillStyle = C[1]; g.fillRect(x, y + s - q * 2, s, q * 2); g.fillStyle = '#8a5a2b'; g.fillRect(x, y + s - q, s, q); }
  if (dark) { g.fillStyle = 'rgba(23,18,31,.35)'; g.fillRect(x, y, s, s); }
}
function drawScene(t) {
  const W = sc.clientWidth, H = sc.clientHeight, d = Math.min(2, devicePixelRatio || 1);
  if (!W || !H) return;
  if (sc.width !== Math.round(W * d) || sc.height !== Math.round(H * d)) { sc.width = Math.round(W * d); sc.height = Math.round(H * d); }
  const g = sg; g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingEnabled = false;
  const dark = isDark(), S = W < 600 ? 32 : 48, px = S / 8, u = S / 12;
  // sky
  const sky = g.createLinearGradient(0, 0, 0, H);
  if (dark) { sky.addColorStop(0, '#120d1c'); sky.addColorStop(1, '#2d3a6e'); } else { sky.addColorStop(0, '#3fb6c9'); sky.addColorStop(1, '#a6e6f0'); }
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  seed = 11;
  if (dark) for (let i = 0; i < 90; i++) { g.fillStyle = rnd() < .2 ? '#ffe28a' : '#f1ecf7'; const s = rnd() < .15 ? 4 : 2; g.fillRect(Math.floor(rnd() * W), Math.floor(rnd() * H * .6), s, s); }
  const groundRows = W < 600 ? 3 : 4, gy = H - groundRows * S;
  const narrow = W < 600, sx = narrow ? W * .5 : Math.max(W * .62, 560);
  // sun or moon
  sprite(g, dark ? 'moon' : 'sun', Math.round(W - (narrow ? 80 : 190)), narrow ? 26 : 56, narrow ? 4 : 7, dark ? { w: '#f1ecf7' } : null);
  // clouds drift slowly
  const tt = (t || 0) / 1000;
  g.fillStyle = dark ? 'rgba(241,236,247,.14)' : 'rgba(255,255,255,.85)';
  for (const c of clouds) {
    const x = ((c.x + tt * c.v) % (W + 300)) - 150;
    g.fillRect(Math.round(x), c.y, c.w, S * .6); g.fillRect(Math.round(x + c.w * .2), c.y - S * .4, c.w * .45, S * .45);
  }
  // ground
  const cols = Math.ceil(W / S) + 1;
  seed = 3;
  for (let j = 0; j < groundRows; j++) for (let i = 0; i < cols; i++) {
    const kind = j === 0 ? 'grass' : j >= groundRows - 1 && rnd() < .5 ? 'rock' : rnd() < .16 + j * .05 ? 'stone' : 'dirt';
    tile(g, kind, i * S, gy + j * S, S, dark);
  }
  // grove things, kept to the right of the profile card
  const col = x => Math.round(x / S) * S;
  const dx = col(sx);
  tile(g, 'rock', dx, gy, S, dark);
  sprite(g, 'door', dx, gy - S * 1.4, S / 10, dark ? { c: '#2d3a6e' } : null);
  sprite(g, 'player', dx + S * 1.5, gy - 18 * u, u);
  sprite(g, 'sprout', dx - S * 1.5, gy - 6 * u, u);
  sprite(g, 'sprout', dx + S * 3, gy - 6 * u * .8, u * .8);
  sprite(g, 'chick', dx + S * 4.2 + Math.round(Math.sin(tt * .8) * 8), gy - 7 * u, u);
  if (!narrow) { sprite(g, 'sprout', dx + S * 6, gy - 6 * u * 1.2, u * 1.2); }
}
function makeClouds() {
  seed = 5; const W = sc.clientWidth, H = sc.clientHeight;
  clouds = Array.from({ length: 5 }, () => ({ x: rnd() * (W + 300), y: 30 + rnd() * H * .35, w: 80 + rnd() * 120, v: 6 + rnd() * 8 }));
}
const sceneRO = new ResizeObserver(() => { makeClouds(); drawScene(performance.now()); });
sceneRO.observe(sc);
let visible = true;
const sceneIO = new IntersectionObserver(es => { visible = es[0].isIntersecting; });
sceneIO.observe(sc);
if (!reduce) { const loop = t => { if (visible && !document.hidden) drawScene(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

// avatar: the photo in img/profile.jpg if there is one, the pixel avatar otherwise
icon($('ava'), 'ava');
{ const ph = $('photo'), show = () => { if (ph.naturalWidth) { ph.hidden = false; $('ava').hidden = true; } };
  if (ph.complete) show(); else ph.addEventListener('load', show); }

// ===== lists =====
$('more').innerHTML = MORE.map((p, i) => `<article class="proj${p.empty ? ' empty' : ''}"><canvas class="ic" data-ic="${esc(p.ic)}" width="12" height="12" aria-hidden="true"></canvas><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>${p.tags ? `<ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${p.links ? `<div class="plinks">${p.links.map(l => `<a class="btn ghost" href="${esc(l[1])}" rel="noopener">${esc(l[0])}</a>`).join('')}</div>` : ''}</article>`).join('');
document.querySelectorAll('canvas[data-ic]').forEach(c => icon(c, c.dataset.ic));
$('layers').innerHTML = LAYERS.map(l => `<div class="layer ${esc(l.c)}${l.ph ? ' ph' : ''}"><div class="yr">${l.yr.split(' – ').map(esc).map(x => `<span>${x}</span>`).join(' – ')}</div><div><h3>${esc(l.t)}<small>${esc(l.sub)}</small></h3><p>${esc(l.d)}</p></div></div>`).join('');
const BLOCK = { stone: ['#8f8f9a', '#6c6c7a'], lava: ['#ff8a1f', '#c8452c'], gold: ['#ffc23a', '#d99a12'], grass: ['#5ec24a', '#3fae4a'], water: ['#3fb6c9', '#2a8ea0'], dirt: ['#8a5a2b', '#6e4520'] };
$('bag').innerHTML = SKILLS.map(s => `<div class="slot"><canvas width="8" height="8" data-b="${esc(s[1])}" aria-hidden="true"></canvas>${esc(s[0])}</div>`).join('');
document.querySelectorAll('canvas[data-b]').forEach(c => { const g = c.getContext('2d'), b = BLOCK[c.dataset.b]; g.fillStyle = b[0]; g.fillRect(0, 0, 8, 8); g.fillStyle = b[1]; [[1, 1], [5, 2], [2, 5], [6, 6], [4, 4]].forEach(([x, y]) => g.fillRect(x, y, 1, 1)); g.fillStyle = '#ffffff55'; g.fillRect(0, 0, 8, 1); });

// copy buttons
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const v = $(b.dataset.copy).textContent;
  try { await navigator.clipboard.writeText(v); b.textContent = 'Copied'; } catch (e) { b.textContent = 'Select it above'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
}));
$('yr').textContent = new Date().getFullYear();

// ===== the game: loads only when asked =====
$('start').addEventListener('click', () => {
  const lcd = $('lcd'), f = document.createElement('iframe');
  f.title = 'Seedtide demo';
  f.src = 'play/index.html?theme=' + (isDark() ? 'dark' : 'light');
  f.allow = 'fullscreen; autoplay';
  lcd.append(f);
  f.addEventListener('load', () => { $('poster').remove(); try { f.focus(); } catch (e) {} });
});

themeUI();
}
