export default function Section({ id, title, sub, children, className = '' }) {
  return (
    <section id={id} className={`pt-[72px] sm:pt-[100px] ${className}`}>
      <h2 className="mb-3.5 text-[clamp(1.75rem,4.4vw,2.75rem)] tracking-tight">{title}</h2>
      {sub && <p className="mb-9 max-w-[56ch] text-muted">{sub}</p>}
      {children}
    </section>
  )
}
