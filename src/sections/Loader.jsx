import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const seen = () => { try { return sessionStorage.getItem('seen') === '1' } catch { return false } }
const remember = () => { try { sessionStorage.setItem('seen', '1') } catch { /* storage blocked */ } }

export default function Loader({ reduced }) {
  const [show, setShow] = useState(() => !reduced && !seen())
  useEffect(() => {
    if (!show) return
    let live = true
    const done = () => { if (!live) return; remember(); setShow(false) }
    document.fonts.ready.then(done)
    const cap = setTimeout(done, 2500)
    return () => { live = false; clearTimeout(cap) }
  }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="loader" className="fixed inset-0 z-50 grid place-items-center bg-midnight" exit={{ opacity: 0 }} transition={{ duration: 0.4 }} role="status">
          <svg width="220" height="80" viewBox="0 0 220 80" aria-hidden="true">
            <path pathLength="100" className="draw" d="M8 62 C50 -10 80 90 112 40 S180 10 212 30" fill="none" stroke="#42C8FF" strokeWidth="3" />
            <path pathLength="100" className="draw" d="M8 30 C60 80 90 0 130 46 S190 60 212 30" fill="none" stroke="#FF9B45" strokeWidth="3" style={{ animationDelay: '.15s' }} />
          </svg>
          <span className="sr-only">Loading</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
