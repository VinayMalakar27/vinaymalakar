import Section from './Section'
import { profile } from '../data/profile'

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-[70ch] text-[17px] text-muted sm:text-[19px]">{profile.about}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {profile.stats.map((s) => (
          <div key={s.label} className="rounded-[20px] border border-surface/15 bg-surface/5 p-[18px] backdrop-blur sm:p-6">
            <b className="block font-display text-[32px] text-accent sm:text-[40px]">{s.value}</b>
            <span className="text-[15px] text-muted">{s.label}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
