/* =====================================================================
   Utilidades de interfaz: escape, íconos, modal, aviso, descargas
   ===================================================================== */
(function () {
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const nl2p = (s) => esc(s).split(/\n+/).filter(Boolean).map((p) => '<p>' + p + '</p>').join('');

  /* Íconos de rol (SVG en línea, trazo) */
  const ICONS = {
    banca: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 20h32M10 20v18M38 20v18M6 38h36M24 6l16 9H8z"/><path d="M17 26h14v12H17z"/></svg>',
    federal: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="16"/><path d="M8 24h32M24 8c6 5 6 27 0 32M24 8c-6 5-6 27 0 32"/></svg>',
    megafono: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 20v8h6l16 9V11L14 20z M14 28l3 10h5l-2-9"/><path d="M36 18c3 3 3 9 0 12M40 14c5 5 5 15 0 20"/></svg>',
    micro: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="18" y="6" width="12" height="22" rx="6"/><path d="M12 22a12 12 0 0 0 24 0M24 34v8M17 42h14"/></svg>',
    lupa: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="20" r="11"/><path d="M28 28l12 12M14 18h12M14 23h8"/></svg>',
    auris: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 30v-6a16 16 0 0 1 32 0v6"/><rect x="6" y="28" width="9" height="13" rx="3"/><rect x="33" y="28" width="9" height="13" rx="3"/></svg>',
    diario: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 10h26v28H12a4 4 0 0 1-4-4z M34 18h6v16a4 4 0 0 1-4 4h-2"/><path d="M14 17h14M14 23h14M14 29h9"/></svg>',
    plaza: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 10h24v16H16l-6 5v-5H6z"/><path d="M34 18h8v14h-4v5l-6-5H22v-2"/></svg>',
    camara: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="14" width="26" height="20" rx="3"/><path d="M32 21l10-6v18l-10-6z"/></svg>',
    foco: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a12 12 0 0 0-7 22v5h14v-5A12 12 0 0 0 24 6z M18 38h12M20 43h8"/></svg>',
    libro: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 12c-5-4-12-4-17-2v28c5-2 12-2 17 2 5-4 12-4 17-2V10c-5-2-12-2-17 2z M24 12v28"/></svg>',
    archivo: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="8" width="36" height="9" rx="2"/><path d="M9 17v22h30V17M19 25h10"/></svg>',
    escuela: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 20L24 9l18 11M10 20v19h28V20M20 39V28h8v11M24 9V4h8v4h-8"/></svg>'
  };

  function toast(msg, kind) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast show ' + (kind || '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.className = 'toast'; }, 3600);
  }

  let lastFocus = null;
  function modal(title, html, onOpen) {
    const m = document.getElementById('modal');
    lastFocus = document.activeElement;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    m.hidden = false;
    document.body.classList.add('noscroll');
    const first = m.querySelector('.modal-card button, .modal-card a, .modal-card input');
    if (first) first.focus();
    if (onOpen) onOpen(m);
  }
  function closeModal() {
    const m = document.getElementById('modal');
    if (m.hidden) return;
    m.hidden = true;
    document.body.classList.remove('noscroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* Confirmación con botones propios (no usa window.confirm) */
  function confirmBox(title, text, okLabel, onOk) {
    modal(title, '<p>' + esc(text) + '</p><div class="row end"><button type="button" class="btn ghost" data-close="modal">Cancelar</button><button type="button" class="btn danger" id="confirm-ok">' + esc(okLabel) + '</button></div>', (m) => {
      m.querySelector('#confirm-ok').addEventListener('click', () => { closeModal(); onOk(); });
    });
  }

  function download(filename, content, type) {
    const blob = new Blob([content], { type: type || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function badgeOf(kind) {
    if (kind === 'real') return badge(true);
    if (kind === 'demo') return '<span class="badge demo" title="Ejemplo inventado para mostrar cómo funcionaría el espacio">Demostrativo</span>';
    return badge(false);
  }

  function badge(real) {
    return real
      ? '<span class="badge real" title="Fuente institucional real (resumen)">Fuente real</span>'
      : '<span class="badge fic" title="Material creado para la simulación">Ficticio</span>';
  }

  HLL.ui = { esc, nl2p, ICONS, toast, modal, closeModal, confirmBox, download, badge, badgeOf };
})();
