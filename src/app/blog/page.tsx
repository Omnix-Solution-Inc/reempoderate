import type { Metadata } from 'next'
import Link from 'next/link'
import { articulos } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog · ReEmpodérate',
  description:
    'Conversaciones honestas sobre dinero, coherencia, decisiones y coaching ontológico. El blog de ReEmpodérate, escrito por Marie Barbetti.',
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-cream pt-28 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-[0.62rem] tracking-[0.34em] uppercase text-bloom-deep mb-5">— Blog</p>
        <h1 className="font-playfair text-4xl md:text-5xl text-ink leading-tight mb-4">
          Conversaciones que devuelven el poder a quien decide
        </h1>
        <p className="text-ink/70 text-lg leading-relaxed mb-14 max-w-2xl">
          Ideas para mirar tu dinero, tu trabajo y tu vida con honestidad y con método. Escritas por
          Marie Barbetti.
        </p>

        <div className="space-y-8">
          {articulos.map(a => (
            <article
              key={a.slug}
              className="group border border-bloom/15 bg-white/60 rounded-2xl p-7 md:p-9 transition hover:border-bloom/40 hover:bg-white"
            >
              <p className="text-[0.62rem] tracking-[0.28em] uppercase text-ink/45 mb-3">
                {a.fechaTexto} · {a.minutos} min de lectura
              </p>
              <h2 className="font-playfair text-2xl md:text-3xl text-ink leading-snug mb-3">
                <Link href={`/blog/${a.slug}`} className="hover:text-bloom-deep transition">
                  {a.titulo}
                </Link>
              </h2>
              <p className="text-ink/70 leading-relaxed mb-5">{a.resumen}</p>
              <Link
                href={`/blog/${a.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-bloom-deep"
              >
                Leer el artículo
                <span aria-hidden className="transition group-hover:translate-x-1">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
