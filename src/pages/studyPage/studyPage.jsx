import { useNavigate } from 'react-router-dom'
import './studyPage.css'
import { useLesson } from '../../context/LessonContext'

function Explore() {
  const { lessonOn, reviewOn } = useLesson()
  const navigate = useNavigate()

  return (
    <div>
      <h1 className="studyPage-title">So, What's Next?</h1>
      <div className="studyPage">

        <div className="lessonPage-Card" onClick={() => navigate('/studyPage/lesson')}>
          <h2 className="lessonPage-title">Lesson</h2>
          <div className="lessonPage-content">Recommended: {lessonOn}</div>
        </div>

        <div className="reviewPage-Card" onClick={() => navigate('/studyPage/review')}>
          <h2 className="reviewPage-title">Review</h2>
          <div className="reviewPage-content">Recommended: {reviewOn}</div>
        </div>

      </div>
    </div>
  )
}

export default Explore
