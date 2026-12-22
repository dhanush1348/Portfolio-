import { useState } from 'react'
import { motion } from 'framer-motion'
import { art, facts, honours, profile, traits } from '../content/portfolio'
import { standinCharacter } from '../scenes/standin'
import Chain from '../components/Chain'

const portrait = [...art.portrait, standinCharacter]

export default function About() {
  const [trait, setTrait] = useState(0)
  return (
    <section id="about" className="wrap py-24">
      <h2 className="h2">Character profile</h2>
      <p className="lede">{profile.intro}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <figure className="panel-cut relative self-start overflow-hidden bg-gradient-to-b from-deep to-midnight">
          <div aria-hidden="true" className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full border border-electric/30" />
          <Chain sources={portrait} alt="Anime-style portrait of Dhanush" loading="lazy" className="relative mx-auto h-[26rem] w-full object-contain object-bottom" />
          <figcaption className="relative bg-midnight/80 px-5 py-3 font-display text-xl">{profile.name}</figcaption>
        </figure>
        <div>
          <dl className="grid gap-px bg-deep sm:grid-cols-2">
            {facts.map(([k, v], i) => (
              <motion.div key={k} className="bg-midnight p-4" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <dt className="text-sm text-silver">{k}</dt><dd className="font-semibold">{v}</dd>
              </motion.div>
            ))}
          </dl>
          <h3 className="mt-8 font-display text-xl">Honours and certifications</h3>
          <ul className="mt-3 space-y-1">
            {honours.map((h) => <li key={h} className="border-l-2 border-flame pl-3">{h}</li>)}
          </ul>
          <h3 className="mt-8 font-display text-xl">Traits</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {traits.map(([name], i) => (
              <button key={name} type="button" aria-pressed={trait === i} onClick={() => setTrait(i)}
                className="trait-btn">{name}</button>
            ))}
          </div>
          <p className="mt-3 min-h-[3rem] text-silver" aria-live="polite">{traits[trait][1]}</p>
        </div>
      </div>
    </section>
  )
}
