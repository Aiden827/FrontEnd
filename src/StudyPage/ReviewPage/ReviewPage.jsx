import { useState } from 'react'
import './ReviewPage.css'

const reviewTopics = [
  { id: 1, label: 'All topics' },
  { id: 2, label: '4.1: Factoring' },
  { id: 3, label: '4.2: Quadratic Formula' },
  { id: 4, label: '4.3: Completing the Square' },
  { id: 5, label: '4.4: Practice Review' },
]

function ReviewPage({ onClose }) {
  const [selectedTopics, setSelectedTopics] = useState([1])

  const toggleTopic = (topicId) => {
    setSelectedTopics((current) =>
      current.includes(topicId)
        ? current.filter((id) => id !== topicId)
        : [...current, topicId]
    )
  }

  return (
    <section className="review-page">
      <div className="review-shell">
        <div className="review-card">
          <header className="review-header">
            <h1>Review</h1>
            <button
              type="button"
              className="review-close"
              onClick={onClose}
              aria-label="Close review page"
            >
              ×
            </button>
          </header>

          <div className="review-list">
            {reviewTopics.map((topic) => {
              const isSelected = selectedTopics.includes(topic.id)
              return (
                <div
                  key={topic.id}
                  className={`review-item ${isSelected ? 'active' : ''}`}
                >
                  <button
                    type="button"
                    className={`review-dot-button ${isSelected ? 'active' : ''}`}
                    onClick={() => toggleTopic(topic.id)}
                    aria-pressed={isSelected}
                    aria-label={`Toggle ${topic.label}`}
                  >
                    <span className="review-dot" aria-hidden="true" />
                  </button>
                  <span className="review-label">{topic.label}</span>
                </div>
              )
            })}
          </div>

          <button type="button" className="review-go">
            GO!
          </button>
        </div>
      </div>
    </section>
  )
}

export default ReviewPage
