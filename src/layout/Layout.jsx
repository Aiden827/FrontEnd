import { Outlet } from 'react-router-dom'
import Navbar from '../components/NavBar/Navbar'
import './Layout.css'

function Layout() {
  return (
    <div className="app-shell">
      <main className="page-content">
        <Outlet />
      </main>
      <Navbar />
    </div>
  )
}

export default Layout
