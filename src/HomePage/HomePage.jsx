import { useState } from 'react'
import './HomePage.css'

function HomePage({ onLessonSelect }) {
  // ========== STATE MANAGEMENT ==========
  
  // STATE: Daily goals list with completion status
  // To edit goals: modify the initial array or add/remove goals dynamically
  const [goals, setGoals] = useState([
    { id: 1, title: 'Complete lesson on React', completed: false },
    { id: 2, title: 'Practice coding exercises', completed: false },
    { id: 3, title: 'Review previous notes', completed: false },
  ])

  // STATE: Track which lesson is currently displayed in the carousel
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)

  // ========== DATA ==========
  
  // Lessons available for the user to continue learning
  // To add/edit lessons: modify this array with lesson id, title, and progress percentage
  const lessons = [
    { id: 1, title: 'Lesson 4.1', progress: 90 },
    { id: 2, title: 'Lesson 4.2', progress: 65 },
    { id: 3, title: 'Lesson 4.3', progress: 40 },
    { id: 4, title: 'Lesson 4.4', progress: 20 },
    { id: 5, title: 'Lesson 4.5', progress: 0 },
  ]

  const streakDays = 15
  const streakMax = 30
  const timeMinutes = 0
  const timeMax = 30
  const cardWidth = 220
  const cardGap = 16

  // ========== EVENT HANDLERS ==========
  
  // HANDLER: Toggle a goal's completion status
  // Called when user clicks checkbox on a goal item
  const toggleGoal = (id) => {
    setGoals(goals.map(goal =>
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ))
  }

  // HANDLER: Navigate through lesson carousel (prev/next)
  // Prevents navigation beyond first/last lesson
  const handleLessonNav = (direction) => {
    if (direction === 'prev' && currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
    } else if (direction === 'next' && currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1)
    }
  }

  const calculateTranslateX = () => {
    return `calc(50% - ${cardWidth / 2}px - ${currentLessonIndex * (cardWidth + cardGap)}px)`
  }

  return (
    <div className="homepage">
      {/* ========== WELCOME SECTION ==========
          Displays personalized greeting, progress stats, and achievement badges.
          To customize: Edit the username, progress value, or badge information.
      */}
      <section className="welcome-section">
        {/* Personalized welcome greeting - Edit 'user' to make it dynamic */}
        <h1 className="welcome-title">Welcome Back, <span className="username">user</span></h1>
        {/* Progress indicator - Shows percentage toward weekly goal */}
        <p className="welcome-subtitle">You're <span className="progress-value">78</span>% to your weekly goal</p>
        
        {/* Achievement badges displaying streak and time stats */}
        <div className="badges-container">
          {/* Streak badge - Shows consecutive days of activity */}
          <div className="badge badge-streak">
            <span className="badge-icon">🔥</span>
            <div className="badge-content">
              <p className="badge-label">Streak</p>
              <p className="badge-value">{streakDays} days</p>
              <div className="badge-progress">
                <div
                  className="badge-progress-fill"
                  style={{ width: `${(streakDays / streakMax) * 100}%` }}
                  aria-label={`${streakDays} of ${streakMax} day streak progress`}
                />
              </div>
            </div>
          </div>
          
          {/* Time badge - Shows study time for today */}
          <div className="badge badge-time">
            <span className="badge-icon">⏱️</span>
            <div className="badge-content">
              <p className="badge-label">Time today</p>
              <p className="badge-value">{timeMinutes} minutes</p>
              <div className="badge-progress">
                <div
                  className="badge-progress-fill"
                  style={{ width: `${(timeMinutes / timeMax) * 100}%` }}
                  aria-label={`${timeMinutes} of ${timeMax} minute progress`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== LESSON CAROUSEL ==========
          Displays a carousel of recent lessons with navigation and progress indicators.
      */}
      <section className="continue-section">
        {/* Lesson carousel with navigation buttons */}
        <div className="lesson-carousel">
          <button
            className="carousel-nav prev-btn"
            onClick={() => handleLessonNav('prev')}
            disabled={currentLessonIndex === 0}
            aria-label="Previous lesson"
          >
            ‹
          </button>

          <div className="lesson-cards" style={{ transform: calculateTranslateX() }}>
            {lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className={`lesson-card ${index === currentLessonIndex ? 'active' : ''}`}
                onClick={() => onLessonSelect && onLessonSelect(lesson.id)}
              >
                <p className="lesson-title">{lesson.title}</p>
              </div>
            ))}
          </div>

          <button
            className="carousel-nav next-btn"
            onClick={() => handleLessonNav('next')}
            disabled={currentLessonIndex === lessons.length - 1}
            aria-label="Next lesson"
          >
            ›
          </button>
        </div>

        {/* Carousel indicators - Dots showing current position and allowing direct navigation */}
        <div className="carousel-indicators">
          {lessons.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentLessonIndex ? 'active' : ''}`}
              onClick={() => setCurrentLessonIndex(index)}
              aria-label={`Go to lesson ${index + 1}`}
            >
              <span className="sr-only">Lesson {index + 1}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ========== GOALS FOR TODAY SECTION ==========
          Displays a checklist of daily goals with completion tracking.
          To customize: Edit the goals array in the useState hook above.
      */}
      <section className="goals-section">
        <h2 className="section-title">Goals for today</h2>
        
        <div className="goals-list">
          {goals.map(goal => (
            <div key={goal.id} className="goal-item">
              <input
                type="checkbox"
                id={`goal-${goal.id}`}
                className="goal-checkbox"
                checked={goal.completed}
                onChange={() => toggleGoal(goal.id)}
              />
              <label htmlFor={`goal-${goal.id}`} className={`goal-label ${goal.completed ? 'completed' : ''}`}>
                {goal.title}
              </label>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
