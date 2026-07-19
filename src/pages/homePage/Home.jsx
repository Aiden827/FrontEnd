import { useState, useEffect } from 'react'
import './Home.css'
import { useLesson } from '../../context/LessonContext'
import { recallStats } from '../../../api';
import { jwtDecode } from 'jwt-decode'

function Home() {
  const [streak, setStreak] = useState(null);
  const [minutestoday, setMinutesToday] = useState(null);
  const [lesson_name, setLessonName] = useState(null);
  const token = localStorage.getItem('token')
  const username = token ? jwtDecode(token).username : 'user'
  useEffect(() => { const stats = async () => {
    try {
      const data = await recallStats();
      setStreak(data[0].daysstreak);
      setMinutesToday(data[0].minutestoday);
      setLessonName(data[0].lesson_name);
    } catch {
      console.error('Trouble Fetching Stats')
    }
  } 
  stats();
}, [])

  const streakProgress = streak ? (streak / 30) * 100 : 0;
  const [notifOpen, setNotifOpen] = useState(false)
  const {lessonOn, goals, goalChecked, toggleGoal } = useLesson()
  const timeProgress = minutestoday ? Math.min((minutestoday / 30) * 100, 100) : 0;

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
              <span>You're on a {streak}-day streak! Keep it up.</span>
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
          <div className="card">
            <h3 className="card-title">Streak</h3>
            <h5 className="card-value">{streak} days</h5>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${streakProgress}%` }} />
            </div>
            <span className="progress-label">{streak} / 30 days</span>
          </div>
          <div className="card">
            <h3 className="card-title">Time Today</h3>
            <h5 className="card-value">{minutestoday} min</h5>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${timeProgress}%` }} />
            </div>
            <span className="progress-label">{minutestoday} / 30 min</span>
          </div>
        </div>

        <div className="continueLearningCard">
          <h2 className="CLC-title">Continue Learning?</h2>
          <div className="carousel-track-wrapper">
            <div>{lesson_name}</div>
          </div>
        </div>

        <div className="goalsCard">
          <h2>Goals for today:</h2>
          {goals.map(goal => (
            <div key={goal.id} className="goalCheckBox">
              <input
                type="checkbox"
                id={`goal${goal.id}`}
                checked={goalChecked[goal.id] ?? false}
                onChange={() => toggleGoal(goal.id)}
              />
              <label htmlFor={`goal${goal.id}`}>
                {goal.type === "Questions" && <p>Answer {goal.amount} Questions Today</p>}
                {goal.type === "Minutes" && <p> Practice for {goal.amount} Minutes Today</p>}
                {goal.type === "Days" && <p> Practice {goal.amount} Days in a Row</p>}
                {goal.type === "Lessons" && <p>Finish {goal.amount} Lessons</p>}
              </label>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Home
