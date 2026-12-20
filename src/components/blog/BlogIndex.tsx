'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { articulos } from '@/lib/blog'

export function BlogIndex() {
  const { lang } = useI18n()
  const es = lang === 'es'

  return (
    <main className="min-h-screen bg-cream pt-28 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-[0.62rem] tracking-[0.34em] uppercase text-bloom-deep mb-5">— Blog</p>
        <h1 className="font-playfair text-4xl md:text-5xl text-ink leading-tight mb-4">
          {es
            ? 'Conversaciones que devuelven el poder a quien decide'
            : 'Conversations that return the power to the one who decides'}
        </h1>
        <p className="text-ink/70 text-lg leading-relaxed mb-14 max-w-2xl">
          {es
            ? 'Ideas para mirar tu dinero, tu trabajo y tu vida con honestidad y con método. Escritas por Marie Barbetti.'
            : 'Ideas to look at your money, your work and your life with honesty and method. Written by Marie Barbetti.'}
        </p>

        <div className="space-y-8">
          {articulos.map(a => {
            const v = es ? a.es : a.en
            return (
              <article
                key={a.slug}
                className="group border border-bloom/15 bg-white/60 rounded-2xl p-7 md:p-9 transition hover:border-bloom/40 hover:bg-white"
              >
                <p className="text-[0.62rem] tracking-[0.28em] uppercase text-ink/45 mb-3">
                  {v.fechaTexto} · {a.minutos} {es ? 'min de lectura' : 'min read'}
                </p>
                <h2 className="font-playfair text-2xl md:text-3xl text-ink leading-snug mb-3">
                  <Link href={`/blog/${a.slug}`} className="hover:text-bloom-deep transition">
                    {v.titulo}
                  </Link>
                </h2>
                <p className="text-ink/70 leading-relaxed mb-5">{v.resumen}</p>
                <Link
                  href={`/blog/${a.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-bloom-deep hover:gap-3 transition-all"
                >
                  {es ? 'Leer el artículo' : 'Read the article'} <span aria-hidden>→</span>
                </Link>
              </article>
            )
          })}
        </div>

        <div className="mt-16 border-t border-bloom/15 pt-10">
          <Link href="/" className="text-sm text-ink/60 hover:text-bloom-deep transition">
            ← {es ? 'Volver al inicio' : 'Back to home'}
          </Link>
        </div>
      </div>
    </main>
  )
}
