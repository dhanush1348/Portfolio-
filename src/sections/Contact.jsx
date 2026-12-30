import { useState } from 'react'
import { motion } from 'framer-motion'
import { contacts, profile } from '../content/portfolio'
import { useCapabilities, useMedia } from '../hooks/useMotion'

function ConnectionCard({ label, text, href, primary }) {
  const { reduced } = useCapabilities()
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')
  const [pos, setPos] = useState({ x: 50, y: 50, active: false })

  const onMove = (e) => {
    if (reduced || !finePointer) return
    const r = e.currentTarget.getBoundingClientRect()
    setPos({
      x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
      y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
      active: true,
    })
  }

  return (
    <a
      href={href}
      {...(!primary && { target: '_blank', rel: 'noreferrer' })}
      onPointerMove={onMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group relative flex h-full flex-col justify-between overflow-hidden border p-5 text-left transition-all duration-200 ${
        primary
          ? 'border-flame/45 bg-gradient-to-br from-flame/15 via-[#0d1a2e] to-midnight hover:border-flame'
          : 'border-electric/25 bg-[#0b1628]/85 hover:border-electric/75'
      }`}
    >
      {/* Subtle pointer-responsive border/surface illumination */}
      {finePointer && !reduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(220px circle at ${pos.x}% ${pos.y}%, ${
              primary ? 'rgba(255,155,69,0.22)' : 'rgba(66,200,255,0.2)'
            }, transparent 65%)`,
          }}
        />
      )}
      <div className="relative flex items-center justify-between gap-3">
        <span className={`font-display text-lg ${primary ? 'text-flame' : 'text-steel'}`}>{label}</span>
        <span
          aria-hidden="true"
          className={`font-mono text-sm transition-transform duration-200 group-hover:translate-x-1 ${
            primary ? 'text-flame' : 'text-electric'
          }`}
        >
          →
        </span>
      </div>
      <p className="relative mt-3 break-words font-mono text-[11px] text-silver transition-colors group-hover:text-steel sm:text-xs">
        {text}
      </p>
    </a>
  )
}

export default function Contact() {
  const { reduced } = useCapabilities()
  const draw = reduced
    ? {}
    : {
      initial: { pathLength: 0 },
      whileInView: { pathLength: 1 },
      viewport: { once: true },
      transition: { duration: 1.8, ease: 'easeInOut' },
    }

  return (
    <section
      id="contact"
      className="relative flex min-h-[88svh] flex-col justify-center overflow-hidden border-t border-deep/60 py-24 text-center"
    >
      <div
        aria-hidden="true"
        className="halftone-warm pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(circle_at_50%_50%,black,transparent_65%)]"
      />
      <div className="wrap relative">
        <p className="eyebrow justify-center">
          <span>06</span>
          <span>Contact</span>
        </p>
        <svg viewBox="0 0 800 160" className="mx-auto mt-6 w-full max-w-3xl" aria-hidden="true">
          <motion.path d="M0 20 C200 20 260 140 400 80" fill="none" stroke="#42C8FF" strokeWidth="2.2" {...draw} />
          <motion.path d="M800 140 C600 140 540 20 400 80" fill="none" stroke="#FF9B45" strokeWidth="2.2" {...draw} />
          <circle cx="400" cy="80" r="6" fill="#F4F8FF" />
          <circle cx="400" cy="80" r="18" fill="none" stroke="#F4F8FF" strokeOpacity=".35" />
          <circle cx="400" cy="80" r="34" fill="none" stroke="#42C8FF" strokeOpacity=".2" />
        </svg>
        <h2 className="mx-auto mt-8 max-w-3xl font-display text-2xl uppercase leading-snug sm:text-4xl">
          Every great journey starts with one connection.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-silver">
          I am looking for frontend and software testing roles. Write to me.
        </p>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
          {contacts.map(([label, text, href], i) => (
            <li key={label}>
              <ConnectionCard label={label} text={text} href={href} primary={i === 0} />
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap relative mt-20 text-sm text-silver/85">{profile.motto}</p>
    </section>
  )
}
