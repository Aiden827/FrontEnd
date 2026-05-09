import { useState } from 'react'
import CustomNavBar from './CustomNavBar'
import HomePage from './HomePage/HomePage'
import StudyPage from './StudyPage/StudyPage'
import LessonPage from './StudyPage/LessonsPage/LessonPage'
import ProblemPage from './StudyPage/LessonsPage/problemPage/ProblemPage'
import SocialPage from './SocialPage/SocialPage'
import FriendProfilePage from './SocialPage/FriendProfilePage'
import SettingsPage from './SettingsPage/SettingsPage'
import './App.css'

function App() {
  // STATE: Track the currently active page
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedFriend, setSelectedFriend] = useState(null)

  // HANDLER: Update the current page when navigation button is clicked
  const handleNavigate = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="app">
      {/* NAVIGATION: CustomNavBar component with page navigation */}
      <CustomNavBar currentPage={currentPage} onNavigate={handleNavigate} />
      
      {/* MAIN CONTENT: Render different pages based on currentPage state */}
      <main className="main-content">
        {/* HOME PAGE: Display HomePage component when on home page */}
        {currentPage === 'home' && <HomePage onLessonSelect={() => setCurrentPage('problem')} />}
        
        {/* STUDY PAGE: Display StudyPage component when on study page */}
        {currentPage === 'study' && <StudyPage />}
        
        {/* SOCIAL PAGE */}
        {currentPage === 'social' && (
          <SocialPage
            onProfileOpen={(friendName) => {
              setSelectedFriend(friendName)
              setCurrentPage('friendProfile')
            }}
          />
        )}

        {currentPage === 'friendProfile' && (
          <FriendProfilePage
            friendName={selectedFriend}
            onClose={() => setCurrentPage('social')}
          />
        )}

        {/* LESSON PAGE */}
        {currentPage === 'lesson' && (
          <LessonPage 
            onClose={() => setCurrentPage('home')}
            onProblemSelect={() => setCurrentPage('problem')}
          />
        )}

        {/* PROBLEM PAGE */}
        {currentPage === 'problem' && (
          <ProblemPage onClose={() => setCurrentPage('lesson')} />
        )}

        {/* SETTINGS PAGE */}
        {currentPage === 'settings' && <SettingsPage />}
      </main>
    </div>
  )
}

export default App
