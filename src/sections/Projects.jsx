import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'
import Tabs from '../components/Tabs'
import Preview from '../components/Preview'
import SectionHead from '../components/SectionHead'

export default function Projects() {
  const { reduced } = useCapabilities()
  const [sel, setSel] = useState(0)
  const p = projects[sel]

  return (
    <section id="projects" className="wrap py-24 sm:py-28">
      <SectionHead
        num="03"
        label="Archive"
        title="Mission archive"
        lede="Open a file to read the problem, the approach, my part and how it was tested."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
        <Tabs
          label="Mission files"
          items={projects.map((x) => x.title)}
          value={sel}
          onChange={setSel}
          vertical
          className="flex min-w-0 flex-col self-start border-l border-deep"
        >
          <motion.article
            key={p.id}
            initial={reduced ? false : { opacity: 0, rotateY: -6, x: 18 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="panel-cut shadow-dossier relative border border-electric/15 border-t-4 bg-gradient-to-br from-deep/75 via-[#0d1c33] to-midnight p-5 sm:p-8"
            style={{ borderTopColor: p.color, transformPerspective: 1200 }}
          >
            <div className="grid gap-6 md:grid-cols-2 md:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-widest text-silver tabular-nums">
                    File 0{sel + 1} / 0{projects.length}
                  </span>
                  <span
                    className="status-pill border"
                    style={{ color: p.color, borderColor: `${p.color}55`, backgroundColor: `${p.color}14` }}
                  >
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug sm:text-3xl">{p.title}</h3>
                <p className="mt-3 text-steel/95">{p.overview}</p>
              </div>
              <div className="frame-ticks relative overflow-hidden border border-electric/15 bg-midnight p-3">
                <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-20" />
                <div className="relative">
                  <Preview kind={p.preview} color={p.color} reduced={reduced} />
                </div>
              </div>
            </div>

            <ul aria-label="Technology" className="mt-6 flex flex-wrap gap-2 font-mono text-xs sm:text-sm">
              {p.stack.map((s) => (
                <li key={s} className="border border-deep bg-midnight/90 px-3 py-1 text-steel/90">
                  {s}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid gap-5 border-t border-deep pt-6 md:grid-cols-2">
              {[
                ['Problem', p.problem],
                ['Solution', p.solution],
                ['My contribution', p.contribution],
                ['Development and testing', p.testing],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-electric">{k}</dt>
                  <dd className="mt-1.5 text-silver">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6">
              {p.repo ? (
                <a className="repo-link" href={p.repo} target="_blank" rel="noreferrer">
                  View the repository on GitHub <span aria-hidden="true">→</span>
                </a>
              ) : (
                <span className="inline-block border border-dashed border-silver/50 px-3.5 py-2 font-mono text-xs text-silver">
                  Repository link coming soon
                </span>
              )}
            </p>
          </motion.article>
        </Tabs>
      </div>
    </section>
  )
}
