import { useState } from 'react'
import './SettingsPage.css'

const settingsOptions = [
  { id: 1, label: 'Account Info' },
  { id: 2, label: 'Personalization' },
  { id: 3, label: 'Visibility Settings' },
  { id: 4, label: 'Notification Preferences' },
  { id: 5, label: 'Security' },
]

function SettingsPage() {
  const [showDetailPage, setShowDetailPage] = useState(false)

  if (showDetailPage) {
    return (
      <section className="settings-page settings-detail-page">
        <div className="settings-shell">
          <div className="settings-card settings-detail-card">
            <header className="settings-detail-header">
              <h1>Settings</h1>
              <button
                type="button"
                className="settings-close"
                onClick={() => setShowDetailPage(false)}
                aria-label="Back to profile"
              >
                ×
              </button>
            </header>

            <div className="settings-detail-list">
              {settingsOptions.map((option) => (
                <button key={option.id} type="button" className="settings-option-button">
                  <span>{option.label}</span>
                  <span className="settings-option-arrow">›</span>
                </button>
              ))}
            </div>

            <button type="button" className="secondary-button hide-on-detail">
              Sign Out
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="settings-page">
      <div className="settings-shell">
        <div className="settings-card">
          <h1>Profile</h1>
          <div className="avatar-ring">
            <div className="avatar-circle" />
          </div>
          <p className="profile-name">User111</p>

          <div className="settings-buttons">
            <button className="primary-button" onClick={() => setShowDetailPage(true)}>
              settings
            </button>
            <button className="primary-button">Past Progress</button>
          </div>

          <button className="secondary-button">Sign Out</button>
        </div>
      </div>
    </section>
  )
}

export default SettingsPage
