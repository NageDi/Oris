import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AOS from 'aos'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Community from './pages/Community'

function App() {
  const location = useLocation()

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 50
    })
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    AOS.refresh()
  }, [location.pathname])

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/community" element={<Community />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
