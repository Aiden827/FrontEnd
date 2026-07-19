import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './subpage.css'
import './Settings.css'
import { recallSettings, updateSettings } from '../../../api'

function Personalization() {
  const navigate = useNavigate()
  const [darkMode, setDarkMode] = useState(true)
  const [sound, setSound] = useState(true)

  useEffect(() => { const fetchSettings = async() => {
    try {
      const settings = await recallSettings();
      setDarkMode(settings.darkMode)
      setSound(settings.notifications)
    } catch (error) {
      console.error('Error fetching settings:', error)
    }
  }
  fetchSettings()
}, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      updateSettings({
        darkMode: darkMode, notifications: sound
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [darkMode, sound]);

  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Personalization</h1>
      <div className="settings-section">
        <span className="settings-section-label">Display</span>
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-row-label">Dark Mode</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(v => !v)} />
              <span className="settings-toggle-track" />
            </label>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Sound Effects</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={sound} onChange={() => setSound(v => !v)} />
              <span className="settings-toggle-track" />
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Personalization
