// Blog de ReEmpodérate — bilingüe ES / EN.
// El español conserva las palabras de Marie Barbetti; el inglés es su versión
// fiel para las personas que leen el sitio en inglés.

export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h2'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'listaNumerada'; items: string[] }
  | { tipo: 'destacado'; texto: string }

export type Version = {
  titulo: string
  resumen: string
  fechaTexto: string
  imagenAlt: string
  imagenPie: string
  bloques: Bloque[]
}

export type Articulo = {
  slug: string
  fecha: string
  minutos: number
  imagen?: { src: string }
  es: Version
  en: Version
}

const articuloVibracion: Articulo = {
  slug: 'mas-alla-de-la-vibracion',
  fecha: '2026-12-20',
  minutos: 6,
  imagen: { src: '/blog/bucle-realidad-3d.jpg' },
  es: {
    titulo:
      'Más allá de la "vibración": por qué el dinero responde a tu coherencia (no a un truco mágico)',
    resumen:
      'El mapa de la manifestación acierta en algo profundo: la realidad pasa por un observador. Y se queda corto justo donde más importa: el dinero responde a tu coherencia, a tu estructura y a tus decisiones.',
    fechaTexto: '20 de diciembre de 2026',
    imagenAlt: 'Bucle de Realidad 3D y Escala de Atracción Emocional',
    imagenPie:
      'Bucle de Realidad 3D y Escala de Atracción Emocional: el mapa que este artículo mira con honestidad.',
    bloques: [
      {
        tipo: 'p',
        texto:
          'Hay una escena que se repite cada vez que alguien busca prosperidad: lee un libro sobre manifestación, anota frases bonitas, dibuja un círculo de "abundancia" y, al día siguiente, abre la cuenta bancaria con el mismo nudo en el estómago. Entonces llega la culpa: "Algo estoy haciendo mal, no estoy vibrando bien".',
      },
      {
        tipo: 'p',
        texto:
          'En ReEmpodérate —donde el nombre ya es el método: Re- (volver a), em-poderar (poner el poder dentro) y -te (sobre ti)— miramos ese desencuentro con honestidad. Para separar lo simbólico del autoengaño y quedarnos con lo que sí transforma.',
      },
      { tipo: 'h2', texto: 'Lo que sí acierta el mapa de la manifestación (y lo que confunde)' },
      {
        tipo: 'p',
        texto:
          'Los diagramas del Bucle de Realidad 3D y la Escala de Atracción Emocional ponen sobre la mesa dos intuiciones potentes:',
      },
      {
        tipo: 'lista',
        items: [
          'La realidad no entra en crudo; pasa por un observador. Un mismo dato externo (una factura, un rechazo, una pausa en ventas) activa perspectivas, significados y respuestas emocionales distintas.',
          'Saltar de golpe no suele sostenerse. Pasar de miedo o culpa a euforia forzada dura poco; moverse un escalón —hacia la neutralidad, la claridad o el contentamiento— permite pensar mejor.',
        ],
      },
      {
        tipo: 'p',
        texto:
          'El mapa se queda corto cuando se vende la idea de que basta con "imaginar" o "no trabajar" para que el dinero caiga del cielo. Tampoco ayuda convertir una emoción difícil en un pecado energético. El dinero es un intercambio de valor, estructura y decisiones.',
      },
      { tipo: 'h2', texto: 'El puente real: SER → HACER → TENER' },
      {
        tipo: 'p',
        texto:
          'Cuando el enfoque se queda solo en el Tener (el número, el premio, el cheque), la mente entra en escasez y urgencia. Cuando se queda solo en el Hacer sin rumbo, llega el agotamiento.',
      },
      {
        tipo: 'p',
        texto: 'La transformación se sostiene cuando ordenas el recorrido en cuatro movimientos:',
      },
      {
        tipo: 'lista',
        items: [
          'Observa quién eres hoy: sin disfraces ni juicio, qué historia estás contando sobre tu valor, tus límites y tus números.',
          'Declara quién decides ser: elige una postura de soberanía —no de "actuar como si" con un disfraz prestado, sino de coherencia interna.',
          'Actúa en coherencia: traduce esa declaración en ofertas claras, conversaciones honestas, orden financiero y constancia.',
          'Habita el resultado: sostén el margen, aprende de la fricción y ajusta sin entregar tu criterio al pánico.',
        ],
      },
      { tipo: 'h2', texto: 'Un ejercicio breve para hoy (10 minutos)' },
      {
        tipo: 'p',
        texto: 'Toma una hoja y responde, con una sola frase corta por punto:',
      },
      {
        tipo: 'listaNumerada',
        items: [
          'Hecho: ¿qué ocurrió exactamente con tu dinero o tu proyecto esta semana?',
          'Escalón: ¿en qué punto emocional estás hoy y cuál es el siguiente paso realista (no perfecto)?',
          'Coherencia: ¿qué acción concreta de valor puedes ejecutar hoy que honre tu Ser y tu Hacer?',
        ],
      },
      {
        tipo: 'destacado',
        texto:
          'Tu decisión, tu vida. Volver a poner el poder dentro significa tomar el volante de tu realidad. Si quieres aterrizar este trabajo a tu momento actual —con preguntas cortas, sin rodeos y con foco—, agenda una Sesión de Claridad o escríbenos desde reempoderate.com.',
      },
    ],
  },
  en: {
    titulo:
      'Beyond the "vibration": why money responds to your coherence (not to a magic trick)',
    resumen:
      'The manifestation map gets something deep right: reality passes through an observer. And it falls short exactly where it matters most: money responds to your coherence, your structure and your decisions.',
    fechaTexto: 'December 20, 2026',
    imagenAlt: '3D Reality Loop and Emotional Attraction Scale',
    imagenPie:
      'The 3D Reality Loop and the Emotional Attraction Scale: the map this article looks at with honesty.',
    bloques: [
      {
        tipo: 'p',
        texto:
          'There is a scene that repeats itself every time someone looks for prosperity: they read a book about manifestation, copy down beautiful phrases, draw a circle of "abundance" and, the next day, open their bank account with the same knot in their stomach. Then guilt arrives: "I must be doing something wrong, I am not vibrating right."',
      },
      {
        tipo: 'p',
        texto:
          'At ReEmpodérate —where the name is already the method: Re- (to return), em-power (to place the power within) and -ate (upon yourself)— we look at that mismatch with honesty. To separate what is symbolic from self-deception, and keep what truly transforms.',
      },
      { tipo: 'h2', texto: 'What the manifestation map gets right (and what it confuses)' },
      {
        tipo: 'p',
        texto:
          'The diagrams of the 3D Reality Loop and the Emotional Attraction Scale bring two powerful intuitions to the table:',
      },
      {
        tipo: 'lista',
        items: [
          'Reality does not arrive raw; it passes through an observer. The same external fact (an invoice, a rejection, a pause in sales) activates different perspectives, meanings and emotional responses.',
          'Jumping all at once rarely holds. Going from fear or guilt to forced euphoria lasts a short while; moving one step —toward neutrality, clarity or contentment— allows you to think better.',
        ],
      },
      {
        tipo: 'p',
        texto:
          'The map falls short when it sells the idea that imagining or not working is enough for money to fall from the sky. Nor does it help to turn a difficult emotion into an energetic sin. Money is an exchange of value, structure and decisions.',
      },
      { tipo: 'h2', texto: 'The real bridge: BE → DO → HAVE' },
      {
        tipo: 'p',
        texto:
          'When the focus stays only on Having (the number, the prize, the check), the mind moves into scarcity and urgency. When it stays only on Doing without direction, exhaustion arrives.',
      },
      {
        tipo: 'p',
        texto: 'Transformation holds when you order the journey into four movements:',
      },
      {
        tipo: 'lista',
        items: [
          'Observe who you are today: without costumes or judgment, what story you are telling about your worth, your limits and your numbers.',
          'Declare who you decide to be: choose a stance of sovereignty —not "acting as if" in a borrowed costume, but inner coherence.',
          'Act in coherence: translate that declaration into clear offers, honest conversations, financial order and consistency.',
          'Inhabit the result: hold the margin, learn from friction and adjust without handing your criteria over to panic.',
        ],
      },
      { tipo: 'h2', texto: 'A short exercise for today (10 minutes)' },
      {
        tipo: 'p',
        texto: 'Take a sheet of paper and answer, with one short sentence per point:',
      },
      {
        tipo: 'listaNumerada',
        items: [
          'Fact: what exactly happened with your money or your project this week?',
          'Step: where are you emotionally today, and what is the realistic next step (not the perfect one)?',
          'Coherence: what concrete action of value can you take today that honors your Being and your Doing?',
        ],
      },
      {
        tipo: 'destacado',
        texto:
          'Your decision, your life. Putting the power back inside means taking the wheel of your reality. If you want to ground this work in your current moment —with short questions, no detours and focus— book a Clarity Session or write to us from reempoderate.com.',
      },
    ],
  },
}

export const articulos: Articulo[] = [articuloVibracion]

export function buscarArticulo(slug: string): Articulo | undefined {
  return articulos.find(a => a.slug === slug)
}
