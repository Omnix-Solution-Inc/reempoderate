import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { articulos, articuloPorSlug } from '@/lib/blog'

export function generateStaticParams() {
  return articulos.map(a => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = articuloPorSlug(params.slug)
  if (!a) return { title: 'Blog · ReEmpodérate' }
  return {
    title: `${a.titulo} · ReEmpodérate`,
    description: a.resumen,
    openGraph: {
      title: a.titulo,
      description: a.resumen,
      type: 'article',
      publishedTime: a.fecha,
      images: a.imagen ? [a.imagen.src] : undefined,
    },
  }
}

const WA = 'https://wa.me/13217329993?text=' + encodeURIComponent('¡Hola! Quiero agendar mi Sesión de Claridad.')

export default function ArticuloPage({ params }: { params: { slug: string } }) {
  const a = articuloPorSlug(params.slug)
  if (!a) notFound()

  return (
    <main className="min-h-screen bg-cream pt-28 pb-24 px-6">
      <article className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-[0.68rem] tracking-[0.28em] uppercase text-ink/45 hover:text-bloom-deep transition">
          ← Blog
        </Link>

        <header className="mt-6 mb-12">
          <p className="text-[0.62rem] tracking-[0.28em] uppercase text-bloom-deep mb-4">
            {a.fechaTexto} · {a.minutos} min de lectura
          </p>
          <h1 className="font-playfair text-[2rem] md:text-[2.9rem] leading-[1.12] text-ink mb-6">
            {a.titulo}
          </h1>
          <p className="text-lg text-ink/70 leading-relaxed">{a.resumen}</p>
          <p className="mt-6 text-sm text-ink/50">Por Marie Barbetti · Miembro de ICF</p>
        </header>

        <div className="space-y-6 text-[1.06rem] leading-[1.85] text-ink/85">
          {a.bloques.map((b, i) => {
            if (b.tipo === 'h2')
              return (
                <h2 key={i} className="font-playfair text-2xl md:text-[1.75rem] text-ink leading-snug pt-6">
                  {b.texto}
                </h2>
              )
            if (b.tipo === 'p')
              return (
                <p key={i} className="whitespace-pre-line">
                  {b.texto}
                </p>
              )
            if (b.tipo === 'lista')
              return (
                <ul key={i} className="space-y-4 pl-1">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3">
                      <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-bloom-deep" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              )
            if (b.tipo === 'listaNumerada')
              return (
                <ol key={i} className="space-y-4">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-4">
                      <span className="font-playfair text-bloom-deep shrink-0">{j + 1}.</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ol>
              )
            return (
              <blockquote
                key={i}
                className="my-10 border-l-2 border-bloom pl-6 py-2 font-playfair text-xl md:text-2xl leading-snug text-bloom-deep"
              >
                {b.texto}
              </blockquote>
            )
          })}
        </div>

        {a.imagen && (
          <figure className="mt-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a.imagen.src}
              alt={a.imagen.alt}
              className="w-full rounded-2xl border border-bloom/15"
            />
            <figcaption className="mt-3 text-sm text-ink/50 leading-relaxed">{a.imagen.pie}</figcaption>
          </figure>
        )}

        <section className="mt-16 rounded-2xl border border-bloom/20 bg-bloom-pale p-8 md:p-10">
          <h2 className="font-playfair text-2xl text-ink mb-3">Tu decisión, tu vida</h2>
          <p className="text-ink/75 leading-relaxed mb-6">
            Si quieres aterrizar este trabajo a tu momento actual, agenda una Sesión de Claridad: una
            conversación corta, con preguntas precisas y foco.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bloom-deep text-white text-sm px-6 py-3 rounded-full hover:bg-bloom transition"
            >
              Agenda tu Sesión de Claridad
            </a>
            <Link
              href="/rueda-de-la-vida"
              className="border border-bloom-deep/40 text-bloom-deep text-sm px-6 py-3 rounded-full hover:bg-white transition"
            >
              Dibuja gratis tu Rueda de la Vida
            </Link>
          </div>
        </section>

        <p className="mt-12 text-center text-[0.68rem] tracking-[0.28em] uppercase text-ink/35">
          ReEmpodérate · Tu decisión, tu vida
        </p>
      </article>
    </main>
  )
}
