import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { abilities } from '../content/portfolio'
import { useCapabilities, useInView, usePageVisible } from '../hooks/useMotion'
import SceneBoundary from '../scenes/SceneBoundary'
import Tabs from '../components/Tabs'
import SectionHead from '../components/SectionHead'

const SkillScene = lazy(() => import('../scenes/SkillScene'))

export default function Skills() {
  const { rich, reduced } = useCapabilities()
  const [sel, setSel] = useState(0)
  const [ref, active] = useInView()
  const visible = usePageVisible()
  const a = abilities[sel]

  return (
    <section id="skills" ref={ref} className="relative overflow-hidden bg-gradient-to-b from-midnight via-deep to-midnight py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-x-0 top-0 h-56 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="wrap relative">
        <SectionHead
          num="02"
          label="Abilities"
          title="Ability system"
          lede="Four abilities that work together. Pick one to see what is in it."
        />
        {rich && (
          <div className="mt-8 h-80">
            <SceneBoundary>
              <Suspense fallback={null}>
                <SkillScene abilities={abilities} selected={sel} onSelect={setSel} active={active && visible} />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
        <div className="mt-8 border border-electric/15 bg-midnight/55 p-4 sm:p-6">
          <Tabs
            label="Abilities"
            items={abilities.map((x) => x.power)}
            value={sel}
            onChange={setSel}
            className="grid grid-cols-2 gap-1 border-b border-deep md:grid-cols-4"
          >
            <motion.div
              key={a.id}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              className="pt-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl" style={{ color: a.color }}>{a.field}</h3>
                <span className="font-mono text-xs text-silver tabular-nums">{a.skills.length} skills</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {a.skills.map((s) => (
                  <li
                    key={s}
                    className="border bg-midnight/80 px-4 py-2 text-sm font-medium transition-colors hover:bg-deep/70 sm:text-base"
                    style={{ borderColor: `${a.color}66` }}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
