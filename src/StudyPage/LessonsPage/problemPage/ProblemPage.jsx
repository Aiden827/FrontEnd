import { useState } from 'react'
import './ProblemPage.css'

function ProblemPage({ onClose }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [progress] = useState(60)

  const problem = {
    id: 1,
    lessonNumber: '4.2',
    title: 'Quadratics pt 2',
    currentStep: '4/4',
    equation: 'x^2 = 4; x = ?',
    answers: ['2 or -2', '2', '4', '1'],
    correctAnswer: 0,
  }

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index)
  }

  return (
    <section className="problem-page">
      <div className="problem-shell">
        <div className="problem-card">
          {/* Header with title and close button */}
          <header className="problem-header">
            <h1 className="problem-title">{problem.lessonNumber}: {problem.title} {problem.currentStep}</h1>
            <button className="problem-close" onClick={onClose} aria-label="Close problem page">×</button>
          </header>

          {/* Progress section */}
          <div className="progress-section">
            <p className="progress-text">{progress}% there!</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Problem content */}
          <div className="problem-content">
            <h2 className="equation">{problem.equation}</h2>

            {/* Answer options */}
            <div className="answer-options">
              {problem.answers.map((answer, index) => (
                <button
                  key={index}
                  className={`answer-btn ${selectedAnswer === index ? 'selected' : ''}`}
                  onClick={() => handleAnswerClick(index)}
                >
                  {answer}
                </button>
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="problem-nav">
              <button className="nav-btn prev-btn" aria-label="Previous problem">&lt;</button>
              <button className="nav-btn next-btn" aria-label="Next problem">&gt;</button>
            </div>
          </div>

          {/* AI Assist section */}
          <div className="ai-assist">
            <p>AI-assist text will appear here</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProblemPage
