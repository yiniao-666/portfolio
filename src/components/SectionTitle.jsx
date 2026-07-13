export default function SectionTitle({ number, eyebrow, title, note }) {
  return (
    <header className="section-heading" data-reveal>
      <div className="section-heading__meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </header>
  )
}
