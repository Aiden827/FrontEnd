import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './reviewSelection.css'

const REVIEWS = [
  { id: 'Review 4.1', topic: 'Intro to Quadratics' },
  { id: 'Review 4.2', topic: 'Factoring Quadratics' },
  { id: 'Review 4.3', topic: 'The Quadratic Formula' },
  { id: 'Review 4.4', topic: 'Completing the Square' },
  { id: 'Review 4.5', topic: 'Graphing Parabolas' },
]

function ReviewSelection() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  return (
    <div className="selection-page">
      <button className="selection-back" onClick={() => navigate('/studyPage')}>x</button>
      <h1 className="selection-title">Review</h1>
      <hr className="selection-divider" />
      <ul className="selection-list">
        {REVIEWS.map((r) => (
          <li
            key={r.id}
            className={`selection-item${selected.includes(r.id) ? ' selection-item--selected' : ''}`}
            onClick={() => toggle(r.id)}
          >
            <span className="selection-item-check">{selected.includes(r.id) ? '✓' : ''}</span>
            <span className="selection-item-text">
              <span className="selection-item-id">{r.id}</span>
              <span className="selection-item-topic">{r.topic}</span>
            </span>
          </li>
        ))}
      </ul>

      <button
        className={`start-btn${selected.length === 0 ? ' start-btn--disabled' : ''}`}
        disabled={selected.length === 0}
        onClick={() => alert(`Starting: ${selected.join(', ')}`)}
      >
        Go!
      </button>
    </div>
  )
}

export default ReviewSelection
