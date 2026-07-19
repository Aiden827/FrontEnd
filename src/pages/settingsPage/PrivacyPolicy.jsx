import { useNavigate } from 'react-router-dom'
import './subpage.css'

function PrivacyPolicy() {
  const navigate = useNavigate()
  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Privacy Policy</h1>
      <div className="subpage-body">
        <p>Your privacy matters. This app collects only the data necessary to provide your learning experience, including progress, streak, and account information. Data is never sold to third parties.</p>
        <br />
        <p>You may delete your account and all associated data at any time from the Account settings.</p>
      </div>
    </div>
  )
}
export default PrivacyPolicy
