import { useEffect, useRef } from 'react'

export default function SparkleCursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, g = cv.getContext('2d')
    let sp = [], lx = -99, ly = -99, raf
    const size = () => { cv.width = innerWidth; cv.height = innerHeight }
    const rgb = () => {
      const [r, gg, b] = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().split(/\s+/)
      return `${r},${gg},${b}`
    }
    const star = (x, y, s, rot, col) => {
      g.beginPath()
      for (let i = 0; i < 8; i++) {
        const r = i % 2 ? s * 0.3 : s, an = rot + (i * Math.PI) / 4
        g[i ? 'lineTo' : 'moveTo'](x + Math.cos(an) * r, y + Math.sin(an) * r)
      }
      g.closePath(); g.fillStyle = col; g.fill()
    }
    const add = (x, y, vx, vy, max) => {
      sp.push({ x, y, vx, vy, life: 0, max, s: Math.random() * 6 + 4, rot: Math.random() * 3 })
      if (sp.length > 180) sp.shift()
    }
    const move = (e) => {
      const dx = e.clientX - lx, dy = e.clientY - ly
      if (dx * dx + dy * dy < 260) return
      lx = e.clientX; ly = e.clientY
      for (let i = 0; i < 2; i++) add(lx, ly, (Math.random() - 0.5) * 1.6, Math.random() * 1.2 + 0.3, 40 + Math.random() * 30)
    }
    const down = (e) => {
      for (let i = 0; i < 16; i++) {
        const an = (i / 16) * 6.283, v = Math.random() * 3 + 1.5
        add(e.clientX, e.clientY, Math.cos(an) * v, Math.sin(an) * v, 45)
      }
    }
    const loop = () => {
      g.clearRect(0, 0, cv.width, cv.height)
      const c = rgb()
      sp = sp.filter((p) => {
        p.life++
        const t = p.life / p.max
        if (t >= 1) return false
        p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.rot += 0.08
        star(p.x, p.y, p.s * (1 - t * 0.6), p.rot, `rgba(${c},${1 - t})`)
        return true
      })
      raf = requestAnimationFrame(loop)
    }
    size(); raf = requestAnimationFrame(loop)
    addEventListener('resize', size)
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', down)
    }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[35] h-full w-full" />
}
