import { useNavigate } from 'react-router-dom'
import './Settings.css'
import './PastProgress.css'

const PAST_LESSONS = [
  { id: 'Lesson 4.1', topic: 'Intro to Quadratics', done: true },
  { id: 'Lesson 4.2', topic: 'Factoring Quadratics', done: true },
  { id: 'Lesson 4.3', topic: 'The Quadratic Formula', done: false },
]

const ACHIEVEMENTS = [
  { label: '7-Day Streak', earned: true },
  { label: 'First Lesson Done', earned: true },
  { label: '10 Questions Correct', earned: true },
  { label: '30-Day Streak', earned: false },
]

function PastProgress() {
  const navigate = useNavigate()

  return (
    <div className="pp-page">
      <button className="selection-back pp-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="pp-title">Past Progress</h1>

      <div className="settings-section">
        <span className="settings-section-label">Lessons</span>
        <div className="settings-group">
          {PAST_LESSONS.map((lesson) => (
            <div key={lesson.id} className="settings-row">
              <div className="progress-row-text">
                <span className="settings-row-label">{lesson.id}</span>
                <span className="settings-row-subtext">{lesson.topic}</span>
              </div>
              <span className={`progress-badge${lesson.done ? ' progress-badge--done' : ' progress-badge--pending'}`}>
                {lesson.done ? 'Done' : 'In Progress'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <span className="settings-section-label">Achievements</span>
        <div className="settings-group">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.label} className="settings-row">
              <span className="settings-row-label">{a.label}</span>
              <span className={`progress-badge${a.earned ? ' progress-badge--done' : ' progress-badge--locked'}`}>
                {a.earned ? '✓' : '🔒'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PastProgress
