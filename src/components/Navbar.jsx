import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  ['About', '#about'],
  ['Experience', '#work'],
  ['Projects', '#projects'],
  ['Stack', '#stack'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-surface/10 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-5 sm:px-6">
        <a href="#top" className="font-display text-lg font-bold">
          vinay<span className="text-accent">.</span>dev
        </a>
        <nav className="flex items-center gap-3">
          <ul className="hidden gap-6 text-[15px] text-muted md:flex">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} className="transition hover:text-ink">{label}</a></li>
            ))}
          </ul>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full border border-surface/15 bg-surface/5 md:hidden"
          >
            {open ? '✕' : '☰'}
          </button>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-surface/10 px-5 md:hidden"
          >
            {links.map(([label, href]) => (
              <li key={href} className="border-b border-surface/10 last:border-0">
                <a href={href} onClick={() => setOpen(false)} className="block py-3 font-bold">{label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
