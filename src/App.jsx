import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const Services = lazy(() => import('./pages/Services'))
const Barbers = lazy(() => import('./pages/Barbers'))
const Booking = lazy(() => import('./pages/Booking'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))

export default function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const [cursor, setCursor] = useState({ x: -100, y: -100 })

  
  useEffect(() => {
    const move = (event) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return <><Preloader /><Navbar /><ScrollToTop />
    <motion.div className="custom-cursor" aria-hidden="true" animate={{ x: cursor.x - 5, y: cursor.y - 5 }} transition={{ type: 'spring', stiffness: 700, damping: 45, mass: .15 }} />
    <Suspense fallback={<div className="route-loader" aria-label="Loading page" />}>
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: .35 }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} /><Route path="/services" element={<Services />} /><Route path="/barbers" element={<Barbers />} /><Route path="/booking" element={<Booking />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Home />} />
          </Routes><Footer />
        </motion.div>
      </AnimatePresence>
    </Suspense>
  </>
}
