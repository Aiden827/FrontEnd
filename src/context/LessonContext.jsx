import { createContext, useContext, useState } from 'react'

const LessonContext = createContext()

export function LessonProvider({ children }) {
  const [lessonOn, setLessonOn] = useState('Lesson 4.2')
  const [reviewOn, setReviewOn] = useState('Lesson 4.2')

  return (
    <LessonContext.Provider value={{ lessonOn, setLessonOn, reviewOn, setReviewOn }}>
      {children}
    </LessonContext.Provider>
  )
}

export const useLesson = () => useContext(LessonContext)
