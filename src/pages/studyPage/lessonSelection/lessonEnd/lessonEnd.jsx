import { useLocation, useNavigate } from 'react-router-dom'
import './lessonEnd.css'

function LessonEnd() {
  const { state: lesson } = useLocation()
  const navigate = useNavigate()

  return (
    <div className="lessonEnd-page">
      <div className="lessonEnd-card">
        <button className="selection-back lessonEnd-back" onClick={() => navigate('/studyPage/lesson')}>x</button>
        <span className="lessonEnd-check">✓</span>
        <h1 className="lessonEnd-title">Lesson Complete!</h1>
      </div>

      <div className="lessonEnd-stats-card">
        <p className="lessonEnd-subtitle">{lesson?.lessonId ?? lesson?.id} — {lesson?.topic}</p>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Accuracy</span>
          <span className="lessonEnd-stat-value">--%</span>
        </div>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Time Spent</span>
          <span className="lessonEnd-stat-value">-- min</span>
        </div>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Best topics: </span>
          <span className="lessonEnd-stat-value">--</span>
        </div>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Topics to review: </span>
          <span className="lessonEnd-stat-value">--</span>
        </div>
        <button className="lessonEnd-complete-btn" onClick={() => navigate('/studyPage')}>Complete!</button>
      </div>

    </div>
  )
}

export default LessonEnd
