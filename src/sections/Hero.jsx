import { lazy, Suspense, useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { art, profile } from '../content/portfolio'
import { standinBackground, standinCharacter } from '../scenes/standin'
import { useCapabilities, useInView } from '../hooks/useMotion'
import SceneBoundary from '../scenes/SceneBoundary'
import Chain from '../components/Chain'

const HeroScene = lazy(() => import('../scenes/HeroScene'))

export default function Hero() {
  const { rich, reduced } = useCapabilities()
  const [ref, active] = useInView('0px')
  const scroll = useRef(0)
  const sources = useMemo(() => ({
    character: [...art.character, standinCharacter],
    background: [...art.background, standinBackground],
  }), [])

  useEffect(() => {
    if (!rich) return
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top top', end: 'bottom top', onUpdate: (s) => { scroll.current = s.progress } })
    return () => st.kill()
  }, [rich, ref])

  const still = (
    <div aria-hidden="true" className="absolute inset-0">
      <Chain sources={sources.background} alt="" className="h-full w-full object-cover" />
      <Chain sources={sources.character} alt="" className="absolute bottom-0 right-0 max-h-[52%] w-auto max-w-[80%] object-contain min-[900px]:max-h-[92%] min-[900px]:max-w-[48%]" />
    </div>
  )
  const word = { hidden: { opacity: 0, y: '0.6em' }, shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } } }

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-start overflow-hidden min-[900px]:items-center">
      {rich
        ? <SceneBoundary fallback={still}><Suspense fallback={null}><div className="absolute inset-0"><HeroScene art={sources} scroll={scroll} active={active} /></div></Suspense></SceneBoundary>
        : still}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight/90 via-midnight/60 to-transparent min-[900px]:bg-gradient-to-r" />
      <div className="wrap pointer-events-none relative pb-[45svh] pt-24 min-[900px]:pb-24">
        <div className="pointer-events-auto max-w-[44rem] min-[900px]:max-w-[58%]">
          <motion.h1 className="hero-title font-display" initial={reduced ? false : 'hidden'} animate="shown" transition={{ staggerChildren: 0.08, delayChildren: 0.2 }} aria-label={profile.headline.join(' ')}>
            {profile.headline.map((line, i) => (
              <span key={line} aria-hidden="true" className={`block ${i ? 'mt-3 text-electric' : ''}`}>
                {line.split(' ').map((w, j) => <motion.span key={j} variants={word} className="mr-[0.28em] inline-block">{w}</motion.span>)}
              </span>
            ))}
          </motion.h1>
          <p className="mt-6 text-lg text-steel">{profile.role}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#about" className="btn-hot">Explore my universe</a>
            <a href="#projects" className="btn-cool">View my work</a>
          </div>
        </div>
      </div>
    </section>
  )
}
