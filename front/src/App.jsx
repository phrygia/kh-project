import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Login from './pages/Login'
import Signup from './pages/Signup'
import SignupComplete from './pages/SignupComplete'
import ProfileEdit from './pages/ProfileEdit'
import BookSearch from './pages/BookSearch'
import BookDetail from './pages/BookDetail'
import MissionList from './pages/MissionList'
import MissionCreate from './pages/MissionCreate'
import MissionDetail from './pages/MissionDetail'
import MissionEdit from './pages/MissionEdit'
import MissionDelete from './pages/MissionDelete'
import NotFound from './pages/NotFound'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route element={<Layout guest />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup/complete" element={<SignupComplete />} />
      </Route>

      <Route element={<Layout />}>
        <Route path="/mypage/edit" element={<ProfileEdit />} />
        <Route path="/books" element={<BookSearch key="results" />} />
        <Route path="/books/before" element={<BookSearch key="before" view="before" />} />
        <Route path="/books/empty" element={<BookSearch key="empty" view="empty" />} />
        <Route path="/books/detail" element={<BookDetail />} />
        <Route path="/missions" element={<MissionList />} />
        <Route path="/missions/new" element={<MissionCreate />} />
        <Route path="/missions/detail" element={<MissionDetail />} />
        <Route path="/missions/edit" element={<MissionEdit />} />
        <Route path="/missions/delete" element={<MissionDelete />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
