import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import './App.css'
import Navbar from './components/Navbar'
import Themes from './components/Themes'
import About from './pages/About'
import Certificates from './pages/Certificates'
import Contact from './pages/Contact'
import Experience from './pages/Experience'
import Home from './pages/Home'
import Projects from './pages/Projects'

function App() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    let frame = 0

    const scrollToInitialHash = () => {
      const target = document.getElementById(hash.slice(1))
      if (!target) return

      const root = document.documentElement
      const previousBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      target.scrollIntoView({ block: 'start' })
      root.style.scrollBehavior = previousBehavior
    }

    frame = requestAnimationFrame(scrollToInitialHash)

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className='App'>
          <Navbar/>
          <Themes/>
          <Home/>
          <About/>
          <Experience/>
          <Projects/>
          <Certificates/>
          <Contact/>
      </div>
    </MotionConfig>
  )
}

export default App
