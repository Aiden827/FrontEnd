import { NavLink } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/studyPage', label: 'Study', icon: '🔍' },
  { to: '/friends', label: 'Friends', icon: '👥' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

function Navbar() {
  return (
    <nav className="bottom-nav">
      {navItems.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <span className="nav-icon">{icon}</span>
          <span className="nav-label">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default Navbar
