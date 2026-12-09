import { fleet } from '../data/content.js'
import SectionHead from './SectionHead.jsx'
import Placeholder from './Placeholder.jsx'

export default function Fleet() {
  return (
    <section className="section" id="fleet">
      <div className="wrap">
        <SectionHead
          eyebrow="Indian cars for every occasion"
          title="Choose the right ride for your route."
          text="Featuring familiar Indian-market models as visual examples. Exact model, trim and availability are confirmed directly at inquiry."
        />
        <div className="fleet">
          {fleet.map((v) => (
            <article className="vehicle" key={v.title}>
              {v.image ? <img src={v.image} alt={v.alt} loading="lazy" /> : <Placeholder label={v.alt} />}
              <div className="body">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </article>
          ))}
          <article className="vehicle help">
            <div className="body">
              <h3>Need help choosing?</h3>
              <p>Share your route and group size. Our team can help you discuss a suitable category.</p>
              <a className="btn" href="#booking">REQUEST A RIDE ↗</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
