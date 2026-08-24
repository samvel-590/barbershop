import BarberCard from '../components/BarberCard'
import Button from '../components/Button'
import { barbers } from '../data/barbers'

export default function Barbers() {
  return <main><section className="page-hero page-hero--barbers"><div><p className="eyebrow">THE COLLECTIVE</p><h1>Masters of<br /><em>the craft.</em></h1><p>Experienced hands, individual perspectives, and a shared commitment to getting every detail right.</p></div></section><section className="barbers-page section-light"><div className="barber-grid">{barbers.map((barber,index)=><BarberCard key={barber.id} barber={barber} index={index}/>)}</div></section><section className="quote-section"><blockquote>“The best style is the one that feels entirely your own.”</blockquote><span>— THE NOIRÉ PHILOSOPHY</span><Button to="/booking">Choose your barber</Button></section></main>
}
