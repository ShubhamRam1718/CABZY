import { useState } from 'react'
import { vehicleOptions, passengerOptions, tripTypes, waLink } from '../data/content.js'
import './BookingForm.css'

// Today's date as YYYY-MM-DD in local time (used as the minimum pickup date).
function todayISO() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

const empty = {
  pickup: '', drop: '', date: '', time: '', vehicle: '', passengers: '1-2',
  trip: 'One Way', retdate: '', rettime: '',
}

export default function BookingForm() {
  const [form, setForm] = useState(empty)
  const [msg, setMsg] = useState('')
  const min = todayISO()
  const round = form.trip === 'Round Trip'

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function handleSubmit(e) {
    e.preventDefault()
    const f = e.currentTarget
    if (!f.reportValidity()) return
    if (form.date < min) {
      setMsg('Please select a valid pickup date.')
      return
    }
    if (round && form.retdate < form.date) {
      const ret = f.elements.retdate
      ret.setCustomValidity('Return date must be on or after pickup date.')
      ret.reportValidity()
      ret.setCustomValidity('')
      return
    }
    const message = [
      'Hello Cabzy, please share a quote for my trip.',
      '',
      'Pickup: ' + form.pickup,
      'Destination: ' + form.drop,
      'Pickup date: ' + form.date,
      'Pickup time: ' + form.time,
      'Trip type: ' + form.trip,
      ...(round ? ['Return date: ' + form.retdate, 'Return time: ' + (form.rettime || 'Not specified')] : []),
      'Vehicle: ' + form.vehicle,
      'Passengers: ' + form.passengers,
      '',
      'Please confirm availability and applicable fare. I understand this is an inquiry, not a confirmed booking.',
    ].join('\n')
    setMsg('Your inquiry is ready. Opening WhatsApp…')
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="wrap" id="booking">
      <form className="booking" onSubmit={handleSubmit}>
        <h2>Where would you like to go?</h2>
        <div className="grid">
          <div className="field">
            <label htmlFor="pickup">Pickup location *</label>
            <input id="pickup" required placeholder="e.g. Andheri West" value={form.pickup} onChange={set('pickup')} />
          </div>
          <div className="field">
            <label htmlFor="drop">Destination *</label>
            <input id="drop" required placeholder="e.g. Pune" value={form.drop} onChange={set('drop')} />
          </div>
          <div className="field">
            <label htmlFor="date">Pickup date *</label>
            <input id="date" type="date" required min={min} value={form.date} onChange={set('date')} />
          </div>
          <div className="field">
            <label htmlFor="time">Pickup time *</label>
            <input id="time" type="time" required value={form.time} onChange={set('time')} />
          </div>
          <div className="field">
            <label htmlFor="vehicle">Vehicle category *</label>
            <select id="vehicle" required value={form.vehicle} onChange={set('vehicle')}>
              <option value="">Choose vehicle</option>
              {vehicleOptions.map((v) => <option key={v}>{v}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="passengers">Passengers</label>
            <select id="passengers" value={form.passengers} onChange={set('passengers')}>
              {passengerOptions.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="field span2">
            <label>Trip type</label>
            <div className="triprad">
              {tripTypes.map((t) => (
                <label key={t.value}>
                  <input type="radio" name="trip" value={t.value} checked={form.trip === t.value} onChange={set('trip')} /> {t.label}
                </label>
              ))}
            </div>
          </div>
          <div className="field" hidden={!round}>
            <label htmlFor="retdate">Return date *</label>
            <input id="retdate" name="retdate" type="date" min={min} required={round} value={form.retdate} onChange={set('retdate')} />
          </div>
          <div className="field" hidden={!round}>
            <label htmlFor="rettime">Return time</label>
            <input id="rettime" type="time" value={form.rettime} onChange={set('rettime')} />
          </div>
        </div>
        <div className="bottom">
          <span className="hint">Your request will be sent to Cabzy through WhatsApp.</span>
          <button className="btn" type="submit">SEND BOOKING INQUIRY ↗</button>
        </div>
        <div className="msg" role="status">{msg}</div>
      </form>
    </div>
  )
}
