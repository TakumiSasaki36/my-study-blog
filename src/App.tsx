import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/home-page/HomePage'
// Profile は一時的に非公開（再公開時はこの import とルートを戻す）
// import { ProfilePage } from './pages/profile-page/ProfilePage'
import { BookPage } from './pages/book-page/BookPage'
import { PostPages } from './pages/post-page/PostPage'
import { PostDetailPage } from './pages/post-detail/PostDetailPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      {/* <Route path='/profile' element={<ProfilePage/>}/> */}
      <Route path='/books' element={<BookPage/>}/>
      <Route path='/posts' element={<PostPages/>}/>
      <Route path='/posts/:postId' element={<PostDetailPage />} />
      {/* 未定義の URL はホームへ（/profile や未実装の /categories, /contact を含む） */}
      <Route path='*' element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
