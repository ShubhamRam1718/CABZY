import { useState } from 'react'
import { navLinks } from '../data/content.js'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#home">CAB<span>ZY</span></a>
        <button className="menu" aria-label="Open menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'show' : ''}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a className="btn" href="#booking">BOOK NOW ↗</a>
      </div>
    </header>
  )
}
