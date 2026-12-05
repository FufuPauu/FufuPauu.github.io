import { useMemo, useState, type ReactNode } from 'react'
import { Activity, ChartNoAxesCombined, CircleDollarSign, Grid3X3, Mountain, Orbit, RotateCw, Shuffle, TrendingDown } from 'lucide-react'
import { l, locale, type Copy, type Language } from './content'
import { compound, correlationMatrix, dcf, drawdowns, minimumVariance, portfolio, quantile, simulate } from './models'
import Scene from './scene'

const modes = {
  monte: { title: l('Monte Carlo', 'Monte Carlo', 'Monte Carlo'), icon: Shuffle, description: l('Simula trayectorias con movimiento browniano geométrico y compara percentiles del valor final.', 'Simula trajectòries amb moviment brownià geomètric i compara percentils del valor final.', 'Simulate paths with geometric Brownian motion and compare final-value percentiles.') },
  compound: { title: l('Interés compuesto', 'Interès compost', 'Compound interest'), icon: CircleDollarSign, description: l('Compara el capital aportado con el valor acumulado al reinvertir los rendimientos.', 'Compara el capital aportat amb el valor acumulat en reinvertir els rendiments.', 'Compare contributions with accumulated value when returns are reinvested.') },
  frontier: { title: l('Frontera eficiente', 'Frontera eficient', 'Efficient frontier'), icon: ChartNoAxesCombined, description: l('Modelo de Markowitz de dos activos, sin posiciones cortas. La línea azul marca las carteras eficientes.', 'Model de Markowitz de dos actius, sense posicions curtes. La línia blava marca les carteres eficients.', 'A two-asset, long-only Markowitz model. The blue line marks efficient portfolios.') },
  dcf: { title: l('Sensibilidad DCF', 'Sensibilitat DCF', 'DCF sensitivity'), icon: Grid3X3, description: l('Valora una empresa hipotética con cinco años de flujos y un valor terminal. El flujo inicial equivale a 20 M€.', 'Valora una empresa hipotètica amb cinc anys de fluxos i un valor terminal. El flux inicial equival a 20 M€.', 'Value a hypothetical company with five years of cash flows and terminal value. Starting cash flow is €20m.') },
  surface: { title: l('Superficie 3D', 'Superfície 3D', '3D surface'), icon: Mountain, description: l('Explora una onda radial amortiguada. Cambia la amplitud y gira la malla con el puntero o el control angular.', 'Explora una ona radial amortida. Canvia l’amplitud i gira la malla amb el punter o el control angular.', 'Explore a damped radial wave. Change the amplitude and rotate the grid with the pointer or the angle control.') },
  correlation: { title: l('Correlaciones', 'Correlacions', 'Correlations'), icon: Activity, description: l('Matriz de correlación de cuatro activos sintéticos con distintas exposiciones a un factor común.', 'Matriu de correlació de quatre actius sintètics amb exposicions diferents a un factor comú.', 'A correlation matrix for four synthetic assets with different exposures to a common factor.') },
  drawdown: { title: l('Drawdown', 'Drawdown', 'Drawdown'), icon: TrendingDown, description: l('Mide la caída porcentual de una trayectoria respecto a su máximo acumulado.', 'Mesura la caiguda percentual d’una trajectòria respecte del màxim acumulat.', 'Measure the percentage decline of a path from its running peak.') },
  field: { title: l('Campo vectorial', 'Camp vectorial', 'Vector field'), icon: Orbit, description: l('Visualiza un campo rotacional. Mueve el puntero para cambiar el centro o ajusta la intensidad.', 'Visualitza un camp rotacional. Mou el punter per canviar el centre o ajusta la intensitat.', 'Visualise a rotational field. Move the pointer to shift its centre or adjust the intensity.') },
}

type Mode = keyof typeof modes
type Point = readonly [number, number]
type Series = { points: Point[]; color: string; width?: number; dash?: string }
type Stat = { name: string; value: string }

const blue = 'var(--plot-blue)'
const gold = 'var(--plot-gold)'
const faint = 'var(--plot-faint)'
const pct = l('Rendimiento anual', 'Rendiment anual', 'Annual return')
const volatility = l('Volatilidad anual', 'Volatilitat anual', 'Annual volatility')
const time = l('Horizonte', 'Horitzó', 'Horizon')
const yearsLabel = l('años', 'anys', 'years')
const capital = l('Capital inicial', 'Capital inicial', 'Initial capital')
const illustrative = l('Datos sintéticos · Ejemplo educativo', 'Dades sintètiques · Exemple educatiu', 'Synthetic data · Educational example')
const pathSeries = (points: number[], color: string, width = 2): Series => ({ points: points.map((value, i) => [i / 12, value]), color, width })

function Slider({ label, value, set, min, max, step = 1, formatted }: {
  label: string; value: number; set: (value: number) => void; min: number; max: number; step?: number; formatted: string
}) {
  return <label className="slider">
    <span><span>{label}</span><span className="slider-value" aria-hidden="true">{formatted}</span></span>
    <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={formatted} onChange={event => set(Number(event.target.value))} />
  </label>
}

function Stats({ stats }: { stats: Stat[] }) {
  return <dl className="lab-stats">{stats.map(stat => <div key={stat.name}><dt>{stat.name}</dt><dd>{stat.value}</dd></div>)}</dl>
}

function Plot({ series, title, xLabel, yLabel, xFormat, yFormat, dot }: {
  series: Series[]; title: string; xLabel: string; yLabel: string
  xFormat: (value: number) => string; yFormat: (value: number) => string; dot?: Point
}) {
  const left = 76, top = 18, width = 527, height = 184
  const all = series.flatMap(item => item.points)
  const xMin = Math.min(...all.map(([x]) => x)), xMax = Math.max(...all.map(([x]) => x))
  const yMin = Math.min(...all.map(([, y]) => y)), yMax = Math.max(...all.map(([, y]) => y))
  const x = (n: number) => left + (n - xMin) / (xMax - xMin || 1) * width
  const y = (n: number) => top + height - (n - yMin) / (yMax - yMin || 1) * height
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return <div className="plot">
    <div className="plot-label"><span>{yLabel}</span><span>{xLabel}</span></div>
    <svg viewBox="0 0 627 237" role="img" aria-label={title} className="lab-svg">
      {ticks.map(tick => <g key={tick}>
        <line x1={left} x2={left + width} y1={y(yMin + (yMax - yMin) * tick)} y2={y(yMin + (yMax - yMin) * tick)} />
        <line x1={left + width * tick} x2={left + width * tick} y1={top} y2={top + height} />
        <text x={left - 9} y={y(yMin + (yMax - yMin) * tick) + 4} textAnchor="end">{yFormat(yMin + (yMax - yMin) * tick)}</text>
        <text x={left + width * tick} y={top + height + 24} textAnchor={tick === 0 ? 'start' : tick === 1 ? 'end' : 'middle'}>{xFormat(xMin + (xMax - xMin) * tick)}</text>
      </g>)}
      {series.map((item, index) => <polyline key={index} fill="none" stroke={item.color} strokeWidth={item.width ?? 1.6} strokeDasharray={item.dash} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" points={item.points.map(([a, b]) => `${x(a).toFixed(2)},${y(b).toFixed(2)}`).join(' ')} />)}
      {dot && <circle cx={x(dot[0])} cy={y(dot[1])} r="5" fill={gold} />}
    </svg>
  </div>
}

const cash = (lang: Language, value: number) => new Intl.NumberFormat(locale[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
const percent = (lang: Language, value: number, precision = 1) => new Intl.NumberFormat(locale[lang], { style: 'percent', maximumFractionDigits: precision }).format(value / 100)
const number = (lang: Language, value: number, digits = 1) => new Intl.NumberFormat(locale[lang], { maximumFractionDigits: digits }).format(value)
const compact = (lang: Language, value: number) => new Intl.NumberFormat(locale[lang], { notation: 'compact', maximumFractionDigits: 1 }).format(value)

function TimePlot({ lang, mode }: { lang: Language; mode: 'monte' | 'compound' | 'drawdown' }) {
  const [initial, setInitial] = useState(10000)
  const [monthly, setMonthly] = useState(200)
  const [rate, setRate] = useState(7)
  const [vol, setVol] = useState(18)
  const [years, setYears] = useState(10)
  const [seed, setSeed] = useState(74)
  const paths = useMemo(() => mode === 'compound' ? [] : simulate(initial, rate / 100, vol / 100, years, seed, mode === 'monte' ? 100 : 1), [initial, rate, vol, years, seed, mode])
  const balance = useMemo(() => mode === 'compound' ? compound(initial, monthly, rate / 100, years) : [], [initial, monthly, rate, years, mode])
  const withdrawal = mode === 'drawdown'
  const money = (value: number) => cash(lang, value)
  let chart: Series[]
  let stats: Stat[]

  if (mode === 'compound') {
    const contributions = balance.map((_, i) => initial + monthly * i)
    chart = [{ ...pathSeries(contributions, gold), dash: '4 5' }, pathSeries(balance, blue, 2.5)]
    stats = [
      { name: l('Valor final', 'Valor final', 'Final value')[lang], value: money(balance.at(-1)!) },
      { name: l('Capital aportado', 'Capital aportat', 'Contributions')[lang], value: money(contributions.at(-1)!) },
      { name: l('Crecimiento', 'Creixement', 'Growth')[lang], value: money(balance.at(-1)! - contributions.at(-1)!) },
    ]
  } else if (withdrawal) {
    const draw = drawdowns(paths[0])
    chart = [pathSeries(draw, blue, 2.2)]
    stats = [
      { name: l('Máximo drawdown', 'Drawdown màxim', 'Maximum drawdown')[lang], value: percent(lang, Math.min(...draw)) },
      { name: l('Drawdown final', 'Drawdown final', 'Final drawdown')[lang], value: percent(lang, draw.at(-1)!) },
      { name: l('Máximo de la serie', 'Màxim de la sèrie', 'Series peak')[lang], value: money(Math.max(...paths[0])) },
    ]
  } else {
    const median = paths[0].map((_, i) => quantile(paths.map(path => path[i]), 0.5))
    const terminal = paths.map(path => path.at(-1)!)
    chart = [...paths.filter((_, i) => i % 4 === 0).map(path => pathSeries(path, faint, 0.8)), pathSeries(median, blue, 2.5)]
    stats = [0.1, 0.5, 0.9].map(p => ({ name: `P${p * 100}`, value: money(quantile(terminal, p)) }))
  }

  return <>
    <div className="lab-inputs">
      <Slider label={capital[lang]} min={1000} max={50000} step={1000} value={initial} set={setInitial} formatted={money(initial)} />
      <Slider label={pct[lang]} min={-5} max={20} value={rate} set={setRate} formatted={percent(lang, rate)} />
      {mode === 'compound'
        ? <Slider label={l('Aportación mensual', 'Aportació mensual', 'Monthly contribution')[lang]} min={0} max={1000} step={25} value={monthly} set={setMonthly} formatted={money(monthly)} />
        : <Slider label={volatility[lang]} min={2} max={48} value={vol} set={setVol} formatted={percent(lang, vol)} />}
      <Slider label={time[lang]} min={1} max={20} value={years} set={setYears} formatted={`${years} ${yearsLabel[lang]}`} />
    </div>
    <Plot title={modes[mode].title[lang]} series={chart} xLabel={yearsLabel[lang]} yLabel={withdrawal ? '%' : 'EUR'} xFormat={value => number(lang, value)} yFormat={value => withdrawal ? percent(lang, value, 0) : compact(lang, value)} />
    {mode === 'monte' && <p className="plot-note">{l('100 trayectorias simuladas · 25 visibles · Mediana en azul', '100 trajectòries simulades · 25 visibles · Mediana en blau', '100 simulated paths · 25 shown · Median in blue')[lang]}</p>}
    {mode === 'compound' && <p className="plot-note">{l('Azul: capital acumulado · Dorado: capital aportado', 'Blau: capital acumulat · Daurat: capital aportat', 'Blue: accumulated value · Gold: contributions')[lang]}</p>}
    <div className="lab-results">
      <Stats stats={stats} />
      {mode !== 'compound' && <button className="button secondary" onClick={() => setSeed(value => value + 1)}><RotateCw size={15} aria-hidden="true" />{l('Nueva simulación', 'Nova simulació', 'New simulation')[lang]}</button>}
    </div>
  </>
}

function Frontier({ lang }: { lang: Language }) {
  const [correlation, setCorrelation] = useState(0.2)
  const [weight, setWeight] = useState(60)
  const floor = minimumVariance(correlation)
  const [risk, gain] = portfolio(weight / 100, correlation)
  const series = [
    { points: Array.from({ length: 41 }, (_, i) => portfolio(i * floor / 40, correlation)), color: gold, dash: '5 5' },
    { points: Array.from({ length: 81 }, (_, i) => portfolio(floor + (1 - floor) * i / 80, correlation)), color: blue, width: 2.5 },
  ]
  return <>
    <div className="lab-inputs two">
      <Slider label={l('Peso de renta variable', 'Pes de renda variable', 'Equity weight')[lang]} min={0} max={100} value={weight} set={setWeight} formatted={percent(lang, weight)} />
      <Slider label={l('Correlación entre activos', 'Correlació entre actius', 'Asset correlation')[lang]} min={-0.8} max={0.9} step={0.05} value={correlation} set={setCorrelation} formatted={number(lang, correlation, 2)} />
    </div>
    <Plot title={modes.frontier.title[lang]} series={series} yLabel={pct[lang]} xLabel={volatility[lang]} dot={[risk, gain]} xFormat={n => percent(lang, n)} yFormat={n => percent(lang, n)} />
    <p className="plot-note">{l('Renta variable: 8,5 % de retorno y 18 % de volatilidad · Renta fija: 3,5 % y 7 %', 'Renda variable: 8,5 % de rendiment i 18 % de volatilitat · Renda fixa: 3,5 % i 7 %', 'Equities: 8.5% return and 18% volatility · Bonds: 3.5% and 7%')[lang]}</p>
    <Stats stats={[{ name: pct[lang], value: percent(lang, gain) }, { name: volatility[lang], value: percent(lang, risk) }, { name: l('Peso de mínima varianza', 'Pes de mínima variància', 'Minimum-variance equity weight')[lang], value: percent(lang, floor * 100) }]} />
  </>
}

function Dcf({ lang }: { lang: Language }) {
  const [growth, setGrowth] = useState(6)
  const [discount, setDiscount] = useState(10)
  const [terminal, setTerminal] = useState(2)
  const rates = [7, 8, 9, 10, 11, 12, 13, 14]
  const terminals = [0, 1, 2, 3, 4]
  return <>
    <div className="lab-inputs three">
      <Slider label={l('Crecimiento de flujos', 'Creixement dels fluxos', 'Cash-flow growth')[lang]} min={-4} max={15} value={growth} set={setGrowth} formatted={percent(lang, growth)} />
      <Slider label="WACC" min={7} max={14} value={discount} set={setDiscount} formatted={percent(lang, discount)} />
      <Slider label={l('Crecimiento terminal', 'Creixement terminal', 'Terminal growth')[lang]} min={0} max={4} value={terminal} set={setTerminal} formatted={percent(lang, terminal)} />
    </div>
    <div className="lab-table-wrap"><table className="lab-table">
      <caption>{l('Valor empresa (M€) · WACC por fila, crecimiento terminal por columna', 'Valor empresa (M€) · WACC per fila, creixement terminal per columna', 'Enterprise value (€m) · WACC by row, terminal growth by column')[lang]}</caption>
      <thead><tr><th scope="col">WACC</th>{terminals.map(g => <th scope="col" key={g}>{percent(lang, g)}</th>)}</tr></thead>
      <tbody>{rates.map(rate => <tr key={rate}>
        <th scope="row">{percent(lang, rate)}</th>
        {terminals.map(g => <td key={g} className={rate === discount && g === terminal ? 'selected-cell' : ''}>
          <button type="button" aria-label={`WACC ${percent(lang, rate)} · g ${percent(lang, g)} · ${number(lang, dcf(growth / 100, rate / 100, g / 100))} M€`} aria-pressed={rate === discount && g === terminal} onClick={() => { setDiscount(rate); setTerminal(g) }}>
            {number(lang, dcf(growth / 100, rate / 100, g / 100))}
          </button>
        </td>)}
      </tr>)}</tbody>
    </table></div>
    <Stats stats={[{ name: l('Valor empresa', 'Valor empresa', 'Enterprise value')[lang], value: `${number(lang, dcf(growth / 100, discount / 100, terminal / 100))} M€` }]} />
  </>
}

function Correlation({ lang }: { lang: Language }) {
  const [factor, setFactor] = useState(0.75)
  const assets = [
    l('Acciones A', 'Accions A', 'Equity A'), l('Acciones B', 'Accions B', 'Equity B'),
    l('Materias primas', 'Primeres matèries', 'Commodities'), l('Bonos', 'Bons', 'Bonds'),
  ]
  return <>
    <div className="lab-inputs"><Slider label={l('Intensidad del factor común', 'Intensitat del factor comú', 'Common factor strength')[lang]} min={0} max={1} step={0.05} value={factor} set={setFactor} formatted={percent(lang, factor * 100)} /></div>
    <div className="lab-table-wrap"><table className="lab-table heat">
      <caption>{modes.correlation.title[lang]}</caption>
      <thead><tr><th scope="col">{l('Activo', 'Actiu', 'Asset')[lang]}</th>{assets.map(asset => <th scope="col" key={asset.en}>{asset[lang]}</th>)}</tr></thead>
      <tbody>{correlationMatrix(factor).map((row, i) => <tr key={assets[i].en}>
        <th scope="row">{assets[i][lang]}</th>
        {row.map((value, j) => <td key={assets[j].en} style={{ backgroundColor: value < 0 ? `rgba(216,162,100,${Math.abs(value) * 0.28})` : `rgba(82,149,247,${value * 0.34})` }}>{number(lang, value, 2)}</td>)}
      </tr>)}</tbody>
    </table></div>
  </>
}

function MathScene({ lang, mode }: { lang: Language; mode: 'surface' | 'field' }) {
  const [amplitude, setAmplitude] = useState(1.2)
  const [angle, setAngle] = useState(38)
  return <>
    <div className="lab-inputs two">
      <Slider label={l('Amplitud', 'Amplitud', 'Amplitude')[lang]} min={0.2} max={2.5} step={0.1} value={amplitude} set={setAmplitude} formatted={number(lang, amplitude)} />
      {mode === 'surface' && <Slider label={l('Ángulo de vista', 'Angle de vista', 'View angle')[lang]} min={0} max={360} value={angle} set={setAngle} formatted={`${angle}°`} />}
    </div>
    <div className="math-scene" role="img" aria-label={modes[mode].description[lang]}><Scene variant={mode} amplitude={amplitude} angle={angle * Math.PI / 180} /></div>
    {mode === 'surface' && <p className="plot-note">z(r, t) = A · e<sup>−0.64r</sup> · cos(5.2r − 0.8t)</p>}
  </>
}

export default function Lab({ lang }: { lang: Language }) {
  const [mode, setMode] = useState<Mode>('monte')
  let experiment: ReactNode
  if (mode === 'frontier') experiment = <Frontier lang={lang} />
  else if (mode === 'dcf') experiment = <Dcf lang={lang} />
  else if (mode === 'surface' || mode === 'field') experiment = <MathScene key={mode} lang={lang} mode={mode} />
  else if (mode === 'correlation') experiment = <Correlation lang={lang} />
  else experiment = <TimePlot key={mode} lang={lang} mode={mode} />
  return <div className="lab-shell panel">
    <nav className="lab-modes" aria-label={l('Experimentos', 'Experiments', 'Experiments')[lang]}>
      {(Object.entries(modes) as [Mode, (typeof modes)[Mode]][]).map(([id, item]) => <button key={id} type="button" aria-pressed={id === mode} onClick={() => setMode(id)}>
        <item.icon size={17} aria-hidden="true" />{item.title[lang]}
      </button>)}
    </nav>
    <div className="lab-panel">
      <div className="lab-heading"><div><h3>{modes[mode].title[lang]}</h3><p>{modes[mode].description[lang]}</p></div><span className="status-tag current">{illustrative[lang]}</span></div>
      {experiment}
    </div>
  </div>
}
