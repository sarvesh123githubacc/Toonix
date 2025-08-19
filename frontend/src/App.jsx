import './App.css'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import PublishVideo from './pages/publishVideo'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import AdddataInDb from './pages/AdddataInDb'
import DetailedVideoPage from './pages/DetailedVideoPage'
import EditComment from './pages/EditComment'
import ProfilePage from './pages/ProfilePage'

function App() {

  return (
    <div className='min-h-screen bg-[#1B1F22] font-mono'>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/' element={<Landing/>}/>
        <Route path='/publishVideo' element={<PublishVideo/>}/>
        <Route path='/addvids' element={<AdddataInDb/>}/>
        <Route path='/:channel_id/video/:video_id' element={<DetailedVideoPage/>}/>
        <Route path='/:channel_id/video/:video_id/comment/:comment_id' element={<EditComment/>}/>
        <Route path='/profile/:username' element={<ProfilePage/>}/>
      </Routes>
    </div>
    
  )
}

export default App                                                                      
