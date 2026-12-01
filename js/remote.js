/* =====================================================================
   Conexión con la planilla de Google (Apps Script)
   - send(space, fields): envía un aporte (queda «pendiente» en la planilla)
   - vote(post, opcion): registra un voto de encuesta
   - load(): trae los aportes aprobados por docentes y los votos
   ===================================================================== */
(function () {
  const url = (HLL.CONFIG && HLL.CONFIG.remoteUrl || '').trim();
  const TIMEOUT = 15000;

  function withTimeout(p) {
    return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('tiempo de espera agotado')), TIMEOUT))]);
  }
  async function post(payload) {
    // text/plain evita la verificación previa (CORS) que Apps Script no responde
    const r = await withTimeout(fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ hp: '' }, payload)) }));
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'envío rechazado');
    return j;
  }

  const R = {
    enabled: !!url,
    loaded: false,
    loadedAt: 0,
    error: null,
    items: [],
    votes: {},
    listeners: [],
    async load() {
      if (!url) return;
      try {
        const r = await withTimeout(fetch(url, { method: 'GET' }));
        const j = await r.json();
        if (!j.ok) throw new Error('respuesta inválida');
        R.items = Array.isArray(j.items) ? j.items : [];
        R.votes = j.votes || {};
        R.error = null;
      } catch (e) {
        R.error = 'No se pudieron cargar los aportes de la comunidad (' + e.message + ').';
      }
      R.loaded = true;
      R.loadedAt = Date.now();
      R.listeners.forEach((fn) => fn());
    },
    send(space, fields) { return post({ space, fields }); },
    vote(postId, opcion) { return post({ tipo: 'voto', post: postId, opcion }); },
    approved(space) { return R.items.filter((x) => x.space === space).sort((a, b) => String(b.date).localeCompare(String(a.date))); },
    votesFor(postId, n) { const v = R.votes[postId] || {}; return Array.from({ length: n }, (_, i) => Number(v[i] || 0)); },
    onLoad(fn) { R.listeners.push(fn); }
  };
  HLL.remote = R;
})();
