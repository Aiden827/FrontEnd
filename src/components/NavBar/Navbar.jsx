import { NavLink } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/studyPage', label: 'Study', icon: 'study' },
  { to: '/friends', label: 'Friends', icon: 'friends' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

function NavIcon({ type }) {

  switch (type) {
    case 'home':
      return (
        <p className="nav-icon-text">Home</p>

      )
    case 'study':
      return (
        <p className="nav-icon-text">Study</p>
      )
    case 'friends':
      return (
        <p className="nav-icon-text">Friends</p>
      )
    case 'settings':
      return (
        <p className="nav-icon-text">Settings</p>
      )
    default:
      return null
  }
}

function Navbar() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <div className="nav-left-section">
        <div className="nav-logo">
          <span className="logo-text">MARGINAL</span>
        </div>
      </div>
      <div className="nav-right-section">
        <div className="nav-items-container">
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
        </div>
      </div>
    </nav>
  )
}

export default Navbar
