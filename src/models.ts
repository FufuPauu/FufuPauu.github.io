export function simulate(initial: number, drift: number, volatility: number, years: number, seed: number, count: number) {
  const steps = years * 12
  const dt = 1 / 12
  let state = seed >>> 0
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return (state + 1) / 4294967297
  }
  const normal = () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random())
  return Array.from({ length: count }, () => {
    let value = initial
    return [value, ...Array.from({ length: steps }, () => {
      value *= Math.exp((drift - volatility ** 2 / 2) * dt + volatility * Math.sqrt(dt) * normal())
      return value
    })]
  })
}

export function compound(initial: number, monthly: number, annualRate: number, years: number) {
  const monthlyRate = (1 + annualRate) ** (1 / 12) - 1
  let balance = initial
  return [initial, ...Array.from({ length: years * 12 }, () => {
    balance = balance * (1 + monthlyRate) + monthly
    return balance
  })]
}

export function portfolio(weight: number, correlation: number) {
  const stockVol = 18, bondVol = 7
  return [
    Math.sqrt((weight * stockVol) ** 2 + ((1 - weight) * bondVol) ** 2 + 2 * correlation * weight * (1 - weight) * stockVol * bondVol),
    8.5 * weight + 3.5 * (1 - weight),
  ] as const
}

export function minimumVariance(correlation: number) {
  const covariance = correlation * 18 * 7
  return Math.max(0, Math.min(1, (7 ** 2 - covariance) / (18 ** 2 + 7 ** 2 - 2 * covariance)))
}

export function dcf(growth: number, discount: number, terminalGrowth: number) {
  if (discount <= terminalGrowth) return NaN
  const flows = Array.from({ length: 5 }, (_, i) => 20 * (1 + growth) ** (i + 1))
  const explicit = flows.reduce((total, flow, index) => total + flow / (1 + discount) ** (index + 1), 0)
  const terminal = flows[4] * (1 + terminalGrowth) / (discount - terminalGrowth) / (1 + discount) ** 5
  return explicit + terminal
}

export function drawdowns(series: number[]) {
  let peak = Number.NEGATIVE_INFINITY
  return series.map(value => {
    peak = Math.max(peak, value)
    return (value / peak - 1) * 100
  })
}

export function quantile(series: number[], p: number) {
  const sorted = [...series].sort((a, b) => a - b)
  const index = (sorted.length - 1) * p
  const lower = Math.floor(index)
  return sorted[lower] + (sorted[Math.ceil(index)] - sorted[lower]) * (index - lower)
}

export function correlationMatrix(factor: number) {
  const loadings = [0.93, 0.79, 0.47, -0.5]
  return loadings.map((row, i) => loadings.map((column, j) => i === j ? 1 : factor * row * column))
}
