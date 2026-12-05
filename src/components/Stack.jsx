import { motion } from 'framer-motion'
import Section from './Section'
import { stack } from '../data/skills'

export default function Stack() {
  return (
    <Section id="stack" title="Stack" sub="Tools I reach for.">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3.5">
        {stack.map((s) => (
          <motion.div
            key={s}
            whileHover={{ y: -6, scale: 1.04 }}
            className="rounded-2xl border border-surface/15 bg-surface/5 px-3 py-[18px] text-center text-[15px] font-bold transition-colors hover:border-accent"
          >
            {s}
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
