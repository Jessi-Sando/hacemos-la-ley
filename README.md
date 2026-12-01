# HACEMOS LA LEY — maqueta funcional

Experiencia educativa transmedia (simulación) para comprender cómo se forman las leyes nacionales en Argentina.
Trabajo final de Materiales Educativos Transmedia.

## Cómo verla en tu computadora
Abrí `index.html` con doble clic: funciona sin servidor (los contenidos están en `js/data.js`, no en JSON externos).
Opcional, con servidor local: `python -m http.server 8000` dentro de esta carpeta y abrí http://localhost:8000

## Estructura
- `index.html`: estructura general (barra superior, progreso, panel del expediente, aviso de simulación)
- `css/styles.css`, `css/responsive.css`: estética de collage (papel rasgado, títulos tipo marcador, dorado)
- `js/data.js`: TODO el contenido editable: roles, publicaciones, fuentes, podcast, proyecto, personajes del Congreso, glosario
- `js/legislative-process.js`: pantalla 6 y motor de escenarios (CN arts. 77–84)
- `js/screens.js`: pantallas 1–5, 7 y 8
- `js/expediente.js`: expediente digital, línea de tiempo y descarga del resumen
- `js/storage.js`: guardado en localStorage · `js/ui.js`: utilidades · `js/app.js`: navegación
- `js/universe-data.js`: contenidos de demostración de la portada y los ocho espacios (escuelas, episodios, notas, La Plaza, entrevistas, casos, recursos docentes, legado)
- `js/universe.js` y `css/universe.css`: portada del universo, espacios, filtros, formularios con guardado local y exportación
- `assets/images/`: ilustración de portada · `assets/audio/`: episodios del podcast · `assets/video/`: entrevista de demostración con subtítulos (.vtt)

## Espacios del universo
Portada (`#/inicio`) con el Congreso Virtual como experiencia central (`#/bienvenida` … `#/laboratorio`) y ocho espacios autónomos:
`#/podcast`, `#/diario`, `#/plaza`, `#/entrevistas`, `#/casos`, `#/profes`, `#/legado`, `#/escuelas`.

Escuelas, ciudades, cursos y producciones de esos espacios son **demostrativos** (insignia violeta). Los audios y el video de demostración usan voz sintética y se identifican como tales.
Lo que se carga en los formularios queda solo en el navegador (localStorage) y se puede exportar en .txt o .json; votos, comentarios y estados de revisión son simulados.

## Al publicar cambios
En `index.html`, los archivos se cargan con `?v=N`. Al cambiar CSS o JS, subí ese número para que los navegadores no usen la versión vieja.

## Publicar en GitHub Pages
1. Creá un repositorio nuevo en GitHub (por ejemplo `hacemos-la-ley`), público.
2. Subí el contenido de esta carpeta (que `index.html` quede en la raíz del repositorio).
3. En el repositorio: Settings → Pages → Source: «Deploy from a branch» → rama `main`, carpeta `/ (root)` → Save.
4. En uno o dos minutos queda publicado en `https://<tu-usuario>.github.io/hacemos-la-ley/`.

## Pendientes / desarrollos futuros
- Reemplazar audios y video de demostración por producciones reales (con autorización de voz e imagen). Para un episodio: guardar el archivo en `assets/audio/` y en `js/data.js` cambiar `audio: null` por la ruta (por ejemplo `'assets/audio/ep1.mp3'`). Aparece un reproductor y la transcripción queda desplegable.
- Ilustración de portada definitiva.
- Revisión docente de las simplificaciones institucionales señaladas en la app.
- Segunda etapa (requiere servidor): comunidad en línea, moderación y publicación efectiva de aportes, archivo permanente, registro institucional y usuarios autorizados.
