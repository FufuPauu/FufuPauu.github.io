import { Download, Printer } from 'lucide-react'
import { boatingLicence, credentials, education, experience, featured, financialExams, issuer, l, profile, topics, type Language } from './content'
import { formatDate, SectionTitle } from './ui'

export default function Cv({ lang }: { lang: Language }) {
  return <section id="cv" className="section shell" aria-labelledby="cv-heading">
    <SectionTitle eyebrow="Curriculum vitae" id="cv-heading" lang={lang} title={l('Currículum', 'Currículum', 'Curriculum vitae')} />
    <div className="cv-actions" data-reveal>
      <button className="button primary" onClick={() => window.print()}><Printer size={17} aria-hidden="true" />{l('Imprimir o guardar como PDF', 'Imprimeix o desa com a PDF', 'Print or save as PDF')[lang]}</button>
      {profile.officialCv && <a className="button secondary" href={profile.officialCv} download><Download size={17} aria-hidden="true" />{l('Descargar CV oficial', 'Descarrega el CV oficial', 'Download official CV')[lang]}</a>}
    </div>
    <article className="panel cv-paper">
      <header className="cv-paper-head">
        <h3>{profile.name}</h3>
        <p>{profile.intro[lang]}</p>
        <div className="cv-links"><a href={profile.github}>github.com/{profile.githubUser}</a>{profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}{profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}</div>
      </header>
      <div className="cv-columns">
        <div>
          <h4>{l('Formación académica', 'Formació acadèmica', 'Education')[lang]}</h4>
          {education.map(item => <div className="cv-item" key={item.period}>
            <strong>{item.title[lang]}</strong><span>{item.institution} · {item.period}</span><p>{item.detail[lang]}</p>
          </div>)}
          <h4>{l('Experiencia', 'Experiència', 'Experience')[lang]}</h4>
          <div className="cv-item"><strong>{experience.title[lang]}</strong><span>{experience.duration[lang]}</span>
            <ul>{experience.details.map(item => <li key={item.en}>{item[lang]}</li>)}</ul>
          </div>
          <h4>{l('Proyecto destacado', 'Projecte destacat', 'Featured project')[lang]}</h4>
          <div className="cv-item"><strong><a href={featured.url}>{featured.name}</a></strong><p>{featured.description[lang]}</p></div>
        </div>
        <div>
          <h4>{l('Exámenes y licencias', 'Exàmens i llicències', 'Exams and licences')[lang]}</h4>
          {financialExams.map(item => <div className="cv-item" key={item.name}>
            <strong>{item.name}</strong><span>{item.institution} · {item.status[lang]}</span>
            {item.description && <span>{item.description[lang]}</span>}
          </div>)}
          <div className="cv-item"><strong>{boatingLicence.title[lang]}</strong><span>{boatingLicence.institution} · {boatingLicence.year}</span></div>
          <h4>{l('Formación complementaria', 'Formació complementària', 'Continuing education')[lang]}</h4>
          <ul className="cv-courses">{[...credentials].sort((a, b) => b.date.localeCompare(a.date)).map(item => <li key={item.id}>
            {item.title[lang]} <span>· {item.issuer ?? issuer}{item.hours !== undefined && ` · ${item.hours} h`} · {formatDate(item.date, lang)}</span>
          </li>)}</ul>
          <h4>{l('Intereses', 'Interessos', 'Interests')[lang]}</h4>
          <p>{topics.map(item => item[lang]).join(' · ')}</p>
        </div>
      </div>
    </article>
  </section>
}
