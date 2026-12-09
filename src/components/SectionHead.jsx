export default function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="head">
      <div className="ey">{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
