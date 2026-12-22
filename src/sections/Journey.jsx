import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'
gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const { reduced } = useCapabilities()
  const root = useRef(null)
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.spine', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 60%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [reduced])
  return (
    <section id="journey" className="wrap py-24">
      <h2 className="h2">Professional journey</h2>
      <ol ref={root} className="relative mt-12 space-y-16 pl-10">
        <span aria-hidden="true" className="spine absolute left-[7px] top-2 h-full w-0.5 origin-top bg-gradient-to-b from-electric to-flame" />
        {journey.map((j) => (
          <li key={`${j.org}-${j.when}`} className="relative grid gap-3 md:grid-cols-[14rem_1fr]">
            <span aria-hidden="true" className="absolute -left-10 top-1.5 h-4 w-4 rotate-45 bg-electric" />
            <p className="font-display text-lg text-electric">{j.when}</p>
            <div>
              <h3 className="text-xl font-extrabold">{j.role}</h3>
              <p className="text-silver">{j.org}</p>
              <ul className="mt-3 space-y-1">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {j.award && <p className="mt-3 inline-block bg-flame px-3 py-1 font-extrabold text-midnight">{j.award}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
