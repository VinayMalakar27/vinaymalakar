import { useEffect, useState } from 'react'

export default function useTypewriter(words, { type = 50, del = 25, hold = 1400 } = {}) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0])
      return
    }
    let wi = 0, ci = 0, deleting = false, t
    const tick = () => {
      const w = words[wi]
      setText(w.slice(0, ci))
      if (!deleting && ci < w.length) { ci++; t = setTimeout(tick, type) }
      else if (!deleting) { deleting = true; t = setTimeout(tick, hold) }
      else if (ci > 0) { ci--; t = setTimeout(tick, del) }
      else { deleting = false; wi = (wi + 1) % words.length; t = setTimeout(tick, 300) }
    }
    tick()
    return () => clearTimeout(t)
  }, [])
  return text
}
