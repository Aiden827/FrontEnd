import { useLocation, useNavigate } from 'react-router-dom'
import './pastLessonGuide.css'

function PastLessonGuide() {
  const { state: lesson } = useLocation()
  const navigate = useNavigate()

  return (
    <div className="plg-page">
      <button className="selection-back plg-back" onClick={() => navigate('/studyPage')}>x</button>
      <span className="plg-id">Lesson {lesson.id}</span>
      <h1 className="plg-title">{lesson.topic}</h1>
      <div className="plg-card">
        <span className="plg-card-label">Summary</span>
        <p className="plg-card-body">
          Notes and key concepts for {lesson.topic} will appear here.
        </p>
      </div>
    </div>
  )
}

export default PastLessonGuide
