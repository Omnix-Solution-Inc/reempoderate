import type { Metadata } from 'next'
import { Article } from '@/components/blog/Article'
import { articulos, buscarArticulo } from '@/lib/blog'

export function generateStaticParams() {
  return articulos.map(a => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = buscarArticulo(params.slug)
  if (!a) return { title: 'Blog · ReEmpodérate' }
  return {
    title: `${a.es.titulo} · ReEmpodérate`,
    description: a.es.resumen,
    openGraph: {
      title: a.es.titulo,
      description: a.es.resumen,
      type: 'article',
      locale: 'es_ES',
      images: a.imagen ? [{ url: `https://www.reempoderate.com${a.imagen.src}` }] : undefined,
    },
  }
}

export default function ArticuloPage({ params }: { params: { slug: string } }) {
  return <Article slug={params.slug} />
}
