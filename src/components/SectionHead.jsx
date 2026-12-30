export default function SectionHead({ num, label, title, lede, center = false }) {
  return (
    <header className={`relative ${center ? 'mx-auto text-center' : ''}`}>
      {!center && num && (
        <span aria-hidden="true" className="chapter-num absolute -top-6 right-0 hidden sm:block">
          {num}
        </span>
      )}
      <p className={`eyebrow ${center ? 'justify-center' : ''}`}>
        {num && <span>{num}</span>}
        <span>{label}</span>
      </p>
      <h2 className="h2 mt-3">{title}</h2>
      {lede && <p className={`lede ${center ? 'mx-auto' : ''}`}>{lede}</p>}
    </header>
  )
}
