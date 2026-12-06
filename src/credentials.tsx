import { useEffect, useRef, useState } from 'react'
import { Award, ChevronDown, Clock3, Compass, Download, FileText, GraduationCap, Layers3, Search, X } from 'lucide-react'
import { boatingLicence, categories, credentials, financialExams, issuer, l, type Credential, type Language } from './content'
import { common, Count, formatDate, SectionTitle, tilt, untilt } from './ui'

const words = {
  certificates: l('Certificados de formación', 'Certificats de formació', 'Training certificates'),
  hours: l('Horas', 'Hores', 'Hours'),
  modules: l('Módulos', 'Mòduls', 'Modules'),
  date: l('Fecha', 'Data', 'Date'),
  new: l('Más recientes', 'Més recents', 'Newest first'),
  old: l('Más antiguos', 'Més antics', 'Oldest first'),
  partner: l('Contenido desarrollado por', 'Contingut desenvolupat per', 'Content developed by'),
  audiovisual: l('Contenido audiovisual desarrollado por', 'Contingut audiovisual desenvolupat per', 'Audiovisual content developed by'),
  diploma: l('Ver diploma', 'Mostra el diploma', 'View certificate'),
  file: l('Descargar PDF', 'Descarrega el PDF', 'Download PDF'),
  publicCopy: l('Copia pública del diploma', 'Còpia pública del diploma', 'Public copy of the certificate'),
  noFile: l('Diploma digital pendiente de incorporar.', 'Diploma digital pendent d’incorporar.', 'Digital certificate file pending.'),
}

const totals = credentials.reduce((sum, item) => ({
  hours: sum.hours + (item.hours ?? 0),
  modules: sum.modules + (item.modules ?? 0),
}), { hours: 0, modules: 0 })
const metrics = [
  { icon: GraduationCap, value: credentials.length, label: words.certificates },
  { icon: Clock3, value: totals.hours, label: words.hours },
  { icon: Layers3, value: totals.modules, label: words.modules },
]
const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

function Diploma({ item, lang, close }: { item: Credential; lang: Language; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  if (!item.diploma) return null
  const { pdf, preview } = item.diploma
  return <dialog className="diploma-dialog" ref={ref} onClose={close} aria-labelledby="diploma-title">
    <div className="dialog-heading">
      <h3 id="diploma-title">{item.title[lang]}</h3>
      <form method="dialog"><button className="icon-button" aria-label={common.close[lang]}><X size={20} aria-hidden="true" /></button></form>
    </div>
    {preview
      ? <img src={preview} alt={`${words.publicCopy[lang]} · ${item.title[lang]}`} />
      : <iframe title={item.title[lang]} src={pdf} />}
    <div className="dialog-actions">
      <a className="button secondary" href={pdf} download><Download size={17} aria-hidden="true" />{words.file[lang]}</a>
    </div>
  </dialog>
}

export default function Credentials({ lang }: { lang: Language }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('new')
  const [selected, setSelected] = useState<Credential | null>(null)
  const [linkedCourse, setLinkedCourse] = useState('')

  useEffect(() => {
    const showLinkedCourse = () => {
      const id = location.hash.slice(1)
      if (!credentials.some(course => id === `course-${course.id}`)) return
      setQuery('')
      setCategory('all')
      setLinkedCourse(id)
    }
    showLinkedCourse()
    addEventListener('hashchange', showLinkedCourse)
    return () => removeEventListener('hashchange', showLinkedCourse)
  }, [])

  useEffect(() => {
    if (!linkedCourse) return
    const frame = requestAnimationFrame(() => {
      const item = document.getElementById(linkedCourse)
      if (item instanceof HTMLDetailsElement) {
        item.open = true
        item.scrollIntoView({ behavior: 'instant' })
      }
      setLinkedCourse('')
    })
    return () => cancelAnimationFrame(frame)
  }, [linkedCourse])

  const shown = credentials.filter(item =>
    (category === 'all' || item.category === category) &&
    normalize([item.title.es, item.title.ca, item.title.en, categories[item.category][lang], item.issuer ?? issuer, item.partner].join(' ')).includes(normalize(query.trim()))
  ).sort((a, b) => sort === 'new' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))

  return <section id="credentials" className="section shell" aria-labelledby="credentials-heading">
    <SectionTitle eyebrow="Credentials vault" id="credentials-heading" lang={lang}
      title={l('Formación continua', 'Formació contínua', 'Continuing education')}
      description={l('Exámenes profesionales, licencias y certificados de cursos en inversión, análisis de datos y tecnología.', 'Exàmens professionals, llicències i certificats de cursos d’inversió, anàlisi de dades i tecnologia.', 'Professional exams, licences and course certificates in investing, data analysis and technology.')} />
    <h3 className="small-heading">{l('Exámenes profesionales', 'Exàmens professionals', 'Professional exams')[lang]}</h3>
    <div className="credentials-pro">
      {financialExams.map(item => <article className="panel certificate-pro tilt" key={item.name} data-reveal onMouseMove={tilt} onMouseLeave={untilt}>
        <Award size={23} aria-hidden="true" />
        <div><h4>{item.name}</h4><p>{item.institution}</p>{item.description && <small>{item.description[lang]}</small>}</div>
        <span className="status-tag current">{item.status[lang]}</span>
      </article>)}
    </div>
    <p className="credential-trademark">{l('CFA® es una marca registrada de CFA Institute.', 'CFA® és una marca registrada de CFA Institute.', 'CFA® is a registered trademark owned by CFA Institute.')[lang]}</p>
    <div className="credential-licence" data-reveal>
      <Compass size={18} aria-hidden="true" />
      <p><strong>{boatingLicence.title[lang]}</strong><span> · {boatingLicence.institution} · {boatingLicence.year}</span></p>
    </div>
    <div className="metrics" data-reveal>
      {metrics.map(({ icon: MetricIcon, value, label }) => (
        <div className="metric" key={label.en}>
          <MetricIcon size={20} aria-hidden="true" />
          <strong><Count value={value} /></strong>
          <span>{label[lang]}</span>
        </div>
      ))}
    </div>
    <div className="tool-controls" data-reveal>
      <label className="search-field"><Search size={17} aria-hidden="true" />
        <input type="search" aria-label={l('Buscar certificados', 'Cerca certificats', 'Search certificates')[lang]} placeholder={l('Buscar certificados…', 'Cerca certificats…', 'Search certificates…')[lang]} value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <select aria-label={common.filter[lang]} value={category} onChange={event => setCategory(event.target.value)}>
        <option value="all">{common.all[lang]}</option>
        {Object.entries(categories).map(([key, copy]) => <option key={key} value={key}>{copy[lang]}</option>)}
      </select>
      <select aria-label={l('Orden cronológico', 'Ordre cronològic', 'Chronological order')[lang]} value={sort} onChange={event => setSort(event.target.value)}>
        <option value="new">{words.new[lang]}</option><option value="old">{words.old[lang]}</option>
      </select>
    </div>
    <div className="credential-grid">
      {shown.map(item => <details className="panel credential" id={`course-${item.id}`} key={item.id}>
        <summary>
          <span className="credential-icon"><FileText size={19} aria-hidden="true" /></span>
          <span className="credential-main"><small>{categories[item.category][lang]}</small><strong>{item.title[lang]}</strong><span>{item.issuer ?? issuer}</span></span>
          <ChevronDown className="details-chevron" size={17} aria-hidden="true" />
        </summary>
        <div className="credential-body">
          <dl>
            <div><dt>{words.date[lang]}</dt><dd><time dateTime={item.date}>{formatDate(item.date, lang)}</time></dd></div>
            {item.hours !== undefined && <div><dt>{words.hours[lang]}</dt><dd>{item.hours}</dd></div>}
            {item.modules !== undefined && <div><dt>{words.modules[lang]}</dt><dd>{item.modules}</dd></div>}
          </dl>
          {item.partner && <p>{(item.audiovisual ? words.audiovisual : words.partner)[lang]} {item.partner}.</p>}
          {item.diploma ? <button className="button secondary" onClick={() => setSelected(item)}>{words.diploma[lang]}</button> : <p className="muted">{words.noFile[lang]}</p>}
        </div>
      </details>)}
    </div>
    {!shown.length && <p className="empty" role="status">{common.empty[lang]}</p>}
    {selected && <Diploma item={selected} lang={lang} close={() => setSelected(null)} />}
  </section>
}
