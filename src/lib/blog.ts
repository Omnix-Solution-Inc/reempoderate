// Blog de ReEmpodérate — contenido en español, la lengua fuente de la marca.
// Cada artículo conserva las palabras de Marie Barbetti; aquí solo se ordena
// en bloques para que la página lo muestre con aire y buena lectura.

export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h2'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'listaNumerada'; items: string[] }
  | { tipo: 'destacado'; texto: string }

export type Articulo = {
  slug: string
  titulo: string
  resumen: string
  fecha: string
  fechaTexto: string
  minutos: number
  imagen?: { src: string; alt: string; pie: string }
  bloques: Bloque[]
}

export const articulos: Articulo[] = [
  {
    slug: 'mas-alla-de-la-vibracion',
    titulo:
      'Más allá de la "vibración": por qué el dinero responde a tu coherencia (no a un truco mágico)',
    resumen:
      'El mapa de la manifestación acierta en algo profundo: la realidad pasa por un observador. Y se queda corto justo donde más importa: el dinero responde a tu coherencia, a tu estructura y a tus decisiones.',
    fecha: '2026-12-20',
    fechaTexto: '20 de diciembre de 2026',
    minutos: 6,
    imagen: {
      src: '/blog/bucle-realidad-3d.jpg',
      alt: 'Bucle de Realidad 3D y Escala de Atracción Emocional',
      pie: 'Bucle de Realidad 3D y Escala de Atracción Emocional: el mapa que este artículo mira con honestidad.',
    },
    bloques: [
      {
        tipo: 'p',
        texto:
          'Hay una escena que se repite cada vez que alguien busca prosperidad: lee un libro sobre manifestación, anota frases bonitas, dibuja un círculo de "abundancia" y, al día siguiente, abre la cuenta bancaria con el mismo nudo en el estómago. Entonces llega la culpa: “Algo estoy haciendo mal, no estoy vibrando bien”.',
      },
      {
        tipo: 'p',
        texto:
          'En ReEmpodérate —donde el nombre ya es el método: Re- (volver a), em-poderar (poner el poder dentro) y -te (sobre ti)— miramos ese desencuentro con honestidad. No para burlarnos de lo simbólico, sino para separarlo del autoengaño.',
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
          'El problema aparece cuando se vende la idea de que basta con "imaginar" o "no trabajar" para que el dinero caiga del cielo. Tampoco ayuda convertir una emoción difícil en un pecado energético. El dinero no es un juez moral; es un intercambio de valor, estructura y decisiones.',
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
      { tipo: 'p', texto: 'Toma una hoja y responde, con una sola frase corta por punto:' },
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
          'Tu decisión, tu vida. Volver a poner el poder dentro no significa negar la realidad; significa dejar de cederle el volante.',
      },
      {
        tipo: 'p',
        texto:
          'Si quieres aterrizar este trabajo a tu momento actual —con preguntas cortas, sin rodeos y con foco—, agenda una Sesión de Claridad o escríbenos desde reempoderate.com.',
      },
    ],
  },
]

export function articuloPorSlug(slug: string): Articulo | undefined {
  return articulos.find(a => a.slug === slug)
}
