import { motion } from 'framer-motion'
import Experience from '../components/sections/Experience'

export default function ExperiencePage() {
  return (
    <section className="min-h-screen relative overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Experience />
      </motion.div>
    </section>
  )
}
