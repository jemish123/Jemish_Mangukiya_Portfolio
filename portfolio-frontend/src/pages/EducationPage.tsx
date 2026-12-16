import { motion } from 'framer-motion'
import Education from '../components/sections/Education'

export default function EducationPage() {
  return (
    <section className="min-h-screen relative overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Education />
      </motion.div>
    </section>
  )
}
