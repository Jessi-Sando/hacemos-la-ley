/**
 * HACEMOS LA LEY — Receptor de aportes en Google Sheets
 * ------------------------------------------------------
 * Pegá este código en Extensiones › Apps Script de la planilla,
 * ejecutá una vez la función «configurar» y publicalo como aplicación web
 * (ver INSTRUCCIONES.md).
 *
 * Moderación: cada aporte entra con estado «pendiente». Solo se muestra
 * en el sitio cuando un docente cambia la columna Estado a «aprobado».
 */

const HOJA_APORTES = 'Aportes';
const HOJA_VOTOS = 'Votos';
const ESPACIOS = ['podcast', 'diario', 'plaza', 'plaza-comentarios', 'entrevistas', 'casos', 'profes', 'escuelas', 'ideas'];
const MAX_CAMPO = 4000;     // caracteres por campo
const MAX_CAMPOS = 15;

/* Ejecutar una sola vez desde el editor: crea las hojas y los encabezados. */
function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ap = ss.getSheetByName(HOJA_APORTES) || ss.insertSheet(HOJA_APORTES);
  if (ap.getLastRow() === 0) {
    ap.appendRow(['Fecha', 'ID', 'Espacio', 'Estado', 'Título o texto', 'Escuela', 'Datos completos (no editar)', 'Nota de moderación']);
    ap.setFrozenRows(1);
    ap.getRange('A1:H1').setFontWeight('bold').setBackground('#142D4E').setFontColor('#FFFFFF');
    ap.setColumnWidth(5, 320); ap.setColumnWidth(7, 260);
  }
  const regla = SpreadsheetApp.newDataValidation().requireValueInList(['pendiente', 'aprobado', 'rechazado'], true).setAllowInvalid(false).build();
  ap.getRange('D2:D').setDataValidation(regla);

  const vo = ss.getSheetByName(HOJA_VOTOS) || ss.insertSheet(HOJA_VOTOS);
  if (vo.getLastRow() === 0) {
    vo.appendRow(['Fecha', 'Publicación', 'Opción']);
    vo.setFrozenRows(1);
    vo.getRange('A1:C1').setFontWeight('bold');
  }
}

/* Evita que un texto se interprete como fórmula en la planilla. */
function seguro_(v) {
  const s = String(v == null ? '' : v).slice(0, MAX_CAMPO);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* Recibe aportes y votos desde el sitio. */
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.hp) return respuesta_({ ok: true });            // campo trampa para robots

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      if (body.tipo === 'voto') {
        const post = String(body.post || '').slice(0, 40);
        const opcion = parseInt(body.opcion, 10);
        if (!post || isNaN(opcion) || opcion < 0 || opcion > 9) return respuesta_({ ok: false, error: 'voto inválido' });
        ss.getSheetByName(HOJA_VOTOS).appendRow([new Date(), seguro_(post), opcion]);
        return respuesta_({ ok: true });
      }

      const espacio = String(body.space || '');
      if (ESPACIOS.indexOf(espacio) < 0) return respuesta_({ ok: false, error: 'espacio inválido' });
      const campos = {};
      Object.keys(body.fields || {}).slice(0, MAX_CAMPOS).forEach(function (k) {
        campos[String(k).slice(0, 40)] = String(body.fields[k] == null ? '' : body.fields[k]).slice(0, MAX_CAMPO);
      });
      const titulo = campos.title || campos.text || campos.question || campos.name || '(sin título)';
      const id = Utilities.getUuid().slice(0, 8);
      ss.getSheetByName(HOJA_APORTES).appendRow([new Date(), id, espacio, 'pendiente', seguro_(titulo), seguro_(campos.school || ''), JSON.stringify(campos), '']);
      return respuesta_({ ok: true, id: id });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return respuesta_({ ok: false, error: 'No se pudo procesar el envío' });
  }
}

/* Devuelve solo los aportes aprobados y el conteo de votos. */
function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const filas = ss.getSheetByName(HOJA_APORTES).getDataRange().getValues().slice(1);
  const items = [];
  filas.forEach(function (r) {
    if (String(r[3]).trim().toLowerCase() !== 'aprobado') return;
    let campos = {};
    try { campos = JSON.parse(r[6]); } catch (e) { return; }
    items.push({ id: String(r[1]), space: String(r[2]), date: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), fields: campos });
  });
  const votos = {};
  ss.getSheetByName(HOJA_VOTOS).getDataRange().getValues().slice(1).forEach(function (r) {
    const p = String(r[1]).replace(/^'/, ''); const o = String(r[2]);
    votos[p] = votos[p] || {};
    votos[p][o] = (votos[p][o] || 0) + 1;
  });
  return respuesta_({ ok: true, items: items, votes: votos, updated: new Date().toISOString() });
}
