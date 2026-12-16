import { motion } from 'framer-motion'
import Projects from '../components/sections/Projects'

export default function ProjectsPage() {
  return (
    <section className="min-h-screen relative overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Projects />
      </motion.div>
    </section>
  )
}
