import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'
import SectionHead from '../components/SectionHead'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const { reduced } = useCapabilities()
  const root = useRef(null)
  const itemRefs = useRef([])
  const [activeIdx, setActiveIdx] = useState(0)
  const [expanded, setExpanded] = useState({ 0: true, 1: true })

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

  // Highlight each milestone as it enters the reading band
  useEffect(() => {
    const els = itemRefs.current.filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number(e.target.dataset.idx)
            setActiveIdx(idx)
          }
        }
      },
      { rootMargin: '-25% 0px -40% 0px', threshold: 0.25 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const toggle = (idx) => setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }))

  return (
    <section id="journey" className="wrap py-24 sm:py-28">
      <SectionHead
        num="05"
        label="Timeline"
        title="Professional journey"
        lede="Select any milestone to expand or collapse its achievements."
      />
      <ol ref={root} className="relative mt-12 space-y-10 pl-10">
        {/* Track behind the animated spine */}
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-deep" />
        <span
          aria-hidden="true"
          className="spine absolute bottom-2 left-[7px] top-2 w-0.5 origin-top bg-gradient-to-b from-electric to-flame"
        />

        {journey.map((j, idx) => {
          const isLit = activeIdx === idx
          const isOpen = !!expanded[idx]
          return (
            <li
              key={`${j.org}-${j.when}`}
              data-idx={idx}
              ref={(el) => { itemRefs.current[idx] = el }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[2.5rem] top-6 h-4 w-4 rotate-45 border transition-all duration-300 ${
                  isLit
                    ? 'scale-110 border-electric bg-electric shadow-[0_0_16px_rgba(66,200,255,0.75)]'
                    : 'border-electric/50 bg-midnight'
                }`}
              />
              <div
                className={`border transition-all duration-300 ${
                  isLit
                    ? 'border-electric/50 bg-[#0d1d34]/90 shadow-dossier'
                    : 'border-deep bg-[#0b1628]/65 hover:border-electric/30'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                  className="grid w-full gap-3 p-5 text-left sm:p-6 md:grid-cols-[14rem_1fr_auto] md:items-start"
                >
                  <p className="font-mono text-sm font-semibold uppercase tracking-wide text-electric tabular-nums">
                    {j.when}
                  </p>
                  <div>
                    <h3 className="text-xl font-extrabold text-steel">{j.role}</h3>
                    <p className="text-silver">{j.org}</p>
                    {j.award && (
                      <p className="mt-3 inline-flex items-center gap-1.5 border border-flame/45 bg-flame/15 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-flame">
                        <span aria-hidden="true">★</span>
                        {j.award}
                      </p>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className={`hidden self-center font-mono text-sm text-silver transition-transform duration-200 md:inline-block ${isOpen ? 'rotate-45 text-electric' : ''}`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 border-t border-deep px-5 py-4 text-steel/90 sm:px-6 md:pl-[calc(14rem+2.5rem)]">
                        {j.points.map((p) => (
                          <li key={p} className="border-l-2 border-electric/40 pl-3 text-sm leading-relaxed sm:text-base">
                            {p}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
