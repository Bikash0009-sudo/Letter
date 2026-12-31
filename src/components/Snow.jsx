import { useEffect, useRef } from 'react'
export default function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d')
    let w, h, raf, flakes, last = performance.now()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprite = (rgb) => {
      const s = document.createElement('canvas'); s.width = s.height = 32
      const g = s.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16)
      r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.6)`); r.addColorStop(1, `rgba(${rgb},0)`)
      g.fillStyle = r; g.fillRect(0, 0, 32, 32); return s
    }
    const white = sprite('255,250,245'), gold = sprite('255,196,190')
    const resize = () => {
      const d = Math.min(devicePixelRatio, 2)
      w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0)
      flakes = Array.from({ length: Math.min(220, w / 5 + 60) }, (_, i) => {
        const z = Math.random()
        return { x: Math.random() * w, y: Math.random() * h, p: Math.random() * 7,
          glow: i % 14 === 0, r: 2 + z * z * 9, v: 18 + z * 55 }
      })
    }
    const draw = (t) => {
      const dt = Math.min((t - last) / 1000, .05); last = t
      x.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += (f.glow ? -8 : f.v) * dt
        f.x += Math.sin(t / 1400 + f.p) * 14 * dt
        if (f.y > h + 20) { f.y = -20; f.x = Math.random() * w }
        if (f.y < -30) f.y = h + 20
        const r = f.glow ? 14 : f.r
        x.globalAlpha = f.glow ? .25 + .25 * Math.sin(t / 700 + f.p) : .85
        x.drawImage(f.glow ? gold : white, f.x - r / 2, f.y - r / 2, r, r)
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    resize(); raf = requestAnimationFrame(draw)
    addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />
}
