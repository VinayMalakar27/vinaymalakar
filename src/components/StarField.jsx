import { useEffect, useRef } from 'react'

export default function StarField() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d')
    let W, H, stars = [], mx = 0, my = 0, raf
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const size = () => {
      W = cv.width = innerWidth; H = cv.height = innerHeight
      stars = Array.from({ length: Math.min(160, Math.floor(W / 6)) }, () => ({
        x: Math.random() * W, y: Math.random() * H, z: Math.random() * 0.8 + 0.2, p: Math.random() * 6,
      }))
    }
    const move = (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5 }
    const draw = (t) => {
      g.clearRect(0, 0, W, H)
      const col = getComputedStyle(document.documentElement).getPropertyValue('--star').trim()
      for (const s of stars) {
        const x = (s.x - mx * 40 * s.z + W) % W, y = (s.y - my * 40 * s.z + H) % H
        g.fillStyle = `rgba(${col},${0.35 + 0.5 * Math.abs(Math.sin(t / 1200 + s.p))})`
        g.beginPath(); g.arc(x, y, s.z * 1.5, 0, 6.283); g.fill()
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    size(); raf = requestAnimationFrame(draw)
    addEventListener('resize', size); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
