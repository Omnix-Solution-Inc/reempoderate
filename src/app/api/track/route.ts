import { NextResponse } from 'next/server'

/**
 * /api/track — recibe la visita desde el navegador y le añade la ubicación
 * aproximada que Vercel entrega en las cabeceras de la petición:
 *   x-vercel-ip-city · x-vercel-ip-country-region · x-vercel-ip-postal-code · x-vercel-ip-country
 * Después la reenvía a la función trackVisit de Base44.
 *
 * Guardamos zona aproximada, nunca la dirección IP del visitante.
 */
export const dynamic = 'force-dynamic'
export const revalidate = 0

const limpiar = (v: string | null, max = 120) => (v ? v.trim().slice(0, max) : '')

export async function POST(req: Request) {
  const API_URL =
    process.env.NEXT_PUBLIC_BASE44_API_URL || 'https://witmakers-1a5946c3.base44.app/functions'

  let cuerpo: Record<string, unknown> = {}
  try {
    cuerpo = await req.json()
  } catch {
    cuerpo = {}
  }

  const h = req.headers
  const decodificar = (v: string | null) => {
    const valor = limpiar(v)
    try {
      return decodeURIComponent(valor)
    } catch {
      return valor
    }
  }

  // El navegador real se identifica por su user-agent. Las peticiones
  // automáticas (rastreadores, monitores, servidores) no son personas y
  // no se registran: así los reportes cuentan visitas de verdad.
  const navegador = (h.get('user-agent') || '').trim()
  const esAutomatico =
    !navegador ||
    /bot|crawl|spider|slurp|headless|node|base44-backend|python-requests|curl|wget|axios|undici|go-http-client|monitor|uptime|pingdom|lighthouse|facebookexternalhit|preview/i.test(
      navegador
    )

  if (esAutomatico) {
    return NextResponse.json(
      { ok: true, registrado: false, motivo: 'petición automática' },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const muestra = {
    ...cuerpo,
    site: 'reempoderate',
    city: decodificar(h.get('x-vercel-ip-city')),
    region: limpiar(h.get('x-vercel-ip-country-region'), 40),
    postal_code: limpiar(h.get('x-vercel-ip-postal-code'), 16),
    country: limpiar(h.get('x-vercel-ip-country'), 8),
  }

  try {
    await fetch(`${API_URL}/trackVisit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Se reenvía el user-agent del navegador para que la visita quede
        // identificada como persona y no como servidor.
        'user-agent': navegador,
      },
      body: JSON.stringify(muestra),
    })
  } catch {
    // El registro de visitas nunca interrumpe la visita
  }

  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}
