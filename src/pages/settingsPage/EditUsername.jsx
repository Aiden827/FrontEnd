import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './subpage.css'
import './Settings.css'

function EditUsername() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('User')

  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Username</h1>
      <div className="settings-section">
        <span className="settings-section-label">New Username</span>
        <input className="subpage-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username..." />
      </div>
      <button className="subpage-save-btn">Save</button>
    </div>
  )
}
export default EditUsername
