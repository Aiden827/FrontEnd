import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLesson } from '../../../../context/LessonContext'
import { getQuestions } from '../../../../../api.js'
import './lessonQs.css' 

const TOTAL_QUESTIONS = 10

function LessonQs() {
  const { state: lesson } = useLocation()
  const navigate = useNavigate()
  const [currentQ, setCurrentQ] = useState(0)
  const { addTime } = useLesson()
  const startRef = useRef(null)

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const question = await getQuestions(lesson.lesson_id)
        console.log('Loaded questions:', question)
      } catch (error) {
        console.error('Error loading questions:', error)
      }
    }

    loadQuestions()
  }, [])

  useEffect(() => {
    startRef.current = Date.now()
    return () => {
      const elapsed = Math.floor((Date.now() - startRef.current) / 1000)
      addTime(elapsed)
    }
  }, [addTime])

  return (
    <div className="lessonqs-page">    
      <button className="selection-back lessonqs-back" onClick={() => navigate('/studyPage/lesson')}>x</button>
      <div className="lessonqs-header">
        <span className="lessonqs-id">{lesson.id}</span>
        <h1 className="lessonqs-title">{lesson.topic}</h1>

        <div className="lessonqs-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(currentQ / TOTAL_QUESTIONS) * 100}%` }}
              />
            </div>
            <span className="progress-label">{currentQ} / {TOTAL_QUESTIONS}</span>
            <div className="question-card">
                <h3 className="question-title">Question 1</h3>
                <p className="question-text">What is the quadratic formula?</p>
            </div>

            <div className="answer-choice">
                <h3 className="answer-title">Answer 1</h3>
            </div>
            <div className="answer-choice">
                <h3 className="answer-title">Answer 1</h3>
            </div>
            <div className="answer-choice">
                <h3 className="answer-title">Answer 1</h3>
            </div>
            <div className="answer-choice">
                <h3 className="answer-title">Answer 1</h3>
            </div>

        </div>
      </div>

      <div className="lessonqs-nav">
        <button
          className="lessonqs-nav-btn"
          onClick={() => setCurrentQ((q) => Math.max(0, q - 1))}
          disabled={currentQ === 0}
        >&lt;</button>
        {currentQ === TOTAL_QUESTIONS ? (
          <button
            className="lessonqs-nav-btn lessonqs-nav-btn--finish"
            onClick={() => navigate('/studyPage/lesson/end', { state: lesson })}
          >✓</button>
        ) : (
          <button
            className="lessonqs-nav-btn"
            onClick={() => setCurrentQ((q) => Math.min(TOTAL_QUESTIONS, q + 1))}
          >&gt;</button>
        )}
      </div>
    </div>
  )
}

export default LessonQs
