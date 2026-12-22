import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

export function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

let webgl
function hasWebGL() {
  if (webgl === undefined) {
    try { webgl = !!document.createElement('canvas').getContext('webgl2') } catch { webgl = false }
  }
  return webgl
}

const MOTION_KEY = 'motion-pref'
const readMotionPref = () => {
  try {
    const v = localStorage.getItem(MOTION_KEY)
    return v === 'on' || v === 'off' ? v : null
  } catch {
    return null
  }
}
const saveMotionPref = (v) => {
  try {
    if (v === 'on' || v === 'off') localStorage.setItem(MOTION_KEY, v)
    else localStorage.removeItem(MOTION_KEY)
  } catch { /* storage blocked */ }
}

const MotionContext = createContext(null)

export function MotionProvider({ children }) {
  const systemReduced = useMedia('(prefers-reduced-motion: reduce)')
  const wide = useMedia('(min-width: 900px)')
  const [override, setOverride] = useState(readMotionPref)

  const reduced = override === 'on' ? false : override === 'off' ? true : systemReduced

  useEffect(() => {
    const el = document.documentElement
    if (override === 'on' || override === 'off') el.dataset.motion = override
    else delete el.dataset.motion
  }, [override])

  const toggleMotion = useCallback(() => {
    setOverride((prev) => {
      const currentlyReduced = prev === 'on' ? false : prev === 'off' ? true : systemReduced
      const next = currentlyReduced ? 'on' : 'off'
      saveMotionPref(next)
      return next
    })
  }, [systemReduced])

  const value = useMemo(() => ({
    reduced,
    rich: wide && !reduced && hasWebGL(),
    override,
    systemReduced,
    toggleMotion,
  }), [reduced, wide, override, systemReduced, toggleMotion])

  return createElement(MotionContext.Provider, { value }, children)
}

// reduced: no movement at all. rich: full 3D scenes.
export function useCapabilities() {
  const ctx = useContext(MotionContext)
  if (ctx) return ctx
  throw new Error('useCapabilities must be used inside MotionProvider')
}

export function useInView(margin = '100px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, inView]
}
