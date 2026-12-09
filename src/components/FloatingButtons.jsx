import { HELLO_MESSAGE, PHONE_LINK, waLink } from '../data/content.js'

export default function FloatingButtons() {
  return (
    <div className="float">
      <a target="_blank" rel="noopener" aria-label="WhatsApp" href={waLink(HELLO_MESSAGE)}>◉</a>
      <a href={PHONE_LINK} aria-label="Call Cabzy">☎</a>
    </div>
  )
}
