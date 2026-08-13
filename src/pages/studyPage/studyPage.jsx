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
        <p className="lessonPage-text">Start a Lesson</p>
        <div className="selectionPage-Card">
          <div className="lessonPage-content" onClick={() => navigate('/studyPage/lesson')}>Lesson</div>
          <p>Current Lesson: {lessonOn ? lessonOn.lesson_id : 'None'}</p>
        </div>
        <p className="reviewPage-text">Start a review</p>
        <div className="selectionPage-Card">  
          <p>Last Review Done: {reviewOn ? reviewOn.review_id : 'None'}</p>
          <div className="reviewPage-content" onClick={() => navigate('/studyPage/review')}>Review</div>
        </div>
      </div>
    </div>
  )
}

export default Explore
