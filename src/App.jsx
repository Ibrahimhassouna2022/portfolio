import NavBar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Services from './components/Services/Services'
import Projects from './components/Services/Projects'
import Experience from './components/Services/Experience'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import AiChat from './components/AiChat/AiChat'
import './App.css'

function App() {
  return (
    <div className="site-bg overflow-x-hidden">
      <NavBar />
      <main className="px-5 sm:px-8 md:px-10">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <AiChat />
    </div>
  )
}

export default App
