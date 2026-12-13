'use client'

import { useEffect } from 'react'

const GA_SRC = 'https://www.googletagmanager.com/gtag/js?id=G-LK7X5L0B4C'
const FALLBACK_MS = 5000
const EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const

/**
 * Carrega o gtag.js só depois da primeira interação (ou após 5 s, o que vier
 * primeiro). O gtag.js executa ~500 ms de JavaScript e, carregado no <head>,
 * vira a maior fonte de TBT da página. O dataLayer é criado inline no layout,
 * então os eventos disparados antes do script chegar ficam na fila e são
 * processados quando ele carrega: nenhum pageview é perdido.
 */
export function AnalyticsLoader() {
  useEffect(() => {
    let loaded = false
    let timer: ReturnType<typeof setTimeout>

    const cleanup = () => {
      EVENTS.forEach((event) => window.removeEventListener(event, load))
      clearTimeout(timer)
    }

    const load = () => {
      if (loaded) return
      loaded = true
      const script = document.createElement('script')
      script.src = GA_SRC
      script.async = true
      document.head.appendChild(script)
      cleanup()
    }

    EVENTS.forEach((event) =>
      window.addEventListener(event, load, { once: true, passive: true })
    )
    timer = setTimeout(load, FALLBACK_MS)

    return cleanup
  }, [])

  return null
}
