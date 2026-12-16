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

  useEffect(() => {
    const handleAnchorClick = (event) => {
      const anchor = event.target instanceof Element
        ? event.target.closest('a[href^="#"]')
        : null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const target = document.getElementById(hash.slice(1))
      if (!target) return

      const focusTarget = target.matches('main')
        ? target
        : target.querySelector('h1, h2, h3') || target

      if (!focusTarget.hasAttribute('tabindex')) {
        focusTarget.setAttribute('tabindex', '-1')
      }

      window.setTimeout(() => {
        focusTarget.focus({ preventScroll: true })
      }, 50)
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className='App'>
          <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
          <Navbar/>
          <Themes/>
          <main id="conteudo" tabIndex={-1}>
            <Home/>
            <About/>
            <Experience/>
            <Projects/>
            <Certificates/>
            <Contact/>
          </main>
      </div>
    </MotionConfig>
  )
}

export default App
