(function(){
'use strict';

var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var pad2 = function(n){ return (n < 10 ? '0' : '') + n; };
var ACCENT = '#39c6ea';

/* ================= 5x7 bitmap typeface (hand-drawn) ================= */
var GW = 5, GH = 7;
var G = {
  '+':['.....','..#..','..#..','#####','..#..','..#..','.....'],
  'A':['.###.','#...#','#...#','#####','#...#','#...#','#...#'],
  'B':['####.','#...#','#...#','####.','#...#','#...#','####.'],
  'C':['.###.','#...#','#....','#....','#....','#...#','.###.'],
  'D':['####.','#...#','#...#','#...#','#...#','#...#','####.'],
  'E':['#####','#....','#....','####.','#....','#....','#####'],
  'F':['#####','#....','#....','####.','#....','#....','#....'],
  'G':['.###.','#...#','#....','#.###','#...#','#...#','.###.'],
  'H':['#...#','#...#','#...#','#####','#...#','#...#','#...#'],
  'I':['#....','#....','#....','#....','#....','#....','#....'],
  'J':['..###','...#.','...#.','...#.','...#.','#..#.','.##..'],
  'K':['#...#','#..#.','#.#..','##...','#.#..','#..#.','#...#'],
  'L':['#....','#....','#....','#....','#....','#....','#####'],
  'M':['#...#','##.##','#.#.#','#...#','#...#','#...#','#...#'],
  'N':['#...#','##..#','#.#.#','#..##','#...#','#...#','#...#'],
  'O':['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],
  'P':['####.','#...#','#...#','####.','#....','#....','#....'],
  'Q':['.###.','#...#','#...#','#...#','#.#.#','#..#.','.##.#'],
  'R':['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],
  'S':['.####','#....','#....','.###.','....#','....#','####.'],
  'T':['#####','..#..','..#..','..#..','..#..','..#..','..#..'],
  'U':['#...#','#...#','#...#','#...#','#...#','#...#','.###.'],
  'V':['#...#','#...#','#...#','#...#','#...#','.#.#.','..#..'],
  'W':['#...#','#...#','#...#','#.#.#','#.#.#','#.#.#','.#.#.'],
  'X':['#...#','#...#','.#.#.','..#..','.#.#.','#...#','#...#'],
  'Y':['#...#','#...#','.#.#.','..#..','..#..','..#..','..#..'],
  'Z':['#####','....#','...#.','..#..','.#...','#....','#####'],
  '0':['.###.','#...#','#..##','#.#.#','##..#','#...#','.###.'],
  '1':['..#..','.##..','..#..','..#..','..#..','..#..','.###.'],
  '2':['.###.','#...#','....#','...#.','..#..','.#...','#####'],
  '3':['#####','...#.','..#..','...#.','....#','#...#','.###.'],
  '4':['...#.','..##.','.#.#.','#..#.','#####','...#.','...#.'],
  '5':['#####','#....','####.','....#','....#','#...#','.###.'],
  '6':['..##.','.#...','#....','####.','#...#','#...#','.###.'],
  '7':['#####','....#','...#.','..#..','.#...','.#...','.#...'],
  '8':['.###.','#...#','#...#','.###.','#...#','#...#','.###.'],
  '9':['.###.','#...#','#...#','.####','....#','...#.','.##..'],
  '-':['.....','.....','.....','.###.','.....','.....','.....'],
  '.':['.....','.....','.....','.....','.....','.##..','.##..'],
  ',':['.....','.....','.....','.....','.##..','.##..','.#...'],
  ':':['.....','.##..','.##..','.....','.##..','.##..','.....'],
  '/':['....#','....#','...#.','..#..','.#...','#....','#....'],
  '&':['.##..','#..#.','#.#..','.#...','#.#.#','#..#.','.##.#'],
  "'":['.#...','.#...','.#...','.....','.....','.....','.....'],
  '!':['.#...','.#...','.#...','.#...','.#...','.....','.#...'],
  '?':['.###.','#...#','....#','...#.','..#..','.....','..#..'],
  '+':['.....','..#..','..#..','#####','..#..','..#..','.....'],
  '\u00b7':['.....','.....','.....','.#...','.....','.....','.....'],
  '\u2192':['.....','..#..','...#.','#####','...#.','..#..','.....']
};
function glyph(ch){ return G[ch] || G['?']; }
var ADV = { "'":2, '!':2, '.':3, ',':3, ':':3, '\u00b7':3, 'I':1 };
function advOf(ch){ return ch === ' ' ? 2 : (ADV[ch] || GW); }
function textCols(t){
  var c = 0;
  for (var i = 0; i < t.length; i++) c += advOf(t[i]) + 1;
  return c - 1;
}
function pixelEl(text, cell){
  text = String(text).toUpperCase();
  var el = document.createElement('span');
  el.className = 'px';
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', text);
  el.style.setProperty('--c', cell + 'px');
  el.style.setProperty('--g', cell + 'px');
  for (var i = 0; i < text.length; i++){
    var ch = text[i];
    var g = document.createElement('span');
    g.setAttribute('aria-hidden', 'true');
    if (ch === ' '){ g.className = 'px-g px-g--space'; el.appendChild(g); continue; }
    g.className = 'px-g';
    g.style.setProperty('--w', advOf(ch));
    var rows = glyph(ch);
    for (var r = 0; r < GH; r++){
      for (var c = 0; c < GW; c++){
        if (rows[r].charAt(c) === '#'){
          var cellEl = document.createElement('i');
          cellEl.style.setProperty('--x', c);
          cellEl.style.setProperty('--y', r);
          g.appendChild(cellEl);
        }
      }
    }
    el.appendChild(g);
  }
  return el;
}
function pxFactor(){
  var w = window.innerWidth, h = window.innerHeight;
  var f = w < 600 ? 0.68 : w < 900 ? 0.8 : w < 1240 ? 0.9 : 1;
  if (w >= 981 && h < 720) f *= 0.82;
  return f;
}
function hydratePx(root){
  $$('[data-px]', root || document).forEach(function(el){
    var cell;
    if (el.hasAttribute('data-fit') && el.parentElement){
      var host = el.parentElement.getBoundingClientRect();
      var cols = textCols(el.getAttribute('data-px').toUpperCase());
      cell = host.width > 20 ? Math.max(3, Math.floor(host.width * 0.8 / cols)) : 8;
    } else {
      var baseCell = parseInt(el.getAttribute('data-cell'), 10) || 6;
      var mCell = parseInt(el.getAttribute('data-cell-m'), 10);
      cell = (window.innerWidth < 600 && mCell) ? mCell : Math.max(2, Math.round(baseCell * pxFactor()));
    }
    var key = el.getAttribute('data-px') + '|' + cell;
    if (el.getAttribute('data-px-done') === key) return;
    el.setAttribute('data-px-done', key);
    el.textContent = '';
    el.appendChild(pixelEl(el.getAttribute('data-px'), cell));
  });
}

/* ================= content ================= */
var SKILLS = [
  { name:'GOLANG', sub:'net/http, gRPC, MVC, Fyne', lvl:78 },
  { name:'POSTGRESQL', sub:'schema design, indexing, tuning', lvl:77 },
  { name:'C++', sub:'Unix tooling, terminal apps, data structures', lvl:74 },
  { name:'LINUX', sub:'services, shell, Docker runtime', lvl:68 },
  { name:'C#', sub:'ASP.NET MVC, Web API, DevExpress', lvl:66 },
  { name:'PYTHON', sub:'scripting, tooling, automation', lvl:58 }
];
var SKILL_MORE = ['MSSQL','DOCKER','gRPC','REST','JWT','SWAGGER','KOTLIN','JETPACK COMPOSE','ROOM','MARIADB','GIT'];
var TRACK = [
  { when:'2026 · 3 MO', title:'Full-stack intern — Motorsazan Tractorsazi', sub:'Industrial web systems in C# / ASP.NET MVC + MSSQL + DevExpress. Owned guard-station and shift-management modules end-to-end: schema, stored procedures, JWT-secured REST APIs, Swagger-tested.' },
  { when:'2023 — NOW', title:'B.Sc. computer engineering', sub:'Shahid Madani University of Azerbaijan · GPA 4+ / 5. Focus: backend systems, databases, operating systems.' },
  { when:'2025 — NOW', title:'Open source & freelance', sub:'Go services, gRPC microservices, Unix tooling and Android apps — 12+ public repositories on GitHub.' },
  { when:'2022', title:'ILI English certificate — CEFR C2', sub:'Advanced level, certified by ILI (Iran Language Institute) in 2022.' },
  { when:'NATIVE', title:'English · Persian · Turkish', sub:'English C2 (ILI Advanced); Persian and Turkish native.' }
];
var PROJECTS = [
  { title:'GAZE-EDITOR', repo:'AmirrezaSaadi/gaze-editor', lang:'GO · FYNE', link:'https://github.com/AmirrezaSaadi/gaze-editor',
    desc:'Tiny, fast, keyboard-first desktop text editor. Tabs, session restore, 15-language highlighting, regex find/replace and mmap editing up to 2 GiB.',
    tags:['GO','FYNE','DESKTOP','EDITOR'] },
  { title:'LENSLOCKED', repo:'AmirrezaSaadi/lenslocked', lang:'GO · POSTGRES', link:'https://github.com/AmirrezaSaadi/lenslocked',
    desc:'Image-sharing web app in Go (MVC) on PostgreSQL + Docker. bcrypt-hashed auth, REST API design, containerised infra — in active development.',
    tags:['GO','POSTGRESQL','DOCKER','REST'] },
  { title:'NODOLIST', repo:'AmirrezaSaadi/nodolist', lang:'KOTLIN', link:'https://github.com/AmirrezaSaadi/nodolist',
    desc:'Offline-first Android notes and to-dos. Kotlin, MVVM, Jetpack Compose, Room, Coroutines + StateFlow, instant search and a Material 3 dark theme.',
    tags:['KOTLIN','COMPOSE','ROOM','MVVM'] },
  { title:'GRPC-AUTH', repo:'AmirrezaSaadi/gRPC-user-validation', lang:'GO · GRPC', link:'https://github.com/AmirrezaSaadi/gRPC-user-validation',
    desc:'A simple gRPC microservice in Go that validates user permissions from a user ID. Protobuf schema, Dockerised deploy.',
    tags:['GO','GRPC','PROTOBUF','DOCKER'] },
  { title:'PHASE', repo:'phaseditor/PHASE', lang:'C++ · UNIX', link:'https://github.com/phaseditor/PHASE',
    desc:'Terminal-based text editor for Unix in C++ — raw-mode input handling and text buffers, built as a team project. A Go rewrite is planned.',
    tags:['C++','TERMINAL','UNIX','TEAM'] }
];
var PROFILE = [
  ['role',      '"backend developer"'],
  ['focus',     '["go", "grpc", "postgresql"]'],
  ['stack',     '["rest", "jwt", "docker", "linux", "git"]'],
  ['also',      '["c#", "asp.net", "swagger", "python"]'],
  ['school',    '"shahid madani university of azerbaijan"'],
  ['gpa',       '"4+ / 5"'],
  ['english',   '"cefr c2 \u00b7 ili advanced (2022)"'],
  ['languages', '["english", "persian", "turkish"]'],
  ['status',    '"open to internships & junior backend roles"']
];

/* ================= hero wordmark (canvas) ================= */
var wm = $('#wordmark');
var wctx = wm.getContext('2d');
var wmState = null;
var wmLines = [];
function layoutWordmark(){
  var hero = $('#hero');
  if (!hero || !wctx) return;
  var vw = hero.clientWidth, vh = hero.clientHeight;
  var lines = vw < 560 ? ['AMIR', 'REZA', 'SAADI'] : ['AMIRREZA', 'SAADI'];
  wmLines = lines;
  var cols = 0, i, r, c;
  for (i = 0; i < lines.length; i++) cols = Math.max(cols, textCols(lines[i]));
  var rows = lines.length * GH + (lines.length - 1) * 2;
  var cell = Math.floor(Math.min(vw * (vw < 560 ? 0.92 : 0.9) / cols, (vh - 250) * 0.66 / rows));
  cell = Math.max(4, Math.min(cell, 34));
  var w = cols * cell, h = rows * cell;
  var cells = [];
  lines.forEach(function(line, li){
    var startCol = Math.floor((cols - textCols(line)) / 2);
    var cx = startCol, row0 = li * (GH + 2);
    for (var k = 0; k < line.length; k++){
      var ch = line.charAt(k);
      if (ch === ' '){ cx += 3; continue; }
      var g = glyph(ch);
      for (r = 0; r < GH; r++){
        for (c = 0; c < GW; c++){
          if (g[r].charAt(c) === '#'){
            cells.push({
              x:(cx + c) * cell, y:(row0 + r) * cell, line:li,
              ph:Math.random() * 6.283, sp:0.5 + Math.random() * 1.8,
              dly:(cx + c) * 4 + (row0 + r) * 7 + li * 80 + Math.random() * 140
            });
          }
        }
      }
      cx += advOf(ch) + 1;
    }
  });
  var last = lines[lines.length - 1];
  var cur = {
    x:(Math.floor((cols - textCols(last)) / 2) + textCols(last) + 1) * cell,
    y:(lines.length - 1) * (GH + 2) * cell
  };
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  wm.style.width = w + 'px';
  wm.style.height = h + 'px';
  wm.width = Math.round(w * dpr);
  wm.height = Math.round(h * dpr);
  wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  wmState = { w:w, h:h, cell:cell, cells:cells, cur:cur, start:performance.now() + 220 };
  drawWordmark(performance.now(), reduce);
}
function drawWordmark(t, force){
  if (!wmState) return;
  var s = wmState, cell = s.cell, i, cc;
  wctx.clearRect(0, 0, s.w, s.h);
  var lastLine = wmLines.length - 1;
  for (i = 0; i < s.cells.length; i++){
    cc = s.cells[i];
    var a = 0.84 + 0.16 * Math.sin(t * 0.0012 * cc.sp + cc.ph);
    var oy = 0;
    if (!reduce && !force){
      var p = (t - s.start - cc.dly) / 480;
      if (p <= 0) continue;
      if (p < 1){ var e = 1 - Math.pow(1 - p, 3); a *= e; oy = -(1 - e) * (cell * 5); }
    }
    wctx.globalAlpha = Math.max(0, Math.min(1, a));
    wctx.fillStyle = cc.line === lastLine ? ACCENT : '#ececf0';
    wctx.fillRect(cc.x, cc.y + oy, cell + 0.5, cell + 0.5);
  }
  wctx.globalAlpha = 1;
}

/* ================= ambient pixel dust ================= */
var bg = $('#bg');
var bctx = bg.getContext('2d');
var parts = [];
var dustT = 0;
var DUST = ['#ececf0', '#c9c9d4', '#8e8e9c', '#5a5a66'];
function spawnPart(initial){
  var r = Math.random(), tier = Math.random();
  var a = tier < 0.62 ? 0.10 + Math.random() * 0.14 : (tier < 0.92 ? 0.34 + Math.random() * 0.24 : 0.66 + Math.random() * 0.24);
  return {
    x:Math.random() * window.innerWidth,
    y:initial ? Math.random() * window.innerHeight : -12,
    vy:3 + Math.random() * 16,
    vx:(Math.random() - 0.5) * 5,
    size:tier < 0.62 ? (r < 0.6 ? 1 : 2) : (r < 0.88 ? 2 : 3),
    color:DUST[(Math.random() * DUST.length) | 0],
    accent:r > 0.88,
    a:a,
    tw:Math.random() * 6.283,
    tws:0.4 + Math.random() * 1.1
  };
}
function resizeBg(){
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = window.innerWidth, h = window.innerHeight;
  bg.width = Math.round(w * dpr);
  bg.height = Math.round(h * dpr);
  bg.style.width = w + 'px';
  bg.style.height = h + 'px';
  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  var n = Math.round(Math.min(170, Math.max(60, w / 11)));
  parts = [];
  for (var i = 0; i < n; i++) parts.push(spawnPart(true));
  drawDust(0, true);
}
function drawDust(dt, stat){
  var w = window.innerWidth, h = window.innerHeight;
  if (!stat) dustT += dt;
  bctx.clearRect(0, 0, w, h);
  for (var i = 0; i < parts.length; i++){
    var p = parts[i];
    if (!stat){
      p.y += p.vy * dt;
      p.x += p.vx * dt;
      if (p.y > h + 8 || p.x < -12 || p.x > w + 12){ parts[i] = spawnPart(false); parts[i].y = -10; parts[i].x = Math.random() * w; continue; }
    }
    bctx.globalAlpha = Math.min(1, p.a * (0.78 + 0.22 * Math.sin(dustT * p.tws + p.tw)));
    bctx.fillStyle = p.accent ? ACCENT : p.color;
    bctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  bctx.globalAlpha = 1;
}

/* ================= navigation ================= */
var slides = $$('.slide');
var IDS = ['hero', 'whoami', 'projects', 'stack', 'contact'];
var NAMES = ['arsenic', 'profile', 'projects', 'stack', 'contact'];
var activeIdx = 0;
var lockUntil = 0;
function setHud(){
  $$('.dot').forEach(function(d, i){ d.setAttribute('aria-current', i === activeIdx ? 'true' : 'false'); });
  var lbl = $('#dotLabel');
  if (lbl) lbl.innerHTML = '<span class="sl">//</span> ' + NAMES[activeIdx];
  var pr = $('#progress');
  if (pr) pr.style.width = ((activeIdx + 1) / slides.length * 100) + '%';
}
function go(n){
  n = ((n % slides.length) + slides.length) % slides.length;
  if (n === activeIdx) return;
  var now = performance.now();
  if (now < lockUntil) return;
  lockUntil = now + 780;
  slides[activeIdx].classList.remove('is-active');
  slides[activeIdx].setAttribute('aria-hidden', 'true');
  activeIdx = n;
  var s = slides[activeIdx];
  s.classList.add('is-active');
  s.removeAttribute('aria-hidden');
  setHud();
  if (window.history && history.replaceState) history.replaceState(null, '', '#' + IDS[activeIdx]);
  resetScroll();
  replaySlide();
}
function replaySlide(){
  if (activeIdx === 0 && wmState) wmState.start = performance.now() + 160;
  if (activeIdx === 1) startTerminal();
}
function resetScroll(){
  var app = $('#app');
  if (app){ app.scrollTop = 0; app.scrollLeft = 0; }
}
function jump(n){
  n = ((n % slides.length) + slides.length) % slides.length;
  if (n === activeIdx) return;
  slides[activeIdx].classList.remove('is-active');
  slides[activeIdx].setAttribute('aria-hidden', 'true');
  activeIdx = n;
  var s = slides[activeIdx];
  s.classList.add('is-active');
  s.removeAttribute('aria-hidden');
  setHud();
  if (window.history && history.replaceState) history.replaceState(null, '', '#' + IDS[activeIdx]);
  resetScroll();
  replaySlide();
}

var wheelAcc = 0, wheelT = 0;
window.addEventListener('wheel', function(e){
  if (e.ctrlKey) return;
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  if (performance.now() < lockUntil) return;
  var sc = e.target && e.target.closest ? e.target.closest('[data-scroll]') : null;
  if (sc && sc.scrollHeight > sc.clientHeight + 2){
    var canUp = sc.scrollTop > 2, canDown = sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2;
    if ((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) return;
  }
  if (wheelAcc !== 0 && (wheelAcc > 0) !== (e.deltaY > 0)) wheelAcc = 0;
  wheelAcc += e.deltaY;
  clearTimeout(wheelT);
  wheelT = setTimeout(function(){ wheelAcc = 0; }, 170);
  if (Math.abs(wheelAcc) >= 55){
    var dir = wheelAcc > 0 ? 1 : -1;
    wheelAcc = 0;
    go(activeIdx + dir);
  }
}, { passive:true });

window.addEventListener('keydown', function(e){
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  var k = e.key;
  var inField = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '');
  if (inField) return;
  if ((k === ' ' || k === 'Enter' || k === 'Spacebar') && e.target && e.target.closest && e.target.closest('button,a')) return;
  if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Spacebar'){ e.preventDefault(); go(activeIdx + 1); }
  else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp'){ e.preventDefault(); go(activeIdx - 1); }
  else if (k === 'Home'){ e.preventDefault(); go(0); }
  else if (k === 'End'){ e.preventDefault(); go(slides.length - 1); }
  else if (/^[1-5]$/.test(k)){ go(parseInt(k, 10) - 1); }
});

var tsx = 0, tsy = 0, tst = 0, tEl = null;
window.addEventListener('touchstart', function(e){
  if (e.touches.length !== 1) return;
  tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; tst = Date.now(); tEl = e.target;
}, { passive:true });
window.addEventListener('touchend', function(e){
  var t = e.changedTouches[0];
  if (!t) return;
  var dx = t.clientX - tsx, dy = t.clientY - tsy;
  if (Date.now() - tst > 900) return;
  if (Math.abs(dy) < 46 || Math.abs(dy) < Math.abs(dx) * 1.3) return;
  var sc = tEl && tEl.closest ? tEl.closest('[data-scroll]') : null;
  if (sc){
    var canUp = sc.scrollTop > 2, canDown = sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2;
    if ((dy < 0 && canDown) || (dy > 0 && canUp)) return;
  }
  go(activeIdx + (dy < 0 ? 1 : -1));
}, { passive:true });

document.addEventListener('click', function(e){
  var t = e.target && e.target.closest ? e.target.closest('[data-goto]') : null;
  if (!t) return;
  if (t.tagName === 'A') e.preventDefault();
  go(parseInt(t.getAttribute('data-goto'), 10));
});

/* ================= terminal (whoami) ================= */
var TERM = [];
TERM.push({ cmd:'whoami' });
TERM.push({ out:'<span class="j-s">amirreza saadi</span> <span class="j-p">//</span> backend developer <span class="j-p">\u00b7</span> tabriz, ir' });
TERM.push({ cmd:'cat profile.json' });
TERM.push({ out:'<span class="j-p">{</span>' });
PROFILE.forEach(function(p, i){
  var key = '"' + p[0] + '"';
  var pad = new Array(Math.max(1, 14 - key.length)).join(' ');
  TERM.push({ out:'  <span class="j-k">' + key + '</span>' + pad + '<span class="j-p">: </span><span class="j-s">' + p[1] + '</span>' + (i < PROFILE.length - 1 ? '<span class="j-p">,</span>' : '') });
});
TERM.push({ out:'<span class="j-p">}</span>' });

var PROMPT = 'arsenic@dev:~$ ';
var termGen = 0;
function startTerminal(){
  var body = $('#termBody');
  if (!body) return;
  termGen++;
  var gen = termGen, done = false;
  body.textContent = '';
  var cur = document.createElement('span');
  cur.className = 'tcur';
  var i = 0;

  function alive(){ return gen === termGen; }
  function finish(){
    var r = document.createElement('div');
    r.className = 'trow cmd';
    var p = document.createElement('span');
    p.className = 'prompt';
    p.textContent = PROMPT;
    r.appendChild(p);
    r.appendChild(cur);
    body.appendChild(r);
  }
  function renderAll(){
    if (done || !alive()) return;
    done = true;
    if (cur.parentNode) cur.parentNode.removeChild(cur);
    var html = TERM.map(function(it){
      return it.out != null
        ? '<div class="trow out">' + it.out + '</div>'
        : '<div class="trow cmd"><span class="prompt">' + PROMPT + '</span>' + it.cmd + '</div>';
    }).join('');
    body.innerHTML = html;
    finish();
  }
  function step(){
    if (done || !alive()) return;
    if (i >= TERM.length){ done = true; finish(); return; }
    var it = TERM[i++];
    if (it.out != null){
      if (cur.parentNode) cur.parentNode.removeChild(cur);
      var row = document.createElement('div');
      row.className = 'trow out';
      row.innerHTML = it.out;
      body.appendChild(row);
      setTimeout(step, 65);
      return;
    }
    var r = document.createElement('div');
    r.className = 'trow cmd';
    var p = document.createElement('span');
    p.className = 'prompt';
    p.textContent = PROMPT;
    var tx = document.createElement('span');
    r.appendChild(p);
    r.appendChild(tx);
    r.appendChild(cur);
    body.appendChild(r);
    var k = 0;
    (function type(){
      if (done || !alive()) return;
      k++;
      tx.textContent = it.cmd.slice(0, k);
      if (k < it.cmd.length) setTimeout(type, 24 + Math.random() * 26);
      else setTimeout(step, 170);
    })();
  }

  body.onclick = function(){ renderAll(); };
  if (reduce){ renderAll(); return; }
  setTimeout(step, 420);
}

/* ================= projects ================= */
var page = 0;
var PER = 3;
function renderProjects(dir){
  var grid = $('#projGrid');
  if (!grid) return;
  grid.classList.remove('out-next', 'out-prev');
  var mobile = window.innerWidth <= 820;
  var nav = $('.proj-nav');
  if (nav) nav.style.display = mobile ? 'none' : '';
  var pages = Math.ceil(PROJECTS.length / PER);
  if (page >= pages) page = 0;
  var list = mobile ? PROJECTS.slice() : PROJECTS.slice(page * PER, page * PER + PER);
  var start = mobile ? 0 : page * PER;
  var showMore = mobile || page === pages - 1;
  var dirCls = dir === 1 ? ' in-next' : dir === -1 ? ' in-prev' : '';
  grid.innerHTML = '';
  list.forEach(function(p, i){
    var card = document.createElement('article');
    card.className = 'card' + dirCls;
    card.style.setProperty('--i', i);
    card.style.animationDelay = (i * 80) + 'ms';
    var tags = p.tags.map(function(t){ return '<li>' + t + '</li>'; }).join('');
    card.innerHTML =
      '<div class="card-top"><span><span class="sl">//</span> ' + pad2(start + i + 1) + '</span><span>' + p.lang + '</span></div>' +
      '<h3 class="card-title"><span data-px="' + p.title + '" data-cell="4"></span></h3>' +
      '<p class="card-desc">' + p.desc + '</p>' +
      '<ul class="tags">' + tags + '</ul>' +
      '<a class="card-link" href="' + p.link + '" target="_blank" rel="noopener"><span class="sr-only">open ' + p.title + ' on github</span></a>' +
      '<span class="card-go" aria-hidden="true">\u2192</span>';
    grid.appendChild(card);
  });
  if (showMore){
    var more = document.createElement('a');
    var mi = list.length;
    more.className = 'card card--more' + dirCls;
    more.href = 'https://github.com/AmirrezaSaadi';
    more.target = '_blank';
    more.rel = 'noopener';
    more.setAttribute('aria-label', 'Open all repositories on GitHub');
    more.style.setProperty('--i', mi);
    more.style.animationDelay = (mi * 80) + 'ms';
    more.innerHTML =
      '<div class="card-top"><span><span class="sl">//</span> more</span><span>github</span></div>' +
      '<h3 class="card-title card-title--more"><span data-px="ALL REPOS" data-cell="4"></span><span class="card-plus" data-px="+" data-cell="4" aria-hidden="true"></span></h3>' +
      '<p class="card-desc">12+ public repositories: Go services, gRPC microservices, Kotlin apps, C++ tooling. Everything I ship lives on GitHub.</p>' +
      '<ul class="tags"><li>GO</li><li>KOTLIN</li><li>C++</li><li>PYTHON</li><li>C#</li><li>GODOT</li></ul>' +
      '<span class="card-go" aria-hidden="true">\u2192</span>';
    grid.appendChild(more);
  }
  hydratePx(grid);
  var count = $('#projCount');
  if (count) count.textContent = pad2(start + 1) + '\u2014' + pad2(start + list.length) + ' of ' + pad2(PROJECTS.length);
  grid.scrollLeft = 0;
}
var projBusy = false;
function turnPage(dir){
  if (projBusy) return;
  var grid = $('#projGrid');
  if (!grid) return;
  var pages = Math.ceil(PROJECTS.length / PER);
  var cnt = $('#projCount');
  projBusy = true;
  grid.classList.remove('out-next', 'out-prev');
  void grid.offsetWidth;
  grid.classList.add(dir > 0 ? 'out-next' : 'out-prev');
  if (cnt) cnt.classList.add('flip');
  setTimeout(function(){
    page = (page + dir + pages) % pages;
    renderProjects(dir);
    projBusy = false;
  }, 250);
  setTimeout(function(){ if (cnt) cnt.classList.remove('flip'); }, 720);
}
var prevBtn = $('#projPrev'), nextBtn = $('#projNext');
if (prevBtn) prevBtn.addEventListener('click', function(){ turnPage(-1); });
if (nextBtn) nextBtn.addEventListener('click', function(){ turnPage(1); });

/* ================= stack + track ================= */
function renderStack(){
  var ul = $('#skillList');
  if (ul){
    ul.innerHTML = '';
    SKILLS.forEach(function(s){
      var filled = Math.round(s.lvl / 100 * 20), bar = '';
      for (var i = 0; i < 20; i++) bar += '<i' + (i < filled ? ' class="on"' : '') + '></i>';
      var li = document.createElement('li');
      li.className = 'skill';
      li.innerHTML =
        '<div class="skill-main"><div class="skill-name">' + s.name + '</div><div class="skill-sub">' + s.sub + '</div></div>' +
        '<div class="skill-side"><div class="bar" aria-hidden="true">' + bar + '</div><div class="skill-val">' + s.lvl + '</div></div>';
      ul.appendChild(li);
    });
  }
  var more = $('#skillMore');
  if (more){
    more.innerHTML = '<span class="sl">//</span> also: ';
    SKILL_MORE.forEach(function(t){ var sp = document.createElement('span'); sp.className = 'it'; sp.textContent = t; more.appendChild(sp); });
  }
  var tl = $('#trackList');
  if (tl){
    tl.innerHTML = '';
    TRACK.forEach(function(t){
      var d = document.createElement('div');
      d.className = 'xp';
      d.innerHTML = '<div class="xp-when">' + t.when + '</div><div><div class="xp-title">' + t.title + '</div><div class="xp-sub">' + t.sub + '</div></div>';
      tl.appendChild(d);
    });
  }
  var grid = $('#stackGrid');
  $$('.ptab').forEach(function(b){
    b.addEventListener('click', function(){
      var v = b.getAttribute('data-view');
      if (grid){
        grid.classList.remove('switching');
        void grid.offsetWidth;
        grid.setAttribute('data-view', v);
        grid.classList.add('switching');
        setTimeout(function(){ grid.classList.remove('switching'); }, 430);
      }
      $$('.ptab').forEach(function(o){
        var on = o === b;
        o.classList.toggle('is-on', on);
        o.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (grid) grid.scrollTop = 0;
    });
  });
}

/* ================= copy email ================= */
var copyBtn = $('#copyEmail');
if (copyBtn) copyBtn.addEventListener('click', function(e){
  e.preventDefault();
  var mail = 'Amirrezasaadi@proton.me';
  var timer = null;
  function ok(){
    copyBtn.textContent = 'COPIED';
    copyBtn.classList.add('done');
    clearTimeout(timer);
    timer = setTimeout(function(){
      copyBtn.textContent = 'COPY ADDRESS';
      copyBtn.classList.remove('done');
    }, 1600);
  }
  function fallback(){
    try {
      var ta = document.createElement('textarea');
      ta.value = mail;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      ok();
    } catch (err) {
      copyBtn.textContent = mail;
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(mail).then(ok, fallback);
  } else {
    fallback();
  }
});

/* ================= clock ================= */
function tickClock(){
  var el = $('#clock');
  if (!el) return;
  try {
    el.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone:'Asia/Tehran', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
    }).format(new Date()) + ' IRST';
  } catch (err) {
    el.textContent = new Date().toTimeString().slice(0, 8);
  }
}

/* ================= animation loop ================= */
var lastT = 0;
function frame(t){
  var dt = Math.min(0.06, (t - lastT) / 1000 || 0.016);
  lastT = t;
  if (!reduce) drawDust(dt, false);
  if (activeIdx === 0) drawWordmark(t, reduce);
  window.requestAnimationFrame(frame);
}

/* ================= resize ================= */
var rzT = 0;
window.addEventListener('resize', function(){
  clearTimeout(rzT);
  rzT = setTimeout(function(){
    hydratePx(document);
    layoutWordmark();
    resizeBg();
    renderProjects();
  }, 160);
});

/* ================= init ================= */
hydratePx(document);
renderStack();
renderProjects();
resizeBg();
layoutWordmark();
tickClock();
setInterval(tickClock, 1000);

(function initSlide(){
  var h = (window.location.hash || '').replace('#', '').toLowerCase();
  var idx = IDS.indexOf(h);
  jump(idx >= 0 ? idx : 0);
  replaySlide();
})();

setHud();
resetScroll();
setTimeout(resetScroll, 60);
if (!reduce) window.requestAnimationFrame(frame);
if (window.console && console.log) console.log('%cAmirreza Saadi — backend developer (Go · gRPC · PostgreSQL) — github.com/AmirrezaSaadi', 'color:#39c6ea');

})();
