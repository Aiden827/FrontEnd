import { Routes, Route, Navigate } from 'react-router-dom'
import { LessonProvider } from './context/LessonContext'
import Layout from './layout/Layout'
import Home from './pages/homePage/Home'
import StudyPage from './pages/studyPage/studyPage'
import Friends from './pages/socialPage/friends'
import Settings from './pages/settingsPage/Settings'
import PastProgress from './pages/settingsPage/PastProgress'
import FriendProfile from './pages/socialPage/friendProfile/friendProfile'
import LessonSelection from './pages/studyPage/lessonSelection/lessonSelection'
import ReviewSelection from './pages/studyPage/reviewSelection/reviewSelection'
import LessonQs from './pages/studyPage/lessonSelection/lessonQs/lessonQs'
import LessonEnd from './pages/studyPage/lessonSelection/lessonEnd/lessonEnd'
import ReviewQs from './pages/studyPage/reviewSelection/reviewQs/reviewQs'
import ReviewEnd from './pages/studyPage/reviewSelection/reviewQs/reviewEnd/reviewEnd'
import EditUsername from './pages/settingsPage/EditUsername'
import EditEmail from './pages/settingsPage/EditEmail'
import ChangePassword from './pages/settingsPage/ChangePassword'
import Personalization from './pages/settingsPage/Personalization'
import Visibility from './pages/settingsPage/Visibility'
import PrivacyPolicy from './pages/settingsPage/PrivacyPolicy'
import TermsOfService from './pages/settingsPage/TermsOfService'
import DailyGoals from './pages/settingsPage/DailyGoals'
import PastLessonGuide from './pages/studyPage/PastLessonGuide/pastLessonGuide'
import SignIn from './pages/SignIn/signIn'
import NotFound from './pages/NotFound'

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/signin" />
}

function App() {
  return (
    <LessonProvider>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index element={<Home />} />
          <Route path="studyPage" element={<StudyPage />} />
          <Route path="studyPage/lesson" element={<LessonSelection />} />
          <Route path="studyPage/lesson/:lessonId" element={<LessonQs />} />
          <Route path="studyPage/lesson/end" element={<LessonEnd />} />
          <Route path="studyPage/review" element={<ReviewSelection />} />
          <Route path="studyPage/review/qs" element={<ReviewQs />} />
          <Route path="studyPage/review/end" element={<ReviewEnd />} />
          <Route path="friends" element={<Friends />} />
          <Route path="friends/:name" element={<FriendProfile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="settings/progress" element={<PastProgress />} />
          <Route path="settings/username" element={<EditUsername />} />
          <Route path="settings/email" element={<EditEmail />} />
          <Route path="settings/password" element={<ChangePassword />} />
          <Route path="settings/personalization" element={<Personalization />} />
          <Route path="settings/visibility" element={<Visibility />} />
          <Route path="settings/privacy" element={<PrivacyPolicy />} />
          <Route path="settings/terms" element={<TermsOfService />} />
          <Route path="settings/goals" element={<DailyGoals />} />
          <Route path="studyPage/pastLesson" element={<PastLessonGuide />} />
          <Route path="/studyPage/lesson/questions/:lessonId" element={<LessonQs />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LessonProvider>
  )
}

export default App
