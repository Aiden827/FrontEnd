import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './subpage.css'
import './Settings.css'

function EditEmail() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('user@email.com')

  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Email</h1>
      <div className="settings-section">
        <span className="settings-section-label">New Email</span>
        <input className="subpage-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email..." />
      </div>
      <button className="subpage-save-btn">Save</button>
    </div>
  )
}
export default EditEmail
