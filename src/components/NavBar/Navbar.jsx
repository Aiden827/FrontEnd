import { NavLink } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/studyPage', label: 'Study', icon: 'study' },
  { to: '/friends', label: 'Friends', icon: 'friends' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

function NavIcon({ type }) {
  const commonProps = {
    className: 'nav-icon-svg',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (type) {
    case 'home':
      return (
        <svg {...commonProps}>
          <path d="M4 10.5 12 4l8 6.5V18a2 2 0 0 1-2 2h-3.5v-7h-5v7H6a2 2 0 0 1-2-2v-7.5Z" />
          <path d="M9 20v-6h6v6" />
        </svg>
      )
    case 'study':
      return (
        <svg {...commonProps}>
          <path d="M4 7.5 12 4l8 3.5-8 3.5L4 7.5Z" />
          <path d="M7 9.5v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5" />
          <path d="M12 8v9" />
        </svg>
      )
    case 'friends':
      return (
        <svg {...commonProps}>
          <path d="M8.5 11.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M15.5 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          <path d="M4 18.5c.8-2.1 2.8-3.5 5.5-3.5s4.7 1.4 5.5 3.5" />
          <path d="M13 18.5c.7-1.4 2-2.5 3.8-2.5 1.6 0 3 .8 3.8 2.1" />
        </svg>
      )
    case 'settings':
      return (
        <svg {...commonProps}>
          <g transform="translate(1, 1.5)">
            <path d="M10.1 3.5a1 1 0 0 1 1.8 0l.4 1.1a7 7 0 0 1 1.5.7l1.1-.5a1 1 0 0 1 1.3 1.3l-.5 1.1c.3.5.5 1 .7 1.5l1.1.4a1 1 0 0 1 0 1.8l-1.1.4a7 7 0 0 1-.7 1.5l.5 1.1a1 1 0 0 1-1.3 1.3l-1.1-.5c-.5.3-1 .5-1.5.7l-.4 1.1a1 1 0 0 1-1.8 0l-.4-1.1a7 7 0 0 1-1.5-.7l-1.1.5a1 1 0 0 1-1.3-1.3l.5-1.1a7 7 0 0 1-.7-1.5l-1.1-.4a1 1 0 0 1 0-1.8l1.1-.4c.2-.5.4-1 .7-1.5l-.5-1.1a1 1 0 0 1 1.3-1.3l1.1.5c.5-.3 1-.5 1.5-.7l.4-1.1Z" />
          </g>
          <circle cx="12" cy="12" r="2.8" />
        </svg>
      )
    default:
      return null
  }
}

function Navbar() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {navItems.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          aria-label={label}
        >
          <span className="nav-icon">
            <NavIcon type={icon} />
          </span>
        </NavLink>
      ))}
    </nav>
  )
}

export default Navbar
