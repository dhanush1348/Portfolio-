import { lazy, Suspense, useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { art, profile } from '../content/portfolio'
import { standinBackground, standinCharacter } from '../scenes/standin'
import { useCapabilities, useInView, useMedia, usePageVisible } from '../hooks/useMotion'
import SceneBoundary from '../scenes/SceneBoundary'
import Chain from '../components/Chain'
import CityScanner from '../components/CityScanner'

const HeroScene = lazy(() => import('../scenes/HeroScene'))

export default function Hero() {
  const { rich, reduced } = useCapabilities()
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')
  const [ref, active] = useInView('0px')
  const headlineRef = useRef(null)
  const visible = usePageVisible()
  const scroll = useRef(0)
  const scannerActive = active && visible && finePointer && !reduced

  const sources = useMemo(() => ({
    character: [...art.character, standinCharacter],
    background: [...art.background, standinBackground],
  }), [])

  useEffect(() => {
    if (!rich) return
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (s) => { scroll.current = s.progress },
    })
    return () => st.kill()
  }, [rich, ref])

  const still = (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <Chain
        sources={sources.background}
        alt=""
        className="hero-still-bg h-full w-full object-cover"
      />
      <Chain
        sources={sources.character}
        alt=""
        className="hero-still-fg absolute bottom-0 right-0 max-h-[50%] w-auto max-w-[82%] object-contain min-[900px]:max-h-[92%] min-[900px]:max-w-[48%]"
      />
    </div>
  )

  const word = {
    hidden: { opacity: 0, y: '0.55em' },
    shown: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.2, 0.7, 0.2, 1] } },
  }

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-start overflow-hidden min-[900px]:items-center"
    >
      {rich
        ? (
          <SceneBoundary fallback={still}>
            <Suspense fallback={null}>
              <div className="absolute inset-0">
                <HeroScene art={sources} scroll={scroll} active={active && visible} />
              </div>
            </Suspense>
          </SceneBoundary>
        )
        : still}

      {/* Readability scrim + subtle decorative halftone rim (never over buttons/small copy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight/92 via-midnight/65 to-midnight/20 min-[900px]:bg-gradient-to-r min-[900px]:from-midnight/92 min-[900px]:via-midnight/58 min-[900px]:to-transparent"
      />
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-25 [mask-image:radial-gradient(ellipse_at_right,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-midnight to-transparent"
      />

      {/* Cursor-controlled cinematic city scanner lens (respects Motion Off, reduced-motion, touch) */}
      <CityScanner containerRef={ref} headlineRef={headlineRef} active={scannerActive} />

      <div className="wrap pointer-events-none relative z-10 pb-[46svh] pt-28 min-[900px]:pb-24 min-[900px]:pt-24">
        <div className="pointer-events-auto max-w-[44rem] min-[900px]:max-w-[58%]">
          <motion.p
            initial={reduced ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className="eyebrow mb-5"
          >
            00 · Portfolio
          </motion.p>
          <motion.h1
            ref={headlineRef}
            className="hero-title font-display"
            initial={reduced ? false : 'hidden'}
            animate="shown"
            transition={{ staggerChildren: 0.08, delayChildren: 0.14 }}
            aria-label={profile.headline.join(' ')}
          >
            {profile.headline.map((line, i) => (
              <span key={line} aria-hidden="true" className={`block ${i ? 'mt-3' : ''}`}>
                {line.split(' ').map((w, j) => (
                  <motion.span
                    key={j}
                    data-sweep-word
                    variants={word}
                    className={`mr-[0.26em] inline-block ${i ? 'hero-sweep-electric' : 'hero-sweep-steel'}`}
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
          <p className="mt-6 max-w-xl text-base text-steel/95 sm:text-lg">{profile.role}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <span data-magnetic className="btn-mag inline-flex">
              <a href="#about" className="btn-hot btn-mag-hot">Explore my universe</a>
            </span>
            <span data-magnetic className="btn-mag inline-flex">
              <a href="#projects" className="btn-cool btn-mag-cool">View my work</a>
            </span>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to Character profile"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-silver/80 transition-colors hover:text-electric min-[900px]:flex"
      >
        <span>Scroll</span>
        <span aria-hidden="true" className={`flex flex-col items-center ${reduced ? '' : 'scroll-cue'}`}>
          <span className="h-6 w-px bg-gradient-to-b from-electric to-flame" />
          <span className="-mt-1 h-2 w-2 rotate-45 border-b border-r border-flame" />
        </span>
      </a>

      {/* Quiet interaction hint */}
      {scannerActive && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-8 z-20 hidden items-center gap-2 border border-electric/20 bg-midnight/65 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-silver/85 backdrop-blur-sm min-[900px]:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-electric" />
          Move cursor to scan
        </p>
      )}
    </section>
  )
}
