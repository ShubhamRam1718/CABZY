import { whyUs } from '../data/content.js'
import SectionHead from './SectionHead.jsx'

export default function WhyUs() {
  return (
    <section className="section why">
      <div className="wrap">
        <SectionHead
          eyebrow="The difference is in the details"
          title="More than a ride. Peace of mind."
          text="Great journeys begin with thoughtful planning and end with you arriving comfortably."
        />
        <div className="whygrid">
          {whyUs.map((w, i) => (
            <article key={w.title}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
