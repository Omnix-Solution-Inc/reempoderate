'use client'

import Link from 'next/link'
import { useI18n, getWhatsAppUrl } from '@/lib/i18n'
import { buscarArticulo } from '@/lib/blog'

export function Article({ slug }: { slug: string }) {
  const { lang } = useI18n()
  const es = lang === 'es'
  const articulo = buscarArticulo(slug)

  if (!articulo) return null
  const v = es ? articulo.es : articulo.en
  const wa = getWhatsAppUrl(lang)

  return (
    <main className="min-h-screen bg-cream pt-28 pb-24 px-6">
      <article className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-block text-[0.62rem] tracking-[0.3em] uppercase text-ink/50 hover:text-bloom-deep transition mb-7"
        >
          ← Blog
        </Link>

        <p className="text-[0.62rem] tracking-[0.28em] uppercase text-bloom-deep mb-4">
          {v.fechaTexto} · {articulo.minutos} {es ? 'min de lectura' : 'min read'}
        </p>

        <h1 className="font-playfair text-3xl md:text-[2.75rem] leading-[1.15] text-ink mb-7">
          {v.titulo}
        </h1>

        <p className="text-lg md:text-xl text-ink/75 leading-relaxed mb-10 pb-10 border-b border-bloom/15">
          {v.resumen}
        </p>

        <div className="space-y-6">
          {v.bloques.map((b, i) => {
            if (b.tipo === 'h2') {
              return (
                <h2
                  key={i}
                  className="font-playfair text-2xl md:text-[1.7rem] text-ink leading-snug pt-6"
                >
                  {b.texto}
                </h2>
              )
            }
            if (b.tipo === 'p') {
              return (
                <p key={i} className="text-ink/80 text-[1.05rem] leading-[1.85]">
                  {b.texto}
                </p>
              )
            }
            if (b.tipo === 'lista') {
              return (
                <ul key={i} className="space-y-3 pl-1">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3 text-ink/80 text-[1.05rem] leading-[1.8]">
                      <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-bloom-deep/70" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              )
            }
            if (b.tipo === 'listaNumerada') {
              return (
                <ol key={i} className="space-y-3">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3 text-ink/80 text-[1.05rem] leading-[1.8]">
                      <span className="font-playfair text-bloom-deep shrink-0">{j + 1}.</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ol>
              )
            }
            if (b.tipo === 'tabla') {
              return (
                <div key={i} className="my-8 overflow-x-auto">
                  <table className="w-full min-w-[36rem] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-bloom/30">
                        {b.cabecera.map((c, j) => (
                          <th
                            key={j}
                            className="py-3 pr-4 text-[0.62rem] tracking-[0.18em] uppercase text-bloom-deep font-medium"
                          >
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.filas.map((fila, j) => (
                        <tr key={j} className="border-b border-bloom/15 align-top">
                          {fila.map((celda, k) => (
                            <td
                              key={k}
                              className={`py-4 pr-4 text-[0.95rem] leading-[1.7] ${
                                k === 0 ? 'text-ink font-medium' : 'text-ink/75'
                              }`}
                            >
                              {celda}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            }
            return (
              <div
                key={i}
                className="my-10 border-l-2 border-bloom-deep/50 bg-white/70 rounded-r-xl px-6 py-6"
              >
                <p className="font-playfair text-xl md:text-2xl text-ink leading-snug">
                  {b.texto}
                </p>
              </div>
            )
          })}
        </div>

        {articulo.imagen && (
          <figure className="mt-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={articulo.imagen.src}
              alt={v.imagenAlt}
              className="w-full rounded-2xl border border-bloom/15"
            />
            <figcaption className="mt-3 text-sm text-ink/55 leading-relaxed">{v.imagenPie}</figcaption>
          </figure>
        )}

        <div className="mt-14 rounded-2xl bg-bloom/10 border border-bloom/25 px-7 py-9 text-center">
          <h2 className="font-playfair text-2xl text-ink mb-3">
            {es ? 'Tu decisión, tu vida' : 'Your decision, your life'}
          </h2>
          <p className="text-ink/75 leading-relaxed mb-7 max-w-xl mx-auto">
            {es
              ? 'Da el primer paso: escríbeme por WhatsApp y agendamos tu primera sesión de claridad, con preguntas cortas y foco en tu momento actual.'
              : 'Take the first step: write to me on WhatsApp and we will book your first clarity session, with short questions focused on your current moment.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-bloom-deep px-7 py-3 text-white text-sm font-medium hover:bg-bloom-deep/90 transition"
            >
              {es ? 'Escribir por WhatsApp' : 'Write on WhatsApp'}
            </a>
            <Link
              href="/rueda-de-la-vida"
              className="inline-flex items-center justify-center rounded-full border border-bloom-deep/40 px-7 py-3 text-bloom-deep text-sm font-medium hover:bg-white transition"
            >
              {es ? 'Haz tu Rueda de la Vida' : 'Create your Wheel of Life'}
            </Link>
          </div>
        </div>

        <div className="mt-12">
          <Link href="/blog" className="text-sm text-ink/60 hover:text-bloom-deep transition">
            ← {es ? 'Ver todos los artículos' : 'See all articles'}
          </Link>
        </div>
      </article>
    </main>
  )
}
