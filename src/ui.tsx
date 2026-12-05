import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { l, locale, type Copy, type Language } from './content'

export const common = {
  all: l('Todas las categorías', 'Totes les categories', 'All categories'),
  repo: l('Ver repositorio', 'Veure repositori', 'View repository'),
  documentation: l('Documentación', 'Documentació', 'Documentation'),
  loading: l('Cargando…', 'Carregant…', 'Loading…'),
  empty: l('Sin resultados para esta búsqueda.', 'Cap resultat per a aquesta cerca.', 'No results match your search.'),
  search: l('Buscar', 'Cerca', 'Search'),
  filter: l('Filtrar', 'Filtra', 'Filter'),
  close: l('Cerrar', 'Tanca', 'Close'),
}

export function formatDate(value: string, language: Language) {
  const date = new Date(value)
  return new Intl.DateTimeFormat(locale[language], { dateStyle: 'medium', timeZone: 'UTC' }).format(date)
}

export function getPreference<T>(name: string, fallback: T): T {
  try {
    const value = localStorage.getItem(`pu:${name}`)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

export function setPreference(name: string, value: unknown) {
  try { localStorage.setItem(`pu:${name}`, JSON.stringify(value)) } catch { /* Storage is optional. */ }
}

export function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="/favicon.svg" width="38" height="38" alt="" />
      <span className="brand-name">Pau Urbina{' '}<span className="brand-sub">Balagueró</span></span>
    </a>
  )
}

export function LinkButton({ children, href, secondary = false }: {
  children: ReactNode; href: string; secondary?: boolean
}) {
  return <a className={`button ${secondary ? 'secondary' : 'primary'}`} href={href}>{children}</a>
}

export function SectionTitle({ eyebrow, title, description, lang, id }: {
  eyebrow: string; title: Copy; description?: Copy; lang: Language; id: string
}) {
  return <div className="section-title" data-reveal>
    <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>
    <h2 id={id}>{title[lang]}</h2>
    {description && <p className="section-intro">{description[lang]}</p>}
  </div>
}

export function tilt(event: MouseEvent<HTMLElement>) {
  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
  const node = event.currentTarget
  const box = node.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  node.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`)
  node.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  node.style.setProperty('--spot-x', `${x * 100}%`)
  node.style.setProperty('--spot-y', `${y * 100}%`)
}

export function untilt(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--tilt-x')
  event.currentTarget.style.removeProperty('--tilt-y')
}

export function useVisible<T extends HTMLElement>(distance = '160px') {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: distance })
    observer.observe(node)
    return () => observer.disconnect()
  }, [distance])
  return [ref, visible] as const
}

export function Count({ value }: { value: number }) {
  const [ref, visible] = useVisible<HTMLSpanElement>('0px')
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (!visible) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value)
      return
    }
    let id = 0
    const start = performance.now()
    const run = (now: number) => {
      const progress = Math.min(1, (now - start) / 850)
      setCurrent(Math.round(value * (1 - (1 - progress) ** 3)))
      if (progress < 1) id = requestAnimationFrame(run)
    }
    id = requestAnimationFrame(run)
    return () => cancelAnimationFrame(id)
  }, [value, visible])
  return <span ref={ref}><span className="sr-only">{value}</span><span className="animated-count" aria-hidden="true">{current}</span></span>
}
