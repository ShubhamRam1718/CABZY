import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import BookingForm from './components/BookingForm.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Fleet from './components/Fleet.jsx'
import WhyUs from './components/WhyUs.jsx'
import Routes from './components/Routes.jsx'
import Steps from './components/Steps.jsx'
import Testimonials from './components/Testimonials.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import './components/Sections.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BookingForm />
        <About />
        <Services />
        <Fleet />
        <WhyUs />
        <Routes />
        <Steps />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
