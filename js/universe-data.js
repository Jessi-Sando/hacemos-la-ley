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
          related: [{ href: '#/diario/a-sesion', label: 'Ver la crónica en La letra chica' }, { href: '#/plaza', label: 'Seguir la conversación en La Plaza' }] },
        {"id": "ep-debate-responde", "n": 6, "kind": "debate", "title": "¿Quién responde por el acoso digital escolar?", "school": "equipo", "curso": "Producción del equipo", "year": 2026, "desc": "Debate entre dos voces: el acoso digital que ocurre de noche, ¿le toca a la familia o a la escuela? Retoma lo que vivieron Mía, Valentina, Tomás y la profe Laura.", "audio": "assets/audio/t1-ep6-quien-responde.m4a", "duration": "16:01", "ai": true, "timed": true, "transcript": [["00:00", "Bienvenidos a este espacio de análisis y confrontación de ideas. Un martes, 11 de la noche, un grupo de chat, de 42 estudiantes. Y bueno, alguien envía una foto de Mía, una chica de 15 años. Que no es una foto cualquiera, digamos. Exacto. Está editada para burlarse de ella. De inmediato aparece una emoji, después dos, después, no sé, 20. Una locura. Totalmente. Son risas digitales, notificaciones en cadena. Tipo una avalancha que le cambia la vida a un adolescente, mientras se está sentada en su propia cama. Y al día siguiente, Mía no asiste a la escuela. Es decir, que ustedes que están del otro lado sumándose a nuestra mesa, gracias por acompañarnos, hoy desarmamos esa línea invisible y muchas veces conflictiva, donde termina la familia y empieza la institución escolar. Ni es una línea que está al rojo vivo, ¿viste?"], ["00:45", "Porque a partir de este incidente que mencionas, del caso de Mía, otra alumna del colegio, Valentina, de 17 años, decide ser un reclamo público. O sea, ella exige herramientas institucionales para frenar esto, pero la respuesta que recibe de una parte de la comunidad es tajante. Bastante dura, sí. Le dicen que es una exageración y que el acoso digital a la noche es un tema que deben resolver estrictamente las familias. Bueno, y mi postura en este intercambio, defendiendo la línea del reclamo de Valentina, es que el Estado y las escuelas tienen que contar con protocolos institucionales legales claros para intervenir. Porque el impacto de estos hechos, por más que ocurran a las 11 de la noche, está ya irremediablemente dentro del aula la mañana siguiente. Y mi rol, hoy en cambio, será explorar la validez de esas críticas a Valentina."], ["01:30", "Voy a sostener que el acoso digital que ocurre fuera del horario escolar pertenece fundamentalmente a la esfera privada, a la intimidad del hogar, digamos, y es responsabilidad de las familias, no de la maquinaria estatal ni del colegio. Mira, para entender por qué defiendo el enfoque institucional y por qué necesitamos protocolos, tenemos que mirar el mecanismo de lo que pasó al día siguiente. El miércoles por la mañana, el banco de Mía está vacío. No fue a la escuela. Claro, el impacto físico. Exacto. Esto rompe con la idea de que lo digital no es real, ¿viste? Un hecho que ocurre en la esfera virtual a las 11 de la noche tiene un efecto físico, tangible y directo sobre el derecho a la educación de un estudiante. O sea, el problema trasciende por completo la pantalla del celular. Sí, el daño cruzó esa frontera, seguro."], ["02:15", "Y fíjate lo que pasa cuando Valentina, angustiada por la situación, se acerca a la profe Laura para pedir ayuda. Nos encontramos con una parálisis total del sistema. Sí, la respuesta de la docente es durísima. Es reveladora, en realidad. Laura le dice, cito textual, quiero ayudar, pero no sé bien cómo seguir. No tenemos un protocolo para esto. Esa frase nos demuestra empíricamente que dejar este tipo de incidentes en un supuesto ámbito privado familiar genera un vacío jurisdiccional peligrosísimo. Entiendo a dónde apuntas. Es que la escuela se convierte en un territorio donde el daño está latente. El trauma camina por los pasillos, […] Y, por lo tanto, la demanda de Valentina es clave. Ella dice no alcanza con pedirles a los estudiantes que se cuiden. Pedir cuidado individual no sirve cuando la dinámica de agresión es colectiva."], ["03:00", "Necesitamos respuestas estructuradas desde la escuela. Entiendo a dónde apuntas con el vacío jurisdiccional, pero me parece que estás ignorando los límites empíricos del colegio. Yo lo abordo de otro lado. Detengámonos en las coordenadas de tiempo y espacio del incidente original. A ver. Martes 11 de la noche. La institución del Estado tiene un límite físico y temporal. O sea, a esa hora sus docentes están durmiendo, sus directivos están en sus casas, y hay una escena fundamental en este caso que define quién tiene la verdadera soberanía sobre ese espacio. ¿Te refieres a la madre? Exacto. Es cuando la madre de Valentina le grita desde otra habitación. Vale, apaga el celular que mañana madrugas. Bueno, sí, pero esa madre que manda apagar el celular está actuando, digamos, con lógicas del siglo XX frente a un arma del siglo XXI."], ["03:44", "Apagar la pantalla no detiene el acoso, solo ciega a la familia. Para, déjame terminar la idea porque la intervención de la madre demuestra quién tiene el control del entorno, del dispositivo y del horario en ese momento. Son los padres. Pero no controlan el grupo de WhatsApp. No, pero exigirle a la escuela que gestione un conflicto que ocurre literalmente en la cama de un adolescente bajo el techo de sus padres es cruzar una línea civil muy delicada. Por eso, los que comentaron la publicación de Valentina diciendo que eso lo tienen que resolver las familias no están poniendo una excusa reaccionaria ni les falta empatía, ¿viste? Yo creo que sí les falta un poco de visión sistémica. Es un argumento jurisdiccional válido. O sea, la escuela no puede ser omnipresente. Y pretender que lo sea es desdibujar el rol primordial que tiene la familia y la crianza."], ["04:25", "El problema de esa postura es que asume que el grupo de chat es un grupito de amigos que se juntó en el barrio. Y no lo es. La naturaleza misma de ese espacio desmiente la idea de que es puramente privado. Sigue siendo fuera de la escuela. Sí, pero estamos hablando de un grupo de 42 personas unidas por un único factor estructurante. La escuela. Ese chat es en la práctica un anexo digital del aula. Pero alojado en servidores privados y operado fuera del horario escolar. Sí, obvio. Pero la dinámica social que fomenta y sostiene esa interacción es netamente escolar. El capital social se juega ahí adentro. Pensá en la confesión de Tomás. Él tiene 16 años y admite con una honestidad brutal. Me reí porque todos se reían después me dio vergüenza. Es tremendo escucharlo."], ["05:07", "Ese todos es el curso. Es la presión de grupo moldeada durante horas en los pasillos de la escuela, pero trasladada a una pantalla a la noche. Y fíjate, nadie de esos 42 integrantes tuvo el coraje de escribir, Che, esto está mal. Sí, el silencio de los demás pesa un montón. Eso es lo que en sociología llamamos el efecto espectador. Si la escuela implementara capacitaciones y protocolos, podría romper esa inacción. Podría enseñarles ciudadanía digital temprana para desarticular esa mentalidad de manada. Bueno, ese argumento suena impecable en la teoría, pero te lo cuestiono de manera directa en la práctica. O sea, ¿puede realmente un protocolo escolar regular la presión de grupo a las 11 de la noche en una aplicación privada administrada por una corporación tecnológica?"], ["05:50", "A mí me hace mucho ruido. Es que no regula la aplicación, regula a los alumnos. Pero desafiemos esa idea del anexo digital mediado por el colegio. Si le exigimos a la escuela que intervenga en un chat de WhatsApp de trasnoche, ¿no le estamos empujando a asumir un rol policial sobre dispositivos privados que no le pertenecen? No, no se trata de un rol policial. Se trata de intervenir cuando el daño entra por la puerta de la escuela a las 8 de la mañana el día siguiente. Pero, escúchame, una cosa es que la escuela enseñe valores en el aula a las 10 de la mañana. Otra muy distinta es que un protocolo legal la obliga a intervenir, investigar y sancionar. Lo que 42 adolescentes hacen en sus propios teléfonos cuando están en piyama, ¿viste? Entiendo la diferencia, pero... El límite del alcance escolar tiene que existir. O sea, si el grupo del curso se junta en una plaza un sábado a la madrugada y se burlan de alguien, la escuela no manda a un preceptor a separarlos a la plaza."], ["06:39", "Intervienen o deberían intervenir las familias. Bueno, pretender que la familia resuelve el acoso escolar digital es como pedirle a un padre que regule el tráfico en la autopista. Sólo porque su hijo está manejando el auto. La analogía de la plaza falla en el mecanismo fundamental de lo que está pasando. ¿Por qué decís que falla? Porque en la plaza el acoso termina cuando cada uno se va a su casa. El eco se apaga. En el entorno digital, hablamos de un daño ubicuo. Es permanente. Las capturas de pantalla de la foto editada de Mía se multiplican. Es un acoso asincrónico. Sí, la viralización es terrible. Tal cual, el agresor tira la piedra a las 11 de la noche y la víctima sigue recibiendo las notificaciones a las 3 de la mañana y los vuelva a encontrar en el aula de manera ineludible. Pero el dispositivo por el cual entra ese ataque lo provee, lo paga y lo administra la familia."], ["07:24", "Y sin embargo el caso nos muestra la impotencia absoluta de los adultos en todos los frentes. Vos depositás una fe ciega en la capacidad de regulación de las familias. Volvamos a la profe Laura. A ver. Cuando Tomás escucha que una docente capacitada no sabe qué hacer, su reflexión es lógica. Él dice, si no sabe ella, quién sabe. Esa pregunta es el núcleo del reclamo institucional de Valentina. Seguramente muchos de los que nos escuchan pensarán lo mismo que esa madre. Tipo, basta con apagar el teléfono y listo, se termina el problema. Y para la madre en ese momento era la solución. Pero apagar el teléfono no borra el chat de los otros 41 celulares. Cuando dejamos esto a merced de cada hogar, ignoramos que las familias no siempre tienen las herramientas emocionales. Y muchas carecen por completo de la alfabetización digital para entender que un simple sticker puede devastar psicológicamente un chico."], ["08:10", "Para un poco porque acá estamos cayendo en una trampa argumental. Vos me estás diciendo que la familia carece de herramientas o de comprensión digital y que por eso el estado, a través del colegio, tiene que salir al rescate con un protocolo. Al rescate, a acompañar. Pero al pedirle a la escuela que se haga cargo de lo que pasa en la habitación de un adolescente a la medianoche, mientras la madre literalmente está a unos metros pidiéndole que apague el teléfono, lo que estamos haciendo es legitimar la delegación de las responsabilidades parentales. No es delegar. Es asumir que el ecosistema cambió. No, para mí es tapar un agujero enorme. Te lo planteó así. Cuando Valentina lleva este caso a la arena pública, exigiendo una solución legislativa bajo el numeral de hashtag no al acoso digital, ¿no estamos intentando curar con una ley una falla fundamental de la crianza en el hogar?"], ["08:58", "Es que no creo que sea sólo una falla de la crianza. Pero la madre de Valentina está físicamente ahí. Sin embargo, su intervención se limita a enfocarse en el rendimiento escolar del día siguiente, con eso de que mañana madrugas. Ignora el infierno social que se está cocinando en la pantalla. Crear un protocolo escolar para resolver esto es ponerle un parche institucional a una fractura familiar, ¿viste? Le estás pidiendo a la profe Laura que asuma el rol de madre digital porque los padres biológicos no entienden lo que pasa en Internet. Yo no lo veo como un parche, lo veo como la construcción indispensable de una red de contención frente a una realidad que ya nos pasó por encima. O sea, las leyes y los protocolos institucionales no están para reemplazar a la familia, están para moldear el comportamiento social y establecer un piso mínimo de garantías."], ["09:43", "Un piso que arranca tarde, a mi criterio. Y te explico por qué el abordaje individual familiar no sirve. Por la escala. La prueba de que esto es un problema sistémico y no una falla aislada de la mamá de Valentina o de los papás de Mía es la reacción a la publicación original. Tuvo muchísimas repercusiones, ¿cierto? Claro. Al día siguiente, su posteo tenía cientos de respuestas. Esto dejó de ser el drama privado de Mía. Valentina misma hace el click cuando escucha el audio de Mía. Un audio grabado en voz baja, casi escondidas donde Mía le confiesa, pensé que a nadie le importaba. Es desgarrador eso. Es fuertísimo. Ahí Valentina entiende el mecanismo del trauma y cito sus palabras. Se da cuenta de que le pasa a un montón de gente en un montón de escuelas."], ["10:25", "Con cientos de experiencias idénticas ya no puedes resolverlo pidiéndole a cada padre que vigile mejor el wifi de su casa. Entiendo la frustración, obvio. Necesitas que esa demanda pase de ser un hashtag a ser una política pública. Por eso el debate se traslada hacia alguien en el Congreso va a escuchar esto. Yo reconozco absolutamente la empatía de Valentina y el dolor de Mía, insisto, es innegable. Nadie discute que el daño de ese martes a la noche es real y profundo. Pero acá es donde el idealismo del protocolo choca contra la pared de la realidad jurídica y práctica. Y el propio relato nos da la pauta de este choque a través de la maduración de Tomás. Por lo que dice al final. Claro, el mismo chico que se reía por presión de grupo después confiesa yo pensaba que con publicar alcanzaba."], ["11:07", "Después aprendí que una demanda no es una ley. Falta un montón. Y tiene razón, falta un montón porque el proceso de convertir una demanda social en una herramienta legal es complejo pero es el único camino. Pero ese «falta un montón» es el desafío monumental de una ley que moldee el comportamiento. Perfecto, ahora explícame el cómo. Legislar sobre dinámicas digitales privadas, volátiles y muchas veces cifradas de extremo a extremo resulta jurídicamente una pesadilla. Hay formas, eh. Existen mecanismos. Pero cómo redactas una ley que obligue a un directivo de escuela a sancionar un emoji mandado a las 11 de la noche sin violar el derecho a la intimidad de ese menor o sin convertir a los docentes que ya están sobrepasados en auditores de redes sociales. Es que justamente el mecanismo de un protocolo bien diseñado no convierte al docente en auditor ni en policía."], ["11:53", "O sea, cómo funciona legalmente a través del principio de nexo. A ver. La ley no le pide a la escuela que patrulla el WhatsApp a la madrugada. Lo que la ley establece es que si un comportamiento originado en el ámbito digital privado genera una disrupción sustancial en el entorno educativo físico como que Mía no pueda ir a clases al día siguiente eh, la escuela tiene la obligación de intervenir. Pero eso ya es llegar tarde. No, el protocolo obliga a la institución a ofrecer mediación, contención psicológica […] sanciones disciplinarias dentro del colegio. Porque el derecho vulnerado es el acceso a la educación de Mía. Se legisla sobre el impacto en el aula, no sobre el servidor de la aplicación. Pero la línea causal es demasiado difusa, ¿viste? Por eso insisto en que los comentarios que tildaban la propuesta de Valentina de exagerada tienen un sustento empírico."], ["12:35", "No es que el sufrimiento de Mía sea una exageración. Lo que es exagerado y tal vez ingenuo es creer que la maquinaria legislativa tiene la fineza necesaria para resolver un conflicto de códigos adolescentes que nacen en la intimidad de una habitación. Una demanda justa, por más noble que sea, no siempre se traduce en una ley viable. Bueno, pero la dificultad técnica de redactar una ley no puede ser jamás de excusa para la inacción del Estado. Si la ley es compleja de redactar, porque roce el derecho a la intimidad, entonces el Congreso tiene que trabajar más, debatir más, convocar especialistas y ajustar los límites. Totalmente, pero sin falsas promesas. Lo que no podemos permitir es que por miedo a la complejidad jurisdiccional, la angustia siga recayendo injustamente sobre los hombros de pibes de 15 años."], ["13:17", "No se trata de miedo a la complejidad, se trata de no prometer soluciones mágicas desde el Estado para problemas que son socioculturales. Es que si el Estado y las escuelas siguen lavándose las manos, escudándose en la famosa esfera privada, el ciclo se va a repetir indefinidamente. Mía seguirá asumiendo que a nadie le importa, su banco seguirá vacío y docentes comprometidas como Laura seguirán sintiendo esa frustración paralizante de tener a una alumna llorando en frente y no tener un respaldo legal para actuar. La demanda de Valentina, su insistencia, es un grito para que la escuela deje de ser un espectador impotente frente a una violencia que entra a sus aulas en los bolsillos de sus alumnos. Cambiar el depende de la buena voluntad por una obligatoriedad institucional es para mí el primer paso indispensable. Y yo mantengo que, aunque el peso de esa angustia te rompa el corazón, exigir que el Estado resuelva un problema de convivencia nocturna a través de una ley puede ser ponerle maquillaje a una herida profunda."], ["14:10", "Es que si el tejido familiar está roto, si los padres le entregan un teléfono inteligente a un chico sin supervisión y sin enseñarle límites básicos de empatía, pretender que un protocolo escolar repare ese daño es una ilusión. El gran riesgo de pensar que todo se soluciona dictando una ley en el Congreso es que nos exime cómodamente de mirar hacia dentro de nuestras propias casas, y hacernos cargo de cómo estamos criando. Bueno, es indudable, escuchándonos debatir, que el límite entre la vida escolar y la vida digital privada hoy por hoy está completamente difuminado. Ya no hay una campana ni una puerta del colegio que separe ambos mundos. La violencia sincrónica viaja del chat al aula y del aula al chat de manera constante. Absolutamente difuminado. Y es justamente esa zona gris, digamos, esa superposición constante de jurisdicciones entre lo que le toca a la madre de Valentina y lo que le toca a la profe Laura. Lo que hace que el debate sea tan necesario y tan endemoniadamente complejo de resolver."], ["15:04", "Por eso, a ustedes que nos están escuchando este caso no pretende dejarles una respuesta masticada ni una moralina barata. La situación de Mía, el reclamo de Valentina y las dudas de Tomás los invitan a involucrarse, a tomar una postura activa. Nos invito a explorar esta complejidad asumiendo un rol dentro del Congreso Virtual de Hacemos la ley. Ya sea poniéndose en los zapatos de una diputada, de un senador, una periodista, una organización civil o una asesora. Tienen la oportunidad de ver por sí mismos al meterse en ese Congreso Virtual si una demanda genuina impulsada por el dolor de un grupo de estudiantes puede y, fundamentalmente, si debe convertirse en una ley aplicable en el mundo real. Las preguntas están sobre la mesa, los mecanismos expuestos y el recinto, virtual o no, está abierto para ustedes."], ["15:50", "Gracias por acompañarnos en este análisis profundo. Nos reencontramos la próxima vez para seguir desarmando las ideas que nos cruzan y los problemas que nos desafían. Hasta pronto. Un gusto debatir con vos, como siempre."]], "related": [{"href": "#/bienvenida", "label": "Tomá posición en el Congreso Virtual"}, {"href": "#/plaza", "label": "Seguí el debate en La Plaza"}]},
        {"id": "ep-debate-celular", "n": 7, "kind": "debate", "title": "¿La escuela puede revisar tu celular?", "school": "equipo", "curso": "Producción del equipo", "year": 2026, "desc": "Debate entre dos voces sobre el límite entre prevenir y vigilar: protocolos, privacidad, personal formado y desigualdad de recursos entre escuelas.", "audio": "assets/audio/t1-ep7-revisar-celular.m4a", "duration": "18:50", "ai": true, "timed": true, "transcript": [["00:00", "Bienvenidos a El Debate. Si nos estás escuchando y fuiste al colegio en los 90 o un poco antes, hacé un poco de memoria. Sí, otra época, totalmente distinta. Claro, porque históricamente, cuando hablábamos del ámbito escolar, había una frontera física y temporal, hiperclara. Exacto. El famoso timbre a las cinco de la tarde. Tal cual. Tocaba el timbre, agarraba la mochila, cruzabas ese portón pesado de hierro de la escuela y tu vida social, con todas sus luces y sus sombras, entraba en una pausa obligada. Sí, hasta el día siguiente. Adentro pasaba todo; afuera, nada. Exacto. Tu habitación era, digamos, un santuario. Las paredes del colegio contenían absolutamente todas las dinámicas. Claro. Pero hoy, ese portón de hierro se desmaterializó, está en nuestros bolsillos."], ["00:44", "Sí, totalmente. Pero queda abierto a las 24 horas del día, los siete días de la semana. Y las dinámicas que antes se quedaban en el recreo, ahora viajan con nosotros a la mesa familiar y lo que es peor, a la madrugada. Es que el portón quedó abierto permanentemente y, de hecho, te diría que se metió en la cama con los chicos. Sí, sí. Tal cual. Pero frente a esta realidad, a los que nos toca analizar políticas educativas, se nos plantea una cuerda floja imposible. A ver. O sea, si el colegio ya no tiene puertas ni paredes físicas, ¿realmente queremos que los directivos y los docentes también se metan en los bolsillos de los chicos? Claro, para vigilar ese espacio. Exacto. ¿Por qué es cierto que la frontera se borró para el daño? Pero, guarda, que también se borró para la privacidad."], ["01:28", "Y justamente por eso estamos hoy acá. Hoy vamos a meternos de lleno en el límite complejísimo, entre la vida digital privada y la convivencia escolar. Un tema súper urgente además. Totalmente. Para los que nos están escuchando, vamos a usar como columna vertebral los testimonios que llegaron al Congreso Virtual hace muy poco. Sí, impulsando la campaña No Al Acoso Digital. Esa misma. Puntualmente vamos a analizar lo que plantearon dos jóvenes, Valentina y Tomás. Ellos le pusieron voz y estructura a este reclamo. Y la tensión que vamos a atravesar es esta. ¿Tiene la escuela la potestad y la obligación de intervenir en los conflictos que nacen en los celulares privados? Claro. O darles ese poder es cruzar una línea peligrosísima hacia la vigilancia sobre los pibes. Exacto."], ["02:10", "Yo arranco marcando la cancha. Sostengo que la escuela es el ámbito ineludible de intervención. Bueno, ahí vamos a chocar un poco. Ya sé, ya sé. Pero pensalo así. El daño digital siempre, siempre termina detonando en el aula física. Y la ley tiene que garantizarle a las escuelas los recursos para abordarlo de frente. Claro, yo vengo a pararme en la vereda de enfrente acá. A ver. Nadie niega el daño enorme que esto genera, ¿no? Es absolutamente real. Yo misma lo reconozco. Pero legislar para que la escuela intervenga obligatoriamente sobre los dispositivos de los alumnos es abrirle la puerta a una vigilancia adulta desmedida. Mi postura es que cualquier enfoque legal tiene que estar puesto antes que nada en ponerle un límite estricto a esa autoridad escolar. Claro, limitarla."], ["02:53", "Exacto. Y en escuchar cómo viven esto a los propios estudiantes, antes de imponerles manuales de disciplina redactados desde un escritorio. Bueno, a ver. Entremos directamente en la mecánica de cómo funciona el acoso y porque, creo que si no entendemos esto, le erramos al diagnóstico. Sí, me parece fundamental hacer esa radiografía. Totalmente. Cuando escuchás a Valentina en el Congreso Virtual, ella hace una disección, te diría, quirúrgica del acoso contemporáneo. Ella dice que todo arranca en el grupo del curso. Y menciona tres cosas muy precisas, ¿eh? Una captura, un sticker con tu cara, un audio que alguien reenvía. Cosas de todos los días para ellos. Exacto. Frenemos un segundo en esto. No estamos hablando de un empujón en el recreo, o de un insulto en la calle que se lo lleva el viento. No, obvio."], ["03:36", "Es otra materialidad. Hablamos una extensión digitalizada de la misma jerarquía social del aula. Un sticker no es solo una imagen. Claro, es un mensaje en sí mismo. Es una burla empaquetada, descontextualizada, que se vuelve escalable y repetible al infinito. Vibran los bolsillos de 40 compañeros al mismo tiempo. Y eso es brutal. Históricamente, frente a esto, la escuela ha dicho, bueno, esto pasa fuera, es jurisdicción de la familia, nosotros no nos metemos. ¿Qué era la excusa clásica, sí? Pero el tejido social del aula se rompe con ese sticker. La herida digital puede arrancar en un chat, pero supura en el pupitre al día siguiente. No puedes mirar para otro lado. Coincido, ¿eh? Coincido en que la descripción de Valentina es brutalmente exacta. O sea, el sufrimiento está documentado y es genuino."], ["04:22", "Pero el problema acá no es la radiografía del daño. Es este, el tratamiento institucional que queremos recetar. Ok. Fíjate lo que pasó con la propia campaña. Tomás, el otro chico que expuso, rescata una crítica que les hizo otro joven por redes sociales. Sí, me acuerdo. Y esa crítica es el núcleo de mi argumento. El chico les escribió, que prevención no termine siendo que nos revisen el celular. Una frase fortísima. Totalmente. Y Tomás agarra esto, le da la razón y dice textualmente, tiene razón, nosotros no pedimos que nos vigilen. Claro. El pánico de los chicos es real, si vos le exigís por ley a una escuela tradicional que controle un fenómeno que es puramente digital e hiper íntimo, esa escuela va a derivar en políticas de control."], ["05:07", "Vos decís que por la lógica de la escuela, digamos. Exacto. Las escuelas suelen funcionar con lógicas muy verticalistas. Es la idea del panóptico, ¿no? Claro, la sensación carcelaria. Tal cual. Esa sensación de que, como la escuela tiene que prevenir el acoso, entonces siente que tiene derecho a auditar de que se ríen, que mandan y que no mandan los alumnos en sus grupos de WhatsApp. Sí, te entiendo el punto. En vez de cuidar, terminás instaurando un estado de paranoia y vigilancia donde los chicos simplemente van a ocultar mejor las cosas. Pero para porque me parece que estás asumiendo que intervenir significa sí o sí pedirles la contraseña del teléfono. Y no es necesariamente así. A ver, ¿cómo lo ves vos? Detengámonos en otra frase de Valentina, que para mí, como adulto, te hiela la sangre."], ["05:50", "Ella cuenta la dinámica del sticker o la captura y remata diciendo, y de golpe se ríen todos. Uf, sí. Esa frase es tremenda. Imagínate ser un adolescente y vivir eso. Ese es el mecanismo perverso de este acoso. Totalmente silencioso, además. Claro, para el profesor que está dando la clase de historia, el aula está en absoluto silencio. No vuela una mosca. Pero para el chico que está sentado en la tercera fila, el acoso es ensordecedor y omnipresente en su pantalla. Sí, es una doble realidad. Y ahí es donde el planteo de Tomás me parece brillante desde el pragmatismo. Él exige, pedimos que se hable en clase, antes de que explote, no solo cuando ya pasó. Claro, la prevención."], ["06:33", "Lo que Tomás está demandando es que la escuela asuma un rol proactivo, que reconozca que esa violencia invisible está ocurriendo y la traiga a la luz como un tema educativo. Sí, eso suena bien en teoría, pero... Lo que pasa es que no podés esperar al llanto en el baño o a la crisis para actuar. Hay que desarmar la normalización de esa crueldad antes de que haya una víctima irreversible. Yo no te compro esa idea de que la escuela, como está diseñada hoy, pueda intervenir antes de que explote, sin cruzar la línea de la privacidad. ¿Por qué no? Porque analicemos cómo funciona realmente el origen de este acoso. Siguiendo el testimonio de Tomás, él menciona la excusa clásica del agresor. Así, el tema del chiste. Exacto, él dice el que lo manda piensa que es un chiste. Frenemos acá. El origen de la explosión es un chiste interno, un meme de nicho en un grupo cerrado."], ["07:17", "Sí, con códigos propios. Claro, la sociología de los adolescentes se basa en un humor que es crítico, pero muchas veces juega al límite. Totalmente. Si el chico que manda el audio se escuda en esa negación plausible de que era una broma entre amigos, ¿cómo hace el colegio para legislar sobre eso? Es difícil, obvio. ¿Pero cómo intervenís preventivamente para desarmar un chiste en una conversación privada? Para poder hacer eso, la escuela, inevitablemente, tendría que estar monitoreando el tono, el sarcasmo y el contenido de chats que no le pertenecen. Bueno, pero... Te pregunto en serio. No, no es la idea. Es que si no están decidiendo qué es un chiste aceptable y cuál es un acto de acoso en un espacio que capaz ocurre un sábado a la tarde..."], ["08:01", "Es que seguís atando la prevención a la vigilancia previa de los mensajes. Y el punto central de estos chicos pasa por otro lado, me parece. A ver. No te piden que leas el chat del sábado a la tarde. Te piden que reconozcas que el sábado a la tarde ya no está aislado de la escuela. Ok. Y acá entra la que para mí es la frase más potente de todo el material que dejaron Valentina y Tomás en el Congreso. Valentina responde a esta idea de que pasa afuera con una lógica demoledora. Ella dice, pasa un martes a la noche pero el miércoles estamos todos en el mismo aula. No se queda en el celular. Es una gran frase, estoy de acuerdo. Es que esa es la clave. El daño, el chiste cruel o la exclusión se ejecuta el martes a la noche en la soledad de la habitación. Pero el miércoles a las siete y media de la mañana cuando toca el timbre ese pibe tiene que cruzar la puerta del colegio y enfrentarse a las miradas."], ["08:47", "Sí, a la tensión. Y sentarse a estudiar matemáticas con los mismos cuarenta que se rieron la noche anterior. Si el miércoles a la mañana el entorno es hostil la escuela tiene jurisdicción sobre esa hostilidad. Claro, entiendo dónde vas. No importa si el misil se disparó desde una red social multinacional a las once de la noche. La responsabilidad de la institución es garantizar que el aula sea un lugar seguro. Sí. Y para eso su autoridad tiene que expandirse para hacerse cargo de esa continuidad. Claro, pero fíjate la caja de Pandora que estás abriendo en términos jurídicos y operativos para la escuela. ¿Por qué una caja de Pandora? Porque yo te acepto 100% que el impacto emocional del martes a la noche entra por la puerta del colegio y el miércoles a la mañana. Sería necio a negarlo. Bien. Pero la escuela es una institución tradicional, analógica, pensada con lógicas de territorio y de horario."], ["09:30", "Sí, eso seguro. El docente, el preceptor, el director tienen su autoridad circunscrita al edificio escolar entre las siete de la mañana y las dos de la tarde. Ponele. Claro. No están amparados legalmente ni formados para gestionar el origen de un conflicto que ocurre en Instagram o en WhatsApp a la madrugada. Bueno, pero... En el horario de descanso quiero decir, obligar a las escuelas por ley a gestionar esto genera un cortocircuito enorme. Pero es que tienen que adaptarse. Pero le estás pidiendo a un preceptor que asuma un rol cuasi judicial sobre lo que los pibes hacen desde la cama de sus casas. Y ahí vuelvo al miedo que rescata Tomás. Nosotros no pedimos que nos vigilen. Si una ley nacional dicta que el colegio es responsable de resolver lo que pase el martes a la noche, ¿sabes cuál va a ser la implementación más rápida del sistema? A ver."], ["10:11", "Confiscar los celulares apenas hay un conflicto y obligar a los pibes a mostrar los chats para ver quién empezó. […] Y eso vulnera todos los derechos de los chicos. Déjame hacer de abogado del diablo acá. Entiendo tu miedo a la solución perezosa. Pero la salida a esa trampa no la invento yo. Nos la da el propio Tomás en su testimonio y es fascinante. Cuando él valida el miedo a la vigilancia, inmediatamente pone sobre la mesa cómo tiene que ser la verdadera contención institucional. ¿A qué te referís? Él dice pedimos que haya alguien formado a quien contarle y que no te expongan cuando contas. El personal formado. Un profesional capacitado en dinámicas digitales no necesita sacarle el celular a nadie ni auditar un grupo de WhatsApp."], ["10:52", "Sí, en eso coincido. No lo necesita para darse cuenta de que hay un alumno aislado o sufriendo bullying sistemático. La vigilancia que a vos te preocupa es el recurso torpe del adulto que no tiene herramientas pedagógicas. Totalmente. El que solo sabe actuar desde el punitivismo. Además, Tomás menciona algo letal sobre los protocolos actuales cuando pide que no te expongan. Uff, sí. Los famosos protocolos de la escuela. Pensemos cómo funciona el protocolo analógico hoy. La escuela se entera de un problema. Llama a los padres del agresor, llama a los padres de la víctima, los sienta a todos en la oficina del director y los obliga a pedirse perdón. Que es lo peor que podés hacer. Para un adolescente es una bomba atómica. Es exponer a la víctima a represalias infinitamente peores en el mundo digital al que los adultos no tienen acceso."], ["11:38", "Exacto. Lo que los chicos exigen es desarmar esa torpeza y reemplazarla por espacios de confianza blindados dentro del colegio, manejados por profesionales. A ver, es impecable en la teoría. Estoy segura de que la visión de Tomás sobre un profesional que contenga sin exponer es brillante. Bueno. Pero a mí me toca mirar esto desde el momento en que se convierte en política pública. Cuando baja del papel a la realidad de las jurisdicciones de este país. Claro, la aplicación. Quien va a diseñar esos protocolos y acá es donde el testimonio de Valentina clava un dardo directo al adultocentrismo del sistema legislativo. Ella pone una condición indispensable […]. Ella dice que a los estudiantes nos pregunten cómo hacerlo porque somos los que estamos en los grupos."], ["12:21", "Sí, es una gran verdad. Esta frase no es un capricho adolescente, es supervivencia. Si esta ley que va al Senado la redactan adultos de 50 años sentados en una oficina gubernamental, la ley va a fracasar. Porque no entienden el contexto. Exacto. Porque no entienden la diferencia en el peso específico de un sticker, una captura recortada o un audio fuera de contexto. […] Dejarlo afuera del diseño sería una miopía total de parte de la política. Gracias. Ahora, por más que vos y yo no nos pongamos de acuerdo en el cómo, hay un factor estructural, económico y crudo que viene antes que cualquier metodología."], ["13:17", "A ver, decime. Y esto es algo que Tomás aporta al final de su intervención y que para mí cambia el eje de la discusión por completo. Le preguntan ¿Qué agregaría a la ley? Y el pibe contesta. Yo agregaría que sirva para todas las escuelas, no solo para las que tienen más recursos. Uff, sí, ese punto es clave. Todo lo que venimos discutiendo sobre protocolos, sobre si revisan o no el celular, sobre cómo desarmar el chiste interno, todo eso es una ficción si el Estado no garantiza la plata para implementarlo. Totalmente de acuerdo. El acoso digital es hiperdemocrático, cruza todas las clases sociales. Le pasa al chico de la escuela privada carísima y al de la escuela pública de frontera. Sí, no discrimina."], ["13:58", "Pero la capacidad de respuesta es brutalmente desigual. Hoy un colegio con una cuota altísima te paga a un equipo de psicólogos y mediadores para aplicar esos protocolos cuidadosos. Claro, tienen los recursos a mano. Exacto, pero una escuela desfinanciada apenas puede tapar las goteras del techo, mucho menos contratar a ese alguien formado que pide Tomás. Es una realidad durísima. Si esta ley no arranca por nivelar la cancha, con presupuesto genuino para que la presencia del Estado sea igualitaria, todo el debate metodológico es decorativo. Esa dimensión estructural te la reconozco como inobjetable, o sea, si la protección contra el acoso digital se convierte en un privilegio para los que pueden pagar la cuota de un colegio con gabinete psicológico, entonces fracasamos como sociedad. Exactamente."], ["14:39", "Es así de simple. Pero, y vuelvo a traer el hilo a mi preocupación principal. A ver. Incluso si mañana resolvemos el presupuesto y le garantizamos ese profesional brillante a cada escuela del país, yo sigo viendo un peligro intrínseco. ¿Cuál? El de darle a la institución educativa un mandato legal tan amplio sobre la vida digital de sus alumnos. La intención de la campaña es puramente justa, si, pero el aparato estatal es históricamente torpe y pesado. Una ley nacional actúa como un martillo, pero un grupo de adolescentes interactuando con memes y chistes internos es como el mecanismo de un reloj suizo. Hiperfrágil, si. Hiperfrágil y lleno de sutilezas, exacto. Mi miedo genuino es que las escuelas, aterradas por incumplir un mandato legal y recibir demandas, terminen implementando políticas de tolerancia cero."], ["15:24", "Claro, por miedo. Ya sabemos qué pasa ahí. Terminan castigando la difusión de un meme ridículo con expulsiones o suspensiones severísimas. Tratando como criminales a los chicos. Tal cual, tratándolos como criminales cuando simplemente están operando bajo códigos que, como dijo Valentina, solo ellos entienden y dominan. Claro, pero fíjate que el reverso de eso es lo que tenemos hoy. Hoy rige la política de manos atadas o de inacción total. Sí, es verdad. Y las consecuencias de mirar para otro lado, porque pasa en Instagram y no en el pasillo, ya sabemos cuáles son. Los propios chicos nos las están gritando en la cara. Tristemente sí. Si hacemos un balance de lo que nos deja el análisis de la campaña No Al Acoso Digital, yo me mantengo firme en esto. A ver. La escuela no puede seguir operando como si estuviéramos en 1995. El martes a la noche se materializa inexorablemente el miércoles a la mañana."], ["16:11", "La ley tiene que dar un marco donde la prevención real dentro del aula no sea una sugerencia, sino una obligación institucional fondeada económicamente. Totalmente. Hay que hablarlo en clase antes de que explote, como dijo Tomás. Y para eso necesitas recursos en todas las escuelas, sin excepción. Y yo cierro con esta idea. Esa intervención, por más financiada que esté, tiene que tener límites de titanio. Claro. El imperativo institucional de proteger nunca puede usarse como caballo de troya para vulnerar la privacidad de toda una generación de estudiantes. Sí, eso es vital. La consigna de los chicos que no nos revisen el celular no es un detalle de color. Es la línea roja que el Senado no puede cruzar al reglamentar esto. La solución tiene que ser construida desde abajo hacia arriba, preguntándoles a ellos cómo habitan esos espacios. Porque las fórmulas de manual impuestas desde arriba sólo van a generar pibes más cerrados."], ["16:56", "Y grupos más encriptados, sí. Exacto, y víctimas todavía más aisladas de la ayuda adulta. Absolutamente. Y creo que más allá de la distancia en cómo cada uno de nosotros encara la intervención, los testimonios de Valentina y Tomás nos obligan a coincidir en lo más urgente. Que el sistema actual no va más. Exacto. El sistema con el que estamos manejando esto hoy está roto. Es ineficaz. Reacciona tarde, cuando el acoso ya es un incendio imposible de apagar. Y encima mal. Y encima cuando reacciona lo hace con una torpeza analógica que termina exponiendo y revictimizando a quienes ya están sufriendo. Totalmente de acuerdo en eso. Creo que escuchar estos pibes nos da una lección de humildad a los adultos. Tienen una claridad diagnóstica espectacular. Brillante, sí."], ["17:38", "Ven el problema con mucha más nitidez que muchos expertos sentados en ministerios, te digo. Sin duda. Esta tensión enorme entre la urgencia de proteger y el derecho fundamental a la privacidad sumada a la desigualdad económica de nuestro sistema educativo va a ser el verdadero campo minado. El campo minado que van a tener que atravesar a los legisladores cuando este proyecto entre en el recinto. Y seguramente es un debate que recién empieza a tomar forma. El desafío es inmenso y nos involucra a todos. Desde las familias hasta el estado. Totalmente. A quienes nos acompañan hoy del otro lado les dejamos estos testimonios para que sigan dándole vueltas. Saquen sus propias conclusiones sobre cómo debería redactarse esta ley. Claro, para que no sea letra muerta ni un instrumento de control."], ["18:19", "Exactamente. Volviendo a la imagen del principio, ese portón pesado de hierro que nos separaba del mundo exterior cuando volvíamos del colegio, hoy ya no existe. Ya no. El portón es invisible. Está encendido en cada pantalla y nos acompaña hasta la mesa de luz. La pregunta que queda flotando es, ¿cómo aprendemos como sociedad a cruzar ese nuevo umbral juntos cuidando a los pibes sin quitarles el derecho a su propia intimidad? Una gran pregunta para cerrar. Gracias por habernos acompañado en esta edición de El Debate. Hasta la próxima."]], "related": [{"href": "#/investigar", "label": "Usalo como evidencia en el Congreso Virtual"}, {"href": "#/entrevistas/e-legisladora", "label": "Ver la entrevista a la legisladora"}]}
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
    {
      "id": "e-concejala",
      "name": "Norma Ibarra",
      "animated": true,
      "role": "Concejala de Villa Aurora",
      "level": "municipal",
      "date": "2026-10-14",
      "school": "aromos",
      "curso": "6.º A",
      "year": 2026,
      "topics": [
        "Demandas ciudadanas",
        "Competencias"
      ],
      "video": "assets/video/entrevista-concejala-animada.mp4",
      "captions": "assets/video/entrevista-concejala-animada.vtt",
      "poster": "assets/video/entrevista-concejala-animada.jpg",
      "origin": "Las preguntas surgieron de una partida del Congreso Virtual: ¿cómo entra una demanda ciudadana? ¿quién puede decidir sobre las escuelas?",
      "transcript": [
        [
          "Estudiante 1",
          "Hola. Somos de 6.º A de Los Aromos. Hoy hablamos con Norma Ibarra, concejala de Villa Aurora."
        ],
        [
          "Norma",
          "Hola, chicos. Gracias por invitarme. Me encanta que vengan a preguntar cómo funciona el Concejo."
        ],
        [
          "Estudiante 2",
          "¿Qué hace un Concejo Deliberante?"
        ],
        [
          "Norma",
          "Hace las normas de la ciudad, que se llaman ordenanzas. Por ejemplo: dónde se puede estacionar, cómo se cuidan las plazas, qué horarios tiene el transporte urbano. También controlamos lo que hace el intendente y aprobamos el presupuesto del municipio."
        ],
        [
          "Estudiante 1",
          "¿Y qué diferencia hay entre una ordenanza y una ley?"
        ],
        [
          "Norma",
          "La ordenanza vale solo para el municipio. La ley provincial vale para toda la provincia, y la ley nacional, para todo el país. Cada nivel decide sobre los temas que le corresponden."
        ],
        [
          "Estudiante 2",
          "Antes de que la campaña No Al Acoso Digital llegara al Congreso, ¿pasó algo acá, en Villa Aurora?"
        ],
        [
          "Norma",
          "Sí. Un grupo de estudiantes vino al Concejo con una nota. Contaron lo que pasaba en los grupos del curso y pidieron que hiciéramos algo. En Villa Aurora tenemos una banca ciudadana: una vez por mes, vecinos y organizaciones pueden hablar en la sesión. No todos los municipios la tienen, pero acá sí."
        ],
        [
          "Estudiante 1",
          "¿Y qué hicieron con ese reclamo?"
        ],
        [
          "Norma",
          "Lo primero fue escuchar. Después tuvimos que ser sinceros: las escuelas secundarias dependen de la provincia, no del municipio. Una ordenanza no puede decirle a una escuela cómo actuar. Pero sí podíamos hacer otras cosas."
        ],
        [
          "Estudiante 2",
          "¿Cuáles?"
        ],
        [
          "Norma",
          "Aprobamos una ordenanza para hacer una campaña de prevención en clubes, plazas y centros culturales, y abrir un espacio de escucha en el centro de jóvenes. El intendente la promulgó. Y mandamos una nota a los legisladores de la provincia. Esa nota fue una de las que llegaron al diputado Acosta."
        ],
        [
          "Estudiante 1",
          "Entonces, ¿los vecinos pueden presentar un proyecto?"
        ],
        [
          "Norma",
          "Pueden presentar notas, pedidos y propuestas, y en algunos lugares también proyectos, según las normas de cada municipio. Pero para que algo se vote, alguien del Concejo tiene que tomarlo, estudiarlo en comisión y conseguir los votos. Un reclamo es el comienzo, no el final."
        ],
        [
          "Estudiante 2",
          "¿Qué le diría a alguien de 15 años que piensa que la política no tiene nada que ver con él?"
        ],
        [
          "Norma",
          "Que la plaza donde se junta, el colectivo que toma y la escuela a la que va son decisiones políticas. Si no participás, deciden otros por vos. Y no hace falta ser concejal: alcanza con organizarse y hacer buenas preguntas, como ustedes hoy."
        ],
        [
          "Estudiantes",
          "Gracias, Norma."
        ]
      ]
    },
    {
      "id": "e-legisladora",
      "name": "Carolina Vidal",
      "animated": true,
      "role": "Legisladora provincial, Comisión de Educación",
      "level": "provincial",
      "date": "2026-06-20",
      "school": "rioclaro",
      "curso": "5.º 1.ª",
      "year": 2026,
      "topics": [
        "Educación",
        "Desacuerdos en un bloque"
      ],
      "video": "assets/video/entrevista-legisladora-animada.mp4",
      "captions": "assets/video/entrevista-legisladora-animada.vtt",
      "poster": "assets/video/entrevista-legisladora-animada.jpg",
      "origin": "Preguntas que surgieron de una partida en la que un bloque se dividió al votar y del debate federal del Senado.",
      "transcript": [
        [
          "Estudiante 1",
          "Somos de 5.º 1.ª de la Técnica Río Claro, en Puerto Lumbre. Hoy estamos con Carolina Vidal, legisladora provincial."
        ],
        [
          "Carolina",
          "Hola. Qué bueno que vengan de una técnica: yo di clases en una durante doce años."
        ],
        [
          "Estudiante 2",
          "¿Qué hace una Legislatura provincial?"
        ],
        [
          "Carolina",
          "Hace las leyes de la provincia. En nuestra provincia la Legislatura tiene una sola cámara; en otras provincias hay dos, como en el Congreso de la Nación. Y una gran parte de lo que discutimos es educación, porque las escuelas, sus docentes y sus edificios dependen de cada provincia."
        ],
        [
          "Estudiante 1",
          "Pero si las escuelas son de la provincia, ¿por qué el proyecto contra el acoso digital se discute en el Congreso?"
        ],
        [
          "Carolina",
          "Porque la educación es una responsabilidad compartida. La Nación fija políticas generales y las provincias las aplican en sus escuelas. Para ponerse de acuerdo existe el Consejo Federal de Educación, donde se sientan la Nación y todas las provincias. Eso lo establece la Ley de Educación Nacional."
        ],
        [
          "Estudiante 2",
          "¿Qué pensó cuando se enteró del proyecto del diputado Acosta?"
        ],
        [
          "Carolina",
          "Que el problema era real. En la comisión ya habíamos recibido a familias y a directivos preocupados. Pero también pensé en Joaquín, el chico del pueblo que habló en el podcast: si la ley dice «capacitaciones online» y su escuela casi no tiene internet, no llega."
        ],
        [
          "Estudiante 1",
          "¿La provincia puede hacer algo mientras se discute en el Congreso?"
        ],
        [
          "Carolina",
          "Sí. Presenté un proyecto para que el Ministerio de Educación provincial arme un protocolo de actuación ante el acoso digital en todas las escuelas y forme equipos de orientación por región. Si después sale la ley nacional, una cosa se suma a la otra."
        ],
        [
          "Estudiante 2",
          "En nuestra simulación, un bloque se dividió al votar. ¿A usted le pasó?"
        ],
        [
          "Carolina",
          "Me pasó con este mismo proyecto. Una parte de mi bloque quería incluir la revisión de los celulares de los estudiantes. Yo no estaba de acuerdo: si un chico sabe que le pueden revisar el teléfono, no va a contar lo que le pasa."
        ],
        [
          "Estudiante 1",
          "¿Y qué hizo?"
        ],
        [
          "Carolina",
          "Primero discutimos adentro del bloque, varias reuniones. Llevé a una especialista en derechos digitales para que nos explicara los riesgos. Al final sacamos esa parte del texto. Si no hubiéramos llegado a un acuerdo, cada uno votaba según su convicción: el voto es de cada legisladora y cada legislador, no del bloque."
        ],
        [
          "Estudiante 2",
          "Si estudiantes quisieran proponer una ley provincial, ¿qué les aconseja?"
        ],
        [
          "Carolina",
          "Tres cosas. Investiguen qué normas ya existen, para no pedir algo que ya está. Busquen a quién le corresponde decidir: municipio, provincia o Nación. Y vengan con propuestas concretas, no solo con el problema. Así es mucho más fácil que alguien de la Legislatura lo tome."
        ],
        [
          "Estudiantes",
          "Gracias, Carolina."
        ]
      ]
    },
    {
      "id": "e-asesor",
      "name": "Martín Ochoa",
      "animated": true,
      "role": "Asesor de la Dip. Marta Sosa, Comisión de Educación",
      "level": "nacional",
      "date": "2025-09-02",
      "school": "puente",
      "curso": "6.º B",
      "year": 2025,
      "topics": [
        "Proyectos que no se tratan",
        "Implementación"
      ],
      "video": "assets/video/entrevista-asesor-animada.mp4",
      "captions": "assets/video/entrevista-asesor-animada.vtt",
      "poster": "assets/video/entrevista-asesor-animada.jpg",
      "origin": "Preguntas pensadas a partir de un proyecto que, en la simulación, quedó sin financiamiento.",
      "transcript": [
        [
          "Estudiante 1",
          "Somos de 6.º B del Colegio del Puente. Hoy hablamos con Martín Ochoa, asesor de la diputada Marta Sosa, que preside la Comisión de Educación."
        ],
        [
          "Martín",
          "Hola. Les adelanto que los asesores no votamos ni salimos en la tele. Pero sin nosotros, muchos proyectos no llegarían al recinto."
        ],
        [
          "Estudiante 2",
          "¿Qué hace un asesor en el Congreso?"
        ],
        [
          "Martín",
          "Leo proyectos, busco qué leyes ya existen sobre el tema, consulto a especialistas y escribo informes para que la diputada decida. También redacto cambios a los artículos. Es un trabajo de mucha lectura y de muchas reuniones."
        ],
        [
          "Estudiante 1",
          "¿Qué fue lo primero que hizo con el proyecto contra el acoso digital?"
        ],
        [
          "Martín",
          "Ver qué había antes. Ya existía una ley sobre convivencia en las escuelas, la 26.892, y otra sobre grooming, la Ley Mica Ortega. El proyecto tenía que sumarse a esas normas, no repetirlas. Y lo segundo: buscar qué faltaba. Faltaban dos cosas: cómo se pagaba y cómo se acordaba con las provincias."
        ],
        [
          "Estudiante 2",
          "¿Qué es un dictamen?"
        ],
        [
          "Martín",
          "Es la opinión escrita de la comisión sobre un proyecto. Puede aconsejar aprobarlo, con o sin cambios, o rechazarlo. Puede haber un dictamen de mayoría y otro de minoría. Sin dictamen, en general, un proyecto no llega al recinto."
        ],
        [
          "Estudiante 1",
          "¿Ya hay dictamen para el proyecto contra el acoso digital?"
        ],
        [
          "Martín",
          "Todavía no. Estamos negociando cada palabra. La diputada Sosa dice que sin financiamiento no firma. El diputado Lund no quiere el proyecto. Y la diputada Gauna no acepta nada que habilite revisar celulares. Ya hice siete versiones del texto en dos semanas. Lo que salga va a depender de quién convenza a quién. Y ahí entran ustedes: en el Congreso Virtual, esa decisión la toman los que juegan."
        ],
        [
          "Estudiante 2",
          "¿Y la organización de los estudiantes participó?"
        ],
        [
          "Martín",
          "Sí. La Red Nadie Se Banca Solo pidió una reunión informativa y la comisión la recibió. Su propuesta de que los estudiantes participen en el diseño del programa ya está en el borrador que estamos discutiendo. Eso pasa más de lo que se cree: un buen argumento puede cambiar un artículo."
        ],
        [
          "Estudiante 1",
          "¿Por qué tantos proyectos nunca se tratan?"
        ],
        [
          "Martín",
          "Porque se presentan muchísimos más de los que se pueden estudiar. Cada comisión elige prioridades. Y hay un plazo: si un proyecto de ley no obtiene sanción en ninguna de las dos cámaras en el año en que se presentó o en el siguiente, caduca. Es decir, se archiva y hay que volver a presentarlo."
        ],
        [
          "Estudiante 2",
          "¿Qué pasa con una ley que se aprueba sin decir cómo se paga?"
        ],
        [
          "Martín",
          "Queda vigente, pero para aplicarla hacen falta recursos, y esos recursos se deciden en la ley de presupuesto de cada año. Si no se asignan, la ley existe en el papel y no llega a las escuelas. Por eso insistimos tanto en que el texto diga cómo se financia."
        ],
        [
          "Estudiante 1",
          "Si alguien de 17 años quisiera hacer su trabajo, ¿qué le recomienda?"
        ],
        [
          "Martín",
          "Que lea mucho y que aprenda a escuchar a quienes piensan distinto. Y que pruebe el rol de asesor en el Congreso Virtual: no vas a votar, pero vas a entender por qué se vota lo que se vota."
        ],
        [
          "Estudiantes",
          "Gracias, Martín."
        ]
      ]
    }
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
