import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Home.css'
import { useLesson } from '../../context/LessonContext'
import { recallStats, getNotifs, updateNotifs, respondFriendRequest } from '../../../api';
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

// No goal set: bar always shows a fixed n/1.5n ratio (== 1/1.5, constant regardless of n)
const NO_GOAL_STREAK_RATIO = (1 / 1.5) * 100

const DAY_MS = 24 * 60 * 60 * 1000

function getTimeLeftToday() {
  const now = new Date()
  const endOfDay = new Date(now)
  endOfDay.setHours(23, 59, 59, 999)

  const diffMs = endOfDay - now
  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
  const fractionLeft = Math.max(diffMs / DAY_MS, 0)

  return { hours, minutes, fractionLeft }
}

const RING_RADIUS = 42
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function TimeLeftCard() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeftToday())

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeftToday())
    }, 60000) // recompute every minute, no need for per-second ticking

    return () => clearInterval(interval)
  }, [])

  // Ring fills up as the day passes (shows elapsed time, not remaining)
  const strokeDashoffset = RING_CIRCUMFERENCE * timeLeft.fractionLeft
  return (
    <div className="time-left-card">
      <svg viewBox="0 0 100 100" className="time-left-ring">
        <circle
          cx="50"
          cy="50"
          r={RING_RADIUS}
          className="time-left-track"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={RING_RADIUS}
          className="time-left-progress"
          strokeDasharray={RING_CIRCUMFERENCE}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className="time-left-text">
        <span className="time-left-value">{timeLeft.hours}h {timeLeft.minutes}m</span>
        <span className="time-left-label">left today</span>
      </div>
    </div>
  )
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
        const freshNotifs = Array.isArray(data) ? data : []
        setNotifs(freshNotifs)

        const unread = freshNotifs.filter(n => !n.isRead && n.type !== 'friend_request')
        if (unread.length > 0) {
          await Promise.all(unread.map(n => updateNotifs(n.notif_id)))
          setNotifs(prev => prev.map(n =>
            !n.isRead && n.type !== 'friend_request' ? { ...n, isRead: true } : n
          ))
        }
      } catch (err) {
        console.error({'Trouble updating notifications': err})
      }
    }
  }

  const handleRespond = async (notif_id, action) => {
    try {
      await respondFriendRequest(notif_id, action)
      setNotifs(prev => prev.map(n =>
        n.notif_id === notif_id
          ? { ...n, type: action === 'accept' ? 'friend_request_accepted' : 'friend_request_rejected' }
          : n
      ))
    } catch (err) {
      console.error('Failed to respond to friend request', err)
    }
  }

  const unreadCount = notifs.filter(n => !n.isRead).length

  const getGoalProgress = (goal) => {
    const type = goalTypeMap[goal.goalType]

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

  // Days streak is pulled out of the wrapping row — it's always shown, regardless of goals
  const daysGoal = goals.find((goal) => goalTypeMap[goal.goalType] === 'Days')
  const hasDaysGoal = !!daysGoal
  const daysGoalInfo = hasDaysGoal ? getGoalProgress(daysGoal) : null
  const daysStreak = Math.round(Number(stats.daysstreak) || 0)
  const streakProgress = hasDaysGoal ? daysGoalInfo.progress : NO_GOAL_STREAK_RATIO

  // Remaining goals (everything except Days) still wrap normally
  const otherGoals = goals.filter((goal) => goalTypeMap[goal.goalType] !== 'Days')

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
                  className={`notif-item notif-item--${n.type} ${n.isRead ? 'notif-item--read' : 'notif-item--unread'}`}
                >
                  <span className={`notif-dot ${n.isRead ? 'notif-dot--read' : ''}`} />
                  <div className="notif-content">
                    <span className="notif-time">
                      {new Date(n.created_at).toLocaleDateString()}: 
                      <br />
                    </span>
                    <span>
                      {n.type === 'friend_request_accepted'
                        ? `Accepted ${n.related_id}'s friend request`
                        : n.type === 'friend_request_rejected'
                          ? `Rejected ${n.related_id}'s friend request`
                          : n.content}
                    </span>

                    {n.type === 'friend_request' && (
                      <div className="notif-actions">
                        <button
                          className="notif-accept"
                          onClick={() => handleRespond(n.notif_id, 'accept')}
                        >
                          Accept
                        </button>
                        <button
                          className="notif-reject"
                          onClick={() => handleRespond(n.notif_id, 'reject')}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <div className="home">
        <div className="notif-bell" onClick={handleOpenNotifs}>
          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                className="notif-badge"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <h1>Welcome Back, {username}!</h1>

        <motion.div
          className="continueLearningCard"
          onClick={handleContinueLearning}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        >
          <h2 className="CLC-title">Continue Learning?</h2>
          <div className="carousel-track-wrapper">
            <div>{stats.lessontitle}</div>
          </div>
        </motion.div>

        <div className="goals-row-wrapper">
          <div className="streak-card">
            <div className="streak-bar-track">
              <motion.div
                className="streak-bar-fill"
                animate={{ height: `${streakProgress}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
            <span className="streak-label">
              {hasDaysGoal ? `${daysGoalInfo.current} / ${daysGoal.goal_amnt}` : `Day: ${daysStreak}`}
            </span>
          </div>

          <div className="goals-column">
            <div className="card-row">
              {otherGoals.length === 0 ? (
                <span className="create-goals" onClick={() => navigate('/settings/goals')}>
                  Create goals here
                </span>
              ) : otherGoals.map(goal => {
                const { type, hasStat, current, progress } = getGoalProgress(goal)
                const isComplete = hasStat && current >= goal.goal_amnt

                return (
                  <motion.div
                    className="card"
                    key={goal.goal_id}
                    animate={{ backgroundColor: isComplete ? '#1c6e45' : '#238c5a' }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                  >
                    <AnimatePresence>
                      {isComplete && (
                        <motion.div
                          className="card-checkmark"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                          ✓
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <h3 className="card-title">{type}</h3>
                    {hasStat ? (
                      <>
                        <p className="card-value">{
                          {
                            'Questions': `${current} Questions Done Today`,
                            'Minutes': `${current} Minutes Practiced`,
                            'Lessons': `${current} Lessons Completed`
                          }[type]}
                        </p>
                        <div className="progress-bar">
                          <motion.div
                            className="progress-fill"
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                          />
                        </div>
                        <span className="progress-label">{current} / {goal.goal_amnt}</span>
                      </>
                    ) : (
                      <span className="card-value">cannot be retrieved</span>
                    )}
                  </motion.div>
                )
              })}
            </div>

            <TimeLeftCard />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home