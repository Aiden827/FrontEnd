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
      {navItems.map(({ to, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <div>
            <span className="nav-icon">{icon}</span>
          </div>
        </NavLink>
      ))}
    </nav>
  )
}

export default Navbar
