import { PHONE_DISPLAY, PHONE_LINK, HELLO_MESSAGE, waLink } from '../data/content.js'

export default function Contact() {
  return (
    <section className="section tint" id="contact">
      <div className="wrap contactgrid">
        <div className="contact">
          <div className="ey">Let's get you moving</div>
          <h2>Have a journey in mind?</h2>
          <p>Tell us where you need to go. Our team can help you discuss the right travel option.</p>
          <p><b>Call / WhatsApp</b><br /><a href={PHONE_LINK}>{PHONE_DISPLAY}</a></p>
          <p><b>Service area</b><br />Mumbai · Thane · Navi Mumbai</p>
          <a className="btn" target="_blank" rel="noopener" href={waLink(HELLO_MESSAGE)}>CHAT ON WHATSAPP ↗</a>
        </div>
        <iframe
          className="map"
          title="Map of Mumbai metropolitan region"
          loading="lazy"
          src="https://www.google.com/maps?q=Mumbai%2C%20Maharashtra&output=embed"
        />
      </div>
    </section>
  )
}
