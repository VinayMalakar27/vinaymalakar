import { profile } from '../data/profile'

const btn = 'rounded-full border px-6 py-3 text-[15px] font-bold [overflow-wrap:anywhere] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgb(var(--accent))]'

export default function Contact() {
  return (
    <div id="contact" className="mt-[70px] rounded-[28px] border border-surface/15 bg-surface/5 px-[18px] py-10 text-center sm:mt-[100px] sm:px-6 sm:py-14">
      <h2 className="text-[clamp(1.75rem,4.4vw,2.75rem)] tracking-tight">Let’s work together</h2>
      <p className="mt-3 text-muted">Open to full-stack roles and freelance projects.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${profile.email}`} className={`${btn} flex-auto border-transparent bg-accent text-bg sm:flex-none`}>{profile.email}</a>
        <a href={profile.phoneHref} className={`${btn} flex-auto border-surface/15 bg-surface/5 sm:flex-none`}>{profile.phone}</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className={`${btn} flex-auto border-surface/15 bg-surface/5 sm:flex-none`}>GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${btn} flex-auto border-surface/15 bg-surface/5 sm:flex-none`}>LinkedIn</a>
      </div>
    </div>
  )
}
