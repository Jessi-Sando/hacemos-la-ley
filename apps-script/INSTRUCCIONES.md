# Conectar Hacemos la ley con Google Sheets

Esto convierte los formularios del sitio en envíos reales a una planilla de Google.
Nada se publica solo: cada aporte entra como **pendiente** y aparece en el sitio
únicamente cuando un docente lo cambia a **aprobado**.

Tiempo estimado: 10 minutos. Se hace una sola vez, con la cuenta de Google del equipo.

## 1. Crear la planilla
1. Entrá a https://sheets.google.com y creá una hoja en blanco.
2. Ponele de nombre **Hacemos la ley — Aportes**.

## 2. Pegar el código
1. En la planilla: **Extensiones › Apps Script**.
2. Se abre un editor con un archivo `Código.gs`. Borrá todo lo que tiene.
3. Copiá el contenido completo de `apps-script/Codigo.gs` y pegalo ahí.
4. Guardá (ícono del disquete o Ctrl+S).

## 3. Preparar las hojas
1. Arriba, en el selector de funciones, elegí **configurar** y tocá **Ejecutar**.
2. Google va a pedir permisos: **Revisar permisos** → elegí tu cuenta.
3. Si aparece «Google no verificó esta app», tocá **Configuración avanzada** → **Ir a … (no seguro)** → **Permitir**.
   Es normal: el script es tuyo y solo accede a esta planilla.
4. Volvé a la planilla: tienen que aparecer las hojas **Aportes** y **Votos** con sus encabezados.

## 4. Publicarlo como aplicación web
1. En Apps Script: **Implementar › Nueva implementación**.
2. En «Seleccionar tipo» (ícono de engranaje) elegí **Aplicación web**.
3. Completá:
   - Descripción: `Hacemos la ley`
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. **Implementar** y copiá la **URL de la aplicación web** (termina en `/exec`).
5. Pasale esa URL a quien mantiene el sitio. Se pega en `js/config.js`.

## Cómo moderar
- En la hoja **Aportes**, cada fila es un envío. La columna **Estado** tiene un menú: `pendiente`, `aprobado`, `rechazado`.
- Al marcar **aprobado**, el aporte aparece en el sitio la próxima vez que alguien lo abra.
- La columna **Nota de moderación** es para uso interno del equipo docente y no se publica.
- No edites la columna «Datos completos»: es la que lee el sitio.

## Cuidados
- Compartí la planilla **solo con docentes**. Quien tenga la planilla ve todos los envíos, incluso los rechazados.
- El sitio pide no incluir nombres ni datos personales, pero revisá cada aporte antes de aprobarlo.
- Si cambiás el código: **Implementar › Gestionar implementaciones › Editar (lápiz) › Versión: Nueva versión › Implementar**. La URL no cambia.
- Para cortar los envíos en cualquier momento: **Implementar › Gestionar implementaciones › Archivar**.
