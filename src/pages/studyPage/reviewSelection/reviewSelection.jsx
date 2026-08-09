import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './reviewSelection.css'
import { getUnits, getLessons, getReview } from '../../../../api'

function ReviewSelection() {
  const navigate = useNavigate()
  const [lessons, setLessons] = useState([])
  const [units, setUnits] = useState([])
  const [collapsed, setCollapsed] = useState(new Set())
  const [selected, setSelected] = useState([])
  const [questionCount, setQuestionCount] = useState(10)

  useEffect(() => {
    const loadData = async () => {
      try {
        const unitsData = await getUnits()
        const lessonsData = await Promise.all(
          unitsData.map(unit => getLessons(unit.unit_id))
        ).then(arrays => arrays.flat())

        setUnits(unitsData)
        setLessons(lessonsData)
      } catch (err) {
        console.error('Error loading data:', err)
      }
    }
    loadData()
  }, [])

  const toggleCollapse = (unitId) => {
    setCollapsed(prev => {
      const next = new Set(prev)
      next.has(unitId) ? next.delete(unitId) : next.add(unitId)
      return next
    })
  }

  const toggleLesson = (lessonId) => {
    setSelected(prev =>
      prev.includes(lessonId)
        ? prev.filter(id => id !== lessonId)
        : [...prev, lessonId]
    )
  }

  const handleGo = () => {
    if (selected.length === 0) return

    navigate('/studyPage/review/qs', {
      state: {
        lessonIds: selected,
        questionCount,
      },
    })
  }

  return (
    <div className="selection-page">
      <button className="selection-back" onClick={() => navigate('/studyPage')}>x</button>
      <h1 className="selection-title">Review</h1>

      <div className="review-header">
        <input
          type="range"
          className="question-slider"
          min={10}
          max={100}
          value={questionCount}
          onChange={e => setQuestionCount(Number(e.target.value))}
        />
        <span className="question-count">{questionCount} question{questionCount !== 1 ? 's' : ''}</span>
      </div>

      <div className="timeline">
        {units.map(unit => {
          const unitLessons = lessons.filter(l => l.unit_id === unit.unit_id)
          const isCollapsed = collapsed.has(unit.unit_id)

          return (
            <div key={`unit-${unit.unit_id}`} className="timeline-unit-group">
              <div className="timeline-unit-header" onClick={() => toggleCollapse(unit.unit_id)}>
                <span className="timeline-unit-label">{unit.unit_title}</span>
                <span className="timeline-unit-topic">{unit.topic}</span>
                <span className={`timeline-unit-chevron${isCollapsed ? ' timeline-unit-chevron--collapsed' : ''}`} />
              </div>
              {!isCollapsed && unitLessons.map(lesson => {
                const isSelected = selected.includes(lesson.lesson_id)
                return (
                  <div
                    key={lesson.lesson_id}
                    className={`timeline-item${isSelected ? ' timeline-item--selected' : ''}`}
                    onClick={() => toggleLesson(lesson.lesson_id)}
                  >
                    <div className="timeline-node">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleLesson(lesson.lesson_id)}
                        onClick={e => e.stopPropagation()}
                      />
                    </div>
                    <div className="timeline-card">
                      <div className="timeline-card-text">
                        <span className="title-label">{lesson.lesson_id}</span>
                        <span className="timeline-label">{lesson.lessontitle}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      <button
        className={`start-btn1${selected.length === 0 ? ' start-btn1--disabled' : ''}`}
        disabled={selected.length === 0}
        onClick={handleGo}
      >
        Go!
      </button>
    </div>
  )
}

export default ReviewSelection