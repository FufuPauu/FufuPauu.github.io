import { useEffect, useRef } from 'react'

type Point = [number, number, number]
const tau = Math.PI * 2
const colors = ['112,181,255', '111,223,248', '194,215,255', '239,201,146']

function rotate([x, y, z]: Point, pitch: number, yaw: number, roll = 0): Point {
  const c = Math.cos(pitch), s = Math.sin(pitch)
  const yc = Math.cos(yaw), ys = Math.sin(yaw)
  const tiltedY = y * c - z * s
  const tiltedZ = y * s + z * c
  const px = x * yc + tiltedZ * ys
  const depth = -x * ys + tiltedZ * yc
  return [px * Math.cos(roll) - tiltedY * Math.sin(roll), px * Math.sin(roll) + tiltedY * Math.cos(roll), depth]
}

const sphere = Array.from({ length: 1550 }, (_, i): Point => {
  const y = 1 - (2 * i + 1) / 1550
  const r = Math.sqrt(1 - y * y), phi = i * 2.39996323
  const disturbance = 0.57 + 0.036 * Math.sin(phi * 3 + y * 11) + 0.027 * Math.cos(y * 15 - phi * 4)
  return [r * Math.cos(phi) * disturbance, y * disturbance, r * Math.sin(phi) * disturbance]
})

const stars = Array.from({ length: 168 }, (_, i) => [
  (Math.sin((i + 1) * 1457.45) * 16332.123) % 1,
  (Math.sin((i + 1) * 1176.23) * 26342.414) % 1,
  (i * 13 % 19) / 19,
].map(Math.abs))

const orbits = [
  { radius: 1.03, pitch: 0.21, yaw: 0.07, roll: -0.5, color: 0, speed: 0.48 },
  { radius: 1.08, pitch: 0.26, yaw: 0.83, roll: 0.72, color: 1, speed: -0.4 },
  { radius: 1.15, pitch: 0.2, yaw: -0.62, roll: -1.02, color: 2, speed: 0.33 },
  { radius: 1.24, pitch: 0.0, yaw: 0.03, roll: 0.2, color: 3, speed: -0.28 },
  { radius: 0.91, pitch: 0.69, yaw: 1.4, roll: 0.17, color: 0, speed: 0.52 },
]

function drawOrbit(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, pointerX: number, pointerY: number) {
  ctx.clearRect(0, 0, w, h)
  const r = Math.min(w * 0.335, h * 0.375)
  const cx = w * 0.52, cy = h * 0.485
  const pitch = -0.16 + Math.sin(t * 0.24) * 0.16 + pointerY * 0.24
  const yaw = 0.15 + Math.sin(t * 0.19) * 0.22 + pointerX * 0.26

  const project = ([x, y, z]: Point): Point => {
    const perspective = 4.7 / (4.7 - z)
    return [cx + x * r * perspective, cy + y * r * perspective, z]
  }
  const glow = (x: number, y: number, radius: number, color: string, opacity: number) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, `rgba(${color},${opacity})`)
    gradient.addColorStop(1, `rgba(${color},0)`)
    ctx.fillStyle = gradient
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  }

  glow(cx, cy, r * 1.39, '31,87,224', 0.26)
  glow(cx, cy, r * 0.88, '35,141,255', 0.22)
  for (const [x, y, weight] of stars) {
    ctx.fillStyle = `rgba(156,197,247,${0.14 + weight * (0.32 + Math.sin(t * 0.7 + x * 10) * 0.09)})`
    ctx.fillRect(x * w, y * h, weight > 0.92 ? 1.7 : 1, weight > 0.92 ? 1.7 : 1)
  }

  for (let i = 0; i < sphere.length; i++) {
    const point = rotate(sphere[i], pitch * 1.2 + t * 0.07, yaw + t * 0.16, -0.29)
    const [x, y, depth] = project(point)
    const light = (depth + 0.64) / 1.28
    const size = 0.66 + light * 1.28
    ctx.fillStyle = `rgba(${i % 7 === 0 ? '200,232,255' : '90,165,255'},${0.16 + light * 0.64})`
    ctx.fillRect(x, y, size, size)
  }

  for (const [index, orbit] of orbits.entries()) {
    const color = colors[orbit.color]
    const phase = t * orbit.speed + index * 1.78 + 0.9
    const motion = Math.sin(t * 0.31 + index) * 0.11
    const position = (angle: number, radius: number) => {
      const local = rotate([Math.cos(angle) * radius, 0, Math.sin(angle) * radius], orbit.pitch + motion, orbit.yaw, orbit.roll)
      return project(rotate(local, pitch, yaw, motion * 0.5))
    }

    for (let lane = -2; lane <= 2; lane++) {
      const radius = orbit.radius + lane * 0.019
      let prev = position(0, radius)
      for (let i = 1; i <= 144; i++) {
        const angle = i * tau / 144
        const next = position(angle, radius)
        const streak = Math.pow((Math.cos(angle - phase) + 1) / 2, 6)
        const front = (next[2] + radius) / (radius * 2)
        const strength = lane === 0 ? 0.32 + front * 0.29 + streak * 0.28 : 0.12 + front * 0.16 + streak * 0.19
        ctx.strokeStyle = `rgba(${color},${strength})`
        ctx.lineWidth = lane === 0 ? 0.85 + streak * 1.1 : 0.5
        ctx.beginPath()
        ctx.moveTo(prev[0], prev[1])
        ctx.lineTo(next[0], next[1])
        ctx.stroke()
        prev = next
      }
    }

    for (let i = 0; i < 53; i++) {
      const angle = i * 2.39996323 + t * (orbit.speed * 0.22 + 0.04)
      const radius = orbit.radius + 0.072 * Math.sin(i * 83.3)
      const [x, y, z] = position(angle, radius)
      ctx.fillStyle = `rgba(${color},${0.26 + (z + 1.3) * 0.22})`
      ctx.fillRect(x, y, i % 8 ? 1 : 2, i % 8 ? 1 : 2)
    }
    const [x, y] = position(phase, orbit.radius)
    glow(x, y, 17, color, 0.46)
    glow(x, y, 6, color, 0.68)
    ctx.fillStyle = '#e9f4ff'
    ctx.beginPath()
    ctx.arc(x, y, 2.05, 0, tau)
    ctx.fill()
  }

  glow(cx, cy, r * 0.40, '75,146,255', 0.43)
  glow(cx, cy, r * 0.15, '88,166,255', 0.55)
  glow(cx, cy, r * 0.05, '218,242,255', 0.58)
}

function drawSurface(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, pointerX: number, pointerY: number, amplitude: number, angle: number) {
  ctx.clearRect(0, 0, w, h)
  const scale = Math.min(w * 0.27, h * 0.42)
  const project = (x: number, z: number) => {
    const radius = Math.hypot(x, z)
    const y = -amplitude * Math.exp(-radius * 0.64) * Math.cos(radius * 5.2 - t * 0.8) * 0.42
    const point = rotate([x, y, z], 0.58 + pointerY * 0.21, angle + t * 0.12 + pointerX * 0.5)
    const perspective = 5 / (5 - point[2])
    return [w / 2 + point[0] * scale * perspective, h * 0.48 + point[1] * scale * perspective]
  }
  for (let j = 0; j <= 30; j++) {
    const offset = -1.5 + j / 10
    for (const axis of [0, 1]) {
      ctx.beginPath()
      for (let i = 0; i <= 56; i++) {
        const along = -1.5 + 3 * i / 56
        const [x, y] = axis === 0 ? project(offset, along) : project(along, offset)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineWidth = j % 5 === 0 ? 1.5 : 0.8
      ctx.strokeStyle = axis === 0 ? 'rgba(110,193,251,.7)' : 'rgba(116,140,246,.57)'
      ctx.stroke()
    }
  }
}

function drawField(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, px: number, py: number, amplitude: number) {
  ctx.clearRect(0, 0, w, h)
  const spacing = Math.max(19, w / 30)
  const centerX = w * (0.5 + px * 0.29), centerY = h * (0.5 + py * 0.29)
  for (let y = spacing; y < h; y += spacing) {
    for (let x = spacing; x < w; x += spacing) {
      const dx = x - centerX, dy = y - centerY
      const r = Math.hypot(dx, dy)
      const direction = Math.atan2(dy, dx) + Math.PI / 2 + Math.sin(r / 44 - t) * 0.51
      const length = Math.min(spacing * 0.84, 5 + amplitude * 2.3 + r * 0.031)
      const endX = x + Math.cos(direction) * length, endY = y + Math.sin(direction) * length
      ctx.strokeStyle = `rgba(120,196,255,${0.42 + 0.33 * Math.cos(r / 36 - t)})`
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(endX, endY)
      ctx.lineTo(endX - Math.cos(direction - 0.54) * 4, endY - Math.sin(direction - 0.54) * 4)
      ctx.moveTo(endX, endY)
      ctx.lineTo(endX - Math.cos(direction + 0.54) * 4, endY - Math.sin(direction + 0.54) * 4)
      ctx.stroke()
    }
  }
}

type SceneProps = {
  variant?: 'orbit' | 'surface' | 'field'
  amplitude?: number
  angle?: number
}

export default function Scene({ variant = 'orbit', amplitude = 1, angle = 0.7 }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const params = useRef({ amplitude, angle })
  const invalidate = useRef<() => void>(() => {})

  useEffect(() => {
    params.current = { amplitude, angle }
    invalidate.current()
  }, [amplitude, angle])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const frame = canvas.parentElement ?? canvas
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let active = true, width = 0, height = 0, id = 0, x = 0, y = 0, targetX = 0, targetY = 0
    let t = 0, previous = 0, lastDraw = 0

    const draw = (now: number) => {
      if (!media.matches && previous) t += Math.min((now - previous) / 1000, 0.06)
      previous = now
      if (width && height && (media.matches || now - lastDraw >= 1000 / 34 || !lastDraw)) {
        lastDraw = now
        x += (targetX - x) * 0.09
        y += (targetY - y) * 0.09
        const { amplitude: strength, angle: view } = params.current
        if (variant === 'orbit') drawOrbit(ctx, width, height, t, x, y)
        else if (variant === 'surface') drawSurface(ctx, width, height, t, x, y, strength, view)
        else drawField(ctx, width, height, t, x, y, strength)
      }
      id = active && !media.matches && !document.hidden ? requestAnimationFrame(draw) : 0
    }
    const restart = () => {
      cancelAnimationFrame(id)
      previous = 0
      lastDraw = 0
      draw(performance.now())
    }
    invalidate.current = restart
    const resize = new ResizeObserver(() => {
      const { width: w, height: h } = canvas.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 1.5)
      width = w
      height = h
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      restart()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      if (active) restart()
      else cancelAnimationFrame(id)
    })
    const move = (event: PointerEvent) => {
      if (media.matches || event.pointerType === 'touch') return
      const box = frame.getBoundingClientRect()
      targetX = (event.clientX - box.left) * 2 / box.width - 1
      targetY = (event.clientY - box.top) * 2 / box.height - 1
    }
    const reset = () => { targetX = targetY = 0 }

    resize.observe(canvas)
    visibility.observe(canvas)
    frame.addEventListener('pointermove', move)
    frame.addEventListener('pointerleave', reset)
    media.addEventListener('change', restart)
    document.addEventListener('visibilitychange', restart)
    return () => {
      invalidate.current = () => {}
      cancelAnimationFrame(id)
      resize.disconnect()
      visibility.disconnect()
      frame.removeEventListener('pointermove', move)
      frame.removeEventListener('pointerleave', reset)
      media.removeEventListener('change', restart)
      document.removeEventListener('visibilitychange', restart)
    }
  }, [variant])

  return <canvas className="scene-canvas" ref={ref} aria-hidden="true" />
}
