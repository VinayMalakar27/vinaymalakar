import { motion } from 'framer-motion'
import Section from './Section'
import { timeline } from '../data/experience'

export default function Timeline() {
  return (
    <Section id="work" title="Experience and education" sub="Where I’ve worked and learned.">
      <div className="relative pl-[34px]">
        <span className="absolute bottom-1.5 left-2 top-1.5 w-0.5 bg-surface/15" />
        {timeline.map((ev) => (
          <motion.div
            key={ev.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="relative mb-5 rounded-[20px] border border-surface/15 bg-surface/5 p-[18px] backdrop-blur sm:p-6"
          >
            <span className="absolute -left-[34px] top-[26px] h-[18px] w-[18px] rounded-full border-[3px] border-accent bg-bg shadow-[0_0_14px_rgb(var(--accent))]" />
            <small className="font-bold text-accent">{ev.date}</small>
            <h3 className="mb-1 mt-1.5 text-lg sm:text-xl">{ev.title}</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-[18px] text-muted">
              {ev.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
