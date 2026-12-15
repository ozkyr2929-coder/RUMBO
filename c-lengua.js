// Rumbo · contenido extra de Lengua A (Lengua y Literatura NS): textos no literarios para comentar (Paper 1),
// lingüística, tipos de texto y recursos retóricos. Todos los textos son originales y ficticios.
export const GENS = {};
export const TOPICS = { lengua: [{ id: 'len.ret', n: 'Recursos retóricos', c: 1 }] };
export const EXTEND = { 'len.p1': { tool: 'texto' } };
export const GUIDES = {};

export const TEXTS = [
  { id: 'tx-desconecta', t: 'len.p1', tipo: 'anuncio institucional', titulo: 'Desconecta para conectar',
    pregunta: '¿Cómo intenta el anuncio cambiar un hábito de su público joven?',
    texto: `[Imagen: un dormitorio a oscuras. La única luz sale de un móvil sobre la almohada e ilumina la cara cansada de una chica de unos dieciséis años. En la pared, un reloj marca las 02:47.]
DESCONECTA PARA CONECTAR
¿Cuántas veces has dicho «cinco minutos más»? Tu móvil no se cansa. Tú sí.
Mientras haces scroll, tu cerebro sigue en pie de guerra: la luz de la pantalla le dice que todavía es de día y el sueño se retrasa. Al día siguiente llegan el despiste, el mal humor y esa sensación de que las clases duran el doble.
Esta noche, prueba algo distinto. Deja el móvil fuera del cuarto una hora antes de dormir. Lee, habla, escucha música… o simplemente apaga la luz.
Dormir no es perder el tiempo. Es ganarlo.
#DesconectaParaConectar · Una campaña del Ayuntamiento de Sierraclara y la Red de Centros de Salud Joven`,
    claves: [
      'Público y propósito: adolescentes; función **apelativa** para cambiar un hábito. El emisor institucional (ayuntamiento y centros de salud) da autoridad sin sonar a sermón.',
      'La **imagen** trabaja sola: el contraste luz/oscuridad y la hora «02:47» muestran el problema sin palabras, y el lector joven se identifica con la chica.',
      '**Pregunta retórica** inicial con una cita del habla juvenil («cinco minutos más»): complicidad y reconocimiento del hábito (párr. 3).',
      '**Antítesis** y frases mínimas: «Tu móvil no se cansa. Tú sí.» Personifica el móvil y pone el foco en el lector.',
      '**Metáfora** bélica («en pie de guerra») y **enumeración** de consecuencias («el despiste, el mal humor…»): hace visible un daño que no se ve (párr. 4).',
      '**Imperativos** suaves con opciones («Lee, habla, escucha música… o simplemente apaga la luz»): propone, no prohíbe; los puntos suspensivos dejan libertad.',
      'Eslogan con **paradoja** («Desconecta para conectar») y cierre que invierte la idea previa («Dormir no es perder el tiempo. Es ganarlo»); el hashtag lleva la campaña a las redes del público.',
    ] },
  { id: 'tx-aburrimiento', t: 'len.p1', tipo: 'artículo de opinión', titulo: 'Elogio del aburrimiento',
    pregunta: '¿De qué manera intenta la autora convencer al lector de que aburrirse tiene valor?',
    texto: `Confieso que tengo un vicio inconfesable: me aburro. No mucho, no siempre, pero me aburro. Y, lo que es peor, me gusta.
Vivimos en la época del entretenimiento infinito. Basta un gesto del pulgar para que el mundo nos ofrezca un vídeo, una canción, una polémica, otro vídeo. La espera del autobús, la cola del supermercado, los tres minutos del microondas: cualquier hueco se rellena antes de que se note. Nos han convencido de que el aburrimiento es un fallo del sistema, una pantalla en negro que hay que reparar cuanto antes.
Sin embargo, quienes estudian la creatividad repiten desde hace tiempo que la mente aburrida no está vacía: está ordenando. Es en esos minutos sin estímulos cuando aparecen las ideas que no habíamos buscado, los recuerdos que creíamos perdidos, las preguntas incómodas. ¿Cuándo fue la última vez que miraste por la ventana sin hacer nada más?
No propongo tirar el móvil al río —sería un desperdicio y, además, contaminaría—. Propongo algo más modesto y más difícil: dejar que algunos huecos sigan siendo huecos. Sentarse en un banco. Esperar sin auriculares. Aguantar la tentación diez minutos y ver qué pasa.
Puede que no pase nada. O puede que, por primera vez en semanas, te escuches pensar.`,
    claves: [
      'Inicio en primera persona con tono de **confesión irónica** («un vicio inconfesable: me aburro»): una paradoja que capta la atención y crea cercanía.',
      '**Enumeración** que imita el consumo sin fin («un vídeo, una canción, una polémica, otro vídeo»); la repetición de «vídeo» lo ridiculiza (párr. 2).',
      '**Metáfora** tecnológica («un fallo del sistema, una pantalla en negro que hay que reparar»): retrata la mentalidad criticada con su propio lenguaje.',
      'Giro con el conector **«Sin embargo»** y **apelación a la autoridad** («quienes estudian la creatividad»), aunque vaga: aparenta base científica sin citarla.',
      '**Pregunta retórica** y paso al «tú» («¿Cuándo fue la última vez que miraste…?»): implica al lector personalmente.',
      '**Humor** e inciso entre rayas («sería un desperdicio y, además, contaminaría»): suaviza la propuesta y evita sonar radical (párr. 4).',
      'Propuestas en **frases breves sin verbo conjugado** («Sentarse en un banco. Esperar sin auriculares.») y cierre con **antítesis** abierta: «Puede que no pase nada. O puede que… te escuches pensar».',
    ] },
  { id: 'tx-biblioteca', t: 'len.p1', tipo: 'carta abierta', titulo: 'Carta abierta a la alcaldesa de Sierraclara',
    pregunta: '¿Cómo combinan los autores la cortesía y la firmeza para defender su petición?',
    texto: `Estimada señora alcaldesa:
Le escribimos los estudiantes de Bachillerato del instituto Puerto Claro para pedirle que reconsidere la decisión de cerrar la biblioteca municipal a las 18:00 a partir de enero.
Entendemos que el presupuesto es limitado y que toda institución debe ajustar sus gastos. Pero le pedimos que mire los números con nosotros: según el propio registro de la biblioteca, entre las 18:00 y las 21:00 llega más de la mitad de sus usuarios en época de exámenes. Somos, en su mayoría, jóvenes que no tenemos en casa un lugar tranquilo para estudiar: compartimos cuarto, mesa o conexión.
Cerrar por la tarde no es un recorte neutral. Es decirle a una parte de la ciudad que su esfuerzo importa menos.
No venimos solo a protestar. Proponemos soluciones: abrir hasta las 21:00 de lunes a jueves en los meses de exámenes, contar con voluntarios de la asociación de antiguos alumnos y comprometernos a cuidar el espacio como si fuera nuestro. Porque lo es.
Le invitamos a visitar la biblioteca cualquier tarde de mayo. Verá cada mesa ocupada. Verá a la ciudad estudiando.
Atentamente,
Los 214 firmantes del alumnado de Bachillerato`,
    claves: [
      'Género y registro: carta abierta con **fórmulas de cortesía** («Estimada señora alcaldesa», «Atentamente») y trato de «usted»: respeto y legitimidad ante un público amplio.',
      '**Concesión** antes del argumento («Entendemos que el presupuesto es limitado… Pero…»): muestra que son razonables y desarma la objeción principal (párr. 3).',
      'Argumento con **datos** de la propia institución («según el propio registro»): difícil de discutir.',
      '**Primera persona del plural** y **enumeración** («compartimos cuarto, mesa o conexión»): voz colectiva y apelación emotiva a la desigualdad.',
      'Párrafo de dos frases que **reformula** el problema como injusticia: «no es un recorte neutral. Es decirle a una parte de la ciudad que su esfuerzo importa menos».',
      'De la queja a la **propuesta** («No venimos solo a protestar. Proponemos…»), con soluciones concretas y el remate «Porque lo es»: ciudadanos responsables, no solo críticos.',
      'Cierre con **anáfora** («Verá… Verá…») e imagen final («la ciudad estudiando»); la firma con número suma fuerza colectiva.',
    ] },
  { id: 'tx-discurso', t: 'len.p1', tipo: 'discurso', titulo: 'Discurso de fin de curso (fragmento)',
    pregunta: '¿Qué recursos usa el orador para emocionar a su público y transmitir una idea sobre el futuro?',
    texto: `Buenas tardes, familias, profesores y, sobre todo, compañeros.
Hace dos años entramos por esa puerta con la mochila llena de libros y la cabeza llena de dudas. Hoy salimos con la mochila más ligera… y con las dudas, sinceramente, intactas. Pero algo ha cambiado: ya no nos dan miedo.
Hemos aprendido que un examen no mide lo que vales. Hemos aprendido que una mala nota se arregla y que un buen amigo no se sustituye. Hemos aprendido, sobre todo, a pedir ayuda, que es la asignatura más difícil y la que nadie pone en el horario.
Me gustaría decir que fue fácil. No lo fue. Hubo noches de café frío, entregas a las 23:59 y algún llanto en el baño del segundo piso —sabéis de cuál hablo—. Pero también hubo risas en el autobús, profesores que se quedaron después de clase sin que nadie se lo pidiera y familias que nos esperaron despiertas.
A todos ellos: gracias. No por empujarnos, sino por caminar a nuestro lado.
Compañeros, el futuro no es un examen final. Es un puente que se construye mientras se cruza. Así que crucémoslo con calma, con valentía y, si puede ser, juntos.
¡Enhorabuena, promoción!`,
    claves: [
      'Saludo a los distintos públicos con una marca de prioridad («sobre todo, compañeros»): define a quién se dirige y crea comunidad.',
      '**Paralelismo** y **antítesis** («la mochila llena de libros y la cabeza llena de dudas» / «la mochila más ligera… las dudas… intactas»): resume el cambio con humor y sinceridad (párr. 2).',
      '**Anáfora** «Hemos aprendido…» tres veces: ritmo oral propio del discurso y plural inclusivo.',
      '**Metáfora** escolar («pedir ayuda… la asignatura más difícil y la que nadie pone en el horario»): convierte el léxico del instituto en una lección de vida.',
      'Concesión y **detalles concretos** («noches de café frío, entregas a las 23:59») con un inciso cómplice («—sabéis de cuál hablo—»): humor compartido.',
      'Agradecimiento con estructura **«No por…, sino por…»**: valora el acompañamiento más que la presión.',
      '**Metáfora** final del puente («se construye mientras se cruza»), exhortación en primera persona del plural y **gradación** («con calma, con valentía y, si puede ser, juntos»); cierre exclamativo.',
    ] },
  { id: 'tx-blog', t: 'len.p1', tipo: 'entrada de blog', titulo: 'Cocinar para seis (y sobrevivir): crónica de un desastre con final feliz',
    pregunta: '¿Cómo crea el autor del blog una relación cercana con sus lectores?',
    texto: `Publicado el domingo por Dani en «Recetas para torpes» · 12 comentarios
Vale, lo confieso: hasta este sábado mi plato estrella eran unos macarrones con tomate de bote. Así que cuando mis amigos propusieron cenar en mi casa, dije que sí con la seguridad de quien no sabe dónde se mete.
Plan: tortilla de patatas, ensalada y un bizcocho de yogur. ¿Qué podía salir mal? Spoiler: casi todo.
Primer error: pelar seis patatas lleva más de cinco minutos. Mucho más. Segundo error: darle la vuelta a la tortilla con prisa y con público. El resultado parecía más un mapa que una tortilla. Tercer error (este duele): olvidar el bizcocho en el horno mientras discutíamos sobre música.
Y aun así, fue la mejor cena del año. Nos reímos tanto con la «tortilla-mapa» que acabamos poniéndole nombre. Nadie se quejó del bizcocho tostado, «porque así cruje». Al final entendí algo: cocinar para otros no va de que salga perfecto, va de juntarse.
Mis tres consejos para novatos: 1) prepara todo antes de encender el fuego; 2) no estrenes receta el día de la cena; 3) pon un temporizador. En serio. Ponlo.
¿Y vosotros? Contadme en los comentarios vuestro mayor desastre en la cocina. Prometo no juzgar.`,
    claves: [
      '**Paratexto** del blog (título con paréntesis humorístico, autor, nombre del blog «Recetas para torpes», número de comentarios): sitúa el género y el tono autoirónico.',
      '**Registro coloquial** con marcas de oralidad («Vale, lo confieso», «Spoiler: casi todo», «En serio. Ponlo.»): suena a conversación, no a texto formal.',
      'Narración ordenada con **enumeración** de errores («Primer error… Segundo… Tercer error (este duele)») e **hipérbole** («más un mapa que una tortilla»): humor y ritmo (párr. 4).',
      '**Pregunta retórica** con respuesta inmediata («¿Qué podía salir mal? Spoiler: casi todo»): juega con la expectativa del lector.',
      'Giro reflexivo con **antítesis** («no va de que salga perfecto, va de juntarse»): la anécdota se convierte en lección.',
      'Lista de consejos con **imperativos**: función práctica propia de un blog de recetas.',
      'Cierre con **apelación directa** al «vosotros» e invitación a comentar: busca la participación típica del blog.',
    ] },
  { id: 'tx-critica', t: 'len.p1', tipo: 'crítica de cine', titulo: '«La última luz de agosto»: el verano que no queríamos que terminara',
    pregunta: '¿Cómo construye el crítico una valoración equilibrada de la película?',
    texto: `Crítica · Cine · ★★★★☆
Hay películas que se ven y películas que se recuerdan como si las hubiéramos vivido. La última luz de agosto, segundo largometraje de su directora, pertenece sin duda al segundo grupo.
La historia es sencilla: cuatro amigos pasan su último verano juntos en un pueblo de la costa antes de separarse para estudiar en ciudades distintas. No hay grandes giros ni villanos. Lo que hay es algo más difícil de conseguir: verdad. Los diálogos, en parte improvisados, suenan a conversación robada; las miradas dicen lo que los personajes no se atreven a decir.
La fotografía merece capítulo aparte. Cada plano parece bañado en miel, y la cámara, casi siempre en mano, se acerca a los rostros con una ternura que a ratos roza lo documental. La banda sonora, en cambio, abusa de las canciones melancólicas y subraya emociones que las imágenes ya transmitían por sí solas.
Si algo se le puede reprochar es un tramo central algo repetitivo, que estira demasiado las noches de playa. Pero el desenlace, contenido y luminoso, compensa cualquier bostezo.
Veredicto: una película pequeña en presupuesto y enorme en emoción. Para verla en el cine, con alguien que fue importante en algún verano.`,
    claves: [
      '**Paratexto**: titular con valoración metafórica, sección y estrellas: anticipa el juicio antes de leer.',
      'Inicio con **antítesis** de tono aforístico («películas que se ven y películas que se recuerdan»): sitúa la película en la categoría prestigiosa (párr. 2).',
      'Resumen breve sin desvelar el final; las **negaciones** («No hay grandes giros ni villanos») convierten la sencillez en virtud: «verdad».',
      '**Léxico técnico** del cine (largometraje, plano, cámara en mano, banda sonora, desenlace): autoridad del crítico.',
      '**Metáforas sensoriales** («bañado en miel», «conversación robada»): transmiten la experiencia estética.',
      '**Equilibrio** con conectores y concesiones («en cambio», «Si algo se le puede reprochar… Pero…»): las críticas concretas hacen creíble el elogio.',
      'Veredicto con **antítesis** («pequeña en presupuesto y enorme en emoción») y una recomendación que apela a la memoria del lector.',
    ] },
  { id: 'tx-folleto', t: 'len.p1', tipo: 'folleto informativo', titulo: 'Exámenes sin agobios. Guía rápida del Centro de Salud Joven',
    pregunta: '¿Cómo organiza el folleto la información para que sea útil y tranquilizadora?',
    texto: `¿Te suena esto? Te sientas a estudiar, miras el temario y sientes un nudo en el estómago. Es normal: un poco de nervios ayuda a concentrarse. El problema llega cuando los nervios no te dejan rendir.
ANTES: ORGANÍZATE · Divide el temario en partes pequeñas y ponles fecha. · Estudia en bloques de 45 minutos con descansos de 10. · Deja para la víspera el repaso final, no el temario entero.
DURANTE: CUÍDATE · Duerme entre 8 y 10 horas: estudiar de madrugada te quita más de lo que te da. · Muévete: un paseo de 20 minutos despeja más que otro café. · Come a tus horas y bebe agua.
EL DÍA DEL EXAMEN · Lee todas las preguntas antes de empezar. · Empieza por la que mejor sepas. · Si te bloqueas, respira: toma aire en 4 segundos y suéltalo en 6.
¿Y si no puedo más? Pedir ayuda no es un fracaso. Habla con tu familia, con tu tutor o con nosotros.
Centro de Salud Joven · Consulta sin cita los martes y jueves de 16:00 a 19:00 · Atención confidencial y gratuita`,
    claves: [
      '**Estructura** muy visible: apartados en mayúsculas por momentos (ANTES / DURANTE / EL DÍA DEL EXAMEN) y viñetas: lectura rápida y orden cronológico.',
      'Inicio con **pregunta retórica** y descripción física del estrés («un nudo en el estómago»): el lector se reconoce (párr. 1).',
      'Tono **tranquilizador** que normaliza («Es normal: un poco de nervios ayuda a concentrarse») antes de dar consejos.',
      '**Imperativos** en segunda persona (Divide, Estudia, Duerme, Muévete…): función apelativa directa y práctica.',
      '**Datos concretos** (45 y 10 minutos, 8–10 horas, 4 y 6 segundos): credibilidad y consejos aplicables.',
      '**Comparaciones** y antítesis fáciles de recordar («te quita más de lo que te da», «despeja más que otro café»).',
      'Cierre con pregunta en primera persona («¿Y si no puedo más?») que **desestigmatiza** («Pedir ayuda no es un fracaso»); contacto, gratuidad y confidencialidad generan confianza.',
    ] },
  { id: 'tx-entrevista', t: 'len.p1', tipo: 'entrevista', titulo: '«En cada playa hay una historia de plástico». Entrevista a una bióloga marina',
    pregunta: '¿Cómo se presenta a la entrevistada y cómo transmite su mensaje a un público general?',
    texto: `Lleva quince años estudiando cómo llegan los plásticos a las playas del norte. Nos atiende en su laboratorio, rodeada de frascos con arena de colores sospechosos.
—¿Qué hay en esos frascos?
—Arena… y no solo arena. Fíjese en los puntitos azules: son microplásticos, trozos de menos de cinco milímetros. Los recogimos en una playa que parece limpísima.
—¿De dónde salen?
—De todo lo que usamos: botellas que se rompen con el sol, redes de pesca, fibras de la ropa que se sueltan en la lavadora. El mar no hace desaparecer el plástico; lo hace pequeño, que es peor, porque así se lo comen los peces.
—¿Y acaba en nuestro plato?
—Hay estudios que han encontrado microplásticos en el pescado y en la sal. Todavía no sabemos bien qué efecto tienen en la salud, y eso es precisamente lo que me preocupa: estamos haciendo un experimento con nosotros mismos sin haberlo decidido.
—¿Qué puede hacer una persona normal?
—Mucho más de lo que cree. Menos usar y tirar, más reparar. Y votar, exigir, preguntar. El problema no se arregla solo con buena voluntad individual, pero sin ella tampoco.
—Un deseo.
—Que mis nietos vean estos frascos en un museo, como algo del pasado.`,
    claves: [
      'Titular con **cita** entre comillas y **metáfora** («una historia de plástico»): resume el mensaje y engancha.',
      '**Entradilla** que presenta a la experta y describe la escena con un adjetivo irónico («arena de colores sospechosos»): autoridad e intriga.',
      'Formato **pregunta-respuesta** con rayas y preguntas breves: ritmo ágil; las preguntas son las dudas del lector.',
      '**Oralidad** y apelación («Fíjese en los puntitos azules»; diminutivo): cercanía propia de la divulgación.',
      '**Tecnicismo explicado** («microplásticos, trozos de menos de cinco milímetros») y enumeración de fuentes cotidianas: lenguaje para público general.',
      '**Paradoja** y antítesis («no hace desaparecer el plástico; lo hace pequeño, que es peor») y la **metáfora** del «experimento con nosotros mismos»: transmiten la gravedad.',
      'Respuestas finales con **frases nominales** e infinitivos («Menos usar y tirar, más reparar. Y votar, exigir, preguntar») y el deseo del museo: llamada a la acción con esperanza.',
    ] },
];

const T = (t, q, a) => [t, q, a, ''];
export const CARDS = [
  // Lingüística y gramática
  T('len.ling', 'Deixis espacial: ejemplo y efecto', 'Adverbios y demostrativos que sitúan el texto respecto al emisor («aquí», «este», «allí»): crean cercanía o distancia.'),
  T('len.ling', 'Deixis temporal: ejemplo y efecto', '«Hoy», «ahora», «esta noche», «el próximo curso»: anclan el texto a un momento y le dan actualidad o urgencia.'),
  T('len.ling', 'Rasgos del registro coloquial', 'Léxico informal, frases cortas, apelaciones directas, muletillas, elipsis y exclamaciones: crean complicidad.'),
  T('len.ling', 'Función expresiva frente a función referencial', 'Expresiva: muestra los sentimientos del emisor (exclamaciones, valoraciones). Referencial: informa de forma objetiva (datos, tercera persona).'),
  T('len.ling', '¿Qué es la nominalización y qué efecto tiene?', 'Convertir acciones en sustantivos («la reducción de», «el cierre de»): da objetividad y densidad; típica de textos formales.'),
  T('len.ling', 'Pasiva refleja e impersonal («se recomienda»): efecto', 'Ocultan quién hace la acción: dan objetividad o evitan señalar al responsable.'),
  T('len.ling', '¿Qué son los marcadores discursivos? Tres tipos', 'Palabras que ordenan y relacionan las ideas: de orden («en primer lugar»), de contraste («sin embargo») y de conclusión («en definitiva»).'),
  T('len.ling', 'Modalización: ¿cómo muestra el emisor su opinión?', 'Con adjetivos valorativos, adverbios («lamentablemente»), verbos de opinión, condicional, diminutivos y aumentativos.'),
  T('len.ling', '¿Qué es la intertextualidad?', 'La presencia de otros textos (citas, refranes, alusiones, parodias): el texto se apoya en ellos o los discute.'),
  T('len.ling', 'Plural inclusivo («nosotros»): efecto', 'Incluye al lector en el grupo del emisor: crea comunidad y compromiso compartido.'),
  T('len.ling', '¿Qué es la elipsis y para qué sirve?', 'Omitir lo que se sobreentiende: agiliza, imita la lengua oral y es típica de eslóganes y titulares.'),
  T('len.ling', 'Extranjerismos («look», «crush»): efecto', 'Modernidad, cercanía al público joven o prestigio; también pueden excluir a lectores que no los entienden.'),
  T('len.ling', 'Presente gnómico (atemporal): qué es', 'Presenta algo como verdad general («el esfuerzo siempre compensa»): da autoridad a la afirmación.'),
  T('len.ling', 'Campo semántico: qué es y para qué sirve en un comentario', 'Grupo de palabras de un mismo ámbito (p. ej., la guerra: «batalla», «frente», «armas»): revela la visión del tema que propone el texto.'),
  // Tipos de texto
  T('len.tipos', 'Rasgos de una carta abierta', 'Destinatario concreto pero público amplio, registro formal, argumentación, petición final y firmantes.'),
  T('len.tipos', 'Rasgos de un discurso', 'Saludo al público, marcadores orales, repeticiones (anáfora), preguntas retóricas y un cierre emotivo.'),
  T('len.tipos', 'Rasgos de una entrada de blog', 'Título llamativo, primera persona, registro cercano, interpelación a los lectores, etiquetas o enlaces e invitación a comentar.'),
  T('len.tipos', 'Rasgos de una crítica o reseña', 'Ficha o datos de la obra, resumen sin destripar, valoración argumentada con adjetivos y recomendación o puntuación.'),
  T('len.tipos', 'Rasgos de un folleto informativo', 'Titulares y apartados, viñetas, imperativos, datos concretos, contacto e imagen del emisor.'),
  T('len.tipos', 'Rasgos de una entrevista escrita', 'Titular con una cita, entradilla que presenta al entrevistado, formato pregunta-respuesta y rasgos de oralidad.'),
  T('len.tipos', '¿Qué es el paratexto?', 'Lo que rodea al texto: título, subtítulos, imágenes, pies de foto, tipografía, firma. Orienta la lectura.'),
  T('len.tipos', 'Rasgos de un texto instructivo (receta, manual)', 'Orden en pasos numerados, imperativos o infinitivos, léxico preciso y, a menudo, imágenes de apoyo.'),
  // Recursos retóricos
  T('len.ret', 'Anáfora: qué es y efecto', 'Repetir una o varias palabras al principio de frases seguidas («Hemos aprendido… Hemos aprendido…»): ritmo, énfasis y fuerza oral.'),
  T('len.ret', 'Hipérbole: qué es y efecto', 'Exageración («te lo he dicho mil veces»): intensifica, emociona o hace humor.'),
  T('len.ret', 'Metáfora: qué es y efecto', 'Identificar una cosa con otra («el futuro es un puente»): crea una imagen que hace el mensaje más memorable.'),
  T('len.ret', 'Antítesis: qué es y efecto', 'Oponer dos ideas («Tu móvil no se cansa. Tú sí.»): resalta el contraste y fija la idea.'),
  T('len.ret', 'Pregunta retórica: qué es y efecto', 'Pregunta que no espera respuesta: implica al lector y le lleva hacia la conclusión del emisor.'),
  T('len.ret', 'Enumeración: qué es y efecto', 'Serie de elementos seguidos: da sensación de abundancia, acumulación o exhaustividad.'),
  T('len.ret', 'Ironía: qué es y efecto', 'Decir algo dando a entender lo contrario: crítica con humor y complicidad con el lector que la capta.'),
  T('len.ret', 'Personificación: qué es y efecto', 'Dar rasgos humanos a algo que no lo es («la pantalla te dice que es de día»): acerca y dramatiza.'),
  T('len.ret', 'Paralelismo: qué es y efecto', 'Repetir la misma estructura sintáctica: ritmo, orden y facilidad para recordar.'),
  T('len.ret', 'Tríada (tricolon): qué es y efecto', 'Grupo de tres elementos («con calma, con valentía y juntos»): sensación de plenitud y cierre; muy usada en discursos.'),
  T('len.ret', 'Gradación (clímax): qué es y efecto', 'Elementos ordenados de menor a mayor intensidad: el mensaje crece hasta un punto culminante.'),
  T('len.ret', 'Juego de palabras (dilogía): qué es y efecto', 'Usar una palabra con dos sentidos a la vez: ingenio y memorabilidad, muy típico de la publicidad.'),
  T('len.ret', 'Paradoja: qué es y efecto', 'Idea aparentemente contradictoria que esconde una verdad («Desconecta para conectar»): sorprende y hace pensar.'),
  T('len.ret', 'Apelación a la autoridad: qué es y cómo valorarla', 'Apoyarse en expertos, datos o instituciones para dar credibilidad. En un comentario, señala si la fuente es concreta o vaga.'),
];
