import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { l, profile, type Copy, type Language } from './content'

interface Vignette {
  title: Copy
  body: Copy
  links?: { href: string; label: Copy }[]
}

const vignettes: Vignette[] = [
  { title: l('De dónde parto', 'D’on parteixo', 'Where I started'), body: profile.bio[0] },
  { title: l('Lo que me mueve', 'El que em mou', 'What drives me'), body: profile.bio[1] },
  { title: l('Cómo llegué a la inversión', 'Com vaig arribar a la inversió', 'How I found investing'), body: profile.bio[2] },
  {
    title: l('Cómo trabajo con datos', 'Com treballo amb dades', 'How I work with data'),
    body: l(
      'Combino la estadística y la ciencia de datos con la programación. Me interesa cómo se pasa de una pregunta a un modelo que se puede poner a prueba, desde simular el riesgo de una cartera hasta estudiar qué supuestos mueven una valoración.',
      'Combino l’estadística i la ciència de dades amb la programació. M’interessa com es passa d’una pregunta a un model que es pot posar a prova, des de simular el risc d’una cartera fins a estudiar quins supòsits mouen una valoració.',
      'I combine statistics and data science with programming. I am interested in how a question becomes a model I can test, from simulating portfolio risk to exploring which assumptions drive a valuation.',
    ),
    links: [
      { href: '#course-data-science', label: l('Curso de ciencia de datos', 'Curs de ciència de dades', 'Data science course') },
      { href: '#lab', label: l('Laboratorio cuantitativo', 'Laboratori quantitatiu', 'Quantitative lab') },
    ],
  },
  { title: l('Más allá del aula', 'Més enllà de l’aula', 'Beyond the classroom'), body: profile.bio[3] },
  {
    title: l('También vuelo en parapente', 'També volo en parapent', 'I also paraglide'),
    body: l(
      'Practico parapente y ya tengo autonomía en vuelo. Me gusta la combinación de técnica, observación y adaptación que exige volar en montaña.',
      'Practico el parapent i ja tinc autonomia en vol. M’agrada la combinació de tècnica, observació i adaptació que exigeix volar a la muntanya.',
      'I paraglide and can now fly independently. I enjoy the combination of technique, observation and adaptability that mountain flying calls for.',
    ),
    links: [{ href: '#paragliding', label: l('Mi etapa de parapente', 'La meva etapa de parapent', 'My paragliding chapter') }],
  },
  { title: l('Hacia dónde voy', 'Cap a on vaig', 'Where I am headed'), body: profile.bio[4] },
]

const words = {
  region: l('Mi historia en primera persona', 'La meva història en primera persona', 'My story in my own words'),
  carousel: l('Carrusel', 'Carrusel', 'Carousel'),
  panel: l('Viñeta', 'Vinyeta', 'Panel'),
  previous: l('Viñeta anterior', 'Vinyeta anterior', 'Previous panel'),
  next: l('Siguiente viñeta', 'Vinyeta següent', 'Next panel'),
  credit: l('Retocada con IA', 'Retocada amb IA', 'AI-retouched'),
  portrait: l('Retrato de Pau Urbina Balagueró', 'Retrat de Pau Urbina Balagueró', 'Portrait of Pau Urbina Balagueró'),
}

export default function AboutStory({ lang }: { lang: Language }) {
  const rail = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const node = rail.current
    const slide = node?.children.item(active)
    if (!node || !(slide instanceof HTMLElement)) return
    const measure = () => node.style.setProperty('--story-height', `${slide.offsetHeight}px`)
    const observer = new ResizeObserver(measure)
    observer.observe(slide)
    measure()
    return () => observer.disconnect()
  }, [active])

  const show = (index: number) => {
    if (!rail.current || index < 0 || index >= vignettes.length) return
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    rail.current.scrollTo({ left: rail.current.clientWidth * index, behavior })
  }

  const animatePortrait = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--portrait-x', `${((event.clientX - box.left) / box.width - 0.5) * 16}px`)
    event.currentTarget.style.setProperty('--portrait-y', `${((event.clientY - box.top) / box.height - 0.5) * 12}px`)
  }

  return <div
    className="story-shell panel" role="region" aria-label={words.region[lang]} aria-roledescription={words.carousel[lang]}
    data-reveal style={{ '--story-progress': active / (vignettes.length - 1) } as CSSProperties}
    onPointerMove={animatePortrait} onPointerLeave={event => {
      event.currentTarget.style.removeProperty('--portrait-x')
      event.currentTarget.style.removeProperty('--portrait-y')
    }}>
    <figure className="story-portrait">
      <div className="portrait-frame">
        <img src="/about/pau-urbina.webp" alt={words.portrait[lang]} width="900" height="900" loading="lazy" decoding="async" />
      </div>
      <figcaption>{profile.name}<span>{words.credit[lang]}</span></figcaption>
    </figure>
    <div className="story-comic">
      <div className="story-rail" ref={rail} tabIndex={0} aria-label={words.region[lang]} onScroll={event => {
        const node = event.currentTarget
        if (!node.clientWidth) return
        const position = node.scrollLeft / node.clientWidth
        const nearest = Math.min(vignettes.length - 1, Math.max(0, Math.round(position)))
        if (Math.abs(position - nearest) < 0.018) setActive(nearest)
      }} onKeyDown={event => {
        if (event.target !== event.currentTarget) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          show(active + (event.key === 'ArrowRight' ? 1 : -1))
        }
      }}>
        {vignettes.map((vignette, i) => <article
          key={vignette.title.en} className="story-slide" aria-roledescription={words.panel[lang]}
          aria-label={`${i + 1} / ${vignettes.length}`} inert={i !== active}>
          <div className="story-bubble">
            <h3>{vignette.title[lang]}</h3>
            <p>{vignette.body[lang]}</p>
            {vignette.links && <div className="story-links">{vignette.links.map(link => <a className="text-link" href={link.href} key={link.href}>{link.label[lang]}</a>)}</div>}
          </div>
        </article>)}
      </div>
      <div className="story-controls">
        <button className="icon-button" disabled={active === 0} onClick={() => show(active - 1)} aria-label={words.previous[lang]}><ChevronLeft size={19} aria-hidden="true" /></button>
        <div className="story-pagination">
          {vignettes.map((vignette, i) => <button key={vignette.title.en} type="button" aria-current={i === active ? 'step' : undefined}
            aria-label={vignette.title[lang]} onClick={() => show(i)}><span aria-hidden="true" /></button>)}
        </div>
        <button className="icon-button" disabled={active === vignettes.length - 1} onClick={() => show(active + 1)} aria-label={words.next[lang]}><ChevronRight size={19} aria-hidden="true" /></button>
        <span className="sr-only" aria-live="polite">{`${active + 1} / ${vignettes.length} · ${vignettes[active].title[lang]}`}</span>
      </div>
    </div>
  </div>
}
