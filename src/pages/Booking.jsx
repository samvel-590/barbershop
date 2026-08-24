import BookingForm from '../components/BookingForm'

export default function Booking() {
  return <main><section className="page-hero page-hero--booking"><div><p className="eyebrow">RESERVE YOUR CHAIR</p><h1>Your ritual,<br /><em>on your time.</em></h1><p>Choose your specialist, service and preferred time. We’ll take care of everything from there.</p></div></section><section className="booking-page section-light"><div className="booking-page__intro"><p className="eyebrow">APPOINTMENT DETAILS</p><h2>Tell us what<br />works for you.</h2><p>Appointments are held for 10 minutes. For changes, call us at least two hours before your scheduled time.</p><div><span>01</span><p><strong>Choose</strong>Your service and barber</p></div><div><span>02</span><p><strong>Select</strong>A date and time</p></div><div><span>03</span><p><strong>Arrive</strong>We’ll handle the rest</p></div></div><BookingForm /></section></main>
}
