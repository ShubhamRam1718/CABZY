import { PHONE_DISPLAY } from '../data/content.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <a className="logo" href="#home">CAB<span>ZY</span></a>
            <p>Premium chauffeur-driven travel across Mumbai, Thane and Navi Mumbai.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#fleet">Our fleet</a>
            <a href="#routes">Routes</a>
          </div>
          <div>
            <h3>Services</h3>
            <a href="#services">Airport transfer</a>
            <a href="#services">Local rental</a>
            <a href="#services">Outstation</a>
            <a href="#services">Corporate travel</a>
          </div>
          <div>
            <h3>Contact</h3>
            <p>{PHONE_DISPLAY}</p>
            <p>Mumbai, Maharashtra</p>
            <a href="#booking">Request a booking ↗</a>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Cabzy. All rights reserved. Website prototype.</div>
      </div>
    </footer>
  )
}
