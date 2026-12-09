import { services } from '../data/content.js'
import SectionHead from './SectionHead.jsx'

export default function Services() {
  return (
    <section className="section tint" id="services">
      <div className="wrap">
        <SectionHead eyebrow="Travel, your way" title="One service for every kind of journey." text="Choose a travel option that fits your plans." />
        <div className="cards">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <i>{s.icon}</i>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
