import { useState, useEffect } from 'react'
import './Home.css'
import { useLesson } from '../../context/LessonContext'
import { recallStats } from '../../../api';
import { jwtDecode } from 'jwt-decode'

const goalTypeMap = {
  1: 'Questions',
  2: 'Minutes',
  3: 'Lessons',
  4: 'Days'
}

// Maps a goal's display type to the matching field in recallStats()'s response.
// Lessons is intentionally left out for now — no backend support yet for
// "progress since goal creation" (see start_lesson_id discussion).
const statFieldMap = {
  Questions: 'questionsdone',
  Minutes: 'minutestoday',
  Days: 'daysstreak',
}

function Home() {
  const [stats, setStats] = useState({});
  const token = localStorage.getItem('token')
  const username = token ? jwtDecode(token).username : 'user'
  const [notifOpen, setNotifOpen] = useState(false)
  const { lessonOn, goals, goalChecked, toggleGoal } = useLesson()

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await recallStats();
        setStats(data[0] ?? {});
      } catch {
        console.error('Trouble Fetching Stats')
      }
    }
    loadStats();
  }, [])

  // Only goals whose type has a matching stat field get a container.
  // This naturally skips Lessons goals (and any future unmapped type)
  // until the backend supports their progress calculation.
  const displayableGoals = goals.filter(g => statFieldMap[goalTypeMap[g.goalType]])

  return (
    <>
      {notifOpen && (
        <div className="notif-overlay" onClick={() => setNotifOpen(false)}>
          <div className="notif-panel" onClick={e => e.stopPropagation()}>
            <div className="notif-panel-header">
              <span className="notif-panel-title">Notifications</span>
              <button className="notif-close" onClick={() => setNotifOpen(false)}>x</button>
            </div>
            <div className="notif-item">
              <span className="notif-dot" />
              <span>You're on a {stats.daysstreak}-day streak! Keep it up.</span>
            </div>
            <div className="notif-item">
              <span className="notif-dot" />
              <span>New lesson available: Lesson 4.5</span>
            </div>
            <div className="notif-item notif-item--read">
              <span className="notif-dot notif-dot--read" />
              <span>You completed Lesson 4.2 yesterday.</span>
            </div>
          </div>
        </div>
      )}

      <div className="home">
        <div className="notif-bell" onClick={() => setNotifOpen(v => !v)} />
        <h1>Welcome Back, {username}!</h1>

        <div className="card-row">
          {displayableGoals.map(goal => {
            const type = goalTypeMap[goal.goalType]
            const current = stats[statFieldMap[type]] ?? 0
            const progress = goal.goal_amnt
              ? Math.min((current / goal.goal_amnt) * 100, 100)
              : 0

            return (
              <div className="card" key={goal.goal_id}>
                <h3 className="card-title">{type}</h3>
                <h5 className="card-value">{current}</h5>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <span className="progress-label">{current} / {goal.goal_amnt}</span>
              </div>
            )
          })}
        </div>

        <div className="continueLearningCard">
          <h2 className="CLC-title">Continue Learning?</h2>
          <div className="carousel-track-wrapper">
            <div>{stats.lessontitle}</div>
          </div>
        </div>

        <div className="goalsCard">
          <h2>Goals for today:</h2>
          {goals.map(goal => (
            <div key={goal.goal_id} className="goalCheckBox">
              <input
                type="checkbox"
                id={`goal${goal.goal_id}`}
                checked={goalChecked[goal.goal_id] ?? false}
                onChange={() => toggleGoal(goal.goal_id)}
              />
              <label htmlFor={`goal${goal.goal_id}`}>
                {goalTypeMap[goal.goalType] === "Questions" && <p>Answer {goal.goal_amnt} Questions Today</p>}
                {goalTypeMap[goal.goalType] === "Minutes" && <p>Practice for {goal.goal_amnt} Minutes Today</p>}
                {goalTypeMap[goal.goalType] === "Days" && <p>Practice {goal.goal_amnt} Days in a Row</p>}
                {goalTypeMap[goal.goalType] === "Lessons" && <p>Finish {goal.goal_amnt} Lessons</p>}
              </label>
            </div>
          ))}
        </div>
      </div>
    </>
  ) 
}

export default Home