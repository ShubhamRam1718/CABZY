import { useState } from 'react'
import { faqs } from '../data/content.js'
import SectionHead from './SectionHead.jsx'

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={'faq' + (open ? ' open' : '')}>
      <button onClick={() => setOpen(!open)}>
        {q}<span>{open ? '−' : '+'}</span>
      </button>
      <p>{a}</p>
    </div>
  )
}

export default function Faq() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Good to know" title="Frequently asked questions." />
        <div className="faqgrid">
          {faqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  )
}
