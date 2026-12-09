import { steps } from '../data/content.js'
import SectionHead from './SectionHead.jsx'

export default function Steps() {
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionHead eyebrow="Simple from start to finish" title="Your journey in four easy steps." />
        <div className="steps">
          {steps.map((s, i) => (
            <article className="step" key={s.title}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
