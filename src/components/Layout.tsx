import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const LINKS = [['/dashboard', 'Dashboard'], ['/message', 'Message'], ['/url', 'URL'], ['/image', 'Image'], ['/history', 'History'], ['/safety', 'Safety']]

export const Logo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2.5 4.5 5.5v6c0 4.6 3.1 8.3 7.5 10 4.4-1.7 7.5-5.4 7.5-10v-6L12 2.5Z" fill="#0d1529" stroke="#2f7bff" strokeWidth="1.6" />
    <rect x="9" y="10.5" width="6" height="5" rx="1" fill="#2f7bff" /><path d="M10 10.5V9a2 2 0 0 1 4 0v1.5" stroke="#2f7bff" strokeWidth="1.4" />
  </svg>
)

export default function Layout() {
  const { pathname } = useLocation()
    useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <header className="nav">
        <Link to="/" className="brand"><Logo />ScamShield <b>AI</b></Link>
        <nav>{LINKS.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>)}</nav>
      </header>
      <main className="wrap"><Outlet /></main>
      <footer className="foot">ScamShield AI v2 · college prototype · rule-based analysis, results are indicators not verdicts · data stays on your device</footer>
    </>
  )
}
