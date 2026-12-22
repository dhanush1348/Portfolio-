import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { abilities } from '../content/portfolio'
import { useCapabilities, useInView } from '../hooks/useMotion'
import SceneBoundary from '../scenes/SceneBoundary'
import Tabs from '../components/Tabs'

const SkillScene = lazy(() => import('../scenes/SkillScene'))

export default function Skills() {
  const { rich } = useCapabilities()
  const [sel, setSel] = useState(0)
  const [ref, active] = useInView()
  const a = abilities[sel]
  return (
    <section id="skills" ref={ref} className="bg-gradient-to-b from-midnight via-deep to-midnight py-24">
      <div className="wrap">
        <h2 className="h2">Ability system</h2>
        <p className="lede">Four abilities that work together. Pick one to see what is in it.</p>
        {rich && <div className="mt-8 h-80"><SceneBoundary><Suspense fallback={null}><SkillScene abilities={abilities} selected={sel} onSelect={setSel} active={active} /></Suspense></SceneBoundary></div>}
        <div className="mt-8">
          <Tabs label="Abilities" items={abilities.map((x) => x.power)} value={sel} onChange={setSel} className="grid grid-cols-2 gap-1 md:grid-cols-4">
            <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="pt-6">
              <h3 className="font-display text-2xl" style={{ color: a.color }}>{a.field}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {a.skills.map((s) => <li key={s} className="border bg-midnight/70 px-4 py-2" style={{ borderColor: `${a.color}66` }}>{s}</li>)}
              </ul>
            </motion.div>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
