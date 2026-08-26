import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'
import { useLesson } from '../../context/LessonContext'
import { recallStats, getNotifs, updateNotifs } from '../../../api';
import { jwtDecode } from 'jwt-decode'

const goalTypeMap = {
  1: 'Questions',
  2: 'Minutes',
  3: 'Lessons',
  4: 'Days'
}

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
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifs, setNotifs] = useState([])
  const token = localStorage.getItem('token')
  const username = token ? jwtDecode(token).username : 'user'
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

  // Fetch notifs on mount for unread badge count
  useEffect(() => {
    const loadNotifs = async () => {
      try {
        const data = await getNotifs()
        setNotifs(Array.isArray(data) ? data : [])
      } catch {
        console.error('Trouble fetching notifications')
      }
    }
    loadNotifs()
  }, [])

  const handleOpenNotifs = async () => {
    setNotifOpen(v => !v)
    if (!notifOpen) {
      try {
        const data = await getNotifs()
        setNotifs(Array.isArray(data) ? data : [])
        // Mark all as read if any are unread
        const hasUnread = data.some(n => n.isread === null)
        if (hasUnread) {
          await updateNotifs()
          // Locally mark all as read so UI updates without a second fetch
          setNotifs(prev => prev.map(n => ({ ...n, isread: new Date().toISOString() })))
        }
      } catch {
        console.error('Trouble updating notifications')
      }
    }
  }

  const unreadCount = notifs.filter(n => n.isread === null).length

  const getGoalProgress = (goal) => {
    const type = goalTypeMap[goal.goalType]

    // Lessons is computed (current_lesson_id - lessonanchor), not a direct stat field
    if (type === 'Lessons') {
      const currentLessonId = stats.current_lesson_id ?? 0
      const lessonanchor = stats.lessonanchor ?? 0
      const current = Math.max(currentLessonId - lessonanchor, 0)
      const progress = goal.goal_amnt
        ? Math.min((current / goal.goal_amnt) * 100, 100)
        : 0
      return { type, hasStat: true, current, progress }
    }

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
            {notifs.length === 0 ? (
              <p className="notif-empty">No notifications yet.</p>
            ) : (
              notifs.map(n => (
                <div
                  key={n.notif_id}
                  className={`notif-item notif-item--${n.type} ${n.isread ? 'notif-item--read' : 'notif-item--unread'}`}
                >
                  <span className={`notif-dot ${n.isread ? 'notif-dot--read' : ''}`} />
                  <div className="notif-content">
                    <span>{n.content}</span>
                    <span className="notif-time">
                      {new Date(n.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <div className="home">
        <div className="notif-bell" onClick={handleOpenNotifs}>
          {unreadCount > 0 && (
            <span className="notif-badge">{unreadCount}</span>
          )}
        </div>
        <h1>Welcome Back, {username}!</h1>

        <div className="continueLearningCard" onClick={handleContinueLearning}>
          <h2 className="CLC-title">Continue Learning?</h2>
          <div className="carousel-track-wrapper">
            <div>{stats.lessontitle}</div>
          </div>
        </div>

        <div className="card-row">
          {goals.length === 0 ? (
            <span className="create-goals" onClick={() => navigate('/settings/goals')}>
              Create goals here
            </span>
          ) : goals.map(goal => {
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
                        'Lessons': `${current} Lessons Completed`
                      }[type]}
                    </p>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="progress-label">{current} / {goal.goal_amnt}</span>
                  </>
                ) : (
                  <span className="card-value">cannot be retrieved</span>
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