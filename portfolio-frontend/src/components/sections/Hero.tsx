import { useState, useEffect, useMemo } from 'react'
import { ArrowRight, ChevronDown, Eye, Github } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const roles = [
  { title: 'Data Analyst', article: 'a' },
  { title: 'SQL Developer', article: 'a' },
  { title: 'Python Developer', article: 'a' },
  { title: 'ERP Automation Specialist', article: 'an' },
]

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 94 + 3}%`,
        top: `${(i * 53 + 7) % 90 + 5}%`,
        duration: 8 + (i % 5) * 3,
        delay: (i % 4) * 0.7,
      })),
    []
  )

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const activeRole = roles[currentRole]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Animated Background with Perspective Grid, Ambient Glow, and Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial Ambient Glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.25) 45%, transparent 75%)',
          }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-25 dark:opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(var(--color-border)) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(var(--color-border)) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 50% 45%, black 40%, transparent 100%)',
          }}
        />

        {/* Floating Particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-1.5 h-1.5 rounded-full bg-primary/35"
            style={{ left: p.left, top: p.top }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.25, 0.75, 0.25],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Availability Indicator */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/25 rounded-full text-xs sm:text-sm font-medium text-primary mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <Eye size={14} />
            <span>Available for new opportunities</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.12] mb-6"
          >
            <span className="gradient-text text-balance">
              Turning Data Into Insights. Turning Ideas Into Solutions.
            </span>
          </motion.h1>

          {/* Subtitle with Role Cycling */}
          <motion.div
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-secondary leading-relaxed mb-10 max-w-3xl mx-auto px-2"
          >
            <p className="text-balance">
              I'm <span className="text-text font-semibold">Jemish Mangukiya</span> — {activeRole.article}{' '}
              <span className="inline-block align-baseline">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRole.title}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="gradient-text font-semibold"
                  >
                    {activeRole.title}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              with 2.5+ years of experience in ERP systems, reporting automation, SQL analysis, and business process optimization.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a href="#projects" className="btn btn-primary group w-full sm:w-auto">
              Explore My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://github.com/jemish-mangukiya/Jemish_Mangukiya_Resume/raw/main/Jemish_Mangukiya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary w-full sm:w-auto"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4"
          >
            <a
              href="https://github.com/jemish-mangukiya"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 group"
              aria-label="GitHub"
            >
              <Github
                size={22}
                className="text-text-secondary group-hover:text-primary group-hover:scale-110 transition-all"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/jemish005/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 group"
              aria-label="LinkedIn"
            >
              <svg
                className="w-5 h-5 text-text-secondary group-hover:text-primary group-hover:scale-110 transition-all"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ y: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 text-text-secondary hover:text-primary transition-colors"
      >
        <ChevronDown size={24} />
      </motion.a>
    </section>
  )
}
