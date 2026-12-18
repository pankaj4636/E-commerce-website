import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { BookingProvider } from './lib/booking'
import { Header } from './components/Header'
import { BookingDialog } from './components/BookingDialog'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { Categories } from './sections/Categories'
import { HowItWorks } from './sections/HowItWorks'
import { CtaBand } from './sections/CtaBand'
import { Bridal } from './sections/Bridal'
import { Gallery } from './sections/Gallery'
import { Testimonials } from './sections/Testimonials'
import { Visit } from './sections/Visit'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-plum focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Categories />
          <Services />
          <HowItWorks />
          <Bridal />
          <About />
          <Gallery />
          <Testimonials />
          <CtaBand />
          <Visit />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <BookingDialog />
      </BookingProvider>
    </MotionConfig>
    </LazyMotion>
  )
}
