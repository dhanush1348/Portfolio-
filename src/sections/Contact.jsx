import { motion } from 'framer-motion'
import { contacts, profile } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'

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
        <ul className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {contacts.map(([label, text, href], i) => (
            <li key={label}>
              <a
                href={href}
                className={i ? 'btn-cool' : 'btn-hot'}
                {...(i && { target: '_blank', rel: 'noreferrer' })}
              >
                {label}
                <span className="sr-only">: {text}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 break-words font-mono text-sm text-silver">{contacts[0][1]}</p>
      </div>
      <p className="wrap relative mt-20 text-sm text-silver/85">{profile.motto}</p>
    </section>
  )
}
