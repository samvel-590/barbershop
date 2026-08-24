import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  useEffect(() => { const timer = setTimeout(() => setVisible(false), 750); return () => clearTimeout(timer) }, [])
  return <AnimatePresence>{visible && <motion.div className="preloader" role="status" aria-label="Loading NOIRÉ BARBERS" exit={{ opacity:0 }} transition={{ duration:.45 }}><motion.div initial={{ opacity:0, letterSpacing:'.5em' }} animate={{ opacity:1, letterSpacing:'.16em' }}><strong>NOIRÉ</strong><span>BARBERS</span></motion.div><i><motion.b initial={{ scaleX:0 }} animate={{ scaleX:1 }} transition={{ duration:.65, ease:'easeInOut' }} /></i></motion.div>}</AnimatePresence>
}
