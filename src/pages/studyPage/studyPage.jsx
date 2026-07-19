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
      <div>
        <div className="selectionPage-Card">
          <div className="lessonPage-content" onClick={() => navigate('/studyPage/lesson')}>Lesson</div>
          <div className="reviewPage-content" onClick = {() => navigate('/studyPage/review')}>Review</div>
        </div>
      </div>
      </div>
        <h2 className="lesson-texts">Past Lessons</h2>
        <div className="summaryArchive-content">
          {[
            { id: '4.1', topic: 'Introduction to Quadratics' },
            { id: '4.2', topic: 'Factoring Quadratics' },
            { id: '4.3', topic: 'The Quadratic Formula' },
            { id: '4.4', topic: 'Completing the Square' },
            { id: '4.5', topic: 'Graphing Parabolas' },
          ].map((lesson) => (
            <div
              key={lesson.id}
              className="archive-card"
              onClick={() => navigate('/studyPage/pastLesson', { state: lesson })}
            >
              <span className="archive-id">Lesson {lesson.id}</span>
              <span className="archive-topic">{lesson.topic}</span>
            </div>
          ))}
      </div>
    </div>
  )
}

export default Explore
