/* =====================================================================
   HACEMOS LA LEY — Portada del universo y espacios autónomos
   Cada espacio: render(st, param) → HTML · bind(root, st, rerender, param)
   ===================================================================== */
(function () {
  const U = HLL.U;
  const D = HLL.DATA;
  const { esc, nl2p, ICONS, badgeOf, toast, download, confirmBox } = HLL.ui;

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */
  const school = (id) => U.schools.find((s) => s.id === id) || (id === 'equipo' ? { name: 'Equipo de Hacemos la ley', city: '' } : { name: id, city: '' });
  const KIND = { ficcion: 'Ficción', experiencia: 'Experiencias', debate: 'Debate' };
  const spaceOf = (id) => U.spaces.find((s) => s.id === id);
  const fmtDate = (iso) => new Date(iso + (iso.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* Aportes locales (no se publican) */
  const CKEY = 'hll-aportes-v1';
  const contrib = {
    all() { try { return JSON.parse(localStorage.getItem(CKEY) || '{}'); } catch (e) { return {}; } },
    list(space) { return this.all()[space] || []; },
    save(all) { try { localStorage.setItem(CKEY, JSON.stringify(all)); return true; } catch (e) { return false; } },
    add(space, item) { const a = this.all(); a[space] = (a[space] || []).concat([Object.assign({ id: 'loc-' + Date.now(), date: new Date().toISOString() }, item)]); return this.save(a); },
    update(space, id, patch) { const a = this.all(); a[space] = (a[space] || []).map((x) => x.id === id ? Object.assign(x, patch) : x); return this.save(a); },
    remove(space, id) { const a = this.all(); a[space] = (a[space] || []).filter((x) => x.id !== id); return this.save(a); }
  };
  HLL.contrib = contrib;

  /* Traspaso de contenido entre espacios ("convertir en…", "continuar") */
  function handoff(space, fields) {
    try { sessionStorage.setItem('hll-prefill', JSON.stringify({ space, fields })); } catch (e) { /* sin almacenamiento */ }
    location.hash = '#/' + spaceOf(space).route + '?form';
  }
  function takePrefill(space) {
    try {
      const p = JSON.parse(sessionStorage.getItem('hll-prefill') || 'null');
      if (p && p.space === space) { sessionStorage.removeItem('hll-prefill'); return p.fields; }
    } catch (e) { /* nada */ }
    return null;
  }

  /* Encabezado de espacio */
  /* Banners ilustrados por espacio (el título va dentro de la imagen) */
  const BANNERS = {
    diario: { file: 'banner-diario', alt: 'Ilustración: dos estudiantes trabajan en una redacción escolar, una marca un diario impreso con lápiz rojo y la otra escribe en una computadora; por la ventana se ve el Congreso. A la derecha, el título «La letra chica».' },
    plaza: { file: 'banner-plaza', alt: 'Ilustración: estudiantes conversan en una plaza bajo un jacarandá florecido; una de ellas pega una nota en una cartelera. A la derecha, el título «La Plaza».' },
    podcast: { file: 'banner-podcast', alt: 'Ilustración: una estudiante y un estudiante graban un podcast con micrófonos y una consola, frente a un póster del Congreso. A la derecha, el título «Voces que hacen la ley».' }
  };
  function spaceHead(id, lead) {
    const s = spaceOf(id);
    const bn = BANNERS[id];
    if (bn) {
      return '<header class="space-head with-banner"><img class="banner-img space-banner" src="assets/images/' + bn.file + '.jpg" srcset="assets/images/' + bn.file + '-1000.jpg 1000w, assets/images/' + bn.file + '.jpg 2000w" sizes="(max-width: 1000px) 100vw, 1240px" width="2000" height="714" alt="' + esc(bn.alt) + '">' +
        '<p class="kicker">Espacio · ' + esc(s.dim) + '</p><h1 tabindex="-1" class="sr">' + esc(s.name) + '</h1><p class="lead">' + (lead || esc(s.desc)) + '</p></header>';
    }
    return '<header class="space-head"><span class="space-icon" aria-hidden="true">' + ICONS[s.icon] + '</span><div>' +
      '<p class="kicker">Espacio · ' + esc(s.dim) + '</p><h1 tabindex="-1">' + esc(s.name) + '</h1>' +
      '<p class="lead">' + (lead || esc(s.desc)) + '</p></div></header>';
  }
  function demoNote(text) {
    return '<p class="note demo-note"><span class="badge demo">Demostrativo</span> ' + (text || ('Las escuelas, cursos y producciones de este espacio son ejemplos inventados para mostrar cómo funcionaría.' + (remoteOn() ? ' Los aportes que envíes llegan al equipo docente y se publican solo si los aprueba.' : ' Lo que cargues se guarda solo en este navegador.'))) + '</p>';
  }
  function relatedLinks(list) {
    if (!list || !list.length) return '';
    return '<p class="related"><span>Relacionado:</span> ' + list.map((r) => '<a href="' + r.href + '">' + esc(r.label) + ' →</a>').join(' ') + '</p>';
  }
  function otherSpaces(current) {
    return '<nav class="otherspaces" aria-label="Otros espacios"><h2>Seguí explorando</h2><ul>' + U.spaces.filter((s) => s.id !== current).map((s) =>
      '<li><a href="#/' + s.route + '"><span aria-hidden="true">' + ICONS[s.icon] + '</span>' + esc(s.name) + '</a></li>').join('') + '</ul></nav>';
  }

  /* Filtros genéricos */
  const filterState = {};
  function fstate(space) { return filterState[space] || (filterState[space] = {}); }
  function filterBar(space, defs) {
    const f = fstate(space);
    return '<form class="filterbar" data-filters="' + space + '" role="search" aria-label="Filtros">' + defs.map((d) => {
      if (d.type === 'search') return '<div class="fb-field fb-search"><label for="f-' + space + '-q">Buscar</label><input type="search" id="f-' + space + '-q" data-f="q" value="' + esc(f.q || '') + '" placeholder="' + esc(d.placeholder || 'Palabras clave') + '"></div>';
      return '<div class="fb-field"><label for="f-' + space + '-' + d.key + '">' + esc(d.label) + '</label><select id="f-' + space + '-' + d.key + '" data-f="' + d.key + '"><option value="">Todos</option>' +
        d.options.map((o) => { const v = Array.isArray(o) ? o[0] : o; const l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(f[d.key] || '') === String(v) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select></div>';
    }).join('') + '<button type="button" class="btn ghost sm" data-clear="' + space + '">Limpiar</button></form>';
  }
  function bindFilters(root, space, rerender) {
    const form = root.querySelector('[data-filters="' + space + '"]');
    if (!form) return;
    const f = fstate(space);
    form.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => { f[s.dataset.f] = s.value; rerender(); }));
    const q = form.querySelector('input[type="search"]');
    if (q) {
      let t;
      q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { f.q = q.value; rerender(); const n = document.getElementById(q.id); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 250); });
    }
    form.querySelector('[data-clear]').addEventListener('click', () => { filterState[space] = {}; rerender(); });
  }
  function match(item, f, map) {
    return Object.keys(f).every((k) => {
      if (!f[k]) return true;
      if (k === 'q') return norm(map.q(item)).includes(norm(f.q));
      const v = map[k] ? map[k](item) : item[k];
      return Array.isArray(v) ? v.map(String).includes(String(f[k])) : String(v) === String(f[k]);
    });
  }
  const schoolOpts = () => U.schools.map((s) => [s.id, s.name]);
  const cityOf = (it) => school(it.school).city;
  function countLine(n, total) { return '<p class="count" role="status">' + n + ' de ' + total + ' resultados</p>'; }

  /* Formularios genéricos con guardado local */
  function field(space, d, val) {
    const id = 'fm-' + space + '-' + d.id;
    const req = d.min ? ' data-min="' + d.min + '"' : '';
    let input;
    if (d.type === 'textarea') input = '<textarea id="' + id + '" name="' + d.id + '" rows="' + (d.rows || 3) + '"' + req + '>' + esc(val || '') + '</textarea>';
    else if (d.type === 'select') input = '<select id="' + id + '" name="' + d.id + '">' + d.options.map((o) => { const v = Array.isArray(o) ? o[0] : o; const l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (val === v ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select>';
    else input = '<input type="text" id="' + id + '" name="' + d.id + '" maxlength="' + (d.max || 140) + '" value="' + esc(val || '') + '"' + req + '>';
    return '<div class="field' + (d.half ? ' half' : '') + '"><label for="' + id + '">' + esc(d.label) + (d.min ? '' : ' <span class="opt-l">(opcional)</span>') + '</label>' + (d.hint ? '<p class="hint">' + esc(d.hint) + '</p>' : '') + input + '</div>';
  }
  const R = () => HLL.remote;
  const remoteOn = () => !!(HLL.remote && HLL.remote.enabled);
  function formBlock(space, cfg) {
    const pre = takePrefill(space) || {};
    const intro = remoteOn()
      ? 'Al enviar, tu aporte llega a una planilla que administra el equipo docente. Solo se publica en el sitio si un docente lo aprueba. También queda una copia en este navegador.'
      : (cfg.intro || 'Tu aporte se guarda en este navegador con estado «pendiente de revisión docente». No se publica ni se comparte: podés exportarlo y entregarlo.');
    return '<section class="formblock" id="form-' + space + '" aria-labelledby="form-' + space + '-t"><h2 id="form-' + space + '-t">' + esc(cfg.title) + '</h2>' +
      '<p class="small">' + esc(intro) + '</p>' +
      (Object.keys(pre).length ? '<p class="note">Completamos algunos campos a partir del contenido que elegiste. Revisalos antes de ' + (remoteOn() ? 'enviar' : 'guardar') + '.</p>' : '') +
      '<form data-form="' + space + '" novalidate><div class="fields">' + cfg.fields.map((d) => field(space, d, pre[d.id])).join('') + '</div>' +
      '<div class="hp" aria-hidden="true"><label for="hp-' + space + '">No completar</label><input type="text" id="hp-' + space + '" name="hp" tabindex="-1" autocomplete="off"></div>' +
      '<p class="small muted">No incluyas nombres completos, datos de contacto ni relatos personales de situaciones de acoso.</p>' +
      '<div class="errors" role="alert" tabindex="-1"></div><button type="submit" class="btn primary">' + esc(remoteOn() ? 'Enviar a revisión docente' : (cfg.submit || 'Guardar aporte')) + '</button></form>' +
      myList(space, cfg) + '</section>';
  }
  function myList(space, cfg) {
    const published = new Set(comm(space).map((c) => c.id));
    const list = contrib.list(space).map((x) => published.has(x.remoteId) ? Object.assign({}, x, { status: 'Aprobado y publicado' }) : x);
    if (!list.length) return '<p class="empty">Todavía no ' + (remoteOn() ? 'enviaste' : 'guardaste') + ' aportes en este espacio.</p>';
    return '<h3>Tus aportes (' + list.length + ')</h3><ul class="mylist">' + list.map((x) =>
      '<li><div><span class="status-chip' + (x.failed ? ' fail' : x.remoteId ? ' sent' : '') + '">' + esc(x.status || 'Pendiente de revisión docente') + '</span> <strong>' + esc(x[cfg.titleField || 'title'] || 'Sin título') + '</strong><br><span class="small muted">' + new Date(x.date).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' }) + (x.remoteId ? ' · enviado a la planilla docente' : ' · guardado solo en este navegador') + '</span></div>' +
      '<div class="row wrap">' + (x.failed && remoteOn() ? '<button type="button" class="btn secondary sm" data-cretry="' + x.id + '">Reintentar envío</button>' : '') + (cfg.extraAction && !remoteOn() ? cfg.extraAction(x) : '') + '<button type="button" class="linkbtn" data-cdel="' + x.id + '">Quitar de esta lista</button></div></li>').join('') + '</ul>' +
      '<div class="row wrap"><button type="button" class="btn secondary sm" data-cexp="txt">Exportar (.txt)</button><button type="button" class="btn ghost sm" data-cexp="json">Exportar (.json)</button></div>';
  }
  /* Envía a la planilla si está configurada; devuelve los datos de estado */
  async function deliver(space, fields, localStatus) {
    if (!remoteOn()) return { status: localStatus };
    try {
      const res = await R().send(space, fields);
      return { status: 'Enviado · pendiente de revisión docente', remoteId: res.id || 'ok', failed: false };
    } catch (err) {
      return { status: 'No se pudo enviar · guardado solo aquí', failed: true };
    }
  }
  function bindForm(root, space, cfg, rerender) {
    const form = root.querySelector('[data-form="' + space + '"]');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.elements.hp && form.elements.hp.value) return; // robot
      const data = {}; const errs = [];
      cfg.fields.forEach((d) => {
        const v = (form.elements[d.id].value || '').trim(); data[d.id] = v;
        if (d.min && v.length < d.min) errs.push(d.label + ': mínimo ' + d.min + ' caracteres.');
      });
      const box = form.querySelector('.errors');
      if (errs.length) { box.innerHTML = '<ul>' + errs.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>'; box.focus(); return; }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; const label = btn.textContent; btn.textContent = remoteOn() ? 'Enviando…' : 'Guardando…';
      const st = await deliver(space, Object.assign({}, data), cfg.initialStatus || 'Pendiente de revisión docente');
      btn.disabled = false; btn.textContent = label;
      if (!contrib.add(space, Object.assign(data, st)) && !st.remoteId) { toast('El navegador no permite guardar datos locales.', 'warn'); return; }
      if (!remoteOn()) toast('Guardado en este navegador. No se publicó.', 'ok');
      else if (st.failed) toast('No se pudo enviar. Quedó guardado aquí: podés reintentar.', 'warn');
      else toast('Enviado. Se publicará cuando un docente lo apruebe.', 'ok');
      rerender();
      const f = document.getElementById('form-' + space); if (f) f.scrollIntoView({ block: 'start' });
    });
    root.querySelectorAll('[data-cdel]').forEach((b) => b.addEventListener('click', () => confirmBox('¿Quitar el aporte de esta lista?', remoteOn() ? 'Se borra la copia de este navegador. Si ya fue enviado, sigue en la planilla docente.' : 'Se borrará de este navegador.', 'Quitar', () => { contrib.remove(space, b.dataset.cdel); rerender(); })));
    root.querySelectorAll('[data-cretry]').forEach((b) => b.addEventListener('click', async () => {
      const x = contrib.list(space).find((i) => i.id === b.dataset.cretry); if (!x) return;
      b.disabled = true; b.textContent = 'Enviando…';
      const fields = {}; cfg.fields.forEach((d) => { fields[d.id] = x[d.id] || ''; });
      const st = await deliver(space, fields, x.status);
      contrib.update(space, x.id, st); rerender();
      toast(st.failed ? 'Sigue sin poder enviarse. Probá más tarde.' : 'Enviado a revisión docente.', st.failed ? 'warn' : 'ok');
    }));
    root.querySelectorAll('[data-cexp]').forEach((b) => b.addEventListener('click', () => exportContrib(space, cfg, b.dataset.cexp)));
    if (cfg.bindExtra) cfg.bindExtra(root, rerender);
  }

  /* Aportes aprobados por docentes (desde la planilla) */
  const comm = (space) => (remoteOn() && R().loaded && !R().error) ? R().approved(space) : [];
  const yearOf = (x) => new Date(x.date).getFullYear() || new Date().getFullYear();
  const commBadge = '<span class="badge comm" title="Enviado por la comunidad y aprobado por docentes">Comunidad · aprobado</span>';
  function commStatus() {
    if (!remoteOn()) return '';
    if (!R().loaded) return '<p class="small muted" role="status">Cargando aportes de la comunidad…</p>';
    if (R().error) return '<p class="note small">' + esc(R().error) + ' Se muestran solo los contenidos de demostración.</p>';
    return '';
  }
  function communityBlock(space, title, renderItem) {
    if (!remoteOn()) return '';
    const list = comm(space);
    const inner = !R().loaded || R().error ? commStatus()
      : list.length ? '<div class="artgrid">' + list.map(renderItem).join('') + '</div>' : '<p class="empty">Todavía no hay aportes aprobados en este espacio.</p>';
    return '<section class="community" aria-labelledby="cm-' + space + '"><h2 class="sectitle" id="cm-' + space + '">' + esc(title) + '</h2><p class="small">Enviados por estudiantes y docentes, y aprobados por el equipo docente.</p>' + inner + '</section>';
  }
  function exportContrib(space, cfg, kind) {
    const list = contrib.list(space);
    const name = 'hacemos-la-ley-' + space;
    if (kind === 'json') return download(name + '.json', JSON.stringify(list, null, 2), 'application/json');
    const txt = 'HACEMOS LA LEY — ' + spaceOf(space).name + '\nAportes para revisión docente (no publicados)\n\n' + list.map((x, i) =>
      (i + 1) + '. ' + cfg.fields.map((d) => d.label + ': ' + (x[d.id] || '—')).join('\n') + '\nEstado: ' + x.status + '\nFecha: ' + new Date(x.date).toLocaleString('es-AR')).join('\n\n----------\n\n');
    download(name + '.txt', txt);
  }
  /* Abre el formulario si la ruta lo pide (#/espacio?form) */
  function focusFormIfAsked(root, space) {
    if (/\?form$/.test(location.hash)) {
      const f = root.querySelector('#form-' + space);
      if (f) { f.scrollIntoView({ block: 'start' }); const first = f.querySelector('input, textarea, select'); if (first) first.focus({ preventScroll: true }); }
    }
  }

  /* ================================================================ */
  /* PORTADA DEL UNIVERSO                                              */
  /* ================================================================ */
  const inicio = {
    render(st) {
      const cv = spaceOf('congreso');
      const cont = st.started && st.maxStep > 0;
      const cards = U.spaces.filter((s) => s.id !== 'congreso').map((s, i) =>
        '<li><a class="spacecard" href="#/' + s.route + '"><span class="sc-num">0' + (i + 1) + '</span><span class="sc-icon" aria-hidden="true">' + ICONS[s.icon] + '</span>' +
        '<span class="sc-name">' + esc(s.name) + '</span><span class="sc-desc">' + esc(s.desc) + '</span><span class="sc-dim">' + esc(s.dim) + '</span></a></li>').join('');
      return '<section class="screen home">' +
        '<div class="home-banner">' + '<img class="banner-img" src="assets/images/banner-portada.jpg" srcset="assets/images/banner-portada-1000.jpg 1000w, assets/images/banner-portada.jpg 2000w" sizes="(max-width: 1000px) 100vw, 1240px" width="2000" height="714" alt="Ilustración: un grupo de estudiantes secundarios conversa frente al Congreso de la Nación; una de ellas sostiene un cartel que dice «#NoAlAcosoDigital». A la derecha, el título «Hacemos la ley» y la frase «Una idea puede cambiar las reglas».">' +
          '<h1 tabindex="-1" class="sr">Hacemos la ley · Una idea puede cambiar las reglas</h1>' +
          '<p class="home-intro">Un universo construido por estudiantes y docentes que crece con cada generación.</p></div>' +

        '<article class="featured" aria-labelledby="cv-t"><a class="featured-img" href="#/bienvenida" tabindex="-1" aria-hidden="true"><img src="assets/images/banner-congreso-1000.jpg" width="1000" height="357" alt=""></a><div>' +
          '<p class="kicker">Experiencia central</p><h2 id="cv-t">' + esc(cv.name) + '</h2><p>' + esc(cv.desc) + ' Ocho pantallas, cinco roles y un expediente que registra tus decisiones.</p>' +
          '<a class="btn cta" href="#/' + (cont ? D.steps[Math.min(st.maxStep, 7)].id : 'bienvenida') + '">' + (cont ? 'Continuar mi partida' : 'Elegí tu rol y viví la experiencia legislativa') + ' <span aria-hidden="true">→</span></a></div></article>' +

        '<h2 class="sectitle">Espacios del universo</h2><p class="small">Se recorren en cualquier orden. Ninguno es obligatorio para jugar el Congreso Virtual.</p>' +
        '<ul class="spacegrid">' + cards + '</ul>' +

        '<section class="calls" aria-labelledby="calls-t"><h2 id="calls-t" class="sectitle">Convocatorias abiertas</h2>' + demoNote('Convocatorias de ejemplo entre escuelas inventadas.') +
          '<ul class="callgrid">' + U.calls.map((c) => '<li class="callcard"><span class="ptag">' + esc(spaceOf(c.space).name) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p>' +
            '<p class="small muted">Hasta: ' + esc(c.until) + ' · ' + c.schools.map((s) => esc(school(s).name)).join(', ') + '</p><a href="#/' + spaceOf(c.space).route + '">Ir al espacio →</a></li>').join('') + '</ul></section>' +

        '<section class="trajectory" aria-labelledby="tr-t"><h2 id="tr-t" class="sectitle">Una trayectoria de 4.º a 6.º año</h2><p class="small">Es una trayectoria sugerida, no una división rígida: cualquier estudiante puede producir desde 4.º.</p><ol class="trgrid">' +
          U.trajectory.map((t) => '<li><span class="tr-curso">' + esc(t.curso) + '</span><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p></li>').join('') + '</ol></section>' +

        '<section class="legend" aria-labelledby="lg-t"><h2 id="lg-t" class="sectitle">Cómo leer los contenidos</h2><ul>' +
          '<li>' + badgeOf('fic') + ' Parte del universo narrativo: personajes, casos y hechos inventados.</li>' +
          '<li>' + badgeOf('real') + ' Normas e información institucional real, resumida. Verificá siempre el texto oficial.</li>' +
          '<li>' + badgeOf('demo') + ' Ejemplos inventados que muestran cómo funcionaría un espacio con escuelas reales.</li></ul>' +
          '<p class="small">' + (remoteOn() ? 'Los aportes se envían a una planilla que administra el equipo docente y se publican solo si un docente los aprueba. Usuarios, registro institucional y archivo permanente quedan para una etapa siguiente. ' : 'En esta maqueta, todo lo que cargás se guarda solo en tu navegador. Publicar producciones, moderar y compartir entre escuelas queda para una segunda etapa. ') + '<button type="button" class="linkbtn" data-action="como">Ver qué es local y qué es futuro</button></p></section>' +
        '</section>';
    },
    bind() {}
  };

  /* ================================================================ */
  /* 01 · PODCAST                                                      */
  /* ================================================================ */
  function episodeFull(ep) {
    if (ep.fromDossier) {
      const src = D.sources.find((s) => s.id === ep.id);
      return Object.assign({}, src, ep, { title: src.title.replace(/^Voces que hacen la ley · /, ''), transcript: src.transcript, audio: src.audio });
    }
    return ep;
  }
  const podcastForm = {
    title: 'Proponé un episodio', titleField: 'title', submit: 'Guardar propuesta',
    fields: [
      { id: 'title', label: 'Título del episodio', min: 5 },
      { id: 'kind', label: 'Tipo', type: 'select', options: [['ficcion', 'Ficción del universo'], ['experiencia', 'Experiencia real de aula']] },
      { id: 'school', label: 'Escuela', type: 'select', options: schoolOpts(), half: true },
      { id: 'curso', label: 'Curso', half: true, max: 20 },
      { id: 'desc', label: 'Descripción', type: 'textarea', min: 40 },
      { id: 'script', label: 'Guion breve o preguntas', type: 'textarea', rows: 5, min: 60, hint: 'Si hay voces de estudiantes, en la implementación real hará falta autorización para el uso de la voz.' }
    ]
  };
  const podcast = {
    render(st, param) {
      const f = fstate('podcast');
      let html = spaceHead('podcast', 'Puerta de entrada sonora al universo. Cada temporada la coordina un 6.º año, con aportes de 4.º y 5.º, y queda disponible para las generaciones siguientes.') +
        demoNote('El universo de los episodios es ficticio; las escuelas y cursos que los firman son ejemplos. Los audios usan una voz sintética de demostración y siempre tienen su transcripción.') +
        filterBar('podcast', [{ key: 'school', label: 'Escuela', options: schoolOpts() }, { key: 'year', label: 'Año', options: U.years }, { key: 'kind', label: 'Tipo', options: [['ficcion', 'Ficción'], ['debate', 'Debate'], ['experiencia', 'Experiencias']] }]);
      U.podcast.forEach((season) => {
        const eps = season.episodes.map(episodeFull);
        const shown = eps.filter((e) => match(e, f, {}));
        html += '<section class="season" aria-labelledby="s' + season.season + '"><header class="season-head"><h2 id="s' + season.season + '">' + esc(season.title) + '</h2><p class="small">' + season.year + ' · ' + (season.coordCurso ? 'Coordina: ' + esc(season.coordCurso) + ', ' : 'Producción: ') + esc(school(season.coord).name) + '</p></header>' +
          countLine(shown.length, eps.length) + '<ol class="episodes">' + shown.map((ep) => {
            const open = param === ep.id;
            return '<li class="episode' + (open ? ' open' : '') + '" id="ep-' + ep.id + '"><div class="ep-num">' + ep.n + '</div><div class="ep-body">' +
              '<p class="ep-meta"><span class="ptag">' + KIND[ep.kind] + '</span> ' + badgeOf(ep.kind === 'experiencia' ? 'demo' : 'fic') + ' ' + esc(school(ep.school).name) + ' · ' + esc(ep.curso) + ' · ' + ep.year + (ep.duration ? ' · ' + ep.duration + ' min' : '') + '</p>' +
              '<h3>' + esc(ep.title) + '</h3><p>' + esc(ep.desc) + '</p>' +
              (ep.audio ? '<audio controls preload="none" src="' + esc(ep.audio) + '" aria-label="Escuchar: ' + esc(ep.title) + '"></audio><p class="small muted">' + (ep.ai ? 'Voces generadas con inteligencia artificial. Transcripción automática revisada: los fragmentos poco claros se marcan con […].' : 'Audio de demostración con voz sintética.') + '</p>' : '<p class="audio-note">🎧 Audio en producción: por ahora, leé la transcripción.</p>') +
              '<details' + (open || !ep.audio ? ' open' : '') + '><summary>Transcripción</summary><dl class="transcript">' + ep.transcript.map((l) => '<dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd>').join('') + '</dl></details>' +
              relatedLinks(ep.related) + '</div></li>';
          }).join('') + '</ol></section>';
      });
      html += communityBlock('podcast', 'Propuestas de episodios de la comunidad', (x) => {
        const f = x.fields;
        return '<article class="artcard"><p class="ep-meta"><span class="ptag">' + (f.kind === 'experiencia' ? 'Experiencias' : 'Ficción') + '</span> ' + commBadge + '</p><h3>' + esc(f.title) + '</h3><p>' + esc(f.desc) + '</p>' +
          '<details><summary>Guion o preguntas</summary>' + nl2p(f.script) + '</details><p class="small muted">' + esc(f.curso || '') + ' · ' + esc(school(f.school).name) + ' · ' + yearOf(x) + ' · propuesta, todavía sin audio</p></article>';
      });
      html += formBlock('podcast', podcastForm) + otherSpaces('podcast');
      return '<section class="screen space">' + html + '</section>';
    },
    bind(root, st, rerender, param) {
      bindFilters(root, 'podcast', rerender); bindForm(root, 'podcast', podcastForm, rerender); focusFormIfAsked(root, 'podcast');
      if (param) { const el = root.querySelector('#ep-' + CSS.escape(param)); if (el) el.scrollIntoView({ block: 'start' }); }
    }
  };

  /* ================================================================ */
  /* 02 · DIARIO — La letra chica                                      */
  /* ================================================================ */
  const diarioForm = {
    title: 'Enviá un artículo', submit: 'Guardar artículo',
    fields: [
      { id: 'section', label: 'Sección', type: 'select', options: [['ficcion', 'Ficción del universo'], ['experiencia', 'Experiencias reales']] },
      { id: 'topic', label: 'Tema', type: 'select', options: U.topics },
      { id: 'title', label: 'Titular', min: 10 },
      { id: 'school', label: 'Escuela', type: 'select', options: schoolOpts(), half: true },
      { id: 'curso', label: 'Curso o equipo de redacción', half: true, max: 40 },
      { id: 'lead', label: 'Bajada', type: 'textarea', rows: 2, min: 30 },
      { id: 'body', label: 'Texto', type: 'textarea', rows: 7, min: 150 },
      { id: 'sources', label: 'Fuentes consultadas', type: 'textarea', rows: 2, hint: 'En la sección de experiencias reales, indicá fuentes verificables.' }
    ]
  };
  const allArticles = () => U.articles.concat(comm('diario').map((x) => ({
    id: 'c-' + x.id, community: true, section: x.fields.section === 'experiencia' ? 'experiencia' : 'ficcion', title: x.fields.title, lead: x.fields.lead,
    body: x.fields.body + (x.fields.sources ? '\n\nFuentes: ' + x.fields.sources : ''), school: x.fields.school, curso: x.fields.curso || 'Redacción', year: yearOf(x), topic: x.fields.topic, related: [] })));
  const sectionLabel = (s) => s === 'ficcion' ? 'Ficción' : 'Experiencias reales';
  function articleCard(a, big) {
    return '<article class="artcard' + (big ? ' big' : '') + ' sec-' + a.section + '"><p class="ep-meta"><span class="ptag">' + sectionLabel(a.section) + '</span> ' + (a.community ? commBadge : badgeOf(a.section === 'ficcion' ? 'fic' : 'demo')) + '</p>' +
      '<h3><a href="#/diario/' + a.id + '">' + esc(a.title) + '</a></h3><p>' + esc(a.lead) + '</p><p class="small muted">' + esc(a.curso) + ' · ' + esc(school(a.school).name) + ' · ' + a.year + ' · ' + esc(a.topic) + '</p></article>';
  }
  const diario = {
    render(st, param) {
      const art = param && allArticles().find((a) => a.id === param);
      if (art) {
        return '<section class="screen space"><p><a href="#/diario">← Volver a La letra chica</a></p><article class="article paper">' +
          '<p class="ep-meta"><span class="ptag">' + sectionLabel(art.section) + '</span> ' + (art.community ? commBadge : badgeOf(art.section === 'ficcion' ? 'fic' : 'demo')) + '</p>' +
          '<h1 tabindex="-1" class="art-title">' + esc(art.title) + '</h1><p class="lead">' + esc(art.lead) + '</p>' +
          '<dl class="artmeta"><div><dt>Redacción</dt><dd>' + esc(art.curso) + '</dd></div><div><dt>Escuela</dt><dd>' + esc(school(art.school).name) + '</dd></div><div><dt>Año</dt><dd>' + art.year + '</dd></div><div><dt>Tema</dt><dd>' + esc(art.topic) + '</dd></div></dl>' +
          nl2p(art.body) + relatedLinks(art.related) + '</article>' + otherSpaces('diario') + '</section>';
      }
      const f = fstate('diario');
      const every = allArticles();
      const list = every.filter((a) => match(a, f, { q: (a) => a.title + ' ' + a.lead + ' ' + a.body }));
      const filtering = Object.values(f).some(Boolean);
      const featured = U.articles.filter((a) => a.featured);
      return '<section class="screen space">' + spaceHead('diario', 'Medio producido por estudiantes con dos secciones bien diferenciadas: <strong>ficción</strong> (sucesos nuevos del universo narrativo) y <strong>experiencias reales</strong> (debates, visitas, entrevistas y proyectos escolares).') +
        demoNote('Las notas de «experiencias reales» de esta maqueta son ejemplos: muestran cómo se publicarían. Las de ficción forman parte del universo.') +
        (filtering ? '' : '<section class="frontpage" aria-label="Portada editorial"><h2 class="sectitle">Portada</h2><div class="frontgrid">' + featured.map((a) => articleCard(a, true)).join('') + '</div></section>') +
        '<h2 class="sectitle">Archivo</h2>' +
        filterBar('diario', [{ type: 'search', placeholder: 'Buscar en las notas' }, { key: 'section', label: 'Sección', options: [['ficcion', 'Ficción'], ['experiencia', 'Experiencias reales']] }, { key: 'school', label: 'Escuela', options: schoolOpts() }, { key: 'year', label: 'Año', options: U.years }, { key: 'topic', label: 'Tema', options: U.topics }]) +
        commStatus() + countLine(list.length, every.length) +
        (list.length ? '<div class="artgrid">' + list.map((a) => articleCard(a)).join('') + '</div>' : '<p class="empty">No hay notas con esos filtros.</p>') +
        formBlock('diario', diarioForm) + otherSpaces('diario') + '</section>';
    },
    bind(root, st, rerender) { bindFilters(root, 'diario', rerender); bindForm(root, 'diario', diarioForm, rerender); focusFormIfAsked(root, 'diario'); }
  };

  /* ================================================================ */
  /* 03 · LA PLAZA                                                     */
  /* ================================================================ */
  const VKEY = 'hll-plaza-votos-v1';
  const myVote = (x) => x == null ? null : typeof x === 'number' ? x : x.i;
  const voteTime = (x) => x && typeof x === 'object' ? x.t : 0;
  let communityPostsCache = [];
  const votes = { get() { try { return JSON.parse(localStorage.getItem(VKEY) || '{}'); } catch (e) { return {}; } }, set(v) { try { localStorage.setItem(VKEY, JSON.stringify(v)); } catch (e) { /* nada */ } } };
  const plazaForm = {
    title: 'Publicá en La Plaza', titleField: 'text', submit: 'Enviar a moderación',
    intro: 'En la maqueta, tu publicación queda guardada en este navegador como «pendiente de moderación». En una implementación real, la revisaría un docente antes de publicarse.',
    initialStatus: 'Pendiente de moderación',
    fields: [
      { id: 'type', label: 'Tipo de publicación', type: 'select', options: U.plazaTypes },
      { id: 'topic', label: 'Tema', type: 'select', options: U.topics },
      { id: 'school', label: 'Escuela', type: 'select', options: schoolOpts(), half: true },
      { id: 'curso', label: 'Curso', half: true, max: 20 },
      { id: 'text', label: 'Tu publicación', type: 'textarea', rows: 4, min: 20 },
      { id: 'options', label: 'Opciones (solo para encuestas, separadas por punto y coma)' }
    ]
  };
  const plaza = {
    render() {
      const f = fstate('plaza');
      const myComments = contrib.list('plaza-comentarios');
      const v = votes.get();
      const communityPosts = comm('plaza').map((x) => {
        const opts = x.fields.type === 'Encuesta' ? String(x.fields.options || '').split(';').map((o) => o.trim()).filter(Boolean).slice(0, 6) : null;
        return { id: 'c-' + x.id, community: true, type: x.fields.type, topic: x.fields.topic, school: x.fields.school, curso: x.fields.curso || '', year: yearOf(x), text: x.fields.text,
          options: opts && opts.length > 1 ? opts : null, votes: opts ? opts.map(() => 0) : null, comments: [] };
      });
      communityPostsCache = communityPosts;
      const everyPost = communityPosts.concat(U.plaza);
      const list = everyPost.filter((p) => match(p, f, {}));
      const approvedComments = comm('plaza-comentarios');
      const post = (p) => {
        let poll = '';
        if (p.options) {
          const remote = remoteOn() ? R().votesFor(p.id, p.options.length) : p.options.map(() => 0);
          const mineCounts = (i) => (myVote(v[p.id]) === i && !(remoteOn() && R().loadedAt > voteTime(v[p.id]))) ? 1 : 0;
          const counts = p.options.map((o, i) => p.votes[i] + remote[i] + mineCounts(i));
          const tot = counts.reduce((a, b) => a + b, 0) || 1;
          poll = myVote(v[p.id]) == null
            ? '<fieldset class="choices"><legend class="sr">Votá una opción</legend>' + p.options.map((o, i) => '<button type="button" class="pollopt" data-vote="' + p.id + '" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</fieldset>'
            : '<ul class="pollres">' + p.options.map((o, i) => '<li' + (myVote(v[p.id]) === i ? ' class="mine"' : '') + '><span>' + esc(o) + (myVote(v[p.id]) === i ? ' (tu voto)' : '') + '</span><span class="pollbar"><i style="width:' + Math.round(counts[i] / tot * 100) + '%"></i></span><strong>' + Math.round(counts[i] / tot * 100) + '%</strong></li>').join('') + '</ul><p class="small muted">' + (remoteOn() ? (p.community ? 'Votos registrados en la planilla.' : 'Votos de ejemplo más los registrados en la planilla.') : 'Votos de ejemplo más el tuyo, guardado solo en este navegador.') + '</p>';
        }
        const approvedIds = new Set(approvedComments.map((c) => c.id));
        const mine = myComments.filter((c) => c.postId === p.id && !approvedIds.has(c.remoteId));
        return '<article class="plazapost" id="post-' + p.id + '"><header><span class="ptag">' + esc(p.type) + '</span> <span class="small muted">' + esc(p.topic) + '</span> ' + (p.community ? commBadge : badgeOf('demo')) + '</header>' +
          '<p class="pp-text">' + esc(p.text) + '</p><p class="small muted">' + esc(p.curso) + ' · ' + esc(school(p.school).name) + ' · ' + p.year + '</p>' + poll +
          '<ul class="comments">' + p.comments.map((c) => '<li><strong>' + esc(c.curso) + ', ' + esc(school(c.school).name) + ':</strong> ' + esc(c.text) + ' <span class="small muted">· moderado</span></li>').join('') +
            approvedComments.filter((c) => c.fields.postId === p.id).map((c) => '<li><strong>' + esc(c.fields.curso || 'Comunidad') + (c.fields.school ? ', ' + esc(school(c.fields.school).name) : '') + ':</strong> ' + esc(c.fields.text) + ' <span class="small muted">· aprobado</span></li>').join('') +
            mine.map((c) => '<li class="pending"><strong>Tu comentario:</strong> ' + esc(c.text) + ' <span class="small">· ' + esc(c.status || 'pendiente de moderación') + ', visible para vos hasta que se apruebe</span></li>').join('') + '</ul>' +
          '<form class="commentform" data-comment="' + p.id + '"><label for="cm-' + p.id + '" class="sr">Comentar</label><input type="text" id="cm-' + p.id + '" maxlength="280" placeholder="Escribí un comentario (se envía a moderación)"><button type="submit" class="btn secondary sm">Comentar</button></form>' +
          '<div class="convert"><span class="small">Convertir esta conversación en:</span> <button type="button" class="chip" data-conv="diario" data-post="' + p.id + '">Nota del diario</button><button type="button" class="chip" data-conv="podcast" data-post="' + p.id + '">Episodio</button><button type="button" class="chip" data-conv="casos" data-post="' + p.id + '">Caso para el laboratorio</button></div>' +
          '</article>';
      };
      return '<section class="screen space">' + spaceHead('plaza', 'Espacio de encuentro entre escuelas para preguntar, proponer, votar encuestas y convocar actividades. Es la comunidad educativa: no confundir con «Ágora», la red social ficticia del caso.') +
        '<p class="note">🛡️ Sin perfiles personales públicos ni mensajes privados: las publicaciones se firman con curso y escuela. Todo comentario pasa por moderación docente. No compartas relatos personales de acoso; si necesitás ayuda, hablá con un adulto de confianza de tu escuela.</p>' +
        demoNote('Las publicaciones con insignia violeta son demostrativas.' + (remoteOn() ? ' Lo que publiques o comentes llega a moderación docente y aparece cuando se aprueba.' : ' Lo que escribas queda solo en este navegador.')) +
        filterBar('plaza', [{ key: 'type', label: 'Categoría', options: U.plazaTypes }, { key: 'school', label: 'Escuela', options: schoolOpts() }, { key: 'topic', label: 'Tema', options: U.topics }]) +
        commStatus() + countLine(list.length, everyPost.length) + '<div class="wall">' + (list.length ? list.map(post).join('') : '<p class="empty">No hay publicaciones con esos filtros.</p>') + '</div>' +
        formBlock('plaza', plazaForm) + otherSpaces('plaza') + '</section>';
    },
    bind(root, st, rerender) {
      bindFilters(root, 'plaza', rerender); bindForm(root, 'plaza', plazaForm, rerender); focusFormIfAsked(root, 'plaza');
      root.querySelectorAll('[data-vote]').forEach((b) => b.addEventListener('click', async () => {
        const v = votes.get(); const i = Number(b.dataset.i); v[b.dataset.vote] = { i, t: Date.now() }; votes.set(v); rerender();
        if (!remoteOn()) { toast('Voto registrado en este navegador.'); return; }
        try { await R().vote(b.dataset.vote, i); toast('Voto registrado.', 'ok'); } catch (e) { toast('No se pudo registrar el voto en la planilla. Quedó guardado aquí.', 'warn'); }
      }));
      root.querySelectorAll('[data-comment]').forEach((fm) => fm.addEventListener('submit', async (e) => {
        e.preventDefault(); const inp = fm.querySelector('input'); const t = inp.value.trim();
        if (t.length < 3) { toast('Escribí un comentario un poco más largo.', 'warn'); inp.focus(); return; }
        const btn = fm.querySelector('button'); btn.disabled = true;
        const st = await deliver('plaza-comentarios', { postId: fm.dataset.comment, text: t }, 'Pendiente de moderación');
        contrib.add('plaza-comentarios', Object.assign({ postId: fm.dataset.comment, text: t }, st)); rerender();
        toast(!remoteOn() ? 'Comentario enviado a moderación (simulada).' : st.failed ? 'No se pudo enviar el comentario. Quedó guardado aquí.' : 'Comentario enviado a moderación docente.', st.failed ? 'warn' : 'ok');
      }));
      root.querySelectorAll('[data-conv]').forEach((b) => b.addEventListener('click', () => {
        const p = U.plaza.concat(communityPostsCache).find((x) => x.id === b.dataset.post);
        const k = b.dataset.conv;
        if (k === 'diario') handoff('diario', { section: 'experiencia', topic: p.topic, school: p.school, title: 'Desde La Plaza: ' + p.text.slice(0, 70), lead: 'Una conversación de La Plaza: «' + p.text + '»' });
        if (k === 'podcast') handoff('podcast', { kind: 'experiencia', school: p.school, title: 'Conversación de La Plaza', desc: 'Episodio que retoma la pregunta: «' + p.text + '»' });
        if (k === 'casos') handoff('casos', { topic: p.topic, school: p.school, problem: p.text, context: 'Surge de una conversación en La Plaza.' });
      }));
    }
  };

  /* ================================================================ */
  /* 04 · LA POLÍTICA EN PRIMERA PERSONA                                */
  /* ================================================================ */
  const entrevistasForm = {
    title: 'Buzón de preguntas para futuras entrevistas', titleField: 'question', submit: 'Guardar pregunta',
    fields: [
      { id: 'question', label: 'Tu pregunta', type: 'textarea', rows: 3, min: 15 },
      { id: 'level', label: 'Nivel', type: 'select', options: [['municipal', 'Municipal'], ['provincial', 'Provincial'], ['nacional', 'Nacional']], half: true },
      { id: 'to', label: '¿A quién se la harías? (cargo, no nombre)', half: true, max: 80 },
      { id: 'origin', label: '¿De qué situación del Congreso Virtual surge?', type: 'textarea', rows: 2, hint: 'Por ejemplo: un desacuerdo en un bloque, un proyecto sin financiamiento, una demanda ciudadana.' }
    ]
  };
  const entrevistas = {
    render(st, param) {
      const f = fstate('entrevistas');
      const allTopics = Array.from(new Set(U.interviews.flatMap((i) => i.topics)));
      const list = U.interviews.filter((i) => match(i, f, {}));
      const card = (it) => {
        const lv = U.levels[it.level];
        return '<article class="interview" id="iv-' + it.id + '"><div class="iv-media">' +
          (it.video ? '<video controls preload="none" poster="' + esc(it.poster || '') + '" src="' + esc(it.video) + '" aria-label="Video: entrevista con ' + esc(it.name) + '"><track kind="captions" src="' + esc(it.captions) + '" srclang="es" label="Español" default></video>'
            : '<div class="iv-pending"><span aria-hidden="true">' + ICONS.camara + '</span><p>Video pendiente de grabación.<br>La transcripción ya está disponible.</p></div>') +
          '</div><div class="iv-body"><p class="ep-meta"><span class="ptag lvl-' + it.level + '">' + esc(lv.label) + '</span> ' + badgeOf('fic') + '</p>' +
          '<h3>' + esc(it.name) + '</h3><p class="small muted">' + esc(it.role) + '</p><dl class="artmeta"><div><dt>Cargo</dt><dd>' + esc(it.role) + '</dd></div><div><dt>Institución</dt><dd>' + esc(lv.body) + '</dd></div><div><dt>Fecha</dt><dd>' + fmtDate(it.date) + '</dd></div><div><dt>Entrevistan</dt><dd>' + esc(it.curso) + ', ' + esc(school(it.school).name) + '</dd></div></dl>' +
          '<p class="small"><strong>Temas:</strong> ' + it.topics.map(esc).join(' · ') + '</p><p class="small"><strong>Origen de las preguntas:</strong> ' + esc(it.origin) + '</p>' +
          '<p class="note small">' + badgeOf('fic') + ' Entrevista animada de ficción: personajes inventados y voces sintéticas. No es una entrevista a una persona real.</p>' +
          '<details' + (param === it.id ? ' open' : '') + '><summary>Transcripción</summary><dl class="transcript">' + it.transcript.map((l) => '<dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd>').join('') + '</dl></details></div></article>';
      };
      return '<section class="screen space">' + spaceHead('entrevistas', 'Videoteca de entrevistas que estudiantes hacen a actores institucionales. Las preguntas nacen de situaciones del Congreso Virtual y conectan la ficción con la práctica democrática real.') +
        '<section class="levels" aria-labelledby="lv-t"><h2 id="lv-t" class="sectitle">Tres niveles, tres instituciones</h2><ul class="lvgrid">' + Object.keys(U.levels).map((k) =>
          '<li class="lv lvl-' + k + '"><h3>' + esc(U.levels[k].label) + '</h3><p class="small"><strong>' + esc(U.levels[k].body) + '</strong></p><p class="small">' + esc(U.levels[k].text) + '</p></li>').join('') + '</ul>' +
          '<p class="small muted">Descripción institucional general ' + badgeOf('real') + '. La organización concreta varía según cada provincia y municipio.</p></section>' +
        demoNote('Las tres entrevistas son ficciones animadas del universo de Hacemos la ley, con personajes inventados y voces sintéticas. Las escuelas que las firman son ejemplos. Cuando haya entrevistas reales, requerirán autorización de uso de voz e imagen.') +
        filterBar('entrevistas', [{ key: 'level', label: 'Nivel', options: [['municipal', 'Municipal'], ['provincial', 'Provincial'], ['nacional', 'Nacional']] }, { key: 'school', label: 'Escuela', options: schoolOpts() }, { key: 'year', label: 'Año', options: U.years }, { key: 'topics', label: 'Tema', options: allTopics }]) +
        countLine(list.length, U.interviews.length) + (list.length ? list.map(card).join('') : '<p class="empty">No hay entrevistas con esos filtros.</p>') +
        communityBlock('entrevistas', 'Preguntas del buzón aprobadas', (x) => '<article class="artcard"><p class="ep-meta"><span class="ptag lvl-' + esc(x.fields.level) + '">' + esc((U.levels[x.fields.level] || {}).label || '') + '</span> ' + commBadge + '</p><h3>«' + esc(x.fields.question) + '»</h3>' +
          (x.fields.to ? '<p class="small"><strong>Para:</strong> ' + esc(x.fields.to) + '</p>' : '') + (x.fields.origin ? '<p class="small"><strong>Surge de:</strong> ' + esc(x.fields.origin) + '</p>' : '') + '</article>') +
        formBlock('entrevistas', entrevistasForm) + otherSpaces('entrevistas') + '</section>';
    },
    bind(root, st, rerender, param) {
      bindFilters(root, 'entrevistas', rerender); bindForm(root, 'entrevistas', entrevistasForm, rerender); focusFormIfAsked(root, 'entrevistas');
      if (param) { const el = root.querySelector('#iv-' + CSS.escape(param)); if (el) el.scrollIntoView({ block: 'start' }); }
    }
  };

  /* ================================================================ */
  /* 05 · LABORATORIO DE FUTURAS LEYES                                  */
  /* ================================================================ */
  const casosForm = {
    title: 'Creá un caso nuevo', submit: 'Guardar como borrador', initialStatus: 'Borrador',
    intro: 'Un caso nuevo necesita revisión docente, revisión editorial y adaptación técnica antes de sumarse al Congreso Virtual. En la maqueta, el estado de revisión es simulado.',
    fields: [
      { id: 'title', label: 'Nombre del caso', min: 5 },
      { id: 'topic', label: 'Tema', type: 'select', options: U.topics, half: true },
      { id: 'school', label: 'Escuela', type: 'select', options: schoolOpts(), half: true },
      { id: 'problem', label: 'Problema', type: 'textarea', rows: 2, min: 30 },
      { id: 'context', label: 'Contexto', type: 'textarea', rows: 2, min: 20 },
      { id: 'characters', label: 'Personajes', type: 'textarea', rows: 2, min: 20, hint: 'Inventados. Incluí actores con perspectivas distintas.' },
      { id: 'conflict', label: 'Conflicto', type: 'textarea', rows: 2, min: 20 },
      { id: 'sources', label: 'Fuentes', type: 'textarea', rows: 2, min: 10, hint: 'Normas y fuentes oficiales verificables. Si falta investigar, indicalo como pendiente.' },
      { id: 'proposal', label: 'Propuesta legislativa', type: 'textarea', rows: 2, min: 20, hint: '¿Ordenanza, ley provincial o ley nacional? ¿Por qué ese nivel?' },
      { id: 'outcomes', label: 'Posibles desenlaces', type: 'textarea', rows: 2, min: 20 }
    ],
    extraAction: (x) => x.status === 'Borrador' ? '<button type="button" class="btn ghost sm" data-review="' + x.id + '">Enviar a revisión docente</button>' : '',
    bindExtra: (root, rerender) => root.querySelectorAll('[data-review]').forEach((b) => b.addEventListener('click', () => { contrib.update('casos', b.dataset.review, { status: 'En revisión docente (simulado)' }); rerender(); toast('Estado actualizado. En la maqueta, la revisión es simulada.'); }))
  };
  const casos = {
    render() {
      const f = fstate('casos');
      const every = U.cases.concat(comm('casos').map((x) => Object.assign({}, x.fields, { id: 'c-' + x.id, community: true, status: 'Publicado por la comunidad', year: yearOf(x) })));
      const list = every.filter((c) => match(c, f, {}));
      const row = (k, v) => '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>';
      return '<section class="screen space">' + spaceHead('casos', 'El conflicto sobre violencia digital es el primer caso. Acá se crean otros a partir de problemas del entorno: inteligencia artificial, transporte, ambiente, acceso a la cultura…') +
        '<ol class="pipeline" aria-label="Recorrido de un caso">' + U.caseStatus.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
        demoNote('Los casos «Transporte estudiantil» e «Inteligencia artificial» son ejemplos de propuestas de escuelas inventadas.') +
        filterBar('casos', [{ key: 'topic', label: 'Tema', options: U.topics }, { key: 'status', label: 'Estado', options: U.caseStatus }, { key: 'school', label: 'Escuela', options: schoolOpts() }]) +
        commStatus() + countLine(list.length, every.length) + '<div class="casegrid">' + list.map((c) =>
          '<article class="casecard"><p class="ep-meta"><span class="status-chip st-' + U.caseStatus.indexOf(c.status) + '">' + esc(c.status) + '</span> ' + (c.community ? commBadge : badgeOf(c.id === 'k-digital' ? 'fic' : 'demo')) + '</p>' +
          '<h3>' + esc(c.title) + '</h3><p class="small muted">' + esc(school(c.school).name) + ' · ' + c.year + ' · ' + esc(c.topic) + '</p>' +
          '<details><summary>Ver ficha del caso</summary><dl class="casedl">' + row('Problema', c.problem) + row('Contexto', c.context) + row('Personajes', c.characters) + row('Conflicto', c.conflict) + row('Fuentes', c.sources) + row('Propuesta', c.proposal) + row('Desenlaces', c.outcomes) + '</dl></details>' +
          (c.link ? '<a class="btn secondary sm" href="' + c.link + '">Jugar este caso →</a>' : '<p class="small">Todavía no se puede jugar: requiere revisión y adaptación técnica.</p>') + '</article>').join('') + '</div>' +
        formBlock('casos', casosForm) + otherSpaces('casos') + '</section>';
    },
    bind(root, st, rerender) { bindFilters(root, 'casos', rerender); bindForm(root, 'casos', casosForm, rerender); focusFormIfAsked(root, 'casos'); }
  };

  /* ================================================================ */
  /* 06 · SALA DE PROFESORES                                            */
  /* ================================================================ */
  const profesForm = {
    title: 'Compartí una experiencia o una sugerencia', submit: 'Guardar',
    fields: [
      { id: 'kind', label: 'Tipo', type: 'select', options: ['Experiencia de aula', 'Sugerencia de mejora', 'Adaptación por materia o contexto', 'Consigna que funcionó'] },
      { id: 'title', label: 'Título', min: 5 },
      { id: 'materia', label: 'Materia', half: true, max: 60 },
      { id: 'school', label: 'Escuela', type: 'select', options: schoolOpts(), half: true },
      { id: 'text', label: 'Descripción', type: 'textarea', rows: 5, min: 60 }
    ]
  };
  function printable(title, inner) {
    return '<!DOCTYPE html><html lang="es-AR"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>body{font-family:Arial,sans-serif;max-width:780px;margin:2rem auto;padding:0 1rem;color:#263443;line-height:1.5}h1{color:#142D4E}h2{color:#27649A;border-bottom:2px solid #D6A84B}.nota{background:#EAF3FA;padding:.6rem 1rem}</style></head><body><p class="nota"><strong>Hacemos la ley</strong> · Recurso docente · Simulación educativa</p>' + inner + '</body></html>';
  }
  const RESOURCES = [
    { id: 'guia', title: 'Guía docente del Congreso Virtual', desc: 'Etapas, simplificaciones declaradas y glosario.', build: () => printable('Guía docente', '<h1>Guía docente del Congreso Virtual</h1><h2>Etapas de la simulación</h2><ol>' + HLL.congress.STAGES.map((s) => '<li><strong>' + esc(s.title) + '</strong> — ' + esc(s.chamber) + ' (' + esc(s.ref) + ')</li>').join('') + '</ol><h2>Simplificaciones didácticas</h2><ul>' + D.simplifications.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul><h2>Glosario</h2><dl>' + D.glossary.map((g) => '<dt><strong>' + esc(g[0]) + '</strong></dt><dd>' + esc(g[1]) + '</dd>').join('') + '</dl>') },
    { id: 'roles', title: 'Fichas de rol imprimibles', desc: 'Las cinco fichas de misión para trabajar sin conexión.', build: () => printable('Fichas de rol', '<h1>Fichas de rol</h1>' + Object.values(D.roles).map((r) => '<h2>' + esc(r.name) + '</h2><p><strong>Quién sos:</strong> ' + esc(r.who) + '</p><p><strong>Intereses:</strong> ' + esc(r.interests) + '</p><p><strong>Responsabilidades:</strong></p><ul>' + r.responsibilities.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul><p><strong>Misión:</strong> ' + esc(r.mission) + ' <strong>Producto:</strong> ' + esc(r.product) + '</p>').join('')) },
    { id: 'proyecto', title: 'Proyecto de ley ficticio (expediente inicial)', desc: 'Articulado y fundamentos para imprimir.', build: () => printable('Proyecto de ley', '<p><em>Material ficticio</em></p><h1>' + esc(D.bill.title) + '</h1><p>' + esc(D.bill.expediente) + '</p><h2>Fundamentos</h2><p>' + esc(D.bill.fundamentos) + '</p><p><em>' + esc(D.bill.formula) + '</em></p><ol>' + D.bill.articles.map((a) => '<li><strong>' + esc(a.title) + '.</strong> ' + esc(a.text) + '</li>').join('') + '</ol>') }
  ];
  const profes = {
    render() {
      const f = fstate('profes');
      const materias = Array.from(new Set(U.experiences.map((x) => x.materia)));
      const every = U.experiences.concat(comm('profes').map((x) => ({ id: 'c-' + x.id, community: true, title: x.fields.title, materia: x.fields.materia || x.fields.kind, text: x.fields.text, school: x.fields.school, curso: x.fields.kind || '', year: yearOf(x) })));
      const list = every.filter((x) => match(x, f, {}));
      return '<section class="screen space">' + spaceHead('profes', 'Espacio de producción y colaboración docente: experiencias de aula, dificultades, consignas que funcionaron y adaptaciones por materia o territorio.') +
        demoNote('Las experiencias de aula son ejemplos. Las fichas y los recursos descargables sí son utilizables.') +
        '<h2 class="sectitle">Recursos descargables</h2><ul class="resgrid">' + RESOURCES.map((r) => '<li class="rescard"><h3>' + esc(r.title) + '</h3><p class="small">' + esc(r.desc) + '</p><button type="button" class="btn secondary sm" data-res="' + r.id + '">Descargar (.html imprimible)</button></li>').join('') + '</ul>' +
        '<h2 class="sectitle">Fichas de actividades</h2><div class="actgrid">' + U.activities.map((a) => '<article class="actcard"><p class="ep-meta"><span class="ptag">' + esc(a.curso) + ' año</span> <span class="small muted">' + esc(a.materia) + ' · ' + esc(a.duracion) + '</span></p><h3>' + esc(a.title) + '</h3><p class="small"><strong>Objetivo:</strong> ' + esc(a.objetivo) + '</p><ol class="small">' + a.pasos.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol><p class="small"><strong>Materiales:</strong> ' + esc(a.materiales) + '</p><button type="button" class="btn ghost sm" data-act="' + a.id + '">Descargar ficha</button></article>').join('') + '</div>' +
        '<h2 class="sectitle">Repositorio de experiencias</h2>' + filterBar('profes', [{ key: 'materia', label: 'Materia', options: materias }, { key: 'school', label: 'Escuela', options: schoolOpts() }, { key: 'year', label: 'Año', options: U.years }]) +
        commStatus() + countLine(list.length, every.length) + '<div class="artgrid">' + list.map((x) => '<article class="artcard"><p class="ep-meta"><span class="ptag">' + esc(x.materia) + '</span> ' + (x.community ? commBadge : badgeOf('demo')) + '</p><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p><p class="small muted">' + esc(x.curso) + ' · ' + esc(school(x.school).name) + ' · ' + x.year + '</p></article>').join('') + '</div>' +
        formBlock('profes', profesForm) + otherSpaces('profes') + '</section>';
    },
    bind(root, st, rerender) {
      bindFilters(root, 'profes', rerender); bindForm(root, 'profes', profesForm, rerender); focusFormIfAsked(root, 'profes');
      root.querySelectorAll('[data-res]').forEach((b) => b.addEventListener('click', () => { const r = RESOURCES.find((x) => x.id === b.dataset.res); download('hacemos-la-ley-' + r.id + '.html', r.build(), 'text/html;charset=utf-8'); }));
      root.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
        const a = U.activities.find((x) => x.id === b.dataset.act);
        download('ficha-' + a.id + '.html', printable(a.title, '<h1>' + esc(a.title) + '</h1><p><strong>Materia:</strong> ' + esc(a.materia) + ' · <strong>Curso sugerido:</strong> ' + esc(a.curso) + ' · <strong>Duración:</strong> ' + esc(a.duracion) + '</p><h2>Objetivo</h2><p>' + esc(a.objetivo) + '</p><h2>Secuencia</h2><ol>' + a.pasos.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol><h2>Materiales</h2><p>' + esc(a.materiales) + '</p>'), 'text/html;charset=utf-8');
      }));
    }
  };

  /* ================================================================ */
  /* 07 · EL LEGADO                                                     */
  /* ================================================================ */
  const legado = {
    render() {
      const f = fstate('legado');
      const list = U.legacy.filter((x) => match(x, f, { city: cityOf })).sort((a, b) => b.year - a.year);
      const byYear = {};
      list.forEach((x) => { (byYear[x.year] = byYear[x.year] || []).push(x); });
      return '<section class="screen space">' + spaceHead('legado', 'Memoria colectiva: preguntas pendientes, proyectos, episodios, notas, recomendaciones e historias para que otras generaciones las retomen. Un proyecto que no prosperó puede volver a discutirse en otro contexto.') +
        demoNote('Archivo histórico simulado: las generaciones 2024 y 2025 son ejemplos.') +
        filterBar('legado', [{ key: 'year', label: 'Año', options: U.years }, { key: 'school', label: 'Escuela', options: schoolOpts() }, { key: 'city', label: 'Ciudad', options: U.cities }, { key: 'topic', label: 'Temática', options: U.topics }, { key: 'format', label: 'Formato', options: U.formats }]) +
        countLine(list.length, U.legacy.length) +
        (list.length ? Object.keys(byYear).sort((a, b) => b - a).map((y) => '<section class="gen"><h2 class="gen-year">Generación ' + y + '</h2><div class="artgrid">' + byYear[y].map((x) =>
          '<article class="artcard legacy"><p class="ep-meta"><span class="ptag">' + esc(x.format) + '</span> ' + badgeOf('demo') + '</p><h3>' + esc(x.title) + '</h3><p>' + esc(x.summary) + '</p>' +
          '<p class="small muted">' + esc(school(x.school).name) + ' · ' + esc(cityOf(x)) + ' · ' + esc(x.topic) + '</p>' +
          '<div class="row wrap"><a href="' + x.link + '">Ver contenido relacionado →</a><button type="button" class="btn ghost sm" data-cont="' + x.id + '">Proponer una continuación</button></div></article>').join('') + '</div></section>').join('') : '<p class="empty">No hay producciones con esos filtros.</p>') +
        otherSpaces('legado') + '</section>';
    },
    bind(root, st, rerender) {
      bindFilters(root, 'legado', rerender);
      root.querySelectorAll('[data-cont]').forEach((b) => b.addEventListener('click', () => {
        const x = U.legacy.find((i) => i.id === b.dataset.cont);
        handoff('casos', { title: 'Continuación: ' + x.title, topic: x.topic, problem: 'Retomamos «' + x.title + '» (' + x.year + ', ' + school(x.school).name + '). ', context: 'Antecedente en El legado: ' + x.summary });
      }));
    }
  };

  /* ================================================================ */
  /* 08 · NUESTRAS ESCUELAS                                             */
  /* ================================================================ */
  function productionsOf(id) {
    const out = [];
    U.podcast.forEach((s) => s.episodes.forEach((e) => { if (e.school === id) { const f = episodeFull(e); out.push({ kind: 'Episodio', title: f.title, year: e.year, href: '#/podcast/' + e.id }); } }));
    U.articles.forEach((a) => { if (a.school === id) out.push({ kind: 'Artículo', title: a.title, year: a.year, href: '#/diario/' + a.id }); });
    U.interviews.forEach((i) => { if (i.school === id) out.push({ kind: 'Entrevista', title: i.name, year: i.year, href: '#/entrevistas/' + i.id }); });
    U.cases.forEach((c) => { if (c.school === id) out.push({ kind: 'Caso', title: c.title, year: c.year, href: '#/casos' }); });
    U.plaza.forEach((p) => { if (p.school === id) out.push({ kind: 'La Plaza', title: p.text, year: p.year, href: '#/plaza' }); });
    U.legacy.forEach((l) => { if (l.school === id) out.push({ kind: 'Legado', title: l.title, year: l.year, href: '#/legado' }); });
    return out.sort((a, b) => b.year - a.year);
  }
  const escuelasForm = {
    title: 'Sumar una escuela', titleField: 'name', submit: 'Guardar solicitud', initialStatus: 'Solicitud pendiente (simulada)',
    intro: 'En la maqueta, la solicitud queda guardada en este navegador. En una implementación real, requeriría registro institucional y usuarios autorizados.',
    fields: [
      { id: 'name', label: 'Nombre de la escuela', min: 5 },
      { id: 'city', label: 'Ciudad', half: true, min: 3, max: 60 },
      { id: 'gestion', label: 'Gestión', type: 'select', options: ['Estatal', 'Privada', 'Social o cooperativa'], half: true },
      { id: 'cursos', label: 'Cursos que participarían', max: 120 },
      { id: 'contact', label: 'Rol de quien propone (sin datos de contacto)', max: 80, hint: 'Por ejemplo: docente de Construcción de Ciudadanía.' }
    ]
  };
  const escuelas = {
    render(st, param) {
      const sc = param && U.schools.find((s) => s.id === param);
      if (sc) {
        const prods = productionsOf(sc.id);
        const f = fstate('escuela-' + sc.id);
        const kinds = Array.from(new Set(prods.map((p) => p.kind)));
        const shown = prods.filter((p) => match(p, f, { kind: (p) => p.kind }));
        return '<section class="screen space"><p><a href="#/escuelas">← Volver a Nuestras escuelas</a></p>' +
          '<header class="space-head"><span class="space-icon" aria-hidden="true">' + ICONS.escuela + '</span><div><p class="kicker">Ficha institucional ' + badgeOf('demo') + '</p><h1 tabindex="-1">' + esc(sc.name) + '</h1><p class="lead">' + esc(sc.desc) + '</p></div></header>' +
          '<dl class="artmeta wide"><div><dt>Ciudad</dt><dd>' + esc(sc.city) + '</dd></div><div><dt>Gestión</dt><dd>' + esc(sc.gestion) + '</dd></div><div><dt>Participa desde</dt><dd>' + sc.since + '</dd></div><div><dt>Cursos</dt><dd>' + sc.cursos.map(esc).join(', ') + '</dd></div></dl>' +
          '<h2 class="sectitle">Producciones asociadas</h2>' + filterBar('escuela-' + sc.id, [{ key: 'kind', label: 'Formato', options: kinds }, { key: 'year', label: 'Año', options: U.years }]) +
          countLine(shown.length, prods.length) + '<ul class="prodlinks">' + shown.map((p) => '<li><span class="ptag">' + esc(p.kind) + '</span> <a href="' + p.href + '">' + esc(p.title) + '</a> <span class="small muted">' + p.year + '</span></li>').join('') + '</ul>' +
          '<h2 class="sectitle">Convocatorias compartidas</h2><ul class="callgrid">' + U.calls.filter((c) => c.schools.includes(sc.id)).map((c) => '<li class="callcard"><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p><p class="small muted">Hasta: ' + esc(c.until) + '</p><a href="#/' + spaceOf(c.space).route + '">Ir al espacio →</a></li>').join('') + '</ul>' +
          otherSpaces('escuelas') + '</section>';
      }
      const f = fstate('escuelas');
      const list = U.schools.filter((s) => match(s, f, { year: (s) => U.years.filter((y) => y >= s.since) }));
      return '<section class="screen space">' + spaceHead('escuelas', 'La comunidad puede empezar en una escuela y abrirse a todas las secundarias de una ciudad. Cada escuela conserva su identidad y comparte el universo con las demás.') +
        demoNote('Escuelas y ciudades inventadas para mostrar el directorio.') +
        filterBar('escuelas', [{ key: 'city', label: 'Ciudad', options: U.cities }, { key: 'year', label: 'Año en que participó', options: U.years }, { key: 'gestion', label: 'Gestión', options: ['Estatal', 'Privada'] }]) +
        countLine(list.length, U.schools.length) + '<ul class="schoolgrid">' + list.map((s) => '<li class="schoolcard"><span class="sc-icon" aria-hidden="true">' + ICONS.escuela + '</span><h3><a href="#/escuelas/' + s.id + '">' + esc(s.name) + '</a></h3><p class="small muted">' + esc(s.city) + ' · ' + esc(s.gestion) + ' · desde ' + s.since + '</p><p class="small">' + esc(s.desc) + '</p><p class="small"><strong>' + productionsOf(s.id).length + '</strong> producciones · ' + s.cursos.length + ' cursos</p></li>').join('') + '</ul>' +
        '<section class="presencial"><h2 class="sectitle">Del entorno digital al encuentro presencial</h2><p>Visitas a concejos deliberantes, sesiones simuladas entre escuelas y una jornada anual de presentación de proyectos. Algunas propuestas pueden llevarse a instituciones reales por los canales de participación que correspondan, <strong>sin confundirlas con iniciativas formalmente ingresadas</strong>.</p></section>' +
        communityBlock('escuelas', 'Escuelas que se sumaron', (x) => '<article class="artcard"><p class="ep-meta">' + commBadge + '</p><h3>' + esc(x.fields.name) + '</h3><p class="small muted">' + esc(x.fields.city) + ' · ' + esc(x.fields.gestion) + '</p>' + (x.fields.cursos ? '<p class="small"><strong>Cursos:</strong> ' + esc(x.fields.cursos) + '</p>' : '') + '</article>') +
        formBlock('escuelas', escuelasForm) + otherSpaces('escuelas') + '</section>';
    },
    bind(root, st, rerender, param) {
      bindFilters(root, param ? 'escuela-' + param : 'escuelas', rerender);
      bindForm(root, 'escuelas', escuelasForm, rerender); focusFormIfAsked(root, 'escuelas');
    }
  };

  Object.assign(HLL.screens, { inicio, podcast, diario, plaza, entrevistas, casos, profes, legado, escuelas });
  HLL.universe = { spaceOf, contrib };
})();
