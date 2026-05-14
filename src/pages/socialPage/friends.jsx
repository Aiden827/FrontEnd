import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './friends.css'
import './popup.css'

function Profile() {
  const [tab, setTab] = useState('Streak')
  const [popup, setPopup] = useState(null)
  const navigate = useNavigate()

  const users = [
    { rank: 1, name: 'User1', streak: 15,  solved: 42 },
    { rank: 2, name: 'User2', streak: 12,  solved: 38 },
    { rank: 3, name: 'User3', streak: 10,  solved: 31 },
    { rank: 4, name: 'User4', streak: null, solved: null },
    { rank: 5, name: 'User5', streak: null, solved: null },
  ]

  const friends = [
    { name: 'Friend1', streak: 8,  solved: 24, lesson: 'Lesson 3.1' },
    { name: 'Friend2', streak: 5,  solved: 17, lesson: 'Lesson 2.4' },
    { name: 'Friend3', streak: 21, solved: 60, lesson: 'Lesson 5.2' },
    { name: 'Friend4', streak: 1,  solved: 3,  lesson: 'Lesson 1.1' },
  ]

  const getStat = (user) => {
    if (tab === 'Streak') return user.streak ?? '___'
    return user.solved ?? '___'
  }

  return (
    <>
      <div className="friends-page">
        <h1 className="friends-page-header">Social</h1>

        <div className="leaderboard-card">
          <div className="leaderboard-switch">
            <button
              className={`switch-option${tab === 'Streak' ? ' switch-option--active' : ''}`}
              onClick={() => setTab('Streak')}
            >
              Streak
            </button>
            <button
              className={`switch-option${tab === 'Questions Correct' ? ' switch-option--active' : ''}`}
              onClick={() => setTab('Questions Correct')}
            >
              Questions Solved
            </button>
          </div>

          <div className="podium">
            <div className="rank second-rank">
              <span className="rank-number">2</span>
              <p className="rank-username">{users[1].name}</p>
            </div>
            <div className="rank first-rank">
              <span className="rank-number">1</span>
              <p className="rank-username">{users[0].name}</p>
            </div>
            <div className="rank third-rank">
              <span className="rank-number">3</span>
              <p className="rank-username">{users[2].name}</p>
            </div>
          </div>
        </div>

        <div className="rank fourth-rank">
          <span className="row-name"> 4 | {users[3].name}: {getStat(users[3])}</span>
        </div>
        <div className="rank fifth-rank">
          <span className="row-name"> 5 | {users[4].name}: {getStat(users[4])}</span>
        </div>

        <div className="friends-list">
          <div className="friends-list-header">Friends</div>
          <div className="friend-search-container">
            <button className="add-friend" onClick={() => setPopup('addFriend')}>Add friend</button>
            <button className="add-QR" onClick={() => setPopup('myQR')}>My QR</button>
            <input className="friend-search-bar" type="text" placeholder="Search friends..." />
          </div>
          {friends.map((friend, i) => (
            <div
              key={i}
              className="friend-row"
              onClick={() => navigate(`/friends/${friend.name}`, { state: friend })}
            >
              {friend.name}
            </div>
          ))}
        </div>
      </div>

      {popup && (
        <div className="popup-overlay" onClick={() => setPopup(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setPopup(null)}>✕</button>

            {popup === 'addFriend' && (
              <>
                <h2 className="popup-title">Add a Friend</h2>
                <input className="popup-input" type="text" placeholder="Enter username..." />
                <button className="popup-action-btn">Send Request</button>
                <div className="scanning-box">Scan Friend QR</div>
              </>
            )}

            {popup === 'myQR' && (
              <>
                <h2 className="popup-title">My QR Code</h2>
                <div className="qr-placeholder">QR</div>
                <p className="popup-subtitle">Scan to add me as a friend</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Profile
