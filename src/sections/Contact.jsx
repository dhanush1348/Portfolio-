import { motion } from 'framer-motion'
import { contacts, profile } from '../content/portfolio'
import { useCapabilities } from '../hooks/useMotion'

export default function Contact() {
  const { reduced } = useCapabilities()
  const draw = reduced ? {} : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.8, ease: 'easeInOut' } }
  return (
    <section id="contact" className="relative flex min-h-[90svh] flex-col justify-center overflow-hidden py-24 text-center">
      <div className="wrap">
        <svg viewBox="0 0 800 160" className="mx-auto w-full max-w-3xl" aria-hidden="true">
          <motion.path d="M0 20 C200 20 260 140 400 80" fill="none" stroke="#42C8FF" strokeWidth="2" {...draw} />
          <motion.path d="M800 140 C600 140 540 20 400 80" fill="none" stroke="#FF9B45" strokeWidth="2" {...draw} />
          <circle cx="400" cy="80" r="6" fill="#F4F8FF" />
          <circle cx="400" cy="80" r="18" fill="none" stroke="#F4F8FF" strokeOpacity=".35" />
        </svg>
        <h2 className="mx-auto mt-10 max-w-3xl font-display text-2xl uppercase leading-snug sm:text-4xl">Every great journey starts with one connection.</h2>
        <p className="mx-auto mt-5 max-w-xl text-silver">I am looking for frontend and software testing roles. Write to me.</p>
        <ul className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {contacts.map(([label, text, href], i) => (
            <li key={label}><a href={href} className={i ? 'btn-cool' : 'btn-hot'} {...(i && { target: '_blank', rel: 'noreferrer' })}>{label}<span className="sr-only">: {text}</span></a></li>
          ))}
        </ul>
        <p className="mt-6 break-words text-silver">{contacts[0][1]}</p>
      </div>
      <p className="wrap mt-20 text-sm text-silver">{profile.motto}</p>
    </section>
  )
}
