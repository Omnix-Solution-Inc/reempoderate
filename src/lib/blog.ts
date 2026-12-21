// Blog de ReEmpodérate — bilingüe ES / EN.
// El español conserva las palabras de Marie Barbetti; el inglés es su versión
// fiel para las personas que leen el sitio en inglés.

export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h2'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'listaNumerada'; items: string[] }
  | { tipo: 'destacado'; texto: string }
  | { tipo: 'tabla'; cabecera: string[]; filas: string[][] }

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
          'At ReEmpowerYou —where the name is already the method: Re- (to return), empower (to place the power within) and you (upon yourself)— we look at that mismatch with honesty. To separate what is symbolic from self-deception, and keep what truly transforms.',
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

const articuloValores: Articulo = {
  slug: 'valores-y-toma-de-decisiones',
  fecha: '2026-12-21',
  minutos: 5,
  es: {
    titulo: 'Valores y toma de decisiones: el filtro que define quién eres',
    resumen:
      'Tus valores son la brújula interna que sostiene cada elección. Aquí tienes la Tríada de la Coherencia aplicada a las decisiones y un filtro de tres preguntas para elegir desde quien decides ser.',
    fechaTexto: '21 de diciembre de 2026',
    imagenAlt: 'Bucle de Realidad 3D y Escala de Atracción Emocional',
    imagenPie: 'Los valores como brújula interna: el filtro que sostiene cada decisión.',
    bloques: [
      {
        tipo: 'p',
        texto:
          'En ReEmpodérate, los valores funcionan como tu brújula interna: revelan lo que importa para ti en lo más profundo y sostienen tus elecciones en cada etapa.',
      },
      {
        tipo: 'p',
        texto:
          'Cuando atraviesas una transición —una reinvención profesional, una nueva dinámica familiar o un cambio de rumbo personal—, tus valores te devuelven al centro y te permiten escuchar tu propio criterio con claridad y presencia.',
      },
      { tipo: 'h2', texto: 'La Tríada de la Coherencia: Ser, Hacer y Tener' },
      {
        tipo: 'p',
        texto:
          'Tus valores cobran vida cuando recorren tres movimientos integrados en tu día a día:',
      },
      {
        tipo: 'lista',
        items: [
          'SER — Reconocerlos. Pregúntate qué eliges honrar por encima de todo: libertad, familia, honestidad, crecimiento, calma. Cuando tu valor está claro, tus decisiones nacen desde la coherencia.',
          'HACER — Habitarlos en acciones pequeñas. Un valor se hace visible en tu agenda. Cuando valoras la familia, se refleja en tu tiempo; cuando valoras la libertad, se refleja en tus límites; cuando valoras el crecimiento, se refleja en lo que eliges aprender cada semana.',
          'TENER — El resultado como consecuencia. Lo que deseas construir florece como efecto natural de quién eliges ser y de las acciones que sostienes cada día en coherencia.',
        ],
      },
      {
        tipo: 'destacado',
        texto:
          'Cuando integras el Ser antes del Tener, cada paso te llena de paz, incluso mientras el resultado sigue tomando forma.',
      },
      {
        tipo: 'p',
        texto:
          'La pregunta que abre horizontes en coaching ontológico es: «¿desde qué valores elijo lograrlo y quién decido ser en el camino?».',
      },
      { tipo: 'h2', texto: 'Cada decisión expresa un valor' },
      {
        tipo: 'p',
        texto:
          'Cada elección que realizas responde a una brújula interior: ¿qué valoro más aquí? Cuando priorizas la seguridad, eliges lo conocido y construyes estabilidad. Cuando priorizas la libertad, te abres a lo nuevo y expandes tu horizonte.',
      },
      {
        tipo: 'p',
        texto:
          'Cuando decides en sintonía con tus valores, tu energía se alinea y tu criterio gana firmeza.',
      },
      {
        tipo: 'tabla',
        cabecera: ['Señal interna', 'Qué está floreciendo en ti', 'Pregunta de espejo'],
        filas: [
          [
            'Paz tras elegir',
            'Tu acción honra tu Ser y tus acuerdos internos.',
            '¿Qué valor estoy fortaleciendo hoy?',
          ],
          [
            'Claridad en la duda',
            'Tu criterio propio guía el siguiente paso.',
            '¿Qué parte de mí está creciendo con esta elección?',
          ],
          [
            'Energía disponible',
            'Tus límites y tu tiempo cuidan lo que valoras.',
            '¿Cómo puedo sostener esta coherencia en mi agenda?',
          ],
        ],
      },
      { tipo: 'h2', texto: 'Un filtro de 3 preguntas para decidir en coherencia' },
      {
        tipo: 'p',
        texto:
          'Decidir con maestría consiste en elegir en coherencia con quien deseas ser. Ante una elección importante, respira y recorre este filtro:',
      },
      {
        tipo: 'listaNumerada',
        items: [
          '¿Qué valor está en juego? Nómbralo con claridad (familia, libertad, honestidad, crecimiento, serenidad).',
          '¿Cómo honra esta opción lo que valoro? Observa de qué manera te acerca a la vida que eliges construir.',
          '¿Quién elijo ser con esta decisión? Cada elección esculpe tu identidad.',
        ],
      },
      { tipo: 'h2', texto: 'Volver a poner el poder dentro de ti' },
      {
        tipo: 'p',
        texto:
          'ReEmpodérate es una invitación a recordar que el poder reside dentro de ti y a reclamar tu autoría. Tu vida se expande en el instante en que decides quién quieres ser, valor por valor y decisión por decisión.',
      },
      {
        tipo: 'p',
        texto:
          'Si estás atravesando un cruce de caminos y deseas ordenar los valores que guían tu próxima decisión.',
      },
    ],
  },
  en: {
    titulo: 'Values and decision-making: the filter that defines who you are',
    resumen:
      'Your values are the inner compass that holds every choice. Here is the Coherence Triad applied to decisions, plus a three-question filter to choose from who you decide to be.',
    fechaTexto: 'December 21, 2026',
    imagenAlt: 'The 3D Reality Loop and the Emotional Attraction Scale',
    imagenPie: 'Values as an inner compass: the filter that sustains every decision.',
    bloques: [
      {
        tipo: 'p',
        texto:
          'At ReEmpowerYou, values work as your inner compass: they reveal what matters to you at the deepest level and sustain your choices at every stage.',
      },
      {
        tipo: 'p',
        texto:
          'When you move through a transition —a professional reinvention, a new family dynamic or a change of direction in life—, your values bring you back to your center and let you listen to your own criteria with clarity and presence.',
      },
      { tipo: 'h2', texto: 'The Coherence Triad: Being, Doing and Having' },
      {
        tipo: 'p',
        texto:
          'Your values come alive when they travel through three movements woven into your daily life:',
      },
      {
        tipo: 'lista',
        items: [
          'BEING — Recognize them. Ask yourself what you choose to honor above all: freedom, family, honesty, growth, calm. When your value is clear, your decisions are born from coherence.',
          'DOING — Live them in small actions. A value becomes visible in your calendar. When you value family, it shows in your time; when you value freedom, it shows in your boundaries; when you value growth, it shows in what you choose to learn each week.',
          'HAVING — The result as a consequence. What you want to build flourishes as the natural effect of who you choose to be and of the actions you sustain each day in coherence.',
        ],
      },
      {
        tipo: 'destacado',
        texto:
          'When you integrate Being before Having, every step fills you with peace, even while the result is still taking shape.',
      },
      {
        tipo: 'p',
        texto:
          'The question that opens horizons in ontological coaching is: «from which values do I choose to achieve it, and who do I decide to be along the way?».',
      },
      { tipo: 'h2', texto: 'Every decision expresses a value' },
      {
        tipo: 'p',
        texto:
          'Every choice you make answers to an inner compass: what do I value most here? When you prioritize security, you choose the known and build stability. When you prioritize freedom, you open yourself to the new and expand your horizon.',
      },
      {
        tipo: 'p',
        texto:
          'When you decide in tune with your values, your energy aligns and your criteria gain firmness.',
      },
      {
        tipo: 'tabla',
        cabecera: ['Inner signal', 'What is blooming in you', 'Mirror question'],
        filas: [
          [
            'Peace after choosing',
            'Your action honors your Being and your inner agreements.',
            'Which value am I strengthening today?',
          ],
          [
            'Clarity in doubt',
            'Your own criteria guide the next step.',
            'Which part of me is growing with this choice?',
          ],
          [
            'Available energy',
            'Your boundaries and your time care for what you value.',
            'How can I sustain this coherence in my calendar?',
          ],
        ],
      },
      { tipo: 'h2', texto: 'A three-question filter to decide in coherence' },
      {
        tipo: 'p',
        texto:
          'Deciding with mastery means choosing in coherence with who you want to be. Before an important choice, breathe and walk through this filter:',
      },
      {
        tipo: 'listaNumerada',
        items: [
          'Which value is at stake? Name it clearly (family, freedom, honesty, growth, serenity).',
          'How does this option honor what I value? Notice how it brings you closer to the life you choose to build.',
          'Who do I choose to be with this decision? Every choice sculpts your identity.',
        ],
      },
      { tipo: 'h2', texto: 'Putting the power back inside you' },
      {
        tipo: 'p',
        texto:
          'ReEmpowerYou is an invitation to remember that power resides within you and to reclaim your authorship. Your life expands the moment you decide who you want to be, value by value and decision by decision.',
      },
      {
        tipo: 'p',
        texto:
          'If you are standing at a crossroads and want to order the values guiding your next decision.',
      },
    ],
  },
}

export const articulos: Articulo[] = [articuloValores, articuloVibracion]

export function buscarArticulo(slug: string): Articulo | undefined {
  return articulos.find(a => a.slug === slug)
}
