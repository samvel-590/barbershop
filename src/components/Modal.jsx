import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ onClose, title, children }) {
  const panel = useRef(null)
  useEffect(() => { const escape=e=>e.key==='Escape'&&onClose(); const previous=document.activeElement; document.body.style.overflow='hidden'; window.addEventListener('keydown',escape); panel.current?.focus(); return()=>{document.body.style.overflow='';window.removeEventListener('keydown',escape);previous?.focus?.()} },[onClose])
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}><motion.section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex="-1" ref={panel} initial={{opacity:0,y:30,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.98}}><button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog"><X /></button><p className="eyebrow">APPOINTMENT RECEIVED</p><h2 id="modal-title">{title}</h2>{children}</motion.section></motion.div>
}
