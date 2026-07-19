import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './Settings.css'
import { recallUser, recallSettings, updateSettings } from '../../../api';


function Settings() {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(true)
  const [streakReminder, setStreakReminder] = useState(true)
  const [userData, setUserData ] = useState({ })
  const isInitialRef = useRef(true)

  useEffect(() => { const loadData = async () => {

    try {    
      const uData = await recallUser();
      const sData = await recallSettings();
      setNotifications(sData.notifications ?? true)
      setStreakReminder(sData.streakreminder ?? true)
      setUserData(uData[0])
    } catch(err) {
      console.error('could not load data', err)
    }
  }
  loadData();
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isInitialRef.current === true ) {
        isInitialRef.current = false;
      } else {
        updateSettings({
          notifications, streakReminder
        });
      }
      }, 500);
  
    return () => clearTimeout(timer);
  }, [notifications, streakReminder]);

  return (
    <div className="settings-page">
      <h1 className="settings-title">Settings</h1>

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
        <div className="settings-group">
          <div className="settings-row settings-row--chevron" onClick={() => navigate('/settings/personalization')}>
            <span className="settings-row-label">Personalization</span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <span className="settings-section-label">Notifications</span>
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-row-label">Allow Notifications</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={notifications} onChange={() => setNotifications(v => !v) } />
              <span className="settings-toggle-track" />
            </label>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Streak Reminder</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={streakReminder} onChange={() => setStreakReminder(v => !v)} />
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

      <button className="settings-logout-btn" onClick={() => navigate('/signin')}>Log Out</button>
    </div>
  )
}

export default Settings
