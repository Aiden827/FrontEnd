import { useState } from 'react'
import './Home.css'
import { useLesson } from '../../context/LessonContext'

const lessons = ['Lesson 4.1', 'Lesson 4.2', 'Lesson 4.3', 'Lesson 4.4', 'Lesson 4.5']

function Home() {
  const streakProgress = (15 / 30) * 100
  const timeProgress = (0 / 30) * 100
  const [carouselIndex, setCarouselIndex] = useState(0)
  const { lessonOn } = useLesson()

  const prev = () => setCarouselIndex(i => Math.max(i - 1, 0))
  const next = () => setCarouselIndex(i => Math.min(i + 1, lessons.length - 1))

  return (
    <div className="home">
      <h1>Home</h1>

      <div className="card-row">
        <div className="card">
          <h3 className="card-title">Streak</h3>
          <h5 className="card-value">15 days</h5>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${streakProgress}%` }}></div>
          </div>
          <span className="progress-label">15 / 30 days</span>
        </div>
        <div className="card">
          <h3 className="card-title">Time Today</h3>
          <h5 className="card-value">0 min</h5>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${timeProgress}%` }}></div>
          </div>
          <span className="progress-label">0 / 30 min</span>
        </div>
      </div>

      <div className="continueLearningCard">
        <h2 className="CLC-title">Continue Learning?</h2>
        <div className="carousel">
          <button className="carousel-btn" onClick={prev} disabled={carouselIndex === 0}>‹</button>
          <div className="carousel-track-wrapper">
            <div
              className="carousel-track"
              style={{ transform: `translateX(calc(-${carouselIndex} * (100% + 0.75rem)))` }}
            >
              {lessons.map((lesson, i) => (
                <div
                  key={i}
                  className={`CLC-Choice${lesson === lessonOn ? ' CLC-Choice--active' : ''}`}
                >
                  {lesson}
                </div>
              ))}
            </div>
          </div>
          <button className="carousel-btn" onClick={next} disabled={carouselIndex === lessons.length - 1}>›</button>
        </div>
      </div>

      <div className="goalsCard">
        <h2>Goals for today: </h2>
        <div className="goalCheckBox">
          <input type="checkbox" id="goal1" />
          <label htmlFor="goal1">Complete 3 lessons</label>
        </div>
        <div className="goalCheckBox">
          <input type="checkbox" id="goal2" />
          <label htmlFor="goal2">Goal 2</label>
        </div>
        <div className="goalCheckBox">
          <input type="checkbox" id="goal3" />
          <label htmlFor="goal3">Complete 3 lessons</label>
        </div>
      </div>
    </div>
  )
}

export default Home
