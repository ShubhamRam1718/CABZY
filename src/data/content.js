// All site text and settings in one place.

export const WHATSAPP_NUMBER = '917715095487'
export const PHONE_DISPLAY = '+91 77150 95487'
export const PHONE_LINK = 'tel:+917715095487'
export const HELLO_MESSAGE = 'Hello Cabzy, I would like to enquire about a car rental.'

export const waLink = (message) =>
  'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message)

// Car photos: the same image URLs the live site uses (loaded from those websites, not stored here).
// To use your own files instead, put them in /public/images and change these to '/images/your-file.jpg'.
const SWIFT = 'https://autos-pctr.c.yimg.jp/E8AMlYWU4zGKe4isosZ0gb2D0DgzZwi7cGz3rEpAawb64F63BscowYIyde_0APT5t0UX1RwfwUym1rC26NHQTUG0IRE45sjbv5k8wdIDyxHJRCyLB_Jvgq7MwghcHbVZx0ZghlzD1BmcM5dwOlOAFxBxu5ercg0stMOI62_jm24akivaV4qYTH72xWYppf-rt8aOh98kRBTJ_QRqGbzJya6ZkrsEXtRj5WThXpMMqAucn1M3avbSXgKMUaQoRABV'
const INNOVA = 'https://img.gaadicdn.com/images/carexteriorimages/930x620/Toyota/Innova-Crysta/9608/1755846139274/front-left-side-47.jpg'
const DZIRE = 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Dzire/12186/1771935643542/front-left-side-47.jpg'
const ERTIGA = 'https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20220415113510_Ertiga_FL.jpg?q=75&w=728'
const TEMPO = 'https://www.trucksbuses.com/uploads/43492_7d10764c11ff4ec2b1465a5e2243bc743700a.jpg'

export const images = {
  hero: SWIFT,
  about: INNOVA,
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#fleet', label: 'Our Fleet' },
  { href: '#routes', label: 'Routes' },
  { href: '#contact', label: 'Contact' },
]

export const vehicleOptions = [
  'Hatchback - Swift',
  'Sedan - Dzire',
  'MPV - Ertiga',
  'Premium MPV - Innova Crysta',
  'Tempo Traveller',
]

export const passengerOptions = ['1-2', '3-4', '5-6', '7-9', '10+']

export const tripTypes = [
  { value: 'One Way', label: 'One way' },
  { value: 'Round Trip', label: 'Round trip' },
  { value: 'Local Rental', label: 'Local rental' },
]

export const aboutChecks = [
  'Professional chauffeurs',
  'Indian car categories',
  'Flexible trip options',
  'Easy coordination',
]

export const services = [
  { icon: '✈', title: 'Airport Transfer', text: 'Pre-arranged airport pickups and drop-offs.' },
  { icon: '⌖', title: 'Local Rental', text: 'City travel for hourly packages and full-day plans.' },
  { icon: '↗', title: 'Outstation One Way', text: 'Point-to-point intercity journeys.' },
  { icon: '⇄', title: 'Round Trip', text: 'Return journeys for holidays, family and work.' },
  { icon: '▣', title: 'Corporate Travel', text: 'Professional transport for meetings and events.' },
]

export const fleet = [
  { title: 'Hatchback · Swift', text: 'Practical city rides and everyday travel.', alt: 'Red Maruti Suzuki Swift hatchback', image: SWIFT },
  { title: 'Sedan · Dzire', text: 'Comfortable choice for airport and business trips.', alt: 'Blue Maruti Suzuki Dzire sedan', image: DZIRE },
  { title: 'MPV · Ertiga', text: 'Extra seating for families and small groups.', alt: 'Red Maruti Suzuki Ertiga MPV', image: ERTIGA },
  { title: 'Premium MPV · Innova Crysta', text: 'Spacious comfort for longer journeys.', alt: 'White Toyota Innova Crysta premium MPV', image: INNOVA },
  { title: 'Tempo Traveller', text: 'Group travel for family outings and teams.', alt: 'White Force Traveller passenger van', image: TEMPO },
]

export const whyUs = [
  { title: 'Professional approach', text: 'Courteous chauffeurs and clear communication.' },
  { title: 'Comfort-led travel', text: 'Indian vehicle categories to suit your journey and group.' },
  { title: 'Flexible journeys', text: 'Local, airport and outstation travel options.' },
  { title: 'Easy coordination', text: 'Share your requirements and discuss directly with us.' },
]

export const routes = [
  { city: 'Pune', text: 'Business and city breaks' },
  { city: 'Lonavala', text: 'Weekend getaways' },
  { city: 'Nashik', text: 'Leisure and business' },
  { city: 'Shirdi', text: 'Family and pilgrimage' },
  { city: 'Goa', text: 'Long-distance holidays' },
]

export const steps = [
  { title: 'Share your plan', text: 'Enter pickup, destination, date and vehicle preference.' },
  { title: 'Send inquiry', text: 'Review your details and send them through WhatsApp.' },
  { title: 'Confirm details', text: 'Discuss availability, vehicle and applicable fare.' },
  { title: 'Enjoy the ride', text: 'Travel after your booking is confirmed directly.' },
]

export const testimonials = [
  'A smooth, comfortable journey with thoughtful coordination from start to finish.',
  'A professional travel experience that makes a busy day feel easier.',
  'Plenty of room, a relaxed ride and simple booking conversation.',
]

export const faqs = [
  { q: 'Which areas do you serve?', a: 'We focus on Mumbai, Thane and Navi Mumbai. Outstation trips can be requested for destinations beyond the region.' },
  { q: 'How do I book a car?', a: 'Complete the inquiry form and send the details through WhatsApp. Our team will discuss and confirm your trip directly.' },
  { q: 'Are fares shown on the website?', a: 'No fixed fares are displayed. Pricing depends on route, vehicle, trip duration and inclusions. Request a quote.' },
  { q: 'Can I book airport transfers?', a: 'Yes. Enter your airport pickup or drop-off details in the inquiry form.' },
  { q: 'Can I request a round trip?', a: 'Yes. Select Round Trip and provide your return date and time.' },
  { q: 'Is my booking confirmed after submitting?', a: 'No. The form prepares a WhatsApp inquiry only. Your booking is confirmed only after direct confirmation from the team.' },
]
