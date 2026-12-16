import { motion } from 'framer-motion'
import Skills from '../components/sections/Skills'

export default function SkillsPage() {
  return (
    <section className="min-h-screen relative overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Skills />
      </motion.div>
    </section>
  )
}
