import './FriendProfilePage.css'

function FriendProfilePage({ friendName = 'User', onClose }) {
  return (
    <section className="friend-profile-page">
      <div className="profile-card">
        <button className="profile-close" onClick={onClose} aria-label="Close profile page">
          ×
        </button>
        <h1>Profile</h1>
        <div className="profile-avatar" />
        <p className="profile-name">{friendName}</p>
        <div className="profile-stats">
          <div className="profile-stat">Streak: 153 days</div>
          <div className="profile-stat">Time today: 2 minutes</div>
          <div className="profile-stat">Lesson Number: __</div>
        </div>
        <div className="profile-actions">
          <button className="profile-action">Add friend</button>
          <button className="profile-action secondary">Share Profile</button>
        </div>
      </div>
    </section>
  )
}

export default FriendProfilePage
