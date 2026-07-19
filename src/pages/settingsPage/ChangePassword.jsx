import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './subpage.css'
import './Settings.css'

function ChangePassword() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')

  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Change Password</h1>
      <div className="settings-section">
        <span className="settings-section-label">Current Password</span>
        <input className="subpage-input" type="password" value={current} onChange={e => setCurrent(e.target.value)} placeholder="Current password..." />
      </div>
      <div className="settings-section">
        <span className="settings-section-label">New Password</span>
        <input className="subpage-input" type="password" value={next} onChange={e => setNext(e.target.value)} placeholder="New password..." />
      </div>
      <div className="settings-section">
        <span className="settings-section-label">Confirm New Password</span>
        <input className="subpage-input" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirm password..." />
      </div>
      <button className="subpage-save-btn">Save</button>
    </div>
  )
}
export default ChangePassword
