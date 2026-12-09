import { routes } from '../data/content.js'
import SectionHead from './SectionHead.jsx'

export default function Routes() {
  return (
    <section className="section" id="routes">
      <div className="wrap">
        <SectionHead eyebrow="Go a little further" title="Popular outstation routes." text="Start planning your next city escape or business trip." />
        <div className="routes">
          {routes.map((r) => (
            <article className="route" key={r.city}>
              <small>FROM MUMBAI</small>
              <h3>{r.city}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <p className="hint" style={{ marginTop: 15 }}>
          Routes are examples. Request a quote for your itinerary; fares are not displayed as fixed or confirmed.
        </p>
      </div>
    </section>
  )
}
