import { useState, useEffect } from 'react'
import { Menu, X, Moon, Sun, Download } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavigationProps {
  scrollY: number
  theme: 'dark' | 'light'
  toggleTheme: () => void
  mobileMenuOpen: boolean
  onMobileMenuToggle: () => void
  onCloseMobileMenu: () => void
  authenticated: boolean
}

const sections = [
  { name: 'Home', href: '#/', component: 'HomePage' },
  { name: 'About', href: '#/about', component: 'AboutPage' },
  { name: 'Experience', href: '#/experience', component: 'ExperiencePage' },
  { name: 'Projects', href: '#/projects', component: 'ProjectsPage' },
  { name: 'Skills', href: '#/skills', component: 'SkillsPage' },
  { name: 'Education', href: '#/education', component: 'EducationPage' },
  { name: 'Contact', href: '#/contact', component: 'ContactPage' },
]

const adminSections = [
  { name: 'Analytics', href: '#/analytics', component: 'AnalyticsPage' },
]

export default function Navigation({
  scrollY,
  theme,
  toggleTheme,
  mobileMenuOpen,
  onMobileMenuToggle,
  onCloseMobileMenu,
  authenticated,
}: NavigationProps) {
  const [activeSection, setActiveSection] = useState('Home')
  const [scrollProgress, setScrollProgress] = useState(0)

  const scrolled = scrollY > 40

  useEffect(() => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0
    setScrollProgress(progress)

    const currentHash = window.location.hash || '#/'

    for (const section of sections) {
      if (section.href === currentHash) {
        setActiveSection(section.name)
        break
      }
    }
    // Also check admin sections
    for (const section of adminSections) {
      if (section.href === currentHash) {
        setActiveSection(section.name)
        break
      }
    }
  }, [scrollY])

  // Update active section on hash change (client-side navigation)
  useEffect(() => {
    const updateActiveSection = () => {
      const currentHash = window.location.hash || '#/'

      for (const section of sections) {
        if (section.href === currentHash) {
          setActiveSection(section.name)
          return
        }
      }
      // Also check admin sections
      for (const section of adminSections) {
        if (section.href === currentHash) {
          setActiveSection(section.name)
          return
        }
      }
      // Default to Home
      setActiveSection('Home')
    }

    window.addEventListener('hashchange', updateActiveSection)

    // Initial call
    updateActiveSection()

    return () => window.removeEventListener('hashchange', updateActiveSection)
  }, [])

  const navigateTo = (href: string) => {
    window.location.hash = href
    onCloseMobileMenu()
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-tertiary z-[100] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Main Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-lg shadow-black/5'
            : 'bg-background/40 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault()
                navigateTo('#/')
              }}
              className="text-xl font-bold tracking-tight gradient-text"
            >
              JM
            </a>

            {/* Desktop Navigation (visible >= 1024px) */}
            <div className="hidden lg:flex items-center gap-7">
              {sections.map((section) => (
                <a
                  key={section.name}
                  href={section.href}
                  onClick={(e) => {
                    e.preventDefault()
                    navigateTo(section.href)
                  }}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    activeSection === section.name
                      ? 'text-primary'
                      : 'text-text-secondary hover:text-text'
                  }`}
                >
                  {section.name}
                  {activeSection === section.name && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </a>
              ))}
              {/* Analytics - admin only */}
              {authenticated && (
                <a
                  key="analytics"
                  href="#/analytics"
                  onClick={(e) => {
                    e.preventDefault()
                    navigateTo('#/analytics')
                  }}
                  className={`text-sm font-medium transition-colors relative py-1 px-3 py-2 rounded-xl border border-primary/30 ${
                    activeSection === 'Analytics'
                      ? 'text-primary bg-primary/10 border-primary/50'
                      : 'text-text-secondary hover:text-text'
                  }`}
                >
                  Analytics
                </a>
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-card/70 border border-border/60 hover:border-primary/50 text-text-secondary hover:text-text transition-all"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Download Resume */}
              <a
                href="https://raw.githubusercontent.com/jemish123/Jemish_Mangukiya_Portfolio/main/Jemish_Mangukiya_Resume.pdf"
                download="Jemish_Mangukiya_Resume.pdf"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                <Download size={16} />
                <span>Resume</span>
              </a>

              {/* Compact Screen Menu Button (visible < 1024px) */}
              <button
                onClick={onMobileMenuToggle}
                className="lg:hidden p-2.5 rounded-xl bg-card/70 border border-border/60 hover:border-primary/50 text-text-secondary hover:text-text transition-all"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Compact Screen Sidebar Drawer (strictly < 1024px via lg:hidden) */}
      <div className="lg:hidden">
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={onCloseMobileMenu}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              />
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className="fixed top-0 right-0 h-full w-72 max-w-[85vw] z-50 bg-card border-l border-border shadow-2xl"
              >
                <div className="flex flex-col h-full p-6">
                  <div className="flex items-center justify-between mb-8">
                    <a
                      href="#/"
                      onClick={(e) => {
                        e.preventDefault()
                        navigateTo('#/')
                      }}
                      className="text-xl font-bold gradient-text"
                    >
                      JM
                    </a>
                    <button
                      onClick={onCloseMobileMenu}
                      className="p-2 rounded-xl hover:bg-surface text-text-secondary hover:text-text transition-colors"
                      aria-label="Close menu"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
                    {sections.map((section) => (
                      <a
                        key={section.name}
                        href={section.href}
                        onClick={(e) => {
                          e.preventDefault()
                          navigateTo(section.href)
                        }}
                        className={`text-base font-medium py-3 px-4 rounded-xl transition-colors ${
                          activeSection === section.name
                            ? 'bg-primary/15 text-primary border border-primary/20'
                            : 'text-text-secondary hover:text-text hover:bg-surface'
                        }`}
                      >
                        {section.name}
                      </a>
                    ))}
                    {/* Analytics - admin only */}
                    {authenticated && (
                      <a
                        key="analytics"
                        href="/analytics"
                        onClick={(e) => {
                          e.preventDefault()
                          navigateTo('/analytics')
                        }}
                        className={`text-base font-medium py-3 px-4 rounded-xl transition-colors ${
                          activeSection === 'Analytics'
                            ? 'bg-primary/15 text-primary border border-primary/20'
                            : 'text-text-secondary hover:text-text hover:bg-surface'
                        }`}
                      >
                        Analytics
                      </a>
                    )}
                  </div>

                  <div className="pt-6 border-t border-border mt-6">
                    <a
                      href="https://raw.githubusercontent.com/jemish123/Jemish_Mangukiya_Portfolio/main/Jemish_Mangukiya_Resume.pdf"
                      download="Jemish_Mangukiya_Resume.pdf"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primaryLight transition-all w-full"
                    >
                      <Download size={18} />
                      Download Resume
                    </a>
                  </div>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
