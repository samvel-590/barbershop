import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const galleryItems = [
  { title:'The finishing touch', image:'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1400&q=84' },
  { title:'An exacting craft', image:'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1400&q=84' },
  { title:'Sculpted with purpose', image:'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?auto=format&fit=crop&w=1400&q=84' },
  { title:'Our Yerevan home', image:'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1400&q=84' },
  { title:'Tools of the trade', image:'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=1400&q=84' },
  { title:'Quiet confidence', image:'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1400&q=84' },
]

export default function Gallery() {
  const [active, setActive] = useState(null)
  const previous = useCallback(() => setActive(value => (value - 1 + galleryItems.length) % galleryItems.length), [])
  const next = useCallback(() => setActive(value => (value + 1) % galleryItems.length), [])
  useEffect(() => { if(active===null)return; const keys=e=>{if(e.key==='Escape')setActive(null);if(e.key==='ArrowLeft')previous();if(e.key==='ArrowRight')next()};document.body.style.overflow='hidden';window.addEventListener('keydown',keys);return()=>{document.body.style.overflow='';window.removeEventListener('keydown',keys)} },[active,next,previous])
  return <><div className="gallery">{galleryItems.map((item,index)=><button key={item.image} type="button" className={`gallery__item gallery__item--${index+1}`} onClick={()=>setActive(index)} aria-label={`Open image: ${item.title}`}><img src={item.image} alt={item.title} loading="lazy"/><span><small>0{index+1}</small>{item.title}</span></button>)}</div><AnimatePresence>{active!==null&&<motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&setActive(null)}><button className="lightbox__close icon-button" type="button" onClick={()=>setActive(null)} aria-label="Close lightbox"><X /></button><button className="lightbox__nav lightbox__nav--prev" type="button" onClick={previous} aria-label="Previous image"><ChevronLeft /></button><motion.figure key={active} initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} exit={{opacity:0}}><img src={galleryItems[active].image} alt={galleryItems[active].title}/><figcaption><span>0{active+1} / 0{galleryItems.length}</span>{galleryItems[active].title}</figcaption></motion.figure><button className="lightbox__nav lightbox__nav--next" type="button" onClick={next} aria-label="Next image"><ChevronRight /></button></motion.div>}</AnimatePresence></>
}
