import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ServiceCard from '../components/ServiceCard'
import Button from '../components/Button'
import { services, serviceCategories } from '../data/services'

export default function Services() {
  const [category,setCategory]=useState('All'); const filtered=category==='All'?services:services.filter(x=>x.category===category)
  return <main><section className="page-hero page-hero--services"><div><p className="eyebrow">THE MENU</p><h1>Services with<br /><em>intention.</em></h1><p>Nothing rushed. Nothing standard. Every service begins with a conversation and ends with a look made for you.</p></div></section><section className="services-page section-light"><div className="filter" role="group" aria-label="Filter services">{serviceCategories.map(item=><button key={item} type="button" className={category===item?'active':''} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div><div className="service-list service-list--light"><AnimatePresence mode="popLayout">{filtered.map((service,index)=><ServiceCard key={service.id} service={service} index={index}/>)}</AnimatePresence></div></section><section className="service-banner"><div><p className="eyebrow">NOT SURE WHAT TO CHOOSE?</p><h2>Let us guide you.</h2><p>Book any service and begin with a complimentary consultation at the chair.</p></div><Button to="/booking">Book a consultation</Button></section></main>
}
