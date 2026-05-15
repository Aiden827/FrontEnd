import { useNavigate } from 'react-router-dom'
import { useLesson } from '../../../context/LessonContext'
import './lessonSelection.css'

const LESSONS = [
  { id: 'Lesson 4.1', topic: 'Intro to Quadratics' },
  { id: 'Lesson 4.2', topic: 'Factoring Quadratics' },
  { id: 'Lesson 4.3', topic: 'The Quadratic Formula' },
  { id: 'Lesson 4.4', topic: 'Completing the Square' },
  { id: 'Lesson 4.5', topic: 'Graphing Parabolas' },
]

function LessonSelection() {
  const navigate = useNavigate()
  const { lessonOn } = useLesson()
  const currentIndex = LESSONS.findIndex((l) => l.id === lessonOn)

  const getStatus = (i) => {
    if (i < currentIndex) return 'done'
    if (i === currentIndex) return 'current'
    return 'upcoming'
  }

  return (
    <div className="selection-page">
      <button className="selection-back" onClick={() => navigate('/studyPage')}>x</button>
      <h1 className="selection-title">Lessons</h1>

      <div className="timeline">
        {LESSONS.map((lesson, i) => {
          const status = getStatus(i)
          return (
            <div key={lesson.id} className={`timeline-item timeline-item--${status}`}>
              <div className="timeline-node">
                {status === 'done' && <span className="timeline-check">✓</span>}
                {status === 'current' && <span className="timeline-dot" />}
              </div>
              <div className="timeline-card">
                <div className="timeline-card-text">
                  <span className="timeline-label">{lesson.id}</span>
                  <span className="timeline-topic">{lesson.topic}</span>
                </div>
                {status === 'current' && <span className="timeline-badge">Current</span>}
                {status === 'done' && <span className="timeline-badge timeline-badge--done">Done</span>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default LessonSelection
