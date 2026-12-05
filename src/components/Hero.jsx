import { motion } from 'framer-motion'
import Orbit from './Orbit'
import useTypewriter from '../hooks/useTypewriter'
import { profile } from '../data/profile'

const btn = 'rounded-full border px-6 py-3 text-[15px] font-bold transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgb(var(--accent))]'

export default function Hero() {
  const text = useTypewriter(profile.roles)
  return (
    <div id="top" className="grid items-center gap-8 py-12 md:min-h-[calc(100vh-64px)] md:grid-cols-[1.1fr_.9fr] md:py-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="mb-4 font-bold text-accent">Hi, I’m {profile.name}</p>
        <h1 className="text-[clamp(2.3rem,6vw,4.25rem)] leading-[1.1] tracking-tight">
          I turn client ideas into <span className="text-accent">full-stack products.</span>
        </h1>
        <p className="mb-7 mt-5 min-h-[2.9em] max-w-[50ch] text-lg text-muted sm:text-xl">
          {text}
          <span className="ml-1 inline-block h-[1em] w-0.5 animate-blink bg-accent align-text-bottom" />
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className={`${btn} border-transparent bg-accent text-bg`}>View projects</a>
          <a href={`mailto:${profile.email}`} className={`${btn} border-surface/15 bg-surface/5`}>Contact me</a>
        </div>
      </motion.div>
      <Orbit />
    </div>
  )
}
