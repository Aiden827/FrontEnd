import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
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

const goalLabelMap = {
  Questions: (amnt) => `Answer ${amnt} Questions Today`,
  Minutes: (amnt) => `Practice for ${amnt} Minutes Today`,
  Days: (amnt) => `Practice ${amnt} Days in a Row`,
  Lessons: (amnt) => `Finish ${amnt} Lessons`,
}

function Home() {
  const [stats, setStats] = useState({});
  const token = localStorage.getItem('token')
  const username = token ? jwtDecode(token).username : 'user'
  const [notifOpen, setNotifOpen] = useState(false)
  const { lessonOn, goals, goalChecked, toggleGoal } = useLesson()
  const navigate = useNavigate();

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

  // Shared progress calculation, reused by both the summary cards and the
  // goal rows below. hasStat is false for types without a backing stat field
  // (currently just Lessons) so callers can skip the progress bar for those.
  const getGoalProgress = (goal) => {
    const type = goalTypeMap[goal.goalType]
    const statField = statFieldMap[type]
    if (!statField) return { type, hasStat: false, current: null, progress: 0 }

    let current = stats[statField] ?? 0
    if (type === 'Minutes') {
      current = Math.round(Number(current) || 0)
    }

    const progress = goal.goal_amnt
      ? Math.min((current / goal.goal_amnt) * 100, 100)
      : 0
    return { type, hasStat: true, current, progress }
  }


    const handleContinueLearning = () => {
    if (!stats.current_lesson_id) return
    navigate(`/studyPage/lesson/${stats.current_lesson_id}`)
  }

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

        <div className="continueLearningCard" onClick={handleContinueLearning}>
          <h2 className="CLC-title">Continue Learning?</h2>
          <div className="carousel-track-wrapper">
            <div>{stats.lessontitle}</div>
          </div>
        </div>

        <div className="card-row">
          {goals.map(goal => {
            const { type, hasStat, current, progress } = getGoalProgress(goal)
            const isComplete = hasStat && current >= goal.goal_amnt

            return (
              <div className={`card ${isComplete ? 'card--complete' : ''}`} key={goal.goal_id}>
                {isComplete && <div className="card-checkmark">✓</div>}
                <h3 className="card-title">{type}</h3>
                {hasStat ? (
                  <>
                    <p className="card-value">{
                      {
                       'Questions': `${current} Questions Done Today`,
                       'Minutes': `${current} Minutes Practiced`,
                       'Days': `${current}-Day Streak`,
                      }[type]}
                    </p>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="progress-label">{current} / {goal.goal_amnt}</span>
                  </>
                ) : (
                  <span className="card-value">Complete {goal.goal_amnt} lessons a day</span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </>
  ) 
}

export default Home