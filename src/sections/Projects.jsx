import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../content/portfolio'
import { useCapabilities, useMedia } from '../hooks/useMotion'
import Tabs from '../components/Tabs'
import Preview from '../components/Preview'
import SectionHead from '../components/SectionHead'

export default function Projects() {
  const { reduced } = useCapabilities()
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')
  const [sel, setSel] = useState(0)
  const [openKeys, setOpenKeys] = useState({ Problem: true, Solution: true, 'My contribution': true, 'Development and testing': true })
  const cardRef = useRef(null)
  const [light, setLight] = useState({ x: 50, y: 20, active: false })

  const p = projects[sel]
  const details = [
    ['Problem', p.problem],
    ['Solution', p.solution],
    ['My contribution', p.contribution],
    ['Development and testing', p.testing],
  ]

  const allOpen = details.every(([k]) => openKeys[k])
  const toggleOne = (k) => setOpenKeys((prev) => ({ ...prev, [k]: !prev[k] }))
  const toggleAll = () => {
    const next = !allOpen
    setOpenKeys({ Problem: next, Solution: next, 'My contribution': next, 'Development and testing': next })
  }

  const onMove = (e) => {
    if (reduced || !finePointer || !cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    setLight({
      x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
      y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
      active: true,
    })
  }
  const onLeave = () => setLight((prev) => ({ ...prev, active: false }))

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
          <AnimatePresence mode="wait">
            <motion.article
              ref={cardRef}
              key={p.id}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              initial={reduced ? false : { opacity: 0, y: 12, rotateY: -4 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="panel-cut shadow-dossier relative overflow-hidden border border-electric/15 border-t-4 bg-gradient-to-br from-deep/75 via-[#0d1c33] to-midnight p-5 sm:p-8"
              style={{ borderTopColor: p.color, transformPerspective: 1200 }}
            >
              {/* Subtle pointer-responsive card lighting */}
              {finePointer && !reduced && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: light.active ? 1 : 0,
                    background: `radial-gradient(380px circle at ${light.x}% ${light.y}%, ${p.color}22, transparent 62%)`,
                  }}
                />
              )}

              <div className="relative grid gap-6 md:grid-cols-2 md:items-start">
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

              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3">
                <ul aria-label="Technology" className="flex flex-wrap gap-2 font-mono text-xs sm:text-sm">
                  {p.stack.map((s) => (
                    <li key={s} className="border border-deep bg-midnight/90 px-3 py-1 text-steel/90">
                      {s}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="font-mono text-xs uppercase tracking-wider text-silver underline decoration-deep underline-offset-4 transition-colors hover:text-electric"
                >
                  {allOpen ? 'Collapse details' : 'Expand all'}
                </button>
              </div>

              {/* Sequential reveal + expandable dossier blocks */}
              <div className="relative mt-6 grid gap-3 border-t border-deep pt-6 md:grid-cols-2">
                {details.map(([k, v], i) => {
                  const open = !!openKeys[k]
                  return (
                    <motion.div
                      key={`${p.id}-${k}`}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: reduced ? 0 : 0.06 * i }}
                      className="border border-deep/90 bg-midnight/55"
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => toggleOne(k)}
                        className="flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2.5 text-left transition-colors hover:bg-deep/50"
                      >
                        <span className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: p.color }}>
                          0{i + 1} · {k}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`font-mono text-xs text-silver transition-transform duration-200 ${open ? 'rotate-45 text-electric' : ''}`}
                        >
                          +
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={reduced ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduced ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-deep/70 px-4 py-3 text-sm leading-relaxed text-silver">
                              {v}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </div>

              <p className="relative mt-6">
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
          </AnimatePresence>
        </Tabs>
      </div>
    </section>
  )
}
