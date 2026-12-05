import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { RotateCw } from 'lucide-react'
import { l, type Language } from './content'
import { journeyMedia } from './journey-media'
import { useVisible } from './ui'

const flight = 'M 126 165 C 151 165 166 157 183 150 S 226 119 257 118 S 303 142 336 137 S 385 111 442 103'

export default function Paragliding({ lang }: { lang: Language }) {
  const [ref, visible] = useVisible<HTMLDivElement>('0px')
  const route = useRef<SVGPathElement>(null)
  const glider = useRef<SVGGElement>(null)
  const [replay, setReplay] = useState(0)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  const moving = visible && !reduced
  useLayoutEffect(() => {
    const path = route.current
    const wing = glider.current
    if (!moving || !path || !wing) return
    const length = path.getTotalLength()
    let start: number | undefined
    let frame = 0
    const fly = (now: number) => {
      start ??= now
      const progress = Math.min(1, (now - start) / 8000)
      const { x, y } = path.getPointAtLength(length * progress)
      wing.setAttribute('transform', `translate(${x} ${y})`)
      if (progress < 1) frame = requestAnimationFrame(fly)
    }
    fly(performance.now())
    return () => cancelAnimationFrame(frame)
  }, [moving, replay])

  return <div className="journey-scene flight-scene" ref={ref}>
    <img src="/journey/paragliding.webp" alt={journeyMedia.paragliding[lang]} width="1200" height="800" loading="lazy" decoding="async" />
    <svg className="flight-art" viewBox="0 0 480 320" aria-hidden="true">
      <path d={flight} className="flight-path" ref={route} />
      <g ref={glider} transform={moving ? 'translate(126 165)' : 'translate(183 150)'}>
        <path d="M -18 -14 Q -15 -27 1 -28 Q 17 -26 19 -15 Q 2 -20 -18 -14Z" fill="#f3c571" stroke="#432c1b" strokeWidth="1.2" />
        <path d="M -15 -15 L 0 0 16 -16 M -7 -17 L 0 0 7 -17" fill="none" stroke="#f8e6c6" strokeWidth="0.95" />
        <circle cx="0" cy="-1" r="2" fill="#f1d8ae" stroke="#20252f" strokeWidth="0.7" />
        <path d="M 0 1 Q 1 4 3 6 L 7 5" fill="none" stroke="#101c2c" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </svg>
    <button className="flight-replay button secondary" type="button" onClick={() => setReplay(value => value + 1)}>
      <RotateCw size={15} aria-hidden="true" />{l('Repetir vuelo', 'Repeteix el vol', 'Replay flight')[lang]}
    </button>
  </div>
}
