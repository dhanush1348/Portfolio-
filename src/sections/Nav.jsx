import { motion, useScroll } from 'framer-motion'
import { useActiveSection, useCapabilities } from '../hooks/useMotion'

const links = ['About', 'Skills', 'Projects', 'Testing', 'Journey', 'Contact']
const ids = links.map((l) => l.toLowerCase())

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const { reduced, toggleMotion } = useCapabilities()
  const active = useActiveSection(ids)
  const motionOn = !reduced

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-deep/80 bg-midnight/85 backdrop-blur-md">
        <div className="wrap flex items-center gap-3 py-1">
          <a href="#top" className="nav-link font-display text-sm text-steel sm:text-base">
            Dhanush<span className="sr-only">, back to top</span>
          </a>
          <nav
            aria-label="Sections"
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-x-4 overflow-x-auto text-sm sm:justify-end sm:gap-x-5"
          >
            {links.map((l) => {
              const id = l.toLowerCase()
              return (
                <a
                  key={l}
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="nav-link"
                >
                  {l}
                </a>
              )
            })}
          </nav>
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionOn}
            title={motionOn ? 'Turn animations off' : 'Turn animations on'}
            className="motion-btn"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${motionOn ? 'dot-live bg-electric' : 'bg-silver/60'}`}
            />
            <span className="hidden sm:inline">Motion: {motionOn ? 'On' : 'Off'}</span>
            <span className="sm:hidden">{motionOn ? 'On' : 'Off'}</span>
          </button>
        </div>
      </header>
      {/* the energy trail: fills as you travel and ends at the contact scene */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: scrollYProgress }}
        className="pointer-events-none fixed left-1.5 top-0 z-30 h-screen w-0.5 origin-top bg-gradient-to-b from-electric to-flame"
      />
    </>
  )
}
