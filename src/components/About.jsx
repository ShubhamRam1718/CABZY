import { aboutChecks, images } from '../data/content.js'
import Placeholder from './Placeholder.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap aboutgrid">
        <div className="aboutimg">
          {images.about
            ? <img src={images.about} alt="White Toyota Innova Crysta, a popular premium Indian family travel vehicle" loading="lazy" />
            : <Placeholder label="Toyota Innova Crysta photo" />}
        </div>
        <div className="about">
          <div className="ey">The Cabzy experience</div>
          <h2>Travel should feel as good as the destination.</h2>
          <p>Cabzy is a premium chauffeur-driven car rental service for everyday city travel, airport transfers, family outings and outstation journeys. Choose from familiar and trusted Indian-market car categories and share your trip requirements with our team.</p>
          <p>Serving Mumbai, Thane and Navi Mumbai, with outstation journeys available on request.</p>
          <div className="checks">
            {aboutChecks.map((c) => <span key={c}>{c}</span>)}
          </div>
          <a className="btn" href="#services">DISCOVER OUR SERVICES ↗</a>
        </div>
      </div>
    </section>
  )
}
