import { useEffect, useRef, useState } from 'react'
import { l, type Language } from './content'
import { journey, statusLabels } from './journey'
import { SectionTitle } from './ui'

export default function Journey({ lang }: { lang: Language }) {
  const rail = useRef<HTMLDivElement>(null)
  const [chapter, setChapter] = useState(0)
  useEffect(() => {
    const articles = [...(rail.current?.querySelectorAll('article') ?? [])]
    let ticking = false
    let frame = 0
    const read = () => {
      ticking = false
      const marker = Math.min(window.innerHeight * 0.39, 320)
      const current = articles.findLastIndex(item => item.getBoundingClientRect().top <= marker)
      setChapter(Math.max(0, current))
    }
    const schedule = () => {
      if (ticking) return
      ticking = true
      frame = requestAnimationFrame(read)
    }
    schedule()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [])

  const goTo = (value: string) => {
    const target = document.getElementById(value)
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }

  return <section id="journey" className="section shell" aria-labelledby="journey-heading">
    <SectionTitle eyebrow="My Way" id="journey-heading" lang={lang}
      title={l('Una trayectoria en construcción', 'Una trajectòria en construcció', 'A path in the making')}
      description={l('Cada paso da forma al siguiente.', 'Cada pas dona forma al següent.', 'Every step shapes the next.')} />
    <div className="journey-layout">
      <aside className="journey-index">
        <div className="journey-meter" aria-hidden="true"><span>{String(chapter + 1).padStart(2, '0')} / {journey.length}</span><div><i style={{ width: `${(chapter + 1) / journey.length * 100}%` }} /></div></div>
        <nav className="chapter-nav" aria-label={l('Capítulos de My Way', 'Capítols de My Way', 'My Way chapters')[lang]}>
          {journey.map((item, index) => <a key={index} href={`#chapter-${index + 1}`} aria-current={index === chapter ? 'location' : undefined}>
            <span className={`chapter-dot ${item.status}`} aria-hidden="true" />
            <span>{item.chapter[lang]}</span>
          </a>)}
        </nav>
        <select className="chapter-select" aria-label={l('Ir a un capítulo', 'Vés a un capítol', 'Jump to a chapter')[lang]} value={`chapter-${chapter + 1}`} onChange={event => goTo(event.target.value)}>
          {journey.map((item, index) => <option key={index} value={`chapter-${index + 1}`}>{item.period[lang]} · {item.chapter[lang]}</option>)}
        </select>
      </aside>
      <div className="journey-rail" ref={rail}>
        {journey.map((item, index) => <article id={`chapter-${index + 1}`} key={index} tabIndex={-1} data-reveal className={index === chapter ? 'active' : ''}>
          <div className="chapter-meta"><span className="mono">{item.period[lang]}</span><span className={`status-tag ${item.status}`}>{statusLabels[item.status][lang]}</span></div>
          <h3>{item.title[lang]}</h3>
          {item.body.map(paragraph => <p key={paragraph.en}>{paragraph[lang]}</p>)}
          {item.interests && <ul className="tags">{item.interests.map(interest => <li key={interest.en}>{interest[lang]}</li>)}</ul>}
        </article>)}
        <p className="journey-outro">{l('La historia todavía se está escribiendo.', 'La història encara s’està escrivint.', 'The story is still being written.')[lang]}</p>
      </div>
    </div>
  </section>
}
