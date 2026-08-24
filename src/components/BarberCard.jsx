import { Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BarberCard({ barber, index }) {
  return <article className="barber-card"><div className="barber-card__image"><img src={barber.image} alt={`${barber.name}, ${barber.position}`} loading="lazy" /><div className="barber-card__overlay"><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label={`${barber.name} on Instagram`}><Instagram size={17} /></a><span>0{index+1}</span></div></div><div className="barber-card__copy"><small>{barber.position}</small><h3>{barber.name}</h3><p>{barber.experience}</p><p>{barber.specialization}</p><Link to={`/booking?barber=${barber.id}`}>Book with {barber.firstName}<span aria-hidden="true">↗</span></Link></div></article>
}
