import { useEffect, useRef, useState } from 'react'
import { l, type Language } from './content'
import { journey, statusLabels } from './journey'
import { journeyMedia } from './journey-media'
import Paragliding from './paragliding'
import { SectionTitle } from './ui'

function chapterId(index: number) {
  const media = journey[index].media
  if (media === 'paragliding') return 'paragliding'
  if (media === 'next-chapter') return 'chapter-12'
  return `chapter-${index + 1}`
}

interface Stop {
  x: number
  y: number
}

function roadPath(stops: Stop[], height: number) {
  const points = [{ x: 28, y: 0 }, ...stops, { x: 28, y: height }]
  return points.slice(1).reduce((path, next, i) => {
    const previous = points[i]
    const middle = (previous.y + next.y) / 2
    return `${path} C ${previous.x} ${middle}, ${next.x} ${middle}, ${next.x} ${next.y}`
  }, 'M 28 0')
}

export default function Journey({ lang }: { lang: Language }) {
  const rail = useRef<HTMLDivElement>(null)
  const travelled = useRef<SVGPathElement>(null)
  const [chapter, setChapter] = useState(0)
  const [route, setRoute] = useState<{ stops: Stop[]; height: number }>({ stops: [], height: 0 })

  useEffect(() => {
    const stack = rail.current
    if (!stack) return
    const articles = [...stack.querySelectorAll('article')]
    let ticking = false
    let frame = 0
    const read = () => {
      ticking = false
      const marker = Math.min(window.innerHeight * 0.39, 320)
      const current = articles.findLastIndex(item => item.getBoundingClientRect().top <= marker)
      setChapter(Math.max(0, current))
      const progress = (marker - stack.getBoundingClientRect().top) / Math.max(1, stack.offsetHeight)
      travelled.current?.style.setProperty('stroke-dashoffset', String(1 - Math.min(1, Math.max(0, progress))))
    }
    const schedule = () => {
      if (ticking) return
      ticking = true
      frame = requestAnimationFrame(read)
    }
    const measure = () => {
      const stops = articles.map((item, index) => ({ x: index % 2 ? 18 : 37, y: item.offsetTop + 43 }))
      setRoute({ stops, height: stack.offsetHeight })
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(stack)
    articles.forEach(article => observer.observe(article))
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [])

  const goTo = (value: string) => {
    const target = document.getElementById(value)
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }

  const path = roadPath(route.stops, route.height)
  return <section id="journey" className="section shell" aria-labelledby="journey-heading">
    <SectionTitle eyebrow="My Way" id="journey-heading" lang={lang}
      title={l('Una trayectoria en construcción', 'Una trajectòria en construcció', 'A path in the making')}
      description={l('Cada paso da forma al siguiente.', 'Cada pas dona forma al següent.', 'Every step shapes the next.')} />
    <p className="journey-art-credit">{l('Ilustraciones de las etapas generadas con IA.', 'Il·lustracions de les etapes generades amb IA.', 'Milestone illustrations generated with AI.')[lang]}</p>
    <div className="journey-layout">
      <aside className="journey-index">
        <div className="journey-meter" aria-hidden="true"><span>{String(chapter + 1).padStart(2, '0')} / {journey.length}</span><div><i style={{ width: `${(chapter + 1) / journey.length * 100}%` }} /></div></div>
        <nav className="chapter-nav" aria-label={l('Capítulos de My Way', 'Capítols de My Way', 'My Way chapters')[lang]}>
          {journey.map((item, index) => <a key={item.media} href={`#${chapterId(index)}`} aria-current={index === chapter ? 'location' : undefined}>
            <span className={`chapter-dot ${item.status}`} aria-hidden="true" />
            <span>{item.chapter[lang]}</span>
          </a>)}
        </nav>
        <select className="chapter-select" aria-label={l('Ir a un capítulo', 'Vés a un capítol', 'Jump to a chapter')[lang]} value={chapterId(chapter)} onChange={event => goTo(event.target.value)}>
          {journey.map((item, index) => <option key={item.media} value={chapterId(index)}>{item.period[lang]} · {item.chapter[lang]}</option>)}
        </select>
      </aside>
      <div className="journey-rail" ref={rail}>
        {route.height > 0 && <svg className="journey-road" viewBox={`0 0 56 ${route.height}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={path} className="road-base" />
          <path d={path} className="road-travelled" pathLength="1" ref={travelled} />
          {route.stops.map(({ x, y }, index) => <g key={journey[index].media} className={index === chapter ? 'road-stop active' : 'road-stop'}>
            <path d={`M ${x} ${y} H 56`} />
            <circle cx={x} cy={y} r={index === chapter ? 6 : 4} />
          </g>)}
        </svg>}
        {journey.map((item, index) => <article id={chapterId(index)} key={item.media} tabIndex={-1} data-reveal className="journey-card panel" data-current={index === chapter || undefined}>
          {item.media === 'paragliding' ? <Paragliding lang={lang} /> : <div className="journey-scene">
            <img src={`/journey/${item.media}.webp`} alt={journeyMedia[item.media][lang]} width="1200" height="800" loading="lazy" decoding="async" />
          </div>}
          <div className="chapter-copy">
            <div className="chapter-meta"><span className="mono">{item.period[lang]}</span><span className={`status-tag ${item.status}`}>{statusLabels[item.status][lang]}</span></div>
            <h3>{item.title[lang]}</h3>
            {item.body.map(paragraph => <p key={paragraph.en}>{paragraph[lang]}</p>)}
            {item.interests && <ul className="tags">{item.interests.map(interest => <li key={interest.en}>{interest[lang]}</li>)}</ul>}
          </div>
        </article>)}
        <p className="journey-outro">{l('La historia todavía se está escribiendo.', 'La història encara s’està escrivint.', 'The story is still being written.')[lang]}</p>
      </div>
    </div>
  </section>
}
