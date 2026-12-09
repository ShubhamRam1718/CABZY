import { testimonials } from '../data/content.js'
import SectionHead from './SectionHead.jsx'

export default function Testimonials() {
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionHead
          eyebrow="A promise worth keeping"
          title="What a better journey feels like."
          text="Sample testimonial layout only. These are not actual customer reviews."
        />
        <div className="quotes">
          {testimonials.map((t) => (
            <article className="quote" key={t}>
              ★★★★★
              <p>“{t}”</p>
              <small>DEMO TESTIMONIAL · SAMPLE CONTENT</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
