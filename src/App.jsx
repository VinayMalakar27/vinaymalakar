import StarField from './components/StarField'
import SparkleCursor from './components/SparkleCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Stack from './components/Stack'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <StarField />
      <SparkleCursor />
      <Navbar />
      <main className="relative z-[1] mx-auto max-w-[1100px] px-5 sm:px-6">
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <footer className="relative z-[1] py-9 text-center text-sm text-muted">© 2026 Vinay Malakar</footer>
    </>
  )
}
