import { motion, useScroll } from 'framer-motion'
import { useCapabilities } from '../hooks/useMotion'
const links = ['About', 'Skills', 'Projects', 'Testing', 'Journey', 'Contact']
export default function Nav() {
  const { scrollYProgress } = useScroll()
  const { reduced, toggleMotion } = useCapabilities()
  const motionOn = !reduced
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-deep/60 bg-midnight/80 backdrop-blur">
        <nav aria-label="Sections" className="wrap flex items-center gap-x-5 overflow-x-auto py-1 text-sm">
          <a href="#top" className="nav-link mr-auto font-display text-steel">Dhanush<span className="sr-only">, back to top</span></a>
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionOn}
            title={motionOn ? 'Turn animations off' : 'Turn animations on'}
            className="motion-btn ml-1"
          >
            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${motionOn ? 'dot-live bg-electric' : 'bg-silver/60'}`} />
            <span>Motion: {motionOn ? 'On' : 'Off'}</span>
          </button>
        </nav>
      </header>
      {/* the energy trail: fills as you travel and ends at the contact scene */}
      <motion.div aria-hidden="true" style={{ scaleY: scrollYProgress }}
        className="pointer-events-none fixed left-1.5 top-0 z-30 h-screen w-0.5 origin-top bg-gradient-to-b from-electric to-flame" />
    </>
  )
}
