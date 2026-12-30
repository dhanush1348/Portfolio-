import { useId } from 'react'
import { motion } from 'framer-motion'

export default function Tabs({ items, value, onChange, label, className = '', vertical = false, children }) {
  const id = useId()
  const move = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const i = (value + step + items.length) % items.length
    onChange(i)
    e.currentTarget.children[i].focus()
  }
  return (
    <>
      <div role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'} onKeyDown={move} className={className}>
        {items.map((t, i) => {
          const active = value === i
          return (
            <button
              key={t}
              type="button"
              role="tab"
              id={`${id}t${i}`}
              aria-controls={`${id}p`}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(i)}
              className="tab"
            >
              <span className="relative z-10">{t}</span>
              {active && (
                <motion.span
                  layoutId={`tab-ind-${id}`}
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className={
                    vertical
                      ? 'pointer-events-none absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-electric to-flame lg:w-1'
                      : 'pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-electric to-flame'
                  }
                />
              )}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" id={`${id}p`} aria-labelledby={`${id}t${value}`} className="min-w-0">{children}</div>
    </>
  )
}
