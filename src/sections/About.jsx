import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { art, facts, honours, profile, traits } from '../content/portfolio'
import { standinCharacter } from '../scenes/standin'
import { useCapabilities, useMedia } from '../hooks/useMotion'
import Chain from '../components/Chain'
import SectionHead from '../components/SectionHead'

const portrait = [...art.portrait, standinCharacter]

export default function About() {
  const [trait, setTrait] = useState(0)
  const { reduced } = useCapabilities()
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50 })

  const canTilt = finePointer && !reduced
  const onMove = (e) => {
    if (!canTilt || !cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sx: px * 100,
      sy: py * 100,
    })
  }
  const onLeave = () => setTilt({ rx: 0, ry: 0, sx: 50, sy: 50 })

  return (
    <section id="about" className="wrap py-24 sm:py-28">
      <SectionHead num="01" label="Profile" title="Character profile" lede={profile.intro} />
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div
          ref={cardRef}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="self-start"
          style={{ perspective: 900 }}
        >
          <figure
            className="panel-cut frame-ticks shadow-dossier relative overflow-hidden border border-electric/20 bg-gradient-to-b from-deep via-[#0b1a30] to-midnight"
            style={
              canTilt
                ? {
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1)' : 'transform 90ms linear',
                }
                : undefined
            }
          >
            {/* Selective manga halftone texture behind the portrait only */}
            <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(circle_at_50%_38%,black,transparent_72%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full border border-electric/30" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-14 h-56 w-56 -translate-x-1/2 rounded-full border border-dashed border-flame/25" />
            {canTilt && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: `radial-gradient(circle at ${tilt.sx}% ${tilt.sy}%, rgba(66,200,255,0.2), transparent 55%)`,
                }}
              />
            )}
            <Chain
              sources={portrait}
              alt="Anime-style portrait of Dhanush"
              loading="lazy"
              className="relative mx-auto h-[26rem] w-full object-contain object-bottom"
            />
            <figcaption className="relative flex items-center justify-between border-t border-electric/20 bg-midnight/90 px-5 py-3.5">
              <span className="font-display text-xl">{profile.name}</span>
              <span className="font-mono text-xs uppercase tracking-widest text-electric">B.Tech IT</span>
            </figcaption>
          </figure>
        </div>

        <div>
          <dl className="grid gap-px border border-deep bg-deep sm:grid-cols-2">
            {facts.map(([k, v], i) => (
              <motion.div
                key={k}
                className="bg-midnight p-5 transition-colors hover:bg-[#0b1628]"
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-silver">{k}</dt>
                <dd className="mt-1 font-semibold tabular-nums">{v}</dd>
              </motion.div>
            ))}
          </dl>

          <h3 className="mt-9 font-display text-xl">Honours and certifications</h3>
          <ul className="mt-4 space-y-2">
            {honours.map((h) => (
              <li key={h} className="border-l-2 border-flame bg-deep/25 px-3.5 py-2 text-steel/95">
                {h}
              </li>
            ))}
          </ul>

          <h3 className="mt-9 font-display text-xl">Traits</h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {traits.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={trait === i}
                onClick={() => setTrait(i)}
                className="trait-btn"
              >
                {name}
              </button>
            ))}
          </div>
          <p className="mt-4 min-h-[3.25rem] border-l-2 border-electric/50 pl-4 text-silver" aria-live="polite">
            {traits[trait][1]}
          </p>
        </div>
      </div>
    </section>
  )
}
