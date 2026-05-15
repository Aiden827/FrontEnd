import { useLocation, useNavigate } from 'react-router-dom'
import './friendProfile.css'

function FriendProfile() {
  const { state: friend } = useLocation()
  const navigate = useNavigate()

  return (
    <div className="friend-profile-page">
      <div className="friend-profile-card">
        <button className="fp-back" onClick={() => navigate('/friends')}>x</button>
        <div className="fp-avatar">{friend.name[0]}</div>
        <h2 className="fp-name">{friend.name}</h2>
        <div className="fp-stat">
          <span className="fp-stat-label">Streak</span>
          <span className="fp-stat-value">{friend.streak} days</span>
        </div>
        <div className="fp-stat">
          <span className="fp-stat-label">Questions Done</span>
          <span className="fp-stat-value">{friend.solved}</span>
        </div>
        <div className="fp-stat">
          <span className="fp-stat-label">Currently On</span>
          <span className="fp-stat-value">{friend.lesson}</span>
        </div>
        <div className="fp-btn-row">
          <button className="add-friend-btn">Add Friend</button>
          <button className="share-fp-btn">Share Profile</button>
        </div>
      </div>
    </div>
  )
}

export default FriendProfile
