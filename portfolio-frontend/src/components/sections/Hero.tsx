import { useState, useEffect, useMemo, useRef } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Database,
  Code2,
  BarChart3,
  Github,
  Sparkles,
} from 'lucide-react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

const roles = [
  { title: 'Data Analyst', article: 'a' },
  { title: 'SQL Developer', article: 'a' },
  { title: 'Python Developer', article: 'a' },
  { title: 'ERP Automation Specialist', article: 'an' },
]

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [profileExpanded, setProfileExpanded] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const profileRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 20 })

  const rotateX = useTransform(smoothY, [0, 1], [10, -10])
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${((i * 37 + 11) % 92) + 4}%`,
        top: `${((i * 53 + 7) % 88) + 6}%`,
        duration: 8 + (i % 5) * 3,
        delay: (i % 4) * 0.7,
      })),
    []
  )

  const handleProfileMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !profileRef.current) return
    const rect = profileRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const handleProfileLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.25) 45%, transparent 75%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-25 dark:opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(var(--color-border)) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(var(--color-border)) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          }}
        />
        {!shouldReduceMotion &&
          particles.map((p) => (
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
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Availability Indicator */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-primary/10 border border-primary/25 rounded-full text-xs sm:text-sm font-medium text-primary mb-6 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for new opportunities</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.12] mb-6"
            >
              <span className="gradient-text text-balance">
                Turning Data Into Insights. Turning Ideas Into Solutions.
              </span>
            </motion.h1>

            {/* Subtitle with Role Cycling */}
            <motion.div
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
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
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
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
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="https://github.com/jemish-mangukiya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 group"
                aria-label="GitHub"
              >
                <Github
                  size={20}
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
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Interactive Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              ref={profileRef}
              onMouseMove={handleProfileMove}
              onMouseLeave={handleProfileLeave}
              style={{ perspective: 1100 }}
              className="relative w-full max-w-[360px] sm:max-w-[400px]"
            >
              {/* Ambient Glow Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/25 via-secondary/20 to-tertiary/25 blur-2xl opacity-70"
              />

              {/* 3D Tilting Container */}
              <motion.div
                onClick={() => setProfileExpanded((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setProfileExpanded((prev) => !prev)
                  }
                }}
                aria-label="Toggle Jemish Mangukiya quick profile details"
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformStyle: 'preserve-3d',
                      }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="relative cursor-pointer rounded-3xl bg-card/85 backdrop-blur-xl border border-border/80 p-4 shadow-2xl shadow-primary/10 transition-colors hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {/* Portrait Frame */}
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-surface">
                  <img
                    src="/profile.png"
                    alt="Jemish Mangukiya - Data Analyst, SQL Developer, and Python Developer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                  {/* Bottom Name Tag inside Portrait */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div>
                      <p className="font-semibold text-base leading-tight">Jemish Mangukiya</p>
                      <p className="text-xs text-gray-300">B.Tech Computer Engineering</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/15 backdrop-blur-md border border-white/20">
                      <Sparkles size={12} className="text-tertiary" />
                      {profileExpanded ? 'Hide Bio' : 'Quick Info'}
                    </span>
                  </div>
                </div>

                {/* Expandable Quick Info Drawer on Click */}
                <AnimatePresence>
                  {profileExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 mt-4 border-t border-border/60 grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 rounded-xl bg-surface/80">
                          <div className="text-sm font-bold text-primary">2.5+ Yrs</div>
                          <div className="text-[11px] text-text-secondary">Experience</div>
                        </div>
                        <div className="p-2 rounded-xl bg-surface/80">
                          <div className="text-sm font-bold text-secondary">20+</div>
                          <div className="text-[11px] text-text-secondary">Solutions</div>
                        </div>
                        <div className="p-2 rounded-xl bg-surface/80">
                          <div className="text-sm font-bold text-tertiary">10K+</div>
                          <div className="text-[11px] text-text-secondary">Synced Rows</div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Floating 3D Badges (Pop out on Z-axis) */}
                <div
                  style={{ transform: 'translateZ(36px)' }}
                  className="hidden sm:flex items-center gap-2 absolute -left-6 top-8 px-3.5 py-2 rounded-xl bg-card/95 backdrop-blur-md border border-border/80 shadow-xl"
                >
                  <Database size={16} className="text-primary" />
                  <span className="text-xs font-semibold text-text">SQL & PostgreSQL</span>
                </div>

                <div
                  style={{ transform: 'translateZ(42px)' }}
                  className="hidden sm:flex items-center gap-2 absolute -right-5 top-1/3 px-3.5 py-2 rounded-xl bg-card/95 backdrop-blur-md border border-border/80 shadow-xl"
                >
                  <Code2 size={16} className="text-secondary" />
                  <span className="text-xs font-semibold text-text">Python · Odoo ERP</span>
                </div>

                <div
                  style={{ transform: 'translateZ(30px)' }}
                  className="hidden sm:flex items-center gap-2 absolute -left-4 bottom-24 px-3.5 py-2 rounded-xl bg-card/95 backdrop-blur-md border border-border/80 shadow-xl"
                >
                  <BarChart3 size={16} className="text-tertiary" />
                  <span className="text-xs font-semibold text-text">97K+ Tickets Analyzed</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { y: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="hidden md:inline-flex absolute bottom-6 left-1/2 -translate-x-1/2 p-2 text-text-secondary hover:text-primary transition-colors"
      >
        <ChevronDown size={24} />
      </motion.a>
    </section>
  )
}
