import { useId } from 'react'
export default function Tabs({ items, value, onChange, label, className = '', children }) {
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
      <div role="tablist" aria-label={label} onKeyDown={move} className={className}>
        {items.map((t, i) => (
          <button key={t} role="tab" id={`${id}t${i}`} aria-controls={`${id}p`} aria-selected={value === i}
            tabIndex={value === i ? 0 : -1} onClick={() => onChange(i)} className="tab">{t}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}p`} aria-labelledby={`${id}t${value}`} className="min-w-0">{children}</div>
    </>
  )
}
