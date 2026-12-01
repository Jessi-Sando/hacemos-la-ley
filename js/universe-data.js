/* =====================================================================
   HACEMOS LA LEY — Universo ampliado (portada y espacios)
   ---------------------------------------------------------------------
   Todo lo que figura acá es MATERIAL DE DEMOSTRACIÓN: escuelas,
   ciudades, cursos, autores y producciones son inventados para mostrar
   cómo funcionaría el ecosistema. Las únicas referencias reales son
   normas y descripciones institucionales generales.
   ===================================================================== */
window.HLL = window.HLL || {};

HLL.U = {

  /* ------------------------------------------------------------------ */
  cities: ['Villa Aurora', 'Puerto Lumbre'],
  years: [2024, 2025, 2026],

  schools: [
    { id: 'aromos', name: 'Escuela Secundaria Los Aromos', city: 'Villa Aurora', gestion: 'Estatal', since: 2024,
      cursos: ['4.º A', '5.º A', '6.º A'],
      desc: 'Escuela donde empezó el proyecto. Su 6.º año coordina la primera temporada del podcast.' },
    { id: 'puente', name: 'Colegio del Puente', city: 'Villa Aurora', gestion: 'Privada', since: 2025,
      cursos: ['4.º B', '5.º B', '6.º B'],
      desc: 'Sostiene la redacción de «La letra chica» junto con Los Aromos.' },
    { id: 'rioclaro', name: 'Escuela Técnica Río Claro', city: 'Puerto Lumbre', gestion: 'Estatal', since: 2026,
      cursos: ['4.º 1.ª', '5.º 1.ª'],
      desc: 'Se sumó en 2026. Propuso el caso sobre transporte estudiantil.' }
  ],

  /* Espacios del universo (el Congreso Virtual es el central) */
  spaces: [
    { id: 'congreso', route: 'bienvenida', name: 'Congreso Virtual', icon: 'banca', dim: 'Núcleo narrativo',
      desc: 'Elegí tu rol y viví la experiencia legislativa: del reclamo en redes a la votación y la promulgación.' },
    { id: 'podcast', route: 'podcast', name: 'Voces que hacen la ley', icon: 'auris', dim: 'Narrativa y sonora',
      desc: 'Podcast por temporadas: el origen del conflicto, versiones contrapuestas y experiencias de escuelas.' },
    { id: 'diario', route: 'diario', name: 'La letra chica', icon: 'diario', dim: 'Periodística y documental',
      desc: 'Diario digital estudiantil con dos secciones: ficción del universo y experiencias reales.' },
    { id: 'plaza', route: 'plaza', name: 'La Plaza', icon: 'plaza', dim: 'Participativa',
      desc: 'Preguntas, propuestas, encuestas y convocatorias entre escuelas, con moderación docente.' },
    { id: 'entrevistas', route: 'entrevistas', name: 'La política en primera persona', icon: 'camara', dim: 'Vínculo institucional',
      desc: 'Entrevistas de estudiantes a actores institucionales de los niveles municipal, provincial y nacional.' },
    { id: 'casos', route: 'casos', name: 'Laboratorio de futuras leyes', icon: 'foco', dim: 'Narrativa y creativa',
      desc: 'Creá nuevos casos a partir de problemas de tu entorno para futuras partidas del Congreso Virtual.' },
    { id: 'profes', route: 'profes', name: 'Sala de profesores', icon: 'libro', dim: 'Pedagógica',
      desc: 'Experiencias de aula, fichas de actividades y recursos descargables para docentes.' },
    { id: 'legado', route: 'legado', name: 'El legado', icon: 'archivo', dim: 'Temporal y acumulativa',
      desc: 'Archivo de generaciones: proyectos, episodios, notas y preguntas para retomar.' },
    { id: 'escuelas', route: 'escuelas', name: 'Nuestras escuelas', icon: 'escuela', dim: 'Territorial',
      desc: 'Directorio de escuelas participantes, sus cursos, producciones y convocatorias compartidas.' }
  ],

  /* Trayectoria sugerida (no es una división rígida) */
  trajectory: [
    { curso: '4.º', title: 'Explorar y participar', text: 'Escuchar el podcast, recorrer el Congreso Virtual, asumir roles, identificar problemas, formular preguntas y debatir.' },
    { curso: '5.º', title: 'Investigar y producir', text: 'Contrastar información, hacer entrevistas, redactar artículos, formular propuestas y ampliar historias.' },
    { curso: '6.º', title: 'Crear, coordinar y dejar un legado', text: 'Coordinar temporadas y redacciones, acompañar a los cursos anteriores, diseñar casos y preparar materiales para quienes vienen.' }
  ],

  /* Convocatorias abiertas (demostrativas) */
  calls: [
    { id: 'c1', title: 'Segunda temporada del podcast: buscamos historias', space: 'podcast', schools: ['aromos', 'puente', 'rioclaro'], until: 'Abril 2027',
      text: 'El 6.º A de Los Aromos coordina la temporada 2. Pueden proponer temas, guiones o entrevistas desde cualquier curso.' },
    { id: 'c2', title: 'Redacción interescolar de «La letra chica»', space: 'diario', schools: ['puente', 'aromos'], until: 'Marzo 2027',
      text: 'Se arma un equipo con estudiantes de tres escuelas para cubrir la jornada anual de proyectos.' },
    { id: 'c3', title: 'Visita al Concejo Deliberante de Villa Aurora', space: 'entrevistas', schools: ['aromos', 'puente'], until: 'Noviembre 2026',
      text: 'Salida pedagógica para observar una sesión y realizar entrevistas. Requiere autorización de las familias.' },
    { id: 'c4', title: 'Jornada anual: presentá un caso nuevo', space: 'casos', schools: ['aromos', 'puente', 'rioclaro'], until: 'Diciembre 2026',
      text: 'Los casos revisados por docentes se presentan en la jornada y pueden sumarse a futuras partidas.' }
  ],

  /* ------------------------------------------------------------------ */
  /* 01 · Podcast — temporadas y episodios                              */
  podcast: [
    { season: 1, year: 2026, title: 'Temporada 1 · Una demanda llega al Congreso', coord: 'aromos', coordCurso: '6.º A',
      episodes: [
        { id: 'ep-origen', n: 1, kind: 'ficcion', title: 'El origen: lo que pasó en el grupo del curso', school: 'aromos', curso: '6.º A', year: 2026,
          desc: 'Reconstruye cómo empezó todo: una foto editada, un grupo que se ríe y una estudiante que decide no quedarse callada.',
          audio: 'assets/audio/t1-ep1-origen.m4a', duration: '1:59',
          transcript: [
            ['Narradora', 'Esto es «Voces que hacen la ley». Lo que vas a escuchar es una ficción creada por estudiantes para el Congreso Virtual.'],
            ['Narradora', 'Martes, once de la noche. En el grupo del curso aparece una foto. Es Mía, pero no es Mía: alguien la editó.'],
            ['Valentina', 'Al principio todos mandaban emojis. Después nadie decía nada. Y al otro día, en la escuela, era como si no hubiera pasado.'],
            ['Tomás', 'Le pregunté a una profe qué hacíamos. Me dijo que quería ayudar, pero que no sabía cómo, que no había un protocolo.'],
            ['Valentina', 'Ahí pensé: esto no le pasa solo a Mía. Si no hay reglas, cada escuela hace lo que puede.'],
            ['Narradora', 'Esa noche, Valentina escribió una publicación: «No alcanza con pedirles a los estudiantes que se cuiden». Al día siguiente, la compartieron cientos de veces.'],
            ['Narradora', 'Lo que sigue lo podés vivir en el Congreso Virtual: ¿puede una demanda convertirse en ley?']
          ],
          related: [{ href: '#/bienvenida', label: 'Jugar el caso en el Congreso Virtual' }, { href: '#/diario/a-campana', label: 'Leer la nota en La letra chica' }] },
        { id: 'pod1', n: 2, kind: 'ficcion', fromDossier: true, school: 'aromos', curso: '5.º A', year: 2026,
          desc: 'Estudiantes cuentan dónde empieza el acoso digital y qué le pedirían a una ley.',
          related: [{ href: '#/investigar', label: 'Usarlo como evidencia en el Congreso Virtual' }] },
        { id: 'pod2', n: 3, kind: 'ficcion', fromDossier: true, school: 'puente', curso: '5.º B', year: 2026,
          desc: 'Una orientadora y una directora explican qué pasa del otro lado.',
          related: [{ href: '#/investigar', label: 'Usarlo como evidencia en el Congreso Virtual' }] },
        { id: 'pod3', n: 4, kind: 'ficcion', fromDossier: true, school: 'rioclaro', curso: '5.º 1.ª', year: 2026,
          desc: 'El debate federal: ¿puede un programa nacional funcionar igual en todo el país?',
          related: [{ href: '#/investigar', label: 'Usarlo como evidencia en el Congreso Virtual' }] },
        { id: 'ep-aula', n: 5, kind: 'experiencia', title: 'Experiencias: así debatimos en 5.º A', school: 'aromos', curso: '5.º A', year: 2026,
          desc: 'Episodio de experiencias (demostrativo): un curso cuenta cómo fue la sesión simulada y qué discutieron.',
          audio: 'assets/audio/t1-ep5-aula.m4a', duration: '0:34',
          transcript: [
            ['Conductora', 'En este episodio no hay ficción: escuchamos cómo un curso vivió la sesión simulada. Es un ejemplo de demostración.'],
            ['Estudiante de 5.º', 'Nos tocó ser el Senado. Lo más difícil fue que el proyecto llegaba sin decir cómo se pagaba.'],
            ['Estudiante de 5.º', 'Votamos con modificaciones y volvió a Diputados. No sabíamos que podía pasar eso.'],
            ['Conductora', '¿Qué se llevan de la experiencia?'],
            ['Estudiante de 5.º', 'Que una ley no sale porque alguien la pide en redes. Hay que convencer, cambiar el texto y conseguir los votos.']
          ],
          related: [{ href: '#/diario/a-sesion', label: 'Ver la crónica en La letra chica' }, { href: '#/plaza', label: 'Seguir la conversación en La Plaza' }] }
      ] }
  ],

  /* ------------------------------------------------------------------ */
  /* 02 · Diario — La letra chica                                       */
  topics: ['Violencia digital', 'Funcionamiento del Congreso', 'Transporte estudiantil', 'Ambiente', 'Inteligencia artificial', 'Vida escolar'],

  articles: [
    { id: 'a-campana', section: 'ficcion', featured: true, title: 'La campaña #NoAlAcosoDigital llega al Congreso', school: 'puente', curso: '5.º B', year: 2026, topic: 'Violencia digital',
      lead: 'Un diputado ficticio anunció que presentará un proyecto para crear un programa nacional de prevención y acompañamiento.',
      body: 'La campaña empezó con una publicación de Valentina Ríos, estudiante de 17 años (personaje ficticio). En pocos días sumó testimonios y adhesiones, pero también críticas: hay quienes sostienen que ya existen normas sobre convivencia escolar y quienes temen que la «prevención» termine en vigilancia.\n\nEl diputado Ramiro Acosta (personaje ficticio) recogió el reclamo. «Una demanda no es todavía una ley», recordó una integrante de la Red Nadie Se Banca Solo: ahora empieza el trámite.',
      related: [{ href: '#/podcast/ep-origen', label: 'Escuchar el origen del conflicto' }, { href: '#/bienvenida', label: 'Jugar el caso' }] },
    { id: 'a-federal', section: 'ficcion', title: 'Ministras provinciales piden acordar el programa en el Consejo Federal', school: 'rioclaro', curso: '5.º 1.ª', year: 2026, topic: 'Funcionamiento del Congreso',
      lead: 'Tres autoridades educativas (personajes ficticios) advierten que, sin acuerdo con las provincias, la aplicación será desigual.',
      body: 'La carta, que forma parte del universo ficticio del Congreso Virtual, plantea que las escuelas son gestionadas por las provincias y que un programa nacional necesita concertación y recursos. El Senado, como cámara revisora, podría introducir cambios.',
      related: [{ href: '#/podcast/pod3', label: 'Escuchar el episodio sobre el debate federal' }] },
    { id: 'a-sesion', section: 'experiencia', featured: true, title: 'Crónica: así fue la sesión simulada en Los Aromos', school: 'aromos', curso: '5.º A', year: 2026, topic: 'Funcionamiento del Congreso',
      lead: 'Nota de demostración que muestra cómo se publicaría una experiencia real de aula.',
      body: 'Durante dos horas, el curso se dividió en bancas, organizaciones, periodistas y asesores. La discusión más larga fue sobre el financiamiento. El proyecto obtuvo media sanción y el grupo que hacía de Senado lo devolvió con cambios.\n\nAl cierre, la docente propuso comparar lo que pasó en la simulación con el recorrido de una ley real.',
      related: [{ href: '#/podcast/ep-aula', label: 'Escuchar el episodio del curso' }] },
    { id: 'a-concejo', section: 'experiencia', title: 'Visitamos el Concejo Deliberante (nota de ejemplo)', school: 'puente', curso: '6.º B', year: 2025, topic: 'Funcionamiento del Congreso',
      lead: 'Ejemplo de cobertura de una salida pedagógica a un órgano legislativo municipal.',
      body: 'La nota muestra cómo se registraría una visita: qué se observó en la sesión, qué preguntas surgieron y qué diferencias encontraron entre una ordenanza municipal y una ley nacional.',
      related: [{ href: '#/entrevistas/e-concejala', label: 'Ver la entrevista de demostración' }] },
    { id: 'a-colectivo', section: 'experiencia', title: 'Cuánto tardamos en llegar a la escuela: una encuesta en 4.º año', school: 'rioclaro', curso: '4.º 1.ª', year: 2026, topic: 'Transporte estudiantil',
      lead: 'Ejemplo de nota que nace de una conversación en La Plaza y termina en un caso nuevo.',
      body: 'La pregunta apareció en La Plaza y el curso decidió investigar. La nota explica cómo armaron la encuesta (sin datos personales) y qué propuestas surgieron. El caso quedó en revisión en el Laboratorio de futuras leyes.',
      related: [{ href: '#/plaza', label: 'Ver la conversación en La Plaza' }, { href: '#/casos', label: 'Ver el caso en el Laboratorio' }] },
    { id: 'a-ia', section: 'ficcion', title: 'Una app que corrige pruebas desata un nuevo conflicto (relato)', school: 'aromos', curso: '6.º A', year: 2025, topic: 'Inteligencia artificial',
      lead: 'Relato ficticio escrito como semilla de un caso futuro.',
      body: 'En una escuela imaginaria, una aplicación de inteligencia artificial empieza a corregir las evaluaciones. Algunos estudiantes celebran; otros preguntan quién revisa los errores y qué pasa con sus datos.',
      related: [{ href: '#/casos', label: 'Ver el caso en el Laboratorio' }] }
  ],

  /* ------------------------------------------------------------------ */
  /* 03 · La Plaza                                                       */
  plazaTypes: ['Pregunta', 'Propuesta', 'Encuesta', 'Convocatoria', 'Debate'],
  plaza: [
    { id: 'p1', type: 'Pregunta', topic: 'Violencia digital', school: 'aromos', curso: '4.º A', year: 2026,
      text: '¿Una ley nacional puede decirle a cada escuela qué hacer, o eso lo decide cada provincia?',
      comments: [{ school: 'rioclaro', curso: '5.º 1.ª', text: 'En el caso del Congreso Virtual el Senado discute justo eso. Lo pueden probar jugando de senador/a.' }] },
    { id: 'p2', type: 'Encuesta', topic: 'Transporte estudiantil', school: 'rioclaro', curso: '4.º 1.ª', year: 2026,
      text: '¿Cuánto tardás en llegar a la escuela?',
      options: ['Menos de 20 minutos', 'Entre 20 y 45 minutos', 'Más de 45 minutos'], votes: [4, 7, 5],
      comments: [] },
    { id: 'p3', type: 'Propuesta', topic: 'Ambiente', school: 'puente', curso: '5.º B', year: 2026,
      text: 'Propongo un caso nuevo sobre reciclaje en escuelas: quién se hace cargo, el municipio o la provincia.',
      comments: [{ school: 'aromos', curso: '6.º A', text: 'Podría servir para comparar niveles: ordenanza municipal o ley provincial.' }] },
    { id: 'p4', type: 'Convocatoria', topic: 'Funcionamiento del Congreso', school: 'aromos', curso: '6.º A', year: 2026,
      text: 'Armamos la segunda temporada del podcast. ¿Quién se suma a grabar entrevistas en marzo?', comments: [] },
    { id: 'p5', type: 'Debate', topic: 'Inteligencia artificial', school: 'aromos', curso: '5.º A', year: 2025,
      text: '¿Debería haber reglas sobre el uso de inteligencia artificial en las evaluaciones? ¿Quién las pondría?',
      comments: [{ school: 'puente', curso: '6.º B', text: 'Antes de una ley, cada escuela podría acordar normas de convivencia.' }] }
  ],

  /* ------------------------------------------------------------------ */
  /* 04 · La política en primera persona                                */
  levels: {
    municipal: { label: 'Municipal', body: 'Concejo Deliberante', text: 'En los municipios, el Concejo Deliberante sanciona ordenanzas sobre asuntos locales. Su organización depende de la Constitución y las leyes de cada provincia.' },
    provincial: { label: 'Provincial', body: 'Legislatura provincial', text: 'Cada provincia tiene su legislatura (en algunas, de una cámara; en otras, de dos), que sanciona leyes provinciales, por ejemplo sobre su sistema educativo.' },
    nacional: { label: 'Nacional', body: 'Congreso de la Nación', text: 'El Congreso, con la Cámara de Diputados y el Senado, sanciona leyes nacionales según los artículos 77 a 84 de la Constitución.' }
  },
  interviews: [
    { id: 'e-concejala', name: 'Concejala de Villa Aurora', demo: true, role: 'Integrante del Concejo Deliberante', level: 'municipal', date: '2026-10-14',
      school: 'aromos', curso: '6.º A', year: 2026, topics: ['Demandas ciudadanas', 'Competencias'],
      video: 'assets/video/entrevista-concejala-demo.mp4', captions: 'assets/video/entrevista-concejala-demo.vtt', poster: 'assets/video/entrevista-concejala-demo.jpg',
      origin: 'Las preguntas surgieron de una partida del Congreso Virtual: ¿cómo entra una demanda ciudadana? ¿quién puede decidir sobre las escuelas?',
      transcript: [
        ['Estudiante', '¿Cómo llega un reclamo de los vecinos al Concejo Deliberante?'],
        ['Concejala', 'Hay distintos caminos: vecinos e instituciones pueden acercar notas o propuestas, y quienes integramos el Concejo podemos tomarlas y presentar un proyecto. Después se estudia en comisión y se vota. Los detalles dependen de las normas de cada municipio y provincia.'],
        ['Estudiante', '¿El municipio puede hacer una regla sobre acoso digital en las escuelas?'],
        ['Concejala', 'Depende de las competencias. Las escuelas secundarias suelen depender de la provincia. El municipio puede impulsar campañas, convenios o espacios de escucha. Por eso es importante saber qué nivel del Estado decide cada cosa.']
      ] },
    { id: 'e-asesor', name: 'Asesor parlamentario', demo: true, role: 'Equipo técnico de un despacho del Congreso', level: 'nacional', date: '2025-09-02',
      school: 'puente', curso: '6.º B', year: 2025, topics: ['Proyectos que no se tratan', 'Implementación'],
      video: null,
      origin: 'Preguntas pensadas a partir de un proyecto que, en la simulación, quedó sin financiamiento.',
      transcript: [
        ['Estudiante', '¿Por qué algunos proyectos nunca llegan a tratarse?'],
        ['Asesor', 'Se presentan muchos más proyectos de los que se pueden tratar. Para avanzar necesitan dictamen de comisión y lugar en una sesión, y eso depende de prioridades y acuerdos.'],
        ['Estudiante', '¿Qué pasa si una ley se aprueba pero no tiene presupuesto?'],
        ['Asesor', 'Puede quedar vigente pero con dificultades para aplicarse. Por eso, en los proyectos se discute de dónde saldrán los recursos.']
      ] },
    { id: 'e-legisladora', name: 'Legisladora provincial', demo: true, role: 'Integrante de una legislatura provincial', level: 'provincial', date: '2026-06-20',
      school: 'rioclaro', curso: '5.º 1.ª', year: 2026, topics: ['Educación', 'Desacuerdos en un bloque'],
      video: null,
      origin: 'Preguntas que surgieron de una partida en la que un bloque se dividió al votar.',
      transcript: [
        ['Estudiante', '¿Qué pasa cuando en un mismo bloque no están de acuerdo?'],
        ['Legisladora', 'Se discute adentro del bloque y a veces se acuerda votar dividido o proponer cambios al texto. El voto es de cada legisladora y legislador.']
      ] }
  ],

  /* ------------------------------------------------------------------ */
  /* 05 · Sala de profesores                                             */
  experiences: [
    { id: 'x1', title: 'Sesión simulada en dos clases', materia: 'Construcción de Ciudadanía', school: 'aromos', curso: '5.º A', year: 2026,
      text: 'Primera clase: Congreso Virtual individual con roles asignados. Segunda clase: puesta en común y sesión presencial. Lo que funcionó: asignar roles para que estén todos representados. Dificultad: el tiempo para el debate en comisión.' },
    { id: 'x2', title: 'Adaptación para conectividad limitada', materia: 'Política y Ciudadanía', school: 'rioclaro', curso: '5.º 1.ª', year: 2026,
      text: 'Se imprimió el expediente y las fichas de rol. Un solo dispositivo por grupo para registrar decisiones. La transcripción del podcast se leyó en voz alta.' },
    { id: 'x3', title: 'Del caso a la nota periodística', materia: 'Comunicación', school: 'puente', curso: '6.º B', year: 2025,
      text: 'Los estudiantes con rol de periodista escribieron notas para La letra chica. Se trabajó la diferencia entre hecho, opinión y propuesta.' }
  ],
  activities: [
    { id: 'f1', title: 'Mapa de actores de un problema público', materia: 'Ciudadanía', duracion: '80 minutos', curso: '4.º',
      objetivo: 'Distinguir demanda ciudadana, iniciativa legislativa y competencias institucionales.',
      pasos: ['Leer las publicaciones de La demanda (pantalla 3).', 'Listar actores y qué puede hacer cada uno.', 'Ubicar quién puede presentar un proyecto (CN art. 77) y qué es la iniciativa popular (CN art. 39).', 'Puesta en común.'],
      materiales: 'Congreso Virtual, pantalla 3. Constitución Nacional.' },
    { id: 'f2', title: 'Comisión en el aula', materia: 'Política y Ciudadanía', duracion: '2 módulos', curso: '5.º',
      objetivo: 'Argumentar y negociar modificaciones sobre financiamiento, federalismo y privacidad.',
      pasos: ['Repartir los cinco roles.', 'Cada grupo prepara su posición con su ficha de investigación.', 'Debate en comisión con tiempos pautados.', 'Redactar un dictamen de mayoría y uno de minoría.'],
      materiales: 'Expediente digital descargado. Ficha de rol.' },
    { id: 'f3', title: 'Diseñar un caso para la próxima generación', materia: 'Proyecto interdisciplinario', duracion: '3 a 4 semanas', curso: '6.º',
      objetivo: 'Crear un caso nuevo con personajes, fuentes verificables y desenlaces posibles.',
      pasos: ['Elegir un problema del entorno.', 'Investigar normas y competencias reales.', 'Completar el formulario del Laboratorio de futuras leyes.', 'Revisión docente y presentación en la jornada anual.'],
      materiales: 'Laboratorio de futuras leyes. Fuentes oficiales.' }
  ],

  /* ------------------------------------------------------------------ */
  /* 06 · Laboratorio de futuras leyes — casos                           */
  caseStatus: ['Borrador', 'En revisión docente', 'Aprobado para adaptar', 'Incorporado al Congreso Virtual'],
  cases: [
    { id: 'k-digital', title: 'Violencia digital en ámbitos educativos', topic: 'Violencia digital', status: 'Incorporado al Congreso Virtual', school: 'aromos', year: 2026,
      problem: 'Situaciones de acoso digital entre estudiantes sin protocolos claros en las escuelas.',
      context: 'Una campaña juvenil instala el tema y un diputado presenta un proyecto.',
      characters: 'Cinco roles: diputado/a, senador/a, organización social, periodista, asesor/a.',
      conflict: 'Financiamiento, federalismo y privacidad.',
      sources: 'CN arts. 39 y 77–84; leyes 26.892, 27.590, 26.206, 25.326.',
      proposal: 'Programa nacional de prevención y acompañamiento.',
      outcomes: 'Rechazo, ley, ley con veto parcial o modificación del Senado.',
      link: '#/bienvenida' },
    { id: 'k-transporte', title: 'Transporte estudiantil', topic: 'Transporte estudiantil', status: 'En revisión docente', school: 'rioclaro', year: 2026,
      problem: 'Estudiantes que tardan mucho en llegar a la escuela o no tienen transporte en ciertos horarios.',
      context: 'Una encuesta en La Plaza muestra diferencias entre barrios (datos de ejemplo).',
      characters: 'Concejal/a, empresa de transporte, centro de estudiantes, periodista, funcionaria provincial.',
      conflict: '¿Lo resuelve el municipio, la provincia o un acuerdo entre ambos?',
      sources: 'Pendiente: normativa municipal y provincial aplicable.',
      proposal: 'Ordenanza de boleto y frecuencias en horario escolar.',
      outcomes: 'Aprobación, rechazo o derivación a convenio provincial.' },
    { id: 'k-ia', title: 'Inteligencia artificial en la evaluación', topic: 'Inteligencia artificial', status: 'Borrador', school: 'aromos', year: 2025,
      problem: 'Uso de herramientas de inteligencia artificial para corregir y producir trabajos.',
      context: 'Relato «Una app que corrige pruebas» de La letra chica.',
      characters: 'Estudiantes, docentes, familias, empresa tecnológica, especialista en datos.',
      conflict: 'Innovación, equidad y protección de datos.',
      sources: 'Pendiente de investigación.',
      proposal: 'Pautas para el uso de inteligencia artificial en escuelas.',
      outcomes: 'A definir.' }
  ],

  /* ------------------------------------------------------------------ */
  /* 07 · El legado — archivo simulado                                    */
  formats: ['Proyecto', 'Episodio', 'Artículo', 'Pregunta pendiente', 'Recomendación', 'Historia'],
  legacy: [
    { id: 'l1', year: 2024, school: 'aromos', topic: 'Vida escolar', format: 'Pregunta pendiente', title: '¿Quién decide las normas de convivencia de una escuela?',
      summary: 'Pregunta que dejó la primera generación y que dio origen al proyecto.', link: '#/plaza' },
    { id: 'l2', year: 2025, school: 'puente', topic: 'Inteligencia artificial', format: 'Proyecto', title: 'Pautas para el uso de inteligencia artificial (no prosperó)',
      summary: 'En la simulación quedó sin dictamen por falta de acuerdo. Puede retomarse con información nueva.', link: '#/casos' },
    { id: 'l3', year: 2025, school: 'aromos', topic: 'Funcionamiento del Congreso', format: 'Recomendación', title: 'Recomendaciones de 6.º A para quienes empiezan',
      summary: '«Lean el expediente antes de debatir. Y no se olviden de preguntar de dónde sale la plata».', link: '#/bienvenida' },
    { id: 'l4', year: 2026, school: 'aromos', topic: 'Violencia digital', format: 'Episodio', title: 'El origen: lo que pasó en el grupo del curso',
      summary: 'Primer episodio de la temporada 1 del podcast.', link: '#/podcast/ep-origen' },
    { id: 'l5', year: 2026, school: 'puente', topic: 'Violencia digital', format: 'Artículo', title: 'La campaña #NoAlAcosoDigital llega al Congreso',
      summary: 'Nota de la sección ficción de La letra chica.', link: '#/diario/a-campana' },
    { id: 'l6', year: 2026, school: 'rioclaro', topic: 'Transporte estudiantil', format: 'Historia', title: 'La parada que no existía',
      summary: 'Relato que acompaña el caso de transporte estudiantil.', link: '#/casos' }
  ]
};
