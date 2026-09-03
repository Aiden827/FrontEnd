import { useNavigate } from 'react-router-dom'
import { useLesson } from '../../context/LessonContext'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './subpage.css'
import './Settings.css'
import './DailyGoals.css'

function DailyGoals() {
  const navigate = useNavigate()
  const { goals, updateGoalAmount, addGoal, deleteGoal } = useLesson()
  const [showPopup, setShowPopup] = useState(false)
  const popupRef = useRef(null)

  useEffect(() => {
    goals.forEach(g => console.log('Goal:', g.goal_id, 'Type:', g.goalType, 'Amount:', g.goal_amnt));
  }, [goals])

  // close popup on outside click
  useEffect(() => {
    if (!showPopup) return

    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowPopup(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showPopup])

  const goalTypeMap = {
    1: 'Questions',
    2: 'Minutes',
    3: 'Lessons',
    4: 'Days'
  }

  const goalTypeRanges = {
    1: { min: 0, max: 100 },
    2: { min: 0, max: 180 },
    3: { min: 0, max: 10 },
    4: { min: 0, max: 31 }
  }

  const existingTypes = goals.map(g => g.goalType)
  const availableTypes = [1, 2, 3, 4].filter(t => !existingTypes.includes(t))

  const handleAddGoal = (goalType) => {
    addGoal(10, goalType) // Start with default amount of 10
    setShowPopup(false)
  }

  return (
    <div className="subpage">
      <button className="subpage-back" onClick={() => navigate('/settings')}>x</button>
      <h1 className="subpage-title">Daily Goals</h1>
      <div className="settings-section">
        <span className="settings-section-label">Your Goals</span>
        <div className="addGoal-row" ref={popupRef}>
          <div className="addGoal" onClick={() => setShowPopup(!showPopup)}>
            <h2 className="add-btn">+</h2>
            Add Goal
          </div>
          {showPopup && (
            <div className="goal-popup">
              {availableTypes.length === 0 ? (
                <span className="popup-empty">All goals added</span>
              ) : (
                availableTypes.map(type => (
                  <button
                    key={type}
                    className="popup-option"
                    onClick={() => handleAddGoal(type)}
                  >
                    {goalTypeMap[type]}
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <AnimatePresence initial={false}>
          {goals.map((goal) => (
            <motion.div
              key={goal.goal_id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="goal-container"
            >
              <div className="goal-header">
                <span className="goal-label">
                  {goal.goalType === 4
                    ? `${goal.goal_amnt} ${goalTypeMap[goal.goalType]} Streak`
                    : `${goal.goal_amnt} ${goalTypeMap[goal.goalType]} a Day`}
                </span>
                <button className="delete-btn" onClick={() => deleteGoal(goal.goal_id)}>x</button>
              </div>
              <div className="goal-amount-row">
                <input
                  type="range"
                  min={goalTypeRanges[goal.goalType].min}
                  max={goalTypeRanges[goal.goalType].max}
                  value={goal.goal_amnt}
                  onChange={(e) => updateGoalAmount(goal.goal_id, e.target.value)}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default DailyGoals