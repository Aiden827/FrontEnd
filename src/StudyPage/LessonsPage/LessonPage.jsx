import './LessonPage.css'

const lessons = [
  { id: 1, title: 'Lesson 4.3', detail: '4/4 - Complete!', status: 'complete' },
  { id: 2, title: 'Lesson 4.2', detail: 'On practice 3/4', status: 'in-progress' },
  { id: 3, title: 'Lesson 4.3', detail: 'Not Unlocked', status: 'locked' },
  { id: 4, title: 'Lesson 4.3', detail: 'Not Unlocked', status: 'locked' },
]

function LessonPage({ onClose, onProblemSelect }) {
  const handleLessonClick = (lessonId) => {
    if (lessonId === 2) {
      onProblemSelect(lessonId)
    }
  }

  return (
    <section className="lesson-page">
      <div className="lesson-shell">
        <div className="lesson-card">
          <header className="lesson-header">
            <h1>Lesson</h1>
            <button className="lesson-close" onClick={onClose} aria-label="Close lesson page">×</button>
          </header>

          <p className="lesson-subtitle">Continue from Last Time?</p>

          <div className="lesson-timeline">
            <div className="timeline-rail" />
            {lessons.map((lesson) => (
              <button 
                key={lesson.id} 
                className="lesson-step" 
                type="button"
                onClick={() => handleLessonClick(lesson.id)}
              >
                <div className="step-content">
                  <p className="step-title">{lesson.title}</p>
                  <p className="step-detail">{lesson.detail}</p>
                </div>
                <span className={`timeline-dot ${lesson.status}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LessonPage
