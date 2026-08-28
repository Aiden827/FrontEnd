import { useState, useEffect, useRef } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import { useLesson } from '../../../../context/LessonContext'
import { getQuestions, getReview, recallWrong, addWrong, increaseWrong, reduceWrong, submitLessonResults, submitReviewResults, recallStats, completeQuestion, updateStats } from '../../../../../api.js'
import './lessonQs.css'

const MAX_ATTEMPTS = 4

function LessonQs({ mode = 'lesson' }) {
  const { lessonId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { addTime } = useLesson()
  const startRef = useRef(null)
  const questionStartRef = useRef(Date.now())

  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentQ, setCurrentQ] = useState(0)
  const [qsDone, setQsDone] = useState(new Set());

  const [selectedChoiceId, setSelectedChoiceId] = useState(null)
  const [status, setStatus] = useState('unanswered') // 'unanswered' | 'incorrect' | 'correct' | 'revealed'
  const [attemptCount, setAttemptCount] = useState(0)
  const [triedWrongIds, setTriedWrongIds] = useState(new Set())
  const [wrongSelectedChoices, setWrongSelectedChoices] = useState(new Set())
  const [results, setResults] = useState([])
  const [wrongIdsSeen, setWrongIdsSeen] = useState(new Set())

  const lessonIdsParam = searchParams.get('lessonIds')
  const countParam = searchParams.get('count')

  useEffect(() => {
    const loadData = async () => {
      try {
        if (mode === 'review') {
          const lessonIds = lessonIdsParam?.split(',').map(Number) || []
          const questionCount = Number(countParam) || 10
          const data = await getReview(lessonIds, questionCount)
          setQuestions(data)
          // every review question came from UserWrong already, so wrongIdsSeen isn't needed
        } else {
          const [data, recalledRows] = await Promise.all([
            getQuestions(lessonId),
            recallWrong()
          ])
          setQuestions(data)
          setWrongIdsSeen(new Set(recalledRows.map((r) => r.question_id)))
        }
      } catch (error) {
        console.error('Error loading lesson data:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [mode, lessonId, lessonIdsParam, countParam])

  useEffect(() => {
    startRef.current = Date.now()
    return () => {
      const elapsed = Math.floor(Math.round((Date.now() - startRef.current) / 1000))
      addTime(elapsed)
    }
  }, [addTime])

  useEffect(() => {
    setSelectedChoiceId(null)
    setStatus('unanswered')
    setAttemptCount(0)
    setTriedWrongIds(new Set())
    setWrongSelectedChoices(new Set())
    questionStartRef.current = Date.now()
  }, [currentQ])

  if (loading) {
    return (
      <div className="lessonqs-page">
        <p>Loading questions...</p>
      </div>
    )
  }

  if (!questions.length) {
    return (
      <div className="lessonqs-page">
        <p>No questions found.</p>
      </div>
    )
  }

  const question = questions[currentQ]
  const totalQuestions = questions.length
  const isLastQuestion = currentQ === totalQuestions - 1
  const canAdvance = status === 'correct' || status === 'revealed' || qsDone.has(question.id)
  const logWrongAnswer = async (questionId, topic) => {
    try {
      if (mode === 'review' || wrongIdsSeen.has(questionId)) {
        await increaseWrong(questionId)
      } else {
        await addWrong({ questionId, topic })
        setWrongIdsSeen((prev) => new Set(prev).add(questionId))
      }
    } catch (error) {
      console.error('Error logging wrong answer:', error)
    }
  }

  const handleChoiceClick = (choice) => {
    if (status === 'correct' || status === 'revealed') return
    if (triedWrongIds.has(choice.key)) return

    setSelectedChoiceId(choice.key)

    if (choice.isCorrect) {
      setStatus('correct')
      setQsDone((prev) => new Set(prev).add(question.id))

      const secondsSpent = Math.round((Date.now() - questionStartRef.current) / 1000)
      completeQuestion({ secondsSpent }).catch((err) =>
        console.error('Error updating stats for completed question:', err)
      )

      if (mode === 'review') {
        reduceWrong(question.id).catch((err) =>
          console.error('Error reducing wrong counter:', err)
        )
      }
      setResults((prev) => [
        ...prev,
        {
          questionId: question.id,
          topic: question.topic,
          firstTryCorrect: attemptCount === 0,
          attempts: attemptCount + 1,
          resolved: 'correct'
        }
      ])
      return
    }

    const nextAttemptCount = attemptCount + 1
    setAttemptCount(nextAttemptCount)
    setTriedWrongIds((prev) => new Set(prev).add(choice.key))
    setWrongSelectedChoices((prev) => new Set(prev).add(choice.key))
    logWrongAnswer(question.id, question.topic)

    if (nextAttemptCount >= MAX_ATTEMPTS) {
      setStatus('revealed')

      const secondsSpent = Math.round((Date.now() - questionStartRef.current) / 1000)
      completeQuestion({ secondsSpent }).catch((err) =>
        console.error('Error updating stats for completed question:', err)
      )

      setResults((prev) => [
        ...prev,
        {
          questionId: question.id,
          topic: question.topic,
          firstTryCorrect: false,
          attempts: nextAttemptCount,
          resolved: 'revealed'
        }
      ])
    } else {
      setStatus('incorrect')
    }
  }

  const handleNext = () => {
    setCurrentQ((q) => Math.min(totalQuestions - 1, q + 1))
  }

  const handlePrev = () => {
    setCurrentQ((q) => Math.max(0, q - 1))
  }

const handleFinish = async () => {
    let summary = null
    const timeSpentSeconds = Math.round((Date.now() - startRef.current) / 1000)
    try {
      summary = mode === 'review'
        ? await submitReviewResults(results)
        : await submitLessonResults(lessonId, results)
    } catch (error) {
      console.error('Error submitting results:', error)
    }

    if (mode === 'lesson') {
      try {
        const statsResponse = await recallStats()
        const currentLessonId = Number(statsResponse?.[0]?.current_lesson_id ?? lessonId ?? 0)
        if (currentLessonId === Number(lessonId)) {
          await updateStats({ current_lesson_id: currentLessonId + 1 })
        }
      } catch (error) {
        console.error('Error updating lesson progress:', error)
      }
    }

    const endPath = mode === 'review' ? '/studyPage/review/end' : '/studyPage/lesson/end'
    navigate(endPath, { state: { lessonId, mode, results, timeSpentSeconds, ...summary } })
}

  // Explanations to surface below the answer choices, in a fixed location
  // regardless of which choice triggered them.
  const explanationChoices = question.choices.filter((choice) => {
    if (status === 'revealed') {
      return choice.key === selectedChoiceId || choice.isCorrect
    }
    return choice.key === selectedChoiceId
  })

  return (
    <div className="lessonqs-page">
      <div className="lessonqs-topbar">
        <button
          className="selection-back lessonqs-back"
          onClick={() => navigate(mode === 'review' ? '/studyPage/review' : '/studyPage/lesson')}
        >x</button>
      </div>

      <div className="lessonqs-grid">
        <section className="lessonqs-c lessonqs-card--header">
          <span className="lessonqs-id">{mode === 'review' ? 'Review Session' : lessonId}</span>
          <h1 className="lessonqs-title">{question.topic}</h1>
        </section>

        <section className="lessonqs-c lessonqs-card--progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(currentQ / totalQuestions) * 100}%` }}
            />
          </div>
          <span className="progress-label">{currentQ + 1} / {totalQuestions}</span>
        </section>
        <section className="lessonqs-card lessonqs-card--question">
          <h3 className="question-title">Question {currentQ + 1}</h3>
          {question.img_url && (
            <div className="question-diagram-container">
              <img
                src={question.img_url}
                alt={`Diagram for question ${currentQ + 1}`}
                className="question-diagram"
              />
            </div>
          )}
          <p className="question-text">{question.text}</p>
          {mode === 'review' && question.counter != null && (
            <p className="question-miss-count">Missed {question.counter} time{question.counter === 1 ? '' : 's'}</p>
          )}
        </section>

        <section className="lessonqs-container lessonqs-card--answers">
          {question.choices.map((choice) => {
            const isSelected = choice.key === selectedChoiceId
            const isRevealedCorrect = status === 'revealed' && choice.isCorrect
            const isWrongSelected = wrongSelectedChoices.has(choice.key)
            const isDisabled = triedWrongIds.has(choice.key)

            return (
              <div
                key={choice.key}
                className={`answer-choice${isSelected && choice.isCorrect ? ' answer-choice--correct' : ''}${isWrongSelected ? ' answer-choice--incorrect' : ''}${isRevealedCorrect ? ' answer-choice--correct' : ''}${isDisabled ? ' answer-choice--disabled' : ''}`}
                onClick={() => handleChoiceClick(choice)}
              >
                <h3 className="answer-title">{choice.text}</h3>
              </div>
            )
          })}
        </section>

        {explanationChoices.length > 0 && (
          <motion.section
            className="lessonqs-card lessonqs-card--explanation"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
    {explanationChoices.map((choice) => (
      <div
        key={choice.key}
        className={`explanation-item${choice.isCorrect ? ' explanation-item--correct' : ' explanation-item--incorrect'}`}
      >
        <p className="explanation-label">
          {choice.isCorrect ? 'Correct' : 'Not quite'}: {choice.text}
        </p>
        <p className="answer-explanation">{choice.explanation}</p>
      </div>
    ))}
  </motion.section>
)}
      </div>

      <div className="lessonqs-nav">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="lessonqs-nav-btn"
          onClick={handlePrev}
          disabled={currentQ === 0}
        >&lt;</motion.button>
        {isLastQuestion ? (
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="lessonqs-nav-btn lessonqs-nav-btn--finish"
            onClick={handleFinish}
            disabled={!canAdvance}
          >✓</motion.button>
        ) : (
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="lessonqs-nav-btn"
            onClick={handleNext}
            disabled={!canAdvance}
          >&gt;</motion.button>
        )}
      </div>
    </div>
  )
}

export default LessonQs