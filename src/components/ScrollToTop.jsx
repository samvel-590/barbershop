import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const location = useLocation(); const [visible, setVisible] = useState(false)
  useEffect(() => { window.scrollTo(0,0) }, [location.pathname])
  useEffect(() => { const onScroll=()=>setVisible(window.scrollY>650); window.addEventListener('scroll',onScroll,{passive:true}); return()=>window.removeEventListener('scroll',onScroll) },[])
  return <AnimatePresence>{visible && <motion.button className="to-top" type="button" aria-label="Back to top" initial={{ opacity:0,scale:.8 }} animate={{ opacity:1,scale:1 }} exit={{ opacity:0,scale:.8 }} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</motion.button>}</AnimatePresence>
}
