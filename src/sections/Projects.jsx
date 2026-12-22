import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'
import Tabs from '../components/Tabs'
import Preview from '../components/Preview'

export default function Projects() {
  const { reduced } = useCapabilities()
  const [sel, setSel] = useState(0)
  const p = projects[sel]
  return (
    <section id="projects" className="wrap py-24">
      <h2 className="h2">Mission archive</h2>
      <p className="lede">Open a file to read the problem, the approach, my part and how it was tested.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <Tabs label="Mission files" items={projects.map((x) => x.title)} value={sel} onChange={setSel} className="flex min-w-0 flex-col self-start">
          <motion.article key={p.id} initial={{ opacity: 0, rotateY: -8, x: 24 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} transition={{ duration: 0.45 }}
            className="panel-cut border-t-4 bg-deep/60 p-5 sm:p-8" style={{ borderColor: p.color, transformPerspective: 1200 }}>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl leading-snug">{p.title}</h3>
                <p className="mt-2 font-semibold text-flame">{p.status}</p>
                <p className="mt-3">{p.overview}</p>
              </div>
              <div className="bg-midnight p-3"><Preview kind={p.preview} color={p.color} reduced={reduced} /></div>
            </div>
            <ul aria-label="Technology" className="mt-6 flex flex-wrap gap-2 font-mono text-sm">
              {p.stack.map((s) => <li key={s} className="bg-midnight px-3 py-1">{s}</li>)}
            </ul>
            <dl className="mt-6 grid gap-5 md:grid-cols-2">
              {[['Problem', p.problem], ['Solution', p.solution], ['My contribution', p.contribution], ['Development and testing', p.testing]].map(([k, v]) => (
                <div key={k}><dt className="font-extrabold">{k}</dt><dd className="mt-1 text-silver">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-6">
              {p.repo ? <a className="repo-link" href={p.repo} target="_blank" rel="noreferrer">View the repository on GitHub <span aria-hidden="true">→</span></a>
                : <span className="border border-dashed border-silver/50 px-3 py-2 text-silver">Repository link coming soon</span>}
            </p>
          </motion.article>
        </Tabs>
      </div>
    </section>
  )
}
