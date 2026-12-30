import { useEffect, useRef } from 'react'

// Soft cyan-to-amber circular city scanner lens with blueprint architectural grid
// and subtle optical reticle. Purely decorative (pointer-events-none), fades out
// when the cursor leaves #top, and stops its rAF loop completely when settled.
export default function CityScanner({ containerRef, headlineRef, active }) {
  const lensRef = useRef(null)

  useEffect(() => {
    const container = containerRef?.current
    const lens = lensRef.current
    if (!container || !lens || !active) return

    const headline = headlineRef?.current || null
    const sweepWords = headline ? Array.from(headline.querySelectorAll('[data-sweep-word]')) : []
    const magButtons = Array.from(container.querySelectorAll('[data-magnetic]'))
    let wordRects = []

    const state = {
      inside: false,
      tx: 0,
      ty: 0,
      x: 0,
      y: 0,
      alpha: 0,
      tAlpha: 0,
      nx: 0,
      ny: 0,
      tnx: 0,
      tny: 0,
      hlAlpha: 0,
      tHlAlpha: 0,
      warmth: 0,
      tWarmth: 0,
    }
    const mags = magButtons.map((el) => ({ el, x: 0, y: 0, tx: 0, ty: 0 }))

    let raf = 0
    let running = false

    const apply = () => {
      lens.style.setProperty('--scan-x', `${state.x.toFixed(1)}px`)
      lens.style.setProperty('--scan-y', `${state.y.toFixed(1)}px`)
      lens.style.setProperty('--scan-a', state.alpha.toFixed(3))
      lens.style.setProperty('--scan-warm', state.warmth.toFixed(3))

      // Subtle CSS depth parallax for non-WebGL static fallback layers
      container.style.setProperty('--bg-px', `${(-state.nx * 10).toFixed(2)}px`)
      container.style.setProperty('--bg-py', `${(-state.ny * 7).toFixed(2)}px`)
      container.style.setProperty('--fg-px', `${(state.nx * 16).toFixed(2)}px`)
      container.style.setProperty('--fg-py', `${(state.ny * 10).toFixed(2)}px`)

      // Restrained cyan light sweep across headline letters when pointer is nearby
      if (sweepWords.length && wordRects.length === sweepWords.length) {
        for (let i = 0; i < sweepWords.length; i++) {
          const w = sweepWords[i]
          const o = wordRects[i]
          w.style.setProperty('--hl-x', `${(state.x - o.x).toFixed(1)}px`)
          w.style.setProperty('--hl-y', `${(state.y - o.y).toFixed(1)}px`)
          w.style.setProperty('--hl-a', state.hlAlpha.toFixed(3))
        }
      }

      // Subtle magnetic hover offset (max ±6px) — keeps hit targets rock-solid
      for (const m of mags) {
        m.el.style.setProperty('--mag-x', `${m.x.toFixed(2)}px`)
        m.el.style.setProperty('--mag-y', `${m.y.toFixed(2)}px`)
      }
    }

    const tick = () => {
      const k = 0.12
      const km = 0.18
      state.x += (state.tx - state.x) * k
      state.y += (state.ty - state.y) * k
      state.alpha += (state.tAlpha - state.alpha) * 0.09
      state.nx += (state.tnx - state.nx) * 0.08
      state.ny += (state.tny - state.ny) * 0.08
      state.hlAlpha += (state.tHlAlpha - state.hlAlpha) * 0.11
      state.warmth += (state.tWarmth - state.warmth) * 0.1

      let moving =
        Math.abs(state.tx - state.x) > 0.25 ||
        Math.abs(state.ty - state.y) > 0.25 ||
        Math.abs(state.tAlpha - state.alpha) > 0.005 ||
        Math.abs(state.tnx - state.nx) > 0.004 ||
        Math.abs(state.tny - state.ny) > 0.004 ||
        Math.abs(state.tHlAlpha - state.hlAlpha) > 0.005 ||
        Math.abs(state.tWarmth - state.warmth) > 0.005

      for (const m of mags) {
        m.x += (m.tx - m.x) * km
        m.y += (m.ty - m.y) * km
        if (Math.abs(m.tx - m.x) > 0.05 || Math.abs(m.ty - m.y) > 0.05) moving = true
      }

      apply()

      if (moving || state.inside) {
        raf = requestAnimationFrame(tick)
      } else {
        running = false
        raf = 0
      }
    }

    const ensureRunning = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    const onMove = (e) => {
      const r = container.getBoundingClientRect()
      const px = e.clientX - r.left
      const py = e.clientY - r.top
      if (!state.inside) {
        state.x = px
        state.y = py
        state.inside = true
      }
      state.tx = px
      state.ty = py
      state.tAlpha = 1
      state.tnx = (px / Math.max(1, r.width)) * 2 - 1
      state.tny = (py / Math.max(1, r.height)) * 2 - 1
      // Subtle shift from cyan (left/city) toward warm amber (right/portrait edge)
      state.tWarmth = Math.max(0, Math.min(1, (px / Math.max(1, r.width) - 0.42) * 1.9))

      // Detect proximity to headline for restrained cyan light sweep
      if (headline) {
        const hr = headline.getBoundingClientRect()
        const pad = 110
        const nearX = Math.max(hr.left - e.clientX, 0, e.clientX - hr.right)
        const nearY = Math.max(hr.top - e.clientY, 0, e.clientY - hr.bottom)
        const dist = Math.hypot(nearX, nearY)
        state.tHlAlpha = dist < pad ? 1 - dist / pad : 0
        if (state.tHlAlpha > 0) {
          wordRects = sweepWords.map((w) => {
            const wr = w.getBoundingClientRect()
            return { x: wr.left - r.left, y: wr.top - r.top }
          })
        }
      }

      // Magnetic pull when hovering hero buttons
      for (const m of mags) {
        const br = m.el.getBoundingClientRect()
        const cx = br.left + br.width / 2
        const cy = br.top + br.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const reach = Math.max(br.width, br.height) * 0.72 + 24
        const d = Math.hypot(dx, dy)
        if (d < reach) {
          const pull = (1 - d / reach) * 0.16
          m.tx = Math.max(-6, Math.min(6, dx * pull))
          m.ty = Math.max(-5, Math.min(5, dy * pull))
        } else {
          m.tx = 0
          m.ty = 0
        }
      }

      ensureRunning()
    }

    const onLeave = () => {
      state.inside = false
      state.tAlpha = 0
      state.tHlAlpha = 0
      state.tnx = 0
      state.tny = 0
      for (const m of mags) { m.tx = 0; m.ty = 0 }
      ensureRunning()
    }

    container.addEventListener('pointermove', onMove, { passive: true })
    container.addEventListener('pointerleave', onLeave, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerleave', onLeave)
      container.style.removeProperty('--bg-px')
      container.style.removeProperty('--bg-py')
      container.style.removeProperty('--fg-px')
      container.style.removeProperty('--fg-py')
      for (const w of sweepWords) {
        w.style.removeProperty('--hl-x')
        w.style.removeProperty('--hl-y')
        w.style.removeProperty('--hl-a')
      }
      for (const m of mags) {
        m.el.style.removeProperty('--mag-x')
        m.el.style.removeProperty('--mag-y')
      }
    }
  }, [containerRef, headlineRef, active])

  if (!active) return null

  return (
    <div
      ref={lensRef}
      aria-hidden="true"
      className="scanner-stage pointer-events-none absolute inset-0 z-[6] overflow-hidden"
    >
      {/* Revealed city architectural outlines & blueprint grid strictly inside the soft lens */}
      <div className="scanner-reveal absolute inset-0">
        <div className="scanner-grid absolute inset-0" />
        <svg
          className="h-full w-full opacity-55"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Minimal architectural skyline contour lines */}
          <g fill="none" stroke="#42C8FF" strokeWidth="1" strokeOpacity="0.65">
            <path d="M0 780 H90 V540 H155 V470 H210 V540 H260 V640 H330 V420 H420 V520 H490 V390 H545 V340 H585 V390 H640 V570 H720 V450 H800 V580 H870 V420 H960 V510 H1040 V350 H1120 V460 H1190 V560 H1265 V440 H1345 V590 H1440" />
            <path d="M120 780 V580 M182 780 V500 M375 780 V445 M565 780 V360 M760 780 V480 M915 780 V455 M1080 780 V385 M1305 780 V470" strokeDasharray="4 8" strokeOpacity="0.45" />
            <path d="M0 680 H1440 M0 590 H1440" strokeOpacity="0.18" />
          </g>
          {/* Warm reflection accent lines on the city horizon */}
          <g fill="none" stroke="#FF9B45" strokeWidth="0.9" strokeOpacity="0.42">
            <path d="M260 640 H490 M720 580 H1040 M1120 620 H1440" strokeDasharray="10 14" />
          </g>
        </svg>
        <div className="scanner-tint absolute inset-0" />
      </div>

      {/* Subtle circular optical lens ring + cyan/amber glint */}
      <div className="scanner-ring">
        <span className="scanner-tick scanner-tick-n" />
        <span className="scanner-tick scanner-tick-s" />
        <span className="scanner-tick scanner-tick-e" />
        <span className="scanner-tick scanner-tick-w" />
      </div>
    </div>
  )
}
