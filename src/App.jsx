import Navbar from './Components/Navbar'
import NewsBoard from './Components/NewsBoard'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<NewsBoard/>}/>
        <Route path="/:category" element={<NewsBoard/>}/>
      </Routes>
    </>
  )
}

export default App
