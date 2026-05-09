import { useState } from 'react'
import './SocialPage.css'

function SocialPage({ onProfileOpen }) {
  const [activeQrModal, setActiveQrModal] = useState(null)
  const leaderboard = [
    { rank: 4, name: 'Steve', streak: '153 days' },
    { rank: 5, name: 'Bob', streak: '151 days' },
    { rank: 82, name: 'You', streak: '15 days' },
  ]
  const friends = ['User', 'User', 'User']

  return (
    <section className="social-page">
      <div className="social-shell">
        <header className="social-header">
          <p className="social-label">Socials</p>
          <h1>Leaderboard</h1>
          <p className="social-subtitle">Leaderboard:</p>
        </header>

        <div className="leaderboard-card">
          <div className="leaderboard-stats">
            <div className="stat-pill">
              <span className="stat-value">Qs Done</span>
            </div>
            <div className="stat-pill">
              <span className="stat-value">Streaks</span>
            </div>
          </div>

          <div className="leaderboard-podium">
            <div className="podium-item first">
              <div className="podium-circle">3</div>
              <p className="podium-name">Bob2</p>
              <p className="podium-meta">Streak: 198 days</p>
            </div>
            <div className="podium-item second">
              <div className="podium-circle">1</div>
              <p className="podium-name highlight">[username]</p>
              <p className="podium-meta">Streak: 422 days</p>
            </div>
            <div className="podium-item third">
              <div className="podium-circle">2</div>
              <p className="podium-name">[username]</p>
              <p className="podium-meta">Streak: 414 days</p>
            </div>
          </div>
        </div>

        <div className="leaderboard-list">
          {leaderboard.map((player) => (
            <div key={player.rank} className="leaderboard-row">
              <span className="leaderboard-rank">#{player.rank}</span>
              <div className="leaderboard-row-info">
                <span className="leaderboard-player">{player.name} | Streak: {player.streak}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="friends-card">
          <div className="friends-actions">
            <button className="action-button" onClick={() => setActiveQrModal('scan')}>Scan QR</button>
            <button className="action-button secondary" onClick={() => setActiveQrModal('my')}>My QR</button>
          </div>

          <div className="friends-list-shell">
            <p className="friends-list-title">Friends List</p>
            <div className="friend-search">
              <input type="search" placeholder="search friend" />
            </div>
            <div className="friend-list">
              {friends.map((friend, index) => (
                <div
                  key={`${friend}-${index}`}
                  className="friend-row"
                  role="button"
                  tabIndex={0}
                  onClick={() => onProfileOpen(friend)}
                  onKeyDown={(event) => event.key === 'Enter' && onProfileOpen(friend)}
                >
                  <div className="friend-avatar">U</div>
                  <span className="friend-name">{friend}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeQrModal && (
        <div className="qr-modal-overlay" onClick={() => setActiveQrModal(null)}>
            <div className="qr-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                className="qr-close"
                onClick={() => setActiveQrModal(null)}
                aria-label="Close QR popup"
              >
                ×
              </button>
              <div className="qr-modal-header">
                <h2>{activeQrModal === 'scan' ? 'Scan QR' : 'My QR'}</h2>
                <p>
                  {activeQrModal === 'scan'
                    ? "scan a friend's QR code to add them as a friend"
                    : 'show this QR code so friends can add you'}
                </p>
              </div>
              <div className="qr-scan-frame">
                {activeQrModal === 'scan' ? (
                  <div className="qr-scan-placeholder" />
                ) : (
                  <div className="qr-code-generator">
                    <div className="qr-code-placeholder" />
                    <p className="qr-code-label">My QR</p>
                  </div>
                )}
              </div>
            </div>
          </div>
      )}
    </section>
  )
}

export default SocialPage
