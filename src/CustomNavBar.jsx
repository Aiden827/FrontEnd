/**
 * CustomNavBar.jsx
 * Miscellaneous: Custom navigation bar component with cylinder shape and animated indicator.
 * Features 4 sections (Home, Study, Social, Settings) with a half-circle indicator for the active page.
 */
import './CustomNavBar.css'

const navPages = [
  { id: 'home', label: 'Home', icon: '🏠', page: 'home' },
  { id: 'study', label: 'Study', icon: '📚', page: 'study' },
  { id: 'social', label: 'Social', icon: '👥', page: 'social' },
  { id: 'settings', label: 'Settings', icon: '⚙️', page: 'settings' },
]

function CustomNavBar({ currentPage, onNavigate }) {
  // Calculate active index directly from currentPage prop
  const activeIndex = navPages.findIndex((item) => item.page === currentPage) ?? 0

  const handleNavClick = (index, item) => {
    if (onNavigate) {
      onNavigate(item.page)
    }
  }

  return (
    <nav className="custom-navbar">
      {/* Cylinder container */}
      <div className="navbar-container">
        {navPages.map((item, index) => (
          <button
            key={item.id}
            className={`navbar-button ${activeIndex === index ? 'active' : ''}`}
            onClick={() => handleNavClick(index, item)}
            aria-label={item.label}
            aria-current={activeIndex === index ? 'page' : undefined}
          >
            <span className="navbar-icon">{item.icon}</span>
            <span className="navbar-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export default CustomNavBar
