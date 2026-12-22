import { MotionProvider, useCapabilities } from './hooks/useMotion'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Loader from './sections/Loader'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import QualityControl from './sections/QualityControl'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import { MotionConfig } from 'framer-motion'

function Shell() {
  const { reduced } = useCapabilities()
  useSmoothScroll(reduced)
  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-flame focus:px-4 focus:py-2 focus:text-midnight">Skip to content</a>
      <Loader reduced={reduced} />
      <Nav />
      <main id="main">
        <Hero /><About /><Skills /><Projects /><QualityControl /><Journey /><Contact />
      </main>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <MotionProvider>
      <Shell />
    </MotionProvider>
  )
}
