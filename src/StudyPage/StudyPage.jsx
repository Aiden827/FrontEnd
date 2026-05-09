/**
 * StudyPage.jsx
 * Study page component displaying recommended lessons and review options.
 * Features: "What Next?" section with action cards for lessons and review.
 */

import { useState } from 'react'
import './StudyPage.css'
import LessonPage from './LessonsPage/LessonPage'
import ReviewPage from './ReviewPage/ReviewPage'

function StudyPage() {
  const [selectedView, setSelectedView] = useState(null)

  // ========== DATA ==========
  
  // Study options displayed as actionable cards
  // To customize: Modify titles, subtitles, or add more study options
  const studyOptions = [
    {
      id: 1,
      title: 'Lessons',
      subtitle: 'Recommended: Continue 4.2'
    },
    {
      id: 2,
      title: 'Review',
      subtitle: 'Recommended: Unit 4 - Quadratics'
    }
  ]

  // ========== EVENT HANDLERS ==========
  
  // HANDLER: Handle card click for study selection
  // Called when user clicks on a lesson or review card
  const handleStudySelect = (option) => {
    if (option.id === 1) {
      setSelectedView('lessons')
      return
    }

    if (option.id === 2) {
      setSelectedView('review')
      return
    }

    console.log(`Selected: ${option.title}`)
  }

  return (
    <div className="study-page">
      {selectedView === 'lessons' ? (
        <LessonPage onClose={() => setSelectedView(null)} />
      ) : selectedView === 'review' ? (
        <ReviewPage onClose={() => setSelectedView(null)} />
      ) : (
        <div className="study-shell">
          <div className="study-card-panel">
            <div className="what-next-container">
              <h1 className="what-next-title">What Next?</h1>

              <div className="study-options">
                {studyOptions.map(option => (
                  <button
                    key={option.id}
                    className="study-card"
                    onClick={() => handleStudySelect(option)}
                  >
                    <h2 className="card-title">{option.title}</h2>
                    <p className="card-subtitle">{option.subtitle}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudyPage
