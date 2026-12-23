import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import NewsFeed from './pages/NewsFeed.jsx'
import Following from './pages/Following.jsx'
import CreatePost from './pages/CreatePost.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/newsfeed" element={<NewsFeed />} />
      <Route path="/following" element={<Following />} />
      <Route path="/createpost" element={<CreatePost />} />
    </Routes>
  )};

export default App;
