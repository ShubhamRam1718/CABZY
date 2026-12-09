import { images } from '../data/content.js'
import './Hero.css'

export default function Hero() {
  const style = images.hero ? { '--hero-img': `url('${images.hero}')` } : undefined
  return (
    <section className="hero" id="home" style={style}>
      <div className="wrap">
        <div className="ey">Premium chauffeur-driven travel</div>
        <h1>Every journey,<br /><span className="gold">beautifully driven.</span></h1>
        <p>Comfortable Indian cars, professional chauffeur-driven travel and thoughtful journeys across Mumbai, Thane, Navi Mumbai and beyond.</p>
        <div className="actions">
          <a className="btn" href="#booking">PLAN YOUR JOURNEY ↗</a>
          <a className="btn line" href="#fleet">EXPLORE OUR FLEET</a>
        </div>
      </div>
    </section>
  )
}
