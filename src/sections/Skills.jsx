import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { abilities, skillLinks, skillNotes } from '../content/portfolio'
import { useCapabilities, useInView, usePageVisible } from '../hooks/useMotion'
import SceneBoundary from '../scenes/SceneBoundary'
import SectionHead from '../components/SectionHead'

const SkillScene = lazy(() => import('../scenes/SkillScene'))

export default function Skills() {
  const { rich, reduced } = useCapabilities()
  const [sel, setSel] = useState(0)
  const [focusedSkill, setFocusedSkill] = useState('React')
  const [ref, active] = useInView()
  const visible = usePageVisible()
  const matrixRef = useRef(null)
  const chipRefs = useRef({})
  const [lines, setLines] = useState([])

  const a = abilities[sel]

  // Related skills connected to the currently selected skill (or category)
  const connected = useMemo(() => {
    const set = new Set()
    for (const [from, to] of skillLinks) {
      if (from === focusedSkill) set.add(to)
      if (to === focusedSkill) set.add(from)
    }
    return set
  }, [focusedSkill])

  const measureLines = useCallback(() => {
    const host = matrixRef.current
    if (!host) return
    const hr = host.getBoundingClientRect()
    const next = []
    for (const [from, to] of skillLinks) {
      const e1 = chipRefs.current[from]
      const e2 = chipRefs.current[to]
      if (!e1 || !e2) continue
      const r1 = e1.getBoundingClientRect()
      const r2 = e2.getBoundingClientRect()
      next.push({
        from,
        to,
        x1: r1.left - hr.left + r1.width / 2,
        y1: r1.top - hr.top + r1.height / 2,
        x2: r2.left - hr.left + r2.width / 2,
        y2: r2.top - hr.top + r2.height / 2,
      })
    }
    setLines(next)
  }, [])

  useEffect(() => {
    measureLines()
    const ro = new ResizeObserver(measureLines)
    if (matrixRef.current) ro.observe(matrixRef.current)
    window.addEventListener('resize', measureLines)
    return () => { ro.disconnect(); window.removeEventListener('resize', measureLines) }
  }, [measureLines, sel])

  const selectCategory = (i) => {
    setSel(i)
    setFocusedSkill(abilities[i].skills[0])
  }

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
          title="Ability matrix"
          lede="Pick a category or skill to illuminate related technologies and see where I used it."
        />

        {rich && (
          <div className="mt-6 h-72">
            <SceneBoundary>
              <Suspense fallback={null}>
                <SkillScene abilities={abilities} selected={sel} onSelect={selectCategory} active={active && visible} />
              </Suspense>
            </SceneBoundary>
          </div>
        )}

        {/* Category selector bar */}
        <div role="tablist" aria-label="Ability categories" className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4">
          {abilities.map((ab, i) => {
            const isActive = sel === i
            return (
              <button
                key={ab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectCategory(i)}
                className={`relative min-h-12 border px-4 py-2.5 text-left transition-all duration-200 ${
                  isActive ? 'bg-midnight/90 text-steel' : 'border-deep bg-midnight/40 text-silver hover:border-electric/40 hover:text-steel'
                }`}
                style={isActive ? { borderColor: ab.color, boxShadow: `0 0 22px -10px ${ab.color}` } : undefined}
              >
                <span className="block font-mono text-[10px] uppercase tracking-widest opacity-80" style={isActive ? { color: ab.color } : undefined}>
                  {ab.power}
                </span>
                <span className="block text-sm font-bold">{ab.field}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive matrix with thin animated SVG connections */}
        <div ref={matrixRef} className="relative mt-4 border border-electric/15 bg-midnight/65 p-4 sm:p-6">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {lines.map((l) => {
              const hot =
                l.from === focusedSkill ||
                l.to === focusedSkill ||
                a.skills.includes(l.from) && a.skills.includes(l.to)
              const mx = (l.x1 + l.x2) / 2
              const d = `M ${l.x1} ${l.y1} C ${mx} ${l.y1}, ${mx} ${l.y2}, ${l.x2} ${l.y2}`
              return (
                <path
                  key={`${l.from}-${l.to}`}
                  d={d}
                  fill="none"
                  stroke={hot ? a.color : '#42C8FF'}
                  strokeWidth={hot ? 1.5 : 0.75}
                  strokeOpacity={hot ? 0.65 : 0.12}
                  strokeDasharray={hot && !reduced ? '5 6' : undefined}
                  className={hot && !reduced ? 'matrix-flow' : ''}
                />
              )
            })}
          </svg>

          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {abilities.map((ab, catIdx) => {
              const isCat = sel === catIdx
              return (
                <div
                  key={ab.id}
                  className={`border p-3.5 transition-all duration-200 ${
                    isCat ? 'bg-[#0c1a30]/95 opacity-100' : 'border-deep/70 bg-midnight/45 opacity-80 hover:opacity-100'
                  }`}
                  style={isCat ? { borderColor: `${ab.color}88` } : undefined}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: ab.color }}>
                      {ab.field}
                    </h3>
                    <span className="font-mono text-[11px] text-silver tabular-nums">{ab.skills.length}</span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {ab.skills.map((s) => {
                      const isFocused = focusedSkill === s
                      const isLinked = connected.has(s)
                      const lit = isFocused || isLinked || isCat
                      return (
                        <li key={s}>
                          <button
                            ref={(el) => { chipRefs.current[s] = el }}
                            type="button"
                            aria-pressed={isFocused}
                            onClick={() => { setSel(catIdx); setFocusedSkill(s) }}
                            onFocus={() => setFocusedSkill(s)}
                            className={`relative border px-3 py-1.5 text-left text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                              isFocused
                                ? 'bg-deep text-steel'
                                : isLinked
                                  ? 'bg-deep/70 text-steel'
                                  : lit
                                    ? 'bg-midnight/90 text-steel/95 hover:bg-deep/60'
                                    : 'border-deep/60 bg-midnight/60 text-silver/70 hover:text-steel'
                            }`}
                            style={{
                              borderColor: isFocused
                                ? ab.color
                                : isLinked
                                  ? `${ab.color}aa`
                                  : isCat
                                    ? `${ab.color}55`
                                    : undefined,
                              boxShadow: isFocused ? `0 0 14px -4px ${ab.color}` : undefined,
                            }}
                          >
                            {s}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>

          {/* Real usage note for the selected skill */}
          <div className="relative mt-5 border-t border-deep pt-4" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={focusedSkill}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider" style={{ color: a.color }}>
                    {focusedSkill}
                  </p>
                  <p className="mt-1 text-sm text-steel/95">
                    {skillNotes[focusedSkill] || 'Used across coursework and portfolio builds.'}
                  </p>
                </div>
                {connected.size > 0 && (
                  <p className="shrink-0 font-mono text-[11px] text-silver">
                    Linked: {Array.from(connected).join(' · ')}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
