import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './subpage.css'
import './Settings.css'
import { recallUser, recallSettings, updateSettings } from '../../../api'

function Personalization({ showBackButton = true, title = 'Personalization' }) {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(true)
  const [streakReminder, setStreakReminder] = useState(true)
  const [sound, setSound] = useState(true)
  const [userData, setUserData] = useState({})

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const user = await recallUser()
        const settings = await recallSettings()
        setUserData(user[0] || {})
        setNotifications(settings.notifications ?? true)
        setStreakReminder(settings.streakreminder ?? true)
        setSound(settings.notifications ?? true)
      } catch (error) {
        console.error('Error fetching settings:', error)
      }
    }

    fetchSettings()
  }, [])

  return (
    <div className="subpage">
      {showBackButton && (
        <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      )}
      <h1 className="subpage-title">{title}</h1>

      <div className="settings-section">
        <span className="settings-section-label">Account</span>
        <div className="settings-group">
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/username')}>
            <span className="settings-row-label">Username</span>
            <span className="settings-row-value">{userData?.username}</span>
          </div>
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/email')}>
            <span className="settings-row-label">Email</span>
            <span className="settings-row-value">{userData?.email}</span>
          </div>
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/password')}>
            <span className="settings-row-label">Change Password</span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <span className="settings-section-label">Notifications</span>
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-row-label">Allow Notifications</span>
            <label className="settings-toggle">
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => {
                  const nextValue = !notifications
                  setNotifications(nextValue)
                  updateSettings({ notifications: nextValue })
                }}
              />
              <span className="settings-toggle-track" />
            </label>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Streak Reminder</span>
            <label className="settings-toggle">
              <input
                type="checkbox"
                checked={streakReminder}
                onChange={() => {
                  const nextValue = !streakReminder
                  setStreakReminder(nextValue)
                  updateSettings({ streakreminder: nextValue })
                }}
              />
              <span className="settings-toggle-track" />
            </label>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-group">
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/goals')}>
            <span className="settings-row-label">Daily Goals</span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-group">
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/progress')}>
            <span className="settings-row-label">Past Progress</span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <span className="settings-section-label">About</span>
        <div className="settings-group">
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/privacy')}>
            <span className="settings-row-label">Privacy Policy</span>
          </div>
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/terms')}>
            <span className="settings-row-label">Terms of Service</span>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Version</span>
            <span className="settings-row-value">1.0.0</span>
          </div>
        </div>
      </div>

      {!showBackButton && (
        <button className="settings-logout-btn" onClick={() => navigate('/signin')}>Log Out</button>
      )}
    </div>
  )
}

export default Personalization
