import { useLocation, useNavigate } from 'react-router-dom'
import './lessonEnd.css'

function LessonEnd() {
  const { state: lesson } = useLocation()
  const navigate = useNavigate()

  const isReview = lesson?.mode === 'review'

  // Review mode has a real overallAccuracy; lesson mode's backend route
  // only ever returns rankedTopics (topic names, no numbers) — see note below.
  const accuracyDisplay = isReview && lesson?.overallAccuracy != null
    ? `${Math.round(lesson.overallAccuracy * 100)}%`
    : '--%'

  const timeDisplay = lesson?.timeSpentSeconds != null
    ? `${Math.round(lesson.timeSpentSeconds / 60)} min`
    : '-- min'

  let bestTopicsDisplay = '--'
  let reviewTopicsDisplay = '--'

  if (isReview) {
    bestTopicsDisplay = lesson?.bestTopic ?? '--'
    reviewTopicsDisplay = lesson?.worstTopic ?? '--'
  } else if (lesson?.rankedTopics?.length) {
    bestTopicsDisplay = lesson.rankedTopics.slice(0, 2).join(', ')
    reviewTopicsDisplay = lesson.rankedTopics.slice(-2).join(', ')
  }

  return (
    <div className="lessonEnd-page">
      <div className="lessonEnd-card">
        <button
          className="selection-back lessonEnd-back"
          onClick={() => navigate(isReview ? '/studyPage/review' : '/studyPage/lesson')}
        >x</button>
        <span className="lessonEnd-check">✓</span>
        <h1 className="lessonEnd-title">{isReview ? 'Review Complete!' : 'Lesson Complete!'}</h1>
      </div>

      <div className="lessonEnd-stats-card">
        <p className="lessonEnd-subtitle">{lesson?.lessonId ?? lesson?.id}</p>

        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Accuracy</span>
          <span className="lessonEnd-stat-value">{accuracyDisplay}</span>
        </div>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Time Spent</span>
          <span className="lessonEnd-stat-value">{timeDisplay}</span>
        </div>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Best topics: </span>
          <span className="lessonEnd-stat-value">{bestTopicsDisplay}</span>
        </div>
        <div className="lessonEnd-stat">
          <span className="lessonEnd-stat-label">Topics to review: </span>
          <span className="lessonEnd-stat-value">{reviewTopicsDisplay}</span>
        </div>

        <button className="lessonEnd-complete-btn" onClick={() => navigate('/studyPage')}>
          Complete!
        </button>
      </div>
    </div>
  )
}

export default LessonEnd