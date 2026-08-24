import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const links = [['/','Home'],['/services','Services'],['/barbers','Barbers'],['/about','About'],['/contact','Contact']]

  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 40); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll) }, [])
  useEffect(() => { setOpen(false) }, [location.pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const escape = (event) => event.key === 'Escape' && setOpen(false); window.addEventListener('keydown', escape); return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', escape) } }, [open])

  return <><header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}><Link className="brand" to="/" aria-label="NOIRÉ home">NOIRÉ<span>BARBERS</span></Link><nav aria-label="Primary navigation">{links.map(([to,label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav><Link className="book-link" to="/booking">Book now</Link><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(value => !value)}><span /><span /></button></header>
  <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ clipPath:'inset(0 0 100% 0)' }} animate={{ clipPath:'inset(0)' }} exit={{ clipPath:'inset(0 0 100% 0)' }} transition={{ duration:.55, ease:[.76,0,.24,1] }}><nav aria-label="Mobile navigation">{links.map(([to,label],index) => <motion.div key={to} initial={{ opacity:0,y:22 }} animate={{ opacity:1,y:0 }} transition={{ delay:.15 + index*.06 }}><NavLink to={to} end={to === '/'}><small>0{index+1}</small>{label}</NavLink></motion.div>)}<motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.55 }}><NavLink to="/booking"><small>06</small>Book now</NavLink></motion.div></nav><div className="mobile-menu__meta"><span>12 Abovyan Street, Yerevan</span><a href="tel:+37400000000">+374 00 000000</a></div></motion.div>}</AnimatePresence></>
}
