import { useNavigate } from 'react-router-dom'
import { useLesson } from '../../context/LessonContext'
import { useState, useEffect } from 'react'
import './subpage.css'
import './Settings.css'
import './DailyGoals.css'

function DailyGoals() {
  const navigate = useNavigate()
  const { goals, updateGoalAmount, addGoal, deleteGoal } = useLesson()
  const [showPopup, setShowPopup] = useState(false)


  useEffect(() => {
  goals.forEach(g => console.log('Goal:', g.goal_id, 'Type:', g.goalType, 'Amount:', g.goal_amnt));
  }, [goals])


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
        <div className="addGoal-row">
          <div className="addGoal" onClick={() => setShowPopup(!showPopup)}>
            <h2 className="add-btn">+</h2>
            Add Goal
          </div>
          {showPopup && (
            <div className="goal-popup">
              {availableTypes.map(type => (
                <button 
                  key={type}
                  className="popup-option"
                  onClick={() => handleAddGoal(type)}
                >
                  {goalTypeMap[type]}
                </button>
              ))}
            </div>
          )}
        </div>
        {goals.map((goal) => (
          <div key={goal.goal_id} className="goal-container">
            <div className="goal-header">
              <span className="goal-label">
                {goal.goalType === 4
                  ? `${goal.goal_amnt} ${goalTypeMap[goal.goalType]} Streak`
                  : `${goal.goal_amnt} ${goalTypeMap[goal.goalType]} a Day`}
              </span>
              <button className="delete-btn" onClick={() => deleteGoal(goal.goal_id)}>x</button>
            </div>
            <div className="goal-amount-row">
              {/*<input 
                type="number" 
                min="0" 
                value={goal.goal_amnt} 
                onChange={(e) => updateGoalAmount(goal.goal_id, e.target.value)}
                className="goal-number-input"
              /> */}
              <input 
                type="range" 
                min={goalTypeRanges[goal.goalType].min} 
                max={goalTypeRanges[goal.goalType].max} 
                value={goal.goal_amnt} 
                onChange={(e) => updateGoalAmount(goal.goal_id, e.target.value)} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DailyGoals