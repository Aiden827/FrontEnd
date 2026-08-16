import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './lessonSelection.css'
import { getUnits, getLessons, recallStats } from '../../../../api'

function LessonSelection() {
  const navigate = useNavigate()
  const [lessonOn, setLessonOn] = useState(1)
  const [lessons, setLessons] = useState([])
  const [units, setUnits] = useState([])
  const [collapsed, setCollapsed] = useState(new Set())
  const currentLessonRef = useRef(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const unitsData = await getUnits()
        const lessonsData = await Promise.all(
          unitsData.map(unit => getLessons(unit.unit_id))
        ).then(arrays => arrays.flat())
        
        setUnits(unitsData)
        setLessons(lessonsData)
        
        // Only try to get stats if needed
        try {
          const statsData = await recallStats()
          if (statsData?.[0]?.current_lesson_id) {
            setLessonOn(statsData[0].current_lesson_id)
          }
        } catch {
          console.log('Stats not available, using default')
        }
      } catch (err) {
        console.error('Error loading data:', err)
      }
    }
    loadData()
  }, [])

  useEffect(() => {
    if (lessons.length > 0) {
      currentLessonRef.current?.scrollIntoView({ behavior: 'auto', block: 'center' })
    }
  }, [lessons, lessonOn])

  const currentIndex = lessons.findIndex((l) => l.lesson_id === lessonOn)

  const toggleCollapse = (unitId) => {
    setCollapsed(prev => {
      const next = new Set(prev)
      next.has(unitId) ? next.delete(unitId) : next.add(unitId)
      return next
    })
  }

  const getStatus = (lesson) => {
    const i = lessons.findIndex(l => l.lesson_id === lesson.lesson_id)
    if (i < currentIndex) return 'done'
    if (i === currentIndex) return 'current'
    return 'upcoming'
  }

  return (
    <div className="selection-page">
      <button className="selection-back" onClick={() => navigate('/studyPage')}>x</button>
      <h1 className="selection-title">Lessons</h1>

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
                const status = getStatus(lesson)
                return (
                  <div
                    key={lesson.lesson_id}
                    ref={status === 'current' ? currentLessonRef : null}
                    className={`timeline-item timeline-item--${status}`}
                    onClick={
                        () => navigate(`/studyPage/lesson/${encodeURIComponent(lesson.lesson_id)}`, { state: lesson }) 
                      }
                  >
                    <div className="timeline-node">
                      {status === 'done' && <span className="timeline-check">✓</span>}
                      {status === 'current' && <span className="timeline-dot" />}
                    </div>
                    <div className="timeline-card">
                      <div className="timeline-card-text">
                        <span className="title-label">{lesson.lesson_id}</span>
                        <span className="timeline-label">{lesson.lessontitle}</span>
                      </div>
                      {status === 'current' && <span className="timeline-badge">Current</span>}
                      {status === 'done' && <span className="timeline-badge timeline-badge--done">Done</span>}
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default LessonSelection