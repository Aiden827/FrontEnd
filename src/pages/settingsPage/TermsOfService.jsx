import { useNavigate } from 'react-router-dom'
import './subpage.css'

function TermsOfService() {
  const navigate = useNavigate()
  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Terms of Service</h1>
      <div className="subpage-body">
        <p>By using this app you agree to use it for personal educational purposes only. You may not reproduce, distribute, or reverse-engineer any part of the app.</p>
        <br />
        <p>We reserve the right to update these terms at any time. Continued use of the app constitutes acceptance of any changes.</p>
      </div>
    </div>
  )
}
export default TermsOfService
