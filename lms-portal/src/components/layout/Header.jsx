import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Offcanvas } from 'react-bootstrap'
import { useAuth, DASHBOARD_ROUTES } from '../../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/registration', label: 'Registration' },
  { to: '/external-data', label: 'External Data' },
  { to: '/activity', label: 'Activity' },
  { to: '/faq', label: 'FAQ' },
  { to: '/subscription', label: 'Subscription' },
  { to: '/contact', label: 'Contact' },
  { to: '/sign-in', label: 'Sign In' },
]

export default function Header() {
  const [show, setShow] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()

  const visibleNavLinks = navLinks.filter((link) => link.to !== '/sign-in')

  const dashboardPath = user?.role ? DASHBOARD_ROUTES[user.role] : null

  const handleLogout = () => {
    logout()
    setShow(false)
  }

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-6 sm:px-6">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-black/60 px-4 py-3 shadow-2xl backdrop-blur-xl sm:px-6">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="h-5 w-5 rotate-45 rounded-sm bg-accent" />
          <span className="font-display text-lg font-bold tracking-tight text-white">AI Skills 4 You</span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {visibleNavLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link-forest ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          {isAuthenticated && dashboardPath && (
            <NavLink to={dashboardPath} className="nav-link-forest">
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="btn-forest btn-forest-secondary px-4 py-2 text-xs"
            >
              Logout
            </button>
          ) : (
            <Link to="/sign-in" className="btn-forest btn-forest-primary px-4 py-2 text-xs no-underline">
              Sign In
            </Link>
          )}
          <button
            type="button"
            onClick={() => setShow(true)}
            className="rounded-full border border-white/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 lg:hidden"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </nav>

      <Offcanvas show={show} onHide={() => setShow(false)} placement="end" className="bg-black text-white">
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title className="font-display font-bold text-white">Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <nav className="flex flex-col gap-4">
            {visibleNavLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setShow(false)}
                className={({ isActive }) => `nav-link-forest text-base ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated && dashboardPath && (
              <NavLink
                to={dashboardPath}
                onClick={() => setShow(false)}
                className="nav-link-forest text-base"
              >
                Dashboard
              </NavLink>
            )}
            {isAuthenticated && (
              <button type="button" onClick={handleLogout} className="btn-forest btn-forest-secondary w-full">
                Logout
              </button>
            )}
          </nav>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  )
}
