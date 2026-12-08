(function () {
  var S = window.SITE, G = window.gsap, ST = window.ScrollTrigger, DR = window.Draggable, root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); }, all = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fx = !!(G && ST) && !calm;
  var tok = function (n) { return getComputedStyle(root).getPropertyValue(n).trim(); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  /* TEXTOS */
  $('query').textContent = S.query; $('role').textContent = S.role; $('about').textContent = S.about;
  S.facts.forEach(function (f) { $('facts').appendChild(el('span', 'k', f)); });
  var letters = S.name.split('').map(function (c) { var s = el('span', '', c); $('name').appendChild(s); return s; });

  /* TERMINAL */
  var out = $('out'), cmd = $('cmd');
  function say(t, you) { var p = el('div'); if (you) p.appendChild(el('b', '', '> ')); p.appendChild(document.createTextNode(t)); out.appendChild(p); out.scrollTop = out.scrollHeight; }
  say(S.commands.hola || '');
  cmd.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !cmd.value.trim()) return;
    var k = cmd.value.trim().toLowerCase(); say(k, true);
    say(k === 'ayuda' ? 'Prueba con ' + Object.keys(S.commands).join(', ') + '.' : S.commands[k] || 'No conozco ese comando. Escribe ayuda.');
    cmd.value = '';
  });

  /* PIPELINE y consola de SQL Server */
  var N = S.skills.length, logEl = $('log'), LL = [];
  function ll(t, min, cls) { var d = el('div', cls || '', t); d.dataset.min = min; logEl.appendChild(d); LL.push(d); }
  S.skills.forEach(function (k, i) {
    var r = el('div', 'row'); r.appendChild(el('span', '', k.name)); r.appendChild(el('em', '', 'pendiente')); r.appendChild(el('i', 'fill')); $('rows').appendChild(r);
    var b = el('div', 'bar'); b.style.setProperty('--h', (k.level || 70) + '%'); b.appendChild(el('u')); b.appendChild(el('small', '', k.name)); $('chart').appendChild(b);
    $('pipe').appendChild(el('i', 'pk'));
    ll(S.log.insert.replace('{n}', k.name).replace('{l}', k.level || 70), i + 1); ll(S.log.ok, i + 1, 'ok');
  });
  S.log.final.forEach(function (t, i) { ll(t, N, i ? 'ok' : ''); });
  function setLoaded(n, t) {
    all('.row').forEach(function (r, i) { r.classList.toggle('ok', i < n); r.querySelector('em').textContent = i < n ? 'cargado' : (i === n && t ? 'cargando' : 'pendiente'); });
    LL.forEach(function (d) { d.classList.toggle('on', n >= +d.dataset.min); });
    $('kpi').textContent = n; $('etl').textContent = 'ETL ' + Math.round(n / N * 100) + '%';
  }

  /* PROYECTOS, cada tarjeta se abre como una ventana con animacion */
  var DEMO = { title: 'Aquí irá tu proyecto', tag: 'próximamente', desc: 'Cuando agregues un proyecto en js/data.js aparecerá aquí con su descripción, sus herramientas y su enlace.', tools: ['SQL Server', 'Power BI'] };
  var pm = el('div', 'pm'); pm.hidden = true;
  pm.innerHTML = '<div class="pm-bg"></div><article class="pm-card" role="dialog" aria-modal="true" aria-labelledby="pmt"><div class="pm-bar"><i></i><i></i><i></i><span class="mono" id="pmf"></span><button class="pm-x" aria-label="Cerrar">&times;</button></div><div class="pm-body"><h3 id="pmt"></h3><div class="pm-tags"></div><p id="pmd"></p><div class="pm-img"></div><a class="pm-link k" target="_blank" rel="noopener">Ver proyecto</a></div></article>';
  document.body.appendChild(pm);
  var pmc = pm.querySelector('.pm-card'), pmb = pm.querySelector('.pm-bg'), pmx = pm.querySelector('.pm-x'), cur = null, LN = null;
  function inner() { return pmc.querySelectorAll('.pm-bar,.pm-body>*'); }
  function openP(card, p) {
    $('pmt').textContent = p.title; $('pmd').textContent = p.desc || '';
    $('pmf').textContent = p.title.toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, '_') + '.pbix';
    var tg = pm.querySelector('.pm-tags'); tg.innerHTML = ''; [p.tag].concat(p.tools || []).forEach(function (t) { if (t) tg.appendChild(el('span', '', t)); });
    var im = pm.querySelector('.pm-img'); im.innerHTML = '';
    if (p.img) { var i = el('img'); i.src = p.img; i.alt = p.title; im.appendChild(i); } else im.innerHTML = ICON.bars;
    var lk = pm.querySelector('.pm-link'); lk.style.display = p.link ? '' : 'none'; if (p.link) lk.href = p.link;
    cur = card; pm.hidden = false; if (LN) LN.stop(); root.style.overflow = 'hidden';
    if (fx) {
      var r = card.getBoundingClientRect(), W = Math.min(760, innerWidth * .92), H = Math.min(560, innerHeight * .84);
      G.set(pmc, { right: 'auto', bottom: 'auto', margin: 0, left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: 24 });
      card.style.visibility = 'hidden';
      G.fromTo(pmb, { opacity: 0 }, { opacity: 1, duration: .4 });
      G.to(pmc, { left: (innerWidth - W) / 2, top: (innerHeight - H) / 2, width: W, height: H, duration: .75, ease: 'expo.out' });
      G.fromTo(inner(), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .5, delay: .3, ease: 'power3.out' });
    }
    pmx.focus();
  }
  function closeP() {
    if (pm.hidden) return; if (LN) LN.start(); root.style.overflow = '';
    function done() { pm.hidden = true; cur.style.visibility = ''; cur.focus(); }
    if (!fx) return done();
    var r = cur.getBoundingClientRect();
    G.to(pmb, { opacity: 0, duration: .35 }); G.to(inner(), { opacity: 0, duration: .2 });
    G.to(pmc, { left: r.left, top: r.top, width: r.width, height: r.height, duration: .55, ease: 'expo.inOut', onComplete: done });
  }
  pmb.onclick = closeP; pmx.onclick = closeP;
  addEventListener('keydown', function (e) { if (e.key === 'Escape') closeP(); });
  function card(p) {
    var d = p || DEMO, c = el('div', p ? 'card' : 'card empty mono'); c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'Abrir ' + d.title);
    if (p) { c.appendChild(el('h3', '', p.title)); c.appendChild(el('span', 'mono', p.tag)); c.appendChild(el('p', '', p.desc || '')); } else c.textContent = 'refrescando datos, próximo proyecto';
    c.onclick = function () { openP(c, d); };
    c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openP(c, d); } };
    return c;
  }
  function draw(f, anim) {
    var g = $('grid'); g.innerHTML = '';
    S.projects.forEach(function (p) { var c = card(p); if (f !== S.filters[0] && p.tag !== f) c.classList.add('hide'); g.appendChild(c); });
    for (var i = S.projects.length; i < 3; i++) g.appendChild(card(null));
    if (anim && fx) G.from('#grid .card', { y: 40, opacity: 0, scale: .94, stagger: .07, duration: .5, ease: 'back.out(1.6)', clearProps: 'opacity' });
  }
  S.filters.forEach(function (f, i) {
    var b = el('button', 'k' + (i ? '' : ' on'), f);
    b.onclick = function () { all('#filters .k').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); draw(f, true); };
    $('filters').appendChild(b);
  }); draw(S.filters[0]);

  /* CONTACTO */
  S.contact.forEach(function (c) { var a = el('a', c.cls || '', c.label); a.href = c.href; $('links').appendChild(a); });

  $('compose').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('cpn').value.trim() || 'anónimo', t = $('cpt').value.trim(), o = $('cpo');
    if (!t) { o.textContent = 'Escribe tu mensaje primero.'; return; }
    var m = S.contact.filter(function (c) { return c.href.indexOf('mailto:') === 0; })[0];
    if (!m) { o.textContent = 'Agrega tu correo en js/data.js para poder enviar.'; return; }
    o.textContent = '(1 fila afectada) Abriendo tu correo...';
    setTimeout(function () { location.href = m.href + '?subject=' + encodeURIComponent('Mensaje desde tu portafolio') + '&body=' + encodeURIComponent(n + '\n\n' + t); }, 800);
  });

  /* DECORACIONES, fichas SQL e iconos de datos */
  var ICON = {
    db: '<svg width="64" height="72" viewBox="0 0 64 72" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><ellipse cx="32" cy="14" rx="26" ry="10" fill="currentColor"/><path d="M6 14v40c0 6 12 10 26 10s26-4 26-10V14M6 34c0 6 12 10 26 10s26-4 26-10"/></svg>',
    bars: '<svg width="72" height="64" viewBox="0 0 72 64" fill="currentColor" aria-hidden="true"><rect x="4" y="30" width="14" height="30" rx="4"/><rect x="24" y="10" width="14" height="50" rx="4"/><rect x="44" y="22" width="14" height="38" rx="4"/></svg>',
    donut: '<svg width="68" height="68" viewBox="0 0 68 68" fill="none" stroke-width="14" aria-hidden="true"><circle cx="34" cy="34" r="24" stroke="currentColor" opacity=".35"/><circle cx="34" cy="34" r="24" stroke="currentColor" stroke-dasharray="90 151" transform="rotate(-90 34 34)"/></svg>',
    table: '<svg width="72" height="60" viewBox="0 0 72 60" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><rect x="3" y="3" width="66" height="54" rx="8"/><path d="M3 20h66M26 20v37M48 20v37"/></svg>'
  };
  var SPOTS = [[3, 10], [86, 6], [91, 52], [2, 68], [46, 86], [70, 22], [20, 40]], decoEls = [];
  /* Lugares libres de cada seccion para que las decoraciones no tapen el texto */
  var SPOTS_BY = { inicio: [[60, 6], [67, 24], [58, 44], [68, 60], [60, 74], [70, 86]], 'sobre-mi': [[46, 6], [4, 86], [47, 88]], tecnologias: [[90, 4], [4, 94]],
    proyectos: [[66, 4], [84, 8], [92, 30], [4, 92]], contacto: [[46, 6], [88, 4], [92, 88]] };
  all('.sec').forEach(function (sec) {
    var list = (S.decor || {})[sec.id]; if (!list) return;
    var box = el('div', 'decos'); box.setAttribute('aria-hidden', 'true');
    list.forEach(function (it, i) {
      var d = el('div', 'deco'), inn = el('span', 'in'), SP = SPOTS_BY[sec.id] || SPOTS, sp = SP[i % SP.length];
      if (it.indexOf('svg:') === 0) inn.innerHTML = ICON[it.slice(4)] || ''; else { inn.className = 'in chip'; inn.textContent = it; }
      d.appendChild(inn); d.style.left = sp[0] + '%'; d.style.top = sp[1] + '%'; d.dataset.rot = (Math.random() * 24 - 12).toFixed(1);
      d.style.transform = 'rotate(' + d.dataset.rot + 'deg)'; box.appendChild(d); decoEls.push({ d: d, inn: inn, sec: sec, i: i });
    });
    sec.insertBefore(box, sec.firstChild);
  });
  var tr = $('trk'); (S.ticker || []).concat(S.ticker || []).forEach(function (t) { tr.appendChild(el('span', '', t)); });

  /* PUNTOS LATERALES */
  var secs = all('.sec'), dots = [];
  function go(y) { if (LN) LN.scrollTo(y); else scrollTo({ top: typeof y === 'number' ? y : y.offsetTop }); }
  secs.forEach(function (s) {
    var b = el('button'); b.setAttribute('aria-label', s.dataset.title); b.title = s.dataset.title;
    b.onclick = function () { go(s); }; $('dots').appendChild(b); dots.push(b);
  });
  $('up').onclick = function () { go(0); };
  function onScroll() {
    var max = root.scrollHeight - innerHeight; $('prog').style.height = (max > 0 ? scrollY / max * 100 : 0) + '%';
    var cur = 0; secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < innerHeight / 2) cur = i; });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var cl = $('clog'), rf = $('refresh');
  /* SIN ANIMACION, respaldo estatico */
  if (!fx) {
    secs.forEach(function (s) { s.style.background = tok(s.dataset.bg); }); $('bg').style.display = 'none';
    setLoaded(N, false); all('.row').forEach(function (r) { r.querySelector('em').textContent = 'cargado'; });
    rf.onclick = function () { cl.innerHTML = ''; S.refreshLog.forEach(function (t) { cl.appendChild(el('div', '', t)); }); cl.classList.add('show'); $('links').classList.add('show'); };
    return;
  }

  G.registerPlugin(ST); if (DR) G.registerPlugin(DR);
  if (window.Lenis) { LN = new Lenis(); LN.on('scroll', ST.update); G.ticker.add(function (t) { LN.raf(t * 1000); }); G.ticker.lagSmoothing(0); }

  function burst(x, y, n) {
    for (var i = 0; i < n; i++) {
      var d = el('i', 'trail', Math.random() < .5 ? '0' : '1'), a = Math.random() * 6.28, r = 60 + Math.random() * 180; document.body.appendChild(d);
      G.fromTo(d, { x: x, y: y, scale: 1, opacity: 1 }, { x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, scale: .4, opacity: 0, duration: .9 + Math.random() * .5, ease: 'power3.out', onComplete: (function (n2) { return function () { n2.remove(); }; })(d) });
    }
  }

  /* 1. INICIO, las letras caen y rebotan, saltan cuando el mouse pasa cerca, explotan en ceros y unos al hacer clic */
  var q = { i: 0 };
  G.to(q, { i: S.query.length, duration: 1, ease: 'none', onUpdate: function () { $('query').textContent = S.query.slice(0, Math.round(q.i)); } });
  G.from(letters, { y: -420, opacity: 0, stagger: .12, duration: 1.1, ease: 'bounce.out', delay: .2 });
  G.from('.photo', { clipPath: 'inset(100% 0 0 0)', duration: 1.2, ease: 'power3.out', delay: .3 });
  G.from('.role,.hint', { y: 24, opacity: 0, stagger: .15, duration: .7, delay: 1 });
  G.from('.hero .deco', { scale: 0, opacity: 0, stagger: .1, duration: .7, ease: 'back.out(2)', delay: 1.1 });
  G.to('#trk', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
  var qt = letters.map(function (s) { return G.quickTo(s, 'y', { duration: .9, ease: 'elastic.out(1,.35)' }); });
  var hero = document.querySelector('.hero'), lx = 0, ly = 0;
  hero.addEventListener('pointermove', function (e) {
    letters.forEach(function (s, i) {
      var r = s.getBoundingClientRect(), dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY, d = Math.hypot(dx, dy), f = d < 240 ? (240 - d) / 240 * 110 : 0;
      qt[i](-f);
    });
    G.to('.photo', { rotationY: (e.clientX / innerWidth - .5) * 18, rotationX: -(e.clientY / innerHeight - .5) * 12, transformPerspective: 900, duration: .6 });
    if (Math.hypot(e.clientX - lx, e.clientY - ly) > 24) {
      lx = e.clientX; ly = e.clientY; var t = el('i', 'trail'); document.body.appendChild(t);
      G.fromTo(t, { x: lx, y: ly, scale: 1, opacity: 1 }, { scale: .2, opacity: 0, duration: .7, onComplete: function () { t.remove(); } });
    }
  });
  hero.addEventListener('pointerleave', function () { qt.forEach(function (a) { a(0); }); G.to('.photo', { rotationX: 0, rotationY: 0, duration: .8 }); });
  letters.forEach(function (s) { s.onclick = function () { var r = s.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 16); G.fromTo(s, { rotation: 0 }, { rotation: 360, duration: .9, ease: 'back.out(2)' }); }; });
  G.to('#name', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.photo', { yPercent: -12, scale: .92, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  decoEls.forEach(function (o) {
    G.to(o.inn, { y: 'random(-16,16)', rotation: 'random(-8,8)', duration: 'random(2,4)', repeat: -1, yoyo: true, ease: 'sine.inOut' });
    if (o.sec.id === 'inicio' && DR) DR.create(o.d, { type: 'x,y', onRelease: function () { G.to(o.d, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1,.4)' }); } });
  });

  /* 2. ESCENA DE CARGA, primero va el pin, los demas triggers se crean despues para que midan bien */
  var rows = all('.row'), fills = all('.fill'), pks = all('.pk'), bars = all('.bar u'), STEP = 1.2;
  G.set(fills, { scaleX: 0 }); G.set(bars, { scaleY: 0 });
  var tl = G.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#tecnologias', start: 'top top', end: '+=3400', pin: true, scrub: .6,
    onUpdate: function () { var t = tl.time(), n = Math.max(0, Math.min(N, Math.floor((t - 1) / STEP + .05))); setLoaded(n, t > 1 && n < N); } } });
  tl.from(rows, { x: -80, opacity: 0, stagger: .12, duration: .6, ease: 'power2.out' }, 0)
    .from('.bi', { x: 80, opacity: 0, duration: .8, ease: 'power2.out' }, 0);
  S.skills.forEach(function (k, i) {
    var at = 1 + i * STEP;
    tl.to(fills[i], { scaleX: 1, duration: .8 }, at)
      .fromTo(pks[i], { left: '0%', opacity: 1, scale: 1 }, { left: '100%', duration: .8, ease: 'power1.in' }, at + .1)
      .to(pks[i], { opacity: 0, scale: 2, duration: .1 }, at + .9)
      .to(bars[i], { scaleY: 1, duration: .5, ease: 'back.out(2)' }, at + .85);
  });
  var end = 1 + N * STEP;
  tl.to('.src,.pipe', { flexBasis: '0%', paddingTop: 0, paddingBottom: 0, paddingLeft: 0, paddingRight: 0, borderWidth: 0, opacity: 0, duration: 1.2, ease: 'power2.inOut' }, end)
    .to('.stage', { columnGap: 0, duration: 1.2, ease: 'power2.inOut' }, end)
    .to('#etl', { opacity: 0, duration: .5 }, end)
    .to('.bi', { scale: 1.04, duration: .8, ease: 'power2.out' }, end + 1.2)
    .to({}, { duration: .6 });

  /* 3. FONDO que se forma con el scroll, creado DESPUES del pin */
  G.set('#bg', { backgroundColor: tok(secs[0].dataset.bg) });
  secs.forEach(function (s, i) {
    if (!i) return;
    G.fromTo('#bg', { backgroundColor: tok(secs[i - 1].dataset.bg) }, { backgroundColor: tok(s.dataset.bg), ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: s, start: 'top 90%', end: 'top 35%', scrub: true } });
  });
  var m = { x: innerWidth / 2, y: innerHeight / 3 };
  addEventListener('pointermove', function (e) {
    G.to(m, { x: e.clientX, y: e.clientY, duration: .9, overwrite: true, onUpdate: function () { root.style.setProperty('--mx', m.x + 'px'); root.style.setProperty('--my', m.y + 'px'); } });
  });

  /* 4. Titulos, tarjetas y decoraciones con parallax */
  secs.forEach(function (s) {
    var t = s.querySelectorAll('[data-reveal]');
    if (t.length) G.from(t, { y: 60, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out', clearProps: 'opacity', scrollTrigger: { trigger: s, start: 'top 55%', once: true } });
  });
  decoEls.forEach(function (o) {
    if (o.sec.id === 'inicio' || o.sec.id === 'tecnologias') return;
    G.fromTo(o.d, { y: 120 + o.i * 30 }, { y: -120 - o.i * 30, ease: 'none', scrollTrigger: { trigger: o.sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  G.from('#grid .card', { y: 80, opacity: 0, scale: .92, stagger: .1, duration: .7, ease: 'back.out(1.5)', clearProps: 'opacity', scrollTrigger: { trigger: '#grid', start: 'top 85%', once: true } });
  var grid = $('grid');
  grid.addEventListener('pointermove', function (e) {
    var c = e.target.closest('.card'); if (!c) return; var r = c.getBoundingClientRect();
    G.to(c, { rotationY: ((e.clientX - r.left) / r.width - .5) * 14, rotationX: -((e.clientY - r.top) / r.height - .5) * 14, transformPerspective: 700, duration: .4 });
  });
  grid.addEventListener('pointerout', function (e) { var c = e.target.closest('.card'); if (c) G.to(c, { rotationX: 0, rotationY: 0, duration: .5 }); });

  /* 5. CONTACTO, boton magnetico, explosion de bits y consola de confirmacion */
  var svg = rf.querySelector('svg');
  rf.addEventListener('pointermove', function (e) { var r = rf.getBoundingClientRect(); G.to(rf, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .25, duration: .3 }); });
  rf.addEventListener('pointerleave', function () { G.to(rf, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); });
  rf.onclick = function () {
    var r = rf.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 24);
    G.to(svg, { rotation: '+=360', duration: .8, ease: 'power2.inOut' });
    cl.innerHTML = ''; cl.classList.add('show'); $('links').classList.remove('show'); G.set('#links a', { opacity: 0 });
    S.refreshLog.forEach(function (t, i) { G.delayedCall(.4 + i * .55, function () { cl.appendChild(el('div', '', t)); }); });
    G.delayedCall(.4 + S.refreshLog.length * .55, function () {
      $('links').classList.add('show');
      G.fromTo('#links a', { y: 30, opacity: 0, scale: .8 }, { y: 0, opacity: 1, scale: 1, stagger: .1, duration: .6, ease: 'back.out(2)' });
    });
  };
  addEventListener('load', function () { ST.refresh(); });
  ST.refresh();
})();
