import { Link } from 'react-router-dom'

export default function Button({ to, children, variant = 'gold', type = 'button', disabled = false, onClick, className = '' }) {
  const content = <>{children}<span aria-hidden="true">↗</span></>
  if (to) return <Link className={`button button--${variant} ${className}`} to={to}>{content}</Link>
  return <button className={`button button--${variant} ${className}`} type={type} disabled={disabled} onClick={onClick}>{content}</button>
}
