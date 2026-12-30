import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'
import SectionHead from '../components/SectionHead'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const { reduced } = useCapabilities()
  const root = useRef(null)
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.spine',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 60%', scrub: true },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="journey" className="wrap py-24 sm:py-28">
      <SectionHead num="05" label="Timeline" title="Professional journey" />
      <ol ref={root} className="relative mt-12 space-y-12 pl-10">
        <span
          aria-hidden="true"
          className="spine absolute left-[7px] top-2 h-full w-0.5 origin-top bg-gradient-to-b from-electric to-flame"
        />
        {journey.map((j) => (
          <li
            key={`${j.org}-${j.when}`}
            className="relative grid gap-4 border border-deep bg-[#0b1628]/70 p-5 sm:p-6 md:grid-cols-[14rem_1fr]"
          >
            <span aria-hidden="true" className="absolute -left-[2.5rem] top-6 h-4 w-4 rotate-45 bg-electric shadow-[0_0_12px_rgba(66,200,255,0.65)]" />
            <p className="font-mono text-sm font-semibold uppercase tracking-wide text-electric tabular-nums">
              {j.when}
            </p>
            <div>
              <h3 className="text-xl font-extrabold">{j.role}</h3>
              <p className="text-silver">{j.org}</p>
              <ul className="mt-3 space-y-1.5 text-steel/90">
                {j.points.map((p) => (
                  <li key={p} className="border-l border-electric/35 pl-3">
                    {p}
                  </li>
                ))}
              </ul>
              {j.award && (
                <p className="mt-4 inline-block bg-flame px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-midnight">
                  {j.award}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
