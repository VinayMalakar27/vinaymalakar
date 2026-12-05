import { orbit } from '../data/skills'

export default function Orbit() {
  return (
    <div aria-hidden className="group orbit grid h-[340px] place-items-center [perspective:900px] sm:h-[420px]">
      <div className="relative h-0 w-0 animate-orbit [transform-style:preserve-3d] group-hover:[animation-play-state:paused]">
        <div className="absolute -m-[60px] grid h-[120px] w-[120px] animate-core place-items-center rounded-full bg-accent font-display text-xl font-bold text-bg shadow-[0_0_70px_-10px_rgb(var(--accent))]">
          VM
        </div>
        {orbit.map((name, i) => (
          <div
            key={name}
            className="absolute left-0 top-0 -m-[38px] grid h-[76px] w-[76px] place-items-center rounded-3xl border border-surface/15 bg-surface/5 text-center font-display text-[11px] font-bold leading-tight shadow-[0_0_28px_-8px_rgb(var(--accent))] backdrop-blur-sm sm:-m-12 sm:h-24 sm:w-24 sm:text-[13px]"
            style={{ transform: `rotateY(${(i * 360) / orbit.length}deg) translateZ(var(--z))` }}
          >
            <span>
              {name}
              <i className="mx-auto mt-2 block h-1 w-8 rounded-sm bg-accent" />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
