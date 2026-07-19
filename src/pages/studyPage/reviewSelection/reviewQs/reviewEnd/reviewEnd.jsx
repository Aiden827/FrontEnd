import { useLocation, useNavigate } from 'react-router-dom'
import './reviewEnd.css'

function ReviewEnd() {
  const { state } = useLocation()
  const reviews = state?.reviews ?? []
  const navigate = useNavigate()

  return (
    <div className="reviewEnd-page">
      <div className="reviewEnd-card">
        <button className="selection-back reviewEnd-back" onClick={() => navigate('/studyPage/review')}>x</button>
        <span className="reviewEnd-check">✓</span>
        <h1 className="reviewEnd-title">Review Complete!</h1>
      </div>

      <div className="reviewEnd-stats-card">
        <p className="reviewEnd-subtitle">{reviews.map(r => r.topic).join(', ')}</p>
        <div className="reviewEnd-stat">
          <span className="reviewEnd-stat-label">Accuracy</span>
          <span className="reviewEnd-stat-value">--%</span>
        </div>
        <div className="reviewEnd-stat">
          <span className="reviewEnd-stat-label">Time Spent</span>
          <span className="reviewEnd-stat-value">-- min</span>
        </div>
        <div className="reviewEnd-stat">
          <span className="reviewEnd-stat-label">Best topics</span>
          <span className="reviewEnd-stat-value">--</span>
        </div>
        <div className="reviewEnd-stat">
          <span className="reviewEnd-stat-label">Topics to review</span>
          <span className="reviewEnd-stat-value">--</span>
        </div>
      </div>

    </div>
  )
}

export default ReviewEnd
