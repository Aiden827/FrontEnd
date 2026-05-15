import { Routes, Route } from 'react-router-dom'
import { LessonProvider } from './context/LessonContext'
import Layout from './layout/Layout'
import Home from './pages/homePage/Home'
import StudyPage from './pages/studyPage/studyPage'
import Friends from './pages/socialPage/friends'
import Settings from './pages/settingsPage/Settings'
import FriendProfile from './pages/socialPage/friendProfile/friendProfile'
import LessonSelection from './pages/studyPage/lessonSelection/lessonSelection'
import ReviewSelection from './pages/studyPage/reviewSelection/reviewSelection'
import NotFound from './pages/NotFound'

function App() {
  return (
    <LessonProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="studyPage" element={<StudyPage />} />
          <Route path="studyPage/lesson" element={<LessonSelection />} />
          <Route path="studyPage/review" element={<ReviewSelection />} />
          <Route path="friends" element={<Friends />} />
          <Route path="friends/:name" element={<FriendProfile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LessonProvider>
  )
}

export default App
