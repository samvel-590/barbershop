import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service, index }) {
  return <motion.article className="service-card" layout initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-15 }} transition={{ delay:index*.05 }}><span className="service-card__number">0{index+1}</span><div className="service-card__image"><img src={service.image} alt={`${service.name} grooming service`} loading="lazy" /></div><div><small>{service.category}</small><h3>{service.name}</h3><p>{service.description}</p></div><div className="service-card__meta"><span>{service.duration}</span><strong>${service.price}</strong><Link to={`/booking?service=${service.id}`} aria-label={`Book ${service.name}`}>Book <span aria-hidden="true">↗</span></Link></div></motion.article>
}
