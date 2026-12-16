import { motion } from 'framer-motion'
import Contact from '../components/sections/Contact'

export default function ContactPage() {
  return (
    <section className="min-h-screen relative overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Contact />
      </motion.div>
    </section>
  )
}
