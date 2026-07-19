import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './subpage.css'
import './Settings.css'
import { recallVisible, updateVisible } from '../../../api';

function Visibility() {
  const navigate = useNavigate()
  const [streakPublic, setStreakPublic] = useState(true)
  const [lessonPublic, setLessonPublic] = useState(true)
  const [minutesPublic, setMinutesPublic] = useState(true);
  const [qsdonePublic, setQsDonePublic] = useState(true);

  useEffect(() => {const loadIn = async () => {
    try {
      const data = await recallVisible();
      setStreakPublic(data[0].showstreak);
      setLessonPublic(data[0].showlesson)
      setMinutesPublic(data[0].showmintdy);
      setQsDonePublic(data[0].showqsdone);
    } catch {
      console.error('Could not be called')
    }
  };
  loadIn();
}, []);

  const handleToggle = async (field, newVal) => {
    try {
      await updateVisible({
        showStreak: streakPublic,
        showLesson: lessonPublic,
        showQsDone: qsdonePublic,
        showMinTdy: minutesPublic,
        [field]: newVal
      });
    } catch(err) {
      console.error(err);
    }
  }

  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Visibility</h1>
      <div className="settings-section">
        <span className="settings-section-label">Who Can See</span>
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-row-label">Streak</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={streakPublic} onChange={() => { setStreakPublic(v => !v); handleToggle('showStreak', !streakPublic); }} />
              <span className="settings-toggle-track" />
            </label>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Lesson Progress</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={lessonPublic} onChange={() => { setLessonPublic(v => !v); handleToggle('showLesson', !lessonPublic); }} />
              <span className="settings-toggle-track" />
            </label>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Questions Done</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={qsdonePublic} onChange={() => { setQsDonePublic(v => !v); handleToggle('showQsDone', !qsdonePublic); }} />
              <span className="settings-toggle-track" />
            </label>
          </div>
          <div className="settings-row">
            <span className="settings-row-label">Minutes Today</span>
            <label className="settings-toggle">
              <input type="checkbox" checked={minutesPublic} onChange={() => { setMinutesPublic(v => !v); handleToggle('showMinTdy', !minutesPublic); }} />
              <span className="settings-toggle-track" />
            </label>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <span className="settings-section-label">Profile Preview</span>
        <div className="mini-profile-card">
          <div className="mini-fp-avatar">U</div>
          <h3 className="mini-fp-name">User</h3>
          {streakPublic && (
            <div className="mini-fp-stat">
              <span className="mini-fp-stat-label">Streak</span>
              <span className="mini-fp-stat-value">days</span>
            </div>
          )}
          {lessonPublic && (
            <div className="mini-fp-stat">
              <span className="mini-fp-stat-label">Currently On</span>
              <span className="mini-fp-stat-value">Lesson</span>
            </div>
          )}
          {qsdonePublic && (
            <div className="mini-fp-stat">
              <span className="mini-fp-stat-label">Questions Solved</span>
              <span className="mini-fp-stat-value"></span>
            </div>
          )}
          {minutesPublic && (
            <div className="mini-fp-stat">
              <span className="mini-fp-stat-label">Minutes Today</span>
              <span className="mini-fp-stat-value"></span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default Visibility
