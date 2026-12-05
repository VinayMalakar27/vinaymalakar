import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function ProjectCard({ p }) {
  const ref = useRef(null)
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    if (e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 12)
  }
  const reset = () => { rx.set(0); ry.set(0) }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="flex min-h-[260px] flex-col gap-2.5 rounded-[20px] border border-surface/15 bg-surface/5 p-[18px] backdrop-blur transition-colors hover:border-accent sm:p-6"
      >
        <small className="font-bold text-accent">{p.tag}</small>
        <h3 className="text-[22px]" style={{ transform: 'translateZ(30px)' }}>{p.title}</h3>
        <p className="text-base text-muted">{p.desc}</p>
        {(p.live || p.github) && (
          <div className="flex gap-4 text-sm font-bold">
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="border-b-2 border-accent">Live</a>}
            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="border-b-2 border-accent">GitHub</a>}
          </div>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {p.tech.map((t) => (
            <span key={t} className="rounded-full border border-surface/15 px-3 py-0.5 text-[13px] text-accent">{t}</span>
          ))}
        </div>
      </motion.article>
    </div>
  )
}
