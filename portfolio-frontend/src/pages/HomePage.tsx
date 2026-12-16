import Tracker from '../sections/Tracker'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Experience from '../components/sections/Experience'
import Projects from '../components/sections/Projects'
import Skills from '../components/sections/Skills'
import Education from '../components/sections/Education'
import Contact from '../components/sections/Contact'

export default function HomePage() {
  return (
    <section className="min-h-screen relative overflow-hidden">
      <Hero />
      <Tracker page="Hero" title="Home" />
      <About />
      <Tracker page="About" title="About" />
      <Experience />
      <Tracker page="Experience" title="Experience" />
      <Projects />
      <Tracker page="Projects" title="Projects" />
      <Skills />
      <Tracker page="Skills" title="Skills" />
      <Education />
      <Tracker page="Education" title="Education" />
      <Contact />
      <Tracker page="Contact" title="Contact" />
    </section>
  )
}
