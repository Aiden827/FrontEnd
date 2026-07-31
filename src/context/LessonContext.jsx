import React from 'react';
import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { recallGoals, createGoals, updateGoals, deleteGoal } from '../../api';
const LessonContext = createContext()

export function LessonProvider({ children }) {

  const [lessonOn, setLessonOn] = useState(1);
  const [reviewOn, setReviewOn] = useState(1);
  const [goals, setGoals] = useState([])
  const [goalChecked, setGoalChecked] = useState({})
  const [timeToday, setTimeToday] = useState(0)
  const debounceTimeoutRef = useRef(null);

  // Fetch goals on mount
  useEffect(() => { 
    const loadInGoals = async() => {
      try {
        const data = await recallGoals();
        setGoals(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Could not load goals:', err)
      }
    }; 
    loadInGoals();
  }, [])

  const toggleGoal = (id) => setGoalChecked(prev => ({ ...prev, [id]: !prev[id] }))
  
  // Debounced individual goal update (0.5s delay)
  const updateGoalAmount = (goalId, amount) => {
    setGoals(prev => prev.map(g => g.goal_id === goalId ? { ...g, goal_amnt: amount } : g))
    
    if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
    
    debounceTimeoutRef.current = setTimeout(async () => {
      try {
        await updateGoals({ goal_id: goalId, goal_amnt: amount });
      } catch(err) {
        console.error('Error updating goal:', err);
      }
    }, 500);
  }

  // Add new goal (calls backend)
  const addGoalFunc = async (goalAmount, goalType) => {
    try {
      const response = await createGoals({ goal_amnt: goalAmount, goalType });
      setGoals(prev => [...prev, response]);
    } catch(err) {
      console.error('Error creating goal:', err);
    }
  }

  // Delete goal (calls backend to soft delete)
  const deleteGoalFunc = async (goalId) => {
    try {
      await deleteGoal(goalId);
      setGoals(prev => prev.filter(g => g.goal_id !== goalId))
    } catch(err) {
      console.error('Error deleting goal:', err);
    }
  }

  const addTime = (seconds) => setTimeToday(prev => prev + seconds)

  return (
    <LessonContext.Provider value={{ lessonOn, setLessonOn, reviewOn, setReviewOn, goals, goalChecked, toggleGoal, updateGoalAmount, addGoal: addGoalFunc, deleteGoal: deleteGoalFunc, timeToday, addTime }}>
      {children}
    </LessonContext.Provider>
  )
}

export const useLesson = () => useContext(LessonContext)