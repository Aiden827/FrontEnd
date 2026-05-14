import './studyPage.css'
import { useLesson } from '../../context/LessonContext'

function Explore() {
  const { lessonOn, reviewOn } = useLesson()

  return (
    <div>
      <h1 className="studyPage-title">So, What's Next?</h1>
      <div className="studyPage">

        <div className="lessonPage-Card">
          <h2 className="lessonPage-title">Lesson</h2>
          <div className="lessonPage-content">Recommended: {lessonOn}</div>
        </div>

        <div className="reviewPage-Card">
          <h2 className="reviewPage-title">Review</h2>
          <div className="reviewPage-content">Recommended: {reviewOn}</div>
        </div>

      </div>
    </div>
  )
}

export default Explore
