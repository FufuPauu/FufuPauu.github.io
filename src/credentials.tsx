import { useEffect, useRef, useState } from 'react'
import { Award, ChevronDown, Clock3, FileText, GraduationCap, Layers3, Search, X } from 'lucide-react'
import { categories, certifications, credentials, issuer, l, type Credential, type Language } from './content'
import { common, Count, formatDate, SectionTitle, tilt, untilt } from './ui'

const words = {
  courses: l('Certificados', 'Certificats', 'Certificates'),
  hours: l('Horas', 'Hores', 'Hours'),
  modules: l('Módulos', 'Mòduls', 'Modules'),
  date: l('Fecha', 'Data', 'Date'),
  new: l('Más recientes', 'Més recents', 'Newest first'),
  old: l('Más antiguos', 'Més antics', 'Oldest first'),
  partner: l('Contenido desarrollado por', 'Contingut desenvolupat per', 'Content developed by'),
  audiovisual: l('Contenido audiovisual desarrollado por', 'Contingut audiovisual desenvolupat per', 'Audiovisual content developed by'),
  diploma: l('Ver diploma', 'Mostra el diploma', 'View certificate'),
  file: l('Abrir el archivo', 'Obre el fitxer', 'Open file'),
  noFile: l('Diploma digital pendiente de incorporar.', 'Diploma digital pendent d’incorporar.', 'Digital certificate file pending.'),
}

const totals = credentials.reduce((sum, item) => ({ hours: sum.hours + item.hours, modules: sum.modules + item.modules }), { hours: 0, modules: 0 })
const metrics = [
  { icon: GraduationCap, value: credentials.length, label: words.courses },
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
  const isPdf = /\.pdf(?:[?#].*)?$/i.test(item.diploma)
  return <dialog className="diploma-dialog" ref={ref} onClose={close} aria-labelledby="diploma-title">
    <div className="dialog-heading">
      <h3 id="diploma-title">{item.title[lang]}</h3>
      <form method="dialog"><button className="icon-button" aria-label={common.close[lang]}><X size={20} /></button></form>
    </div>
    {isPdf
      ? <iframe title={item.title[lang]} src={item.diploma} />
      : <img src={item.diploma} alt={item.title[lang]} />}
    <a className="text-link" href={item.diploma}>{words.file[lang]}</a>
  </dialog>
}

export default function Credentials({ lang }: { lang: Language }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('new')
  const [selected, setSelected] = useState<Credential | null>(null)
  const shown = credentials.filter(item =>
    (category === 'all' || item.category === category) &&
    normalize([item.title.es, item.title.ca, item.title.en, categories[item.category][lang], issuer, item.partner].join(' ')).includes(normalize(query.trim()))
  ).sort((a, b) => sort === 'new' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))

  return <section id="credentials" className="section shell" aria-labelledby="credentials-heading">
    <SectionTitle eyebrow="Credentials vault" id="credentials-heading" lang={lang}
      title={l('Formación continua', 'Formació contínua', 'Continuing education')}
      description={l('Certificaciones profesionales y formación complementaria en inversión, análisis de datos y tecnología.', 'Certificacions professionals i formació complementària en inversió, anàlisi de dades i tecnologia.', 'Professional qualifications and continuing education in investing, data analysis and technology.')} />
    <h3 className="small-heading">{l('Certificaciones profesionales', 'Certificacions professionals', 'Professional certifications')[lang]}</h3>
    <div className="credentials-pro">
      {certifications.map(item => <article className="panel certificate-pro tilt" key={item.name} data-reveal onMouseMove={tilt} onMouseLeave={untilt}>
        <Award size={23} aria-hidden="true" />
        <div><h4>{item.name}</h4><p>{item.institution}</p><small>{item.description[lang]}</small></div>
        <span className="status-tag current">{item.status[lang]}</span>
      </article>)}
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
      {shown.map(item => <details className="panel credential" key={item.id}>
        <summary>
          <span className="credential-icon"><FileText size={19} aria-hidden="true" /></span>
          <span className="credential-main"><small>{categories[item.category][lang]}</small><strong>{item.title[lang]}</strong><span>{issuer}</span></span>
          <ChevronDown className="details-chevron" size={17} aria-hidden="true" />
        </summary>
        <div className="credential-body">
          <dl><div><dt>{words.date[lang]}</dt><dd><time dateTime={item.date}>{formatDate(item.date, lang)}</time></dd></div><div><dt>{words.hours[lang]}</dt><dd>{item.hours}</dd></div><div><dt>{words.modules[lang]}</dt><dd>{item.modules}</dd></div></dl>
          {item.partner && <p>{(item.audiovisual ? words.audiovisual : words.partner)[lang]} {item.partner}.</p>}
          {item.diploma ? <button className="button secondary" onClick={() => setSelected(item)}>{words.diploma[lang]}</button> : <p className="muted">{words.noFile[lang]}</p>}
        </div>
      </details>)}
    </div>
    {!shown.length && <p className="empty" role="status">{common.empty[lang]}</p>}
    {selected && <Diploma item={selected} lang={lang} close={() => setSelected(null)} />}
  </section>
}
