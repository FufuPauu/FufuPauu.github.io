import { createRoot } from 'react-dom/client'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Atom, CircuitBoard, Compass, Copy as CopyIcon, FileText, FlaskConical, Github, GraduationCap, Landmark, Linkedin, Mail, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './styles.css'
import { articles, education, l, profile, research, topics, type Copy, type Language } from './content'
import { statusLabels } from './journey'
import { Brand, common, getPreference, LinkButton, SectionTitle, setPreference, useVisible } from './ui'
import Scene from './scene'
import AboutStory from './about-story'
import Journey from './journey-view'
import Credentials from './credentials'
import Projects from './projects'
import Cv from './cv'

const Lab = lazy(() => import('./lab'))
const whatsappUrl = profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : ''
type Theme = 'dark' | 'light'
const modes = ['es', 'ca', 'en'] as const
const navigation = [
  { id: 'about', copy: l('Sobre mí', 'Sobre mi', 'About') },
  { id: 'journey', copy: l('Trayectoria', 'Trajectòria', 'My Way') },
  { id: 'lab', copy: l('Quant Lab', 'Quant Lab', 'Quant Lab') },
  { id: 'projects', copy: l('Proyectos', 'Projectes', 'Projects') },
  { id: 'credentials', copy: l('Credenciales', 'Credencials', 'Credentials') },
]
const t = {
  portfolio: l('Portfolio profesional', 'Portfolio professional', 'Professional portfolio'),
  menu: l('Navegación', 'Navegació', 'Navigation'),
  openMenu: l('Abrir menú', 'Obre el menú', 'Open menu'),
  cv: l('Ver CV', 'Veure CV', 'View CV'),
  lab: l('Explorar el lab', 'Explora el lab', 'Explore the lab'),
  contact: l('Hablemos', 'Parlem-ne', 'Let’s talk'),
}

function Header({ lang, setLang, theme, setTheme }: {
  lang: Language; setLang: (lang: Language) => void; theme: Theme; setTheme: (theme: Theme) => void
}) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    let requested = false
    const anchors = [...document.querySelectorAll<HTMLElement>('main section[id]')]
    const calculate = () => {
      requested = false
      const max = document.documentElement.scrollHeight - innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0})`
      const identified = anchors.findLast(anchor => anchor.getBoundingClientRect().top <= 160)
      setActive(identified?.id ?? '')
    }
    const schedule = () => {
      if (requested) return
      requested = true
      frame = requestAnimationFrame(calculate)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    schedule()
    addEventListener('scroll', schedule, { passive: true })
    return () => { resize.disconnect(); cancelAnimationFrame(frame); removeEventListener('scroll', schedule) }
  }, [])

  const nav = () => navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} onClick={() => setMenu(false)}>{item.copy[lang]}</a>)
  const preferences = () => <>
    <label className="language-select">
      <span className="sr-only">{l('Idioma', 'Idioma', 'Language')[lang]}</span>
      <select value={lang} onChange={event => setLang(event.target.value as Language)}>
        <option value="es">ES</option><option value="ca">CA</option><option value="en">EN</option>
      </select>
    </label>
    <button className="icon-button theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? l('Activar modo claro', 'Activa el mode clar', 'Switch to light mode')[lang] : l('Activar modo oscuro', 'Activa el mode fosc', 'Switch to dark mode')[lang]}>
      {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  </>

  return <header className="top" onKeyDown={event => {
    if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus() }
  }}>
    <a className="skip" href="#main">{l('Saltar al contenido', 'Ves al contingut', 'Skip to content')[lang]}</a>
    <div className="header-inner shell">
      <Brand />
      <nav className="top-nav" aria-label={t.menu[lang]}>{nav()}</nav>
      <div className="header-tools">
        <div className="header-preferences">{preferences()}</div>
        <a className="header-cv" href="#cv"><FileText size={15} aria-hidden="true" />CV</a>
        {whatsappUrl && <a className="button primary header-contact" href={whatsappUrl}>
          <MessageCircle size={16} aria-hidden="true" />{t.contact[lang]}<span className="sr-only"> · WhatsApp</span>
        </a>}
        <button ref={menuButton} className="icon-button menu-button" aria-label={menu ? common.close[lang] : t.openMenu[lang]} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(value => !value)}>
          {menu ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
    </div>
    <nav id="mobile-nav" className="mobile-nav shell" hidden={!menu} aria-label={t.menu[lang]}>
      {nav()}<a href="#cv" onClick={() => setMenu(false)}>{t.cv[lang]}</a>
      <div className="mobile-preferences">{preferences()}</div>
    </nav>
    <div className="scroll-track" aria-hidden="true"><div ref={progress} /></div>
  </header>
}

const disciplines = [
  { title: l('Ingeniería', 'Enginyeria', 'Engineering'), summary: l('Universitat de Girona', 'Universitat de Girona', 'Universitat de Girona'), icon: Atom, href: '#education' },
  { title: l('Inversión', 'Inversió', 'Investing'), summary: l('Mercados y análisis financiero', 'Mercats i anàlisi financera', 'Markets & financial analysis'), icon: Landmark, href: '#research' },
  { title: l('Tecnología', 'Tecnologia', 'Technology'), summary: l('Datos, código e inteligencia artificial', 'Dades, codi i intel·ligència artificial', 'Data, code & artificial intelligence'), icon: CircuitBoard, href: '#projects' },
]

function Hero({ lang }: { lang: Language }) {
  return <section className="hero shell" id="home" aria-labelledby="name">
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="eyebrow hero-label"><span aria-hidden="true" />{t.portfolio[lang]}</p>
        <h1 id="name">Pau Urbina <em>Balagueró</em></h1>
        <p className="hero-manifesto" lang="en">{profile.headline}</p>
        <p className="hero-intro">{profile.intro[lang]}</p>
        <div className="hero-actions">
          <LinkButton href="#lab"><FlaskConical size={18} aria-hidden="true" />{t.lab[lang]}</LinkButton>
          <LinkButton href="#cv" secondary><FileText size={17} aria-hidden="true" />{t.cv[lang]}</LinkButton>
          <a className="hero-social" href={profile.github} aria-label="GitHub"><Github size={20} aria-hidden="true" /></a>
          {profile.linkedin && <a className="hero-social" href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>}
        </div>
      </div>
      <div className="orbit-stage">
        <div className="stage-axis stage-axis-horizontal" aria-hidden="true" /><div className="stage-axis stage-axis-vertical" aria-hidden="true" />
        <Scene />
        <div className="stage-caption"><Atom size={17} aria-hidden="true" /><span>Quantum Lab</span></div>
        <span className="stage-mode mono">3D</span>
        <div className="stage-footer mono"><span><i aria-hidden="true" />{l('Campo orbital', 'Camp orbital', 'Orbital field')[lang]}</span><span className="axis-label" aria-hidden="true">X <b>·</b> Y <b>·</b> Z</span></div>
        <span className="stage-corner tl" aria-hidden="true" /><span className="stage-corner tr" aria-hidden="true" /><span className="stage-corner bl" aria-hidden="true" /><span className="stage-corner br" aria-hidden="true" />
      </div>
    </div>
    <div className="discipline-bar">
      {disciplines.map(item => <a key={item.href} href={item.href}>
        <span className="discipline-icon"><item.icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
        <span><strong>{item.title[lang]}</strong><small>{item.summary[lang]}</small></span>
      </a>)}
    </div>
  </section>
}

function About({ lang }: { lang: Language }) {
  return <section className="section shell" id="about" aria-labelledby="about-heading">
    <SectionTitle lang={lang} eyebrow="Who I am" id="about-heading"
      title={l('Entre la ingeniería y el capital', 'Entre l’enginyeria i el capital', 'Where engineering meets capital')} />
    <AboutStory lang={lang} />
    <blockquote className="about-quote" data-reveal><span aria-hidden="true">“</span>{profile.quote[lang]}</blockquote>
    <ul className="tags interest-tags" data-reveal>{topics.map(item => <li key={item.en}>{item[lang]}</li>)}</ul>
  </section>
}

function Education({ lang }: { lang: Language }) {
  return <section className="section shell" id="education" aria-labelledby="education-heading">
    <SectionTitle eyebrow="Academic background" lang={lang} id="education-heading" title={l('Formación académica', 'Formació acadèmica', 'Academic background')} />
    <div className="education-rail">
      {education.map(item => <details className="panel edu-card" key={item.period} data-reveal open={item.status === 'current' || undefined}>
        <summary><GraduationCap size={23} aria-hidden="true" /><span><b>{item.title[lang]}</b><span>{item.institution}</span></span><span className="edu-time"><span className="mono">{item.period}</span><small className={`status-tag ${item.status}`}>{statusLabels[item.status][lang]}</small></span></summary>
        <div><p>{item.detail[lang]}</p><p>{item.summary[lang]}</p></div>
      </details>)}
    </div>
  </section>
}

function LabSection({ lang }: { lang: Language }) {
  const [ref, visible] = useVisible<HTMLElement>('350px')
  return <div className="lab-band">
    <section ref={ref} id="lab" className="section shell" aria-labelledby="lab-heading">
      <SectionTitle eyebrow="Quantitative Lab" lang={lang} id="lab-heading"
        title={l('Experimentar con los números', 'Experimentar amb els números', 'Experiment with the numbers')}
        description={l('Cambia los parámetros para explorar cómo se comportan modelos de inversión, valoración y riesgo.', 'Canvia els paràmetres per explorar com es comporten els models d’inversió, valoració i risc.', 'Change the parameters to explore how investment, valuation and risk models behave.')} />
      {visible ? <Suspense fallback={<p className="lab-placeholder" role="status">{common.loading[lang]}</p>}><Lab lang={lang} /></Suspense> : <div className="lab-placeholder" />}
    </section>
  </div>
}

const editions = [
  {
    id: 'research', eyebrow: 'Investment research',
    title: l('Análisis de inversiones', 'Anàlisi d’inversions', 'Investment research'),
    empty: l('Todavía no hay análisis publicados.', 'Encara no hi ha anàlisis publicades.', 'No research has been published yet.'),
    entries: research.entries, icon: Landmark,
  },
  {
    id: 'ideas', eyebrow: 'Ideas & philosophy',
    title: l('Ideas y reflexiones', 'Idees i reflexions', 'Ideas & reflections'),
    empty: l('Todavía no hay artículos publicados.', 'Encara no hi ha articles publicats.', 'No articles have been published yet.'),
    entries: articles, icon: Compass,
  },
]

function Editorial({ lang }: { lang: Language }) {
  return <div className="section shell editorial-grid">
    {editions.map(item => <section id={item.id} key={item.id} className="panel editorial" data-reveal aria-labelledby={`${item.id}-heading`}>
      <item.icon size={23} aria-hidden="true" />
      <SectionTitle eyebrow={item.eyebrow} id={`${item.id}-heading`} title={item.title} lang={lang} />
      {item.entries.length ? item.entries.map(entry => <Article key={entry.href} entry={entry} lang={lang} />) : <p>{item.empty[lang]}</p>}
      {item.id === 'research' && <ul className="tags">{research.areas.map(area => <li key={area.en}>{area[lang]}</li>)}</ul>}
      {item.id === 'ideas' && <ul className="tags">{[
        l('Inversión', 'Inversió', 'Investing'), l('Filosofía', 'Filosofia', 'Philosophy'), l('Economía', 'Economia', 'Economics'),
        l('Ingeniería', 'Enginyeria', 'Engineering'), l('Pensamiento crítico', 'Pensament crític', 'Critical thinking'),
      ].map(area => <li key={area.en}>{area[lang]}</li>)}</ul>}
    </section>)}
  </div>
}

function Article({ entry, lang }: { entry: { title: Copy; summary: Copy; href: string }; lang: Language }) {
  return <article className="article-link"><h3><a href={entry.href}>{entry.title[lang]}</a></h3><p>{entry.summary[lang]}</p></article>
}

function Contact({ lang }: { lang: Language }) {
  const [copied, setCopied] = useState<'idle' | 'yes' | 'no'>('idle')
  return <footer id="contact" className="footer">
    <div className="shell">
      <div className="contact">
        <SectionTitle eyebrow="Contact" id="contact-heading" title={t.contact} lang={lang} />
        <div className="contact-actions">
          {whatsappUrl && <LinkButton href={whatsappUrl}><MessageCircle size={17} aria-hidden="true" />{l('Escríbeme por WhatsApp', 'Escriu-me per WhatsApp', 'Message me on WhatsApp')[lang]}</LinkButton>}
          <LinkButton href={profile.github} secondary><Github size={17} aria-hidden="true" />GitHub</LinkButton>
          {profile.linkedin && <LinkButton href={profile.linkedin} secondary><Linkedin size={17} aria-hidden="true" />LinkedIn</LinkButton>}
          {profile.email && <LinkButton href={`mailto:${profile.email}`} secondary><Mail size={17} aria-hidden="true" />{profile.email}</LinkButton>}
          <button className="button secondary" onClick={async () => {
            try { await navigator.clipboard.writeText('https://fufupauu.github.io/'); setCopied('yes') } catch { setCopied('no') }
          }}><CopyIcon size={16} aria-hidden="true" />{l('Copiar enlace', 'Copia l’enllaç', 'Copy link')[lang]}</button>
        </div>
        <p className="copy-status" role="status">{copied === 'yes' ? l('Enlace copiado', 'Enllaç copiat', 'Link copied')[lang] : copied === 'no' ? 'https://fufupauu.github.io/' : ''}</p>
      </div>
      <div className="footer-bottom"><Brand /><span>© {new Date().getFullYear()} {profile.name}</span><a className="text-link" href="#home">{l('Volver arriba', 'Torna a dalt', 'Back to top')[lang]}</a></div>
    </div>
  </footer>
}

function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = getPreference<Language>('language', 'es')
    return modes.includes(saved) ? saved : 'es'
  })
  const [theme, setTheme] = useState<Theme>(() => getPreference<Theme>('theme', 'dark') === 'light' ? 'light' : 'dark')
  useEffect(() => {
    document.documentElement.lang = lang
    setPreference('language', lang)
  }, [lang])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#080b13' : '#f3f5f8')
    setPreference('theme', theme)
  }, [theme])
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    document.documentElement.classList.add('js-motion')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.06 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])
  return <>
    <Header lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
    <main id="main" tabIndex={-1}>
      <Hero lang={lang} />
      <About lang={lang} />
      <Education lang={lang} />
      <Journey lang={lang} />
      <LabSection lang={lang} />
      <Projects lang={lang} />
      <Credentials lang={lang} />
      <Editorial lang={lang} />
      <Cv lang={lang} />
    </main>
    <Contact lang={lang} />
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
