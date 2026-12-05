import { useEffect, useState } from 'react'
import { BookOpen, Braces, Code2, Github, GitCommitHorizontal, Search, Star } from 'lucide-react'
import { featured, l, profile, type Language } from './content'
import { common, formatDate, getPreference, LinkButton, SectionTitle, setPreference, tilt, untilt, useVisible } from './ui'

interface ApiRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  updated_at: string
  pushed_at: string
  stargazers_count: number
  private: boolean
  archived: boolean
}

interface Repository extends ApiRepo {
  languages: string[]
  readme: string | null
}

const updated = l('Actualizado', 'Actualitzat', 'Updated')
const activity = l('Último envío de código', 'Darrer enviament de codi', 'Latest code push')
const noDescription = l('Descripción pendiente en GitHub.', 'Descripció pendent a GitHub.', 'Description pending on GitHub.')
const cacheDuration = 30 * 60 * 1000
const backup: Repository[] = [
  {
    id: 1457731246, name: 'alpha', description: 'hace algo', html_url: featured.url,
    language: 'Python', updated_at: '2026-12-05T17:58:39Z', pushed_at: '2026-11-20T15:41:32Z',
    stargazers_count: 0, private: false, archived: false,
    languages: ['Python', 'JavaScript', 'CSS', 'HTML', 'VBScript', 'Dockerfile', 'PowerShell', 'Batchfile'], readme: `${featured.url}#readme`,
  },
  {
    id: 1484946860, name: 'FufuPauu.github.io', description: null, html_url: `${profile.github}/FufuPauu.github.io`,
    language: 'TypeScript', updated_at: '2026-12-05T17:41:53Z', pushed_at: '',
    stargazers_count: 0, private: false, archived: false, languages: ['TypeScript', 'CSS', 'HTML'],
    readme: `${profile.github}/FufuPauu.github.io#readme`,
  },
]

async function github<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`https://api.github.com/${path}`, { signal, headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) throw new Error(`GitHub API ${response.status}`)
  return response.json() as Promise<T>
}

async function loadRepos(signal: AbortSignal) {
  const list: ApiRepo[] = []
  for (let page = 1; ; page++) {
    const batch = await github<ApiRepo[]>(`users/${profile.githubUser}/repos?sort=pushed&per_page=100&page=${page}`, signal)
    list.push(...batch.filter(repo => !repo.private))
    if (batch.length < 100) break
  }
  return Promise.all(list.map(async (repo, index) => {
    const path = `repos/${profile.githubUser}/${encodeURIComponent(repo.name)}`
    const saved = backup.find(item => item.name === repo.name)
    const languages = repo.language ? [repo.language] : []
    if (index >= 10 && repo.name !== featured.repo) return { ...repo, languages, readme: null }
    const [langs, readme] = await Promise.allSettled([
      github<Record<string, number>>(`${path}/languages`, signal),
      github<{ html_url: string }>(`${path}/readme`, signal),
    ])
    return {
      ...repo,
      languages: langs.status === 'fulfilled' ? Object.keys(langs.value) : saved?.languages ?? languages,
      readme: readme.status === 'fulfilled' ? readme.value.html_url : saved?.readme ?? null,
    }
  }))
}

export default function Projects({ lang }: { lang: Language }) {
  const [ref, visible] = useVisible<HTMLElement>()
  const [repos, setRepos] = useState<Repository[]>(backup)
  const [status, setStatus] = useState<'loading' | 'cached' | 'live'>('loading')
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('')
  useEffect(() => {
    if (!visible) return
    const cached = getPreference<{ time: number; repos: Repository[] } | null>('github-cache-v1', null)
    if (cached) {
      setRepos(cached.repos)
      setStatus('cached')
      if (Date.now() - cached.time < cacheDuration) return
    }
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort('timeout'), 8500)
    loadRepos(controller.signal).then(result => {
      if (controller.signal.aborted) {
        if (controller.signal.reason === 'timeout') setStatus('cached')
        return
      }
      setRepos(result)
      setStatus('live')
      setPreference('github-cache-v1', { time: Date.now(), repos: result })
    }).catch(() => {
      if (!controller.signal.aborted || controller.signal.reason === 'timeout') setStatus('cached')
    }).finally(() => window.clearTimeout(timer))
    return () => { controller.abort(); window.clearTimeout(timer) }
  }, [visible])

  const allLanguages = Array.from(new Set(repos.flatMap(repo => repo.languages))).sort()
  const filtered = repos.filter(repo =>
    (!language || repo.languages.includes(language)) &&
    [repo.name, repo.description, ...repo.languages, repo.name === featured.repo ? featured.name : ''].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  )

  return <section ref={ref} id="projects" className="section shell" aria-labelledby="projects-heading">
    <SectionTitle eyebrow="GitHub portfolio" id="projects-heading" lang={lang}
      title={l('De las ideas al código', 'De les idees al codi', 'From ideas to code')}
      description={l('Proyectos públicos de programación y análisis financiero.', 'Projectes públics de programació i anàlisi financera.', 'Public projects in programming and financial analysis.')} />
    <article className="panel project-feature tilt" data-reveal onMouseMove={tilt} onMouseLeave={untilt}>
      <div>
        <p className="eyebrow"><span aria-hidden="true" />{l('Proyecto destacado', 'Projecte destacat', 'Featured project')[lang]}</p>
        <h3>{featured.name}</h3>
        <p>{featured.description[lang]}</p>
        <LinkButton href={featured.url} secondary><Github size={17} aria-hidden="true" />{common.repo[lang]}</LinkButton>
      </div>
      <div className="project-art" aria-hidden="true">
        <Braces className="featured-glyph" strokeWidth={0.8} />
        <svg viewBox="0 0 360 150" preserveAspectRatio="none">
          <path d="M0 141 24 126 36 132 51 115 76 121 97 96 114 101 128 81 146 84 164 112 181 102 204 75 225 90 241 51 260 65 277 43 294 63 311 28 333 39 360 2" />
          <path d="M0 149 42 129 61 137 83 120 102 133 124 105 145 121 165 103 184 107 209 87 225 102 250 76 271 80 291 55 314 75 339 51 360 57" />
        </svg>
      </div>
    </article>
    <div className="tool-controls" data-reveal>
      <label className="search-field"><Search size={17} aria-hidden="true" />
        <input type="search" aria-label={l('Buscar repositorios', 'Cerca repositoris', 'Search repositories')[lang]} placeholder={l('Buscar en GitHub…', 'Cerca a GitHub…', 'Search GitHub…')[lang]} value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <select aria-label={l('Lenguaje de programación', 'Llenguatge de programació', 'Programming language')[lang]} value={language} onChange={event => setLanguage(event.target.value)}>
        <option value="">{l('Todos los lenguajes', 'Tots els llenguatges', 'All languages')[lang]}</option>
        {allLanguages.map(item => <option key={item} value={item}>{item}</option>)}
      </select>
      <span className="source-status" role="status">{status === 'loading' ? common.loading[lang] : status === 'live' ? l('Datos de GitHub', 'Dades de GitHub', 'GitHub data')[lang] : l('Copia guardada', 'Còpia desada', 'Cached copy')[lang]}</span>
    </div>
    <div className="repo-grid">
      {filtered.map(repo => <article key={repo.id} className="panel repo-card tilt" onMouseMove={tilt} onMouseLeave={untilt}>
        <div className="repo-title"><Code2 size={21} aria-hidden="true" /><h3><a href={repo.html_url}>{repo.name}</a></h3><span><Star size={15} aria-hidden="true" />{repo.stargazers_count}<span className="sr-only"> {l('estrellas', 'estrelles', 'stars')[lang]}</span></span></div>
        <p>{repo.name === featured.repo ? featured.description[lang] : repo.description ?? (repo.name === 'FufuPauu.github.io' ? l('Código fuente de este portfolio.', 'Codi font d’aquest portfolio.', 'Source code for this portfolio.')[lang] : noDescription[lang])}</p>
        <ul className="tags">{repo.languages.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="repo-details">
          <span>{updated[lang]} <time dateTime={repo.updated_at}>{formatDate(repo.updated_at, lang)}</time></span>
          {repo.pushed_at && <a href={`${repo.html_url}/activity`} className="text-link"><GitCommitHorizontal size={15} aria-hidden="true" />{activity[lang]} <time dateTime={repo.pushed_at}>{formatDate(repo.pushed_at, lang)}</time></a>}
          {repo.readme && <a href={repo.readme} className="text-link"><BookOpen size={15} aria-hidden="true" />{common.documentation[lang]}</a>}
        </div>
      </article>)}
    </div>
    {!filtered.length && <p role="status" className="empty">{common.empty[lang]}</p>}
  </section>
}
