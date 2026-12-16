import { motion } from 'framer-motion'
import About from '../components/sections/About'

export default function AboutPage() {
  return (
    <section className="min-h-screen relative overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <About />
      </motion.div>
    </section>
  )
}
