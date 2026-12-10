import Background from './components/Background'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Security from './components/Security'
import Experience from './components/Experience'
import Contact from './components/Contact'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Background />
      <Navbar />
      <main>
        <Home />
        <Skills />
        <Projects />
        <Security />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}

export default App
