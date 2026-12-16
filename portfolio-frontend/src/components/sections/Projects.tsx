import { useState, useEffect } from 'react'
import {
  Code,
  BarChart3,
  Target,
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  Layers,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import TiltCard from '../ui/TiltCard'

interface Project {
  id: number
  title: string
  category: 'Data Analytics' | 'SQL & Strategy' | 'ERP & Automation'
  overview: string
  problem: string
  approach: string
  highlights: string[]
  technologyStack: string[]
  visualClass: 'analytics-dashboard' | 'sports-analytics' | 'workflow-automation'
  githubUrl: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'IT Support Ticket Analysis & Visualization',
    category: 'Data Analytics',
    overview:
      'Analyzed 97,000+ IT support tickets to uncover operational trends, performance bottlenecks, resolution patterns, and opportunities to improve support efficiency.',
    problem:
      'High ticket volume across multiple severity and priority tiers made it difficult to spot resolution bottlenecks and agent workload imbalances.',
    approach:
      'Cleaned and structured 97K+ records, built pivot-table aggregations, and designed an interactive Excel and Google Sheets dashboard with 8+ visualizations and dynamic slicers.',
    highlights: [
      'Analyzed 97K+ support ticket records',
      'Built an interactive Excel / Google Sheets dashboard',
      'Developed 8+ visualizations with KPI cards, slicers, and pivot tables',
      'Evaluated ticket severity, priority, resolution time, satisfaction, and agent performance',
      'Derived 10+ actionable insights and recommendations',
    ],
    technologyStack: ['Excel', 'Google Sheets', 'Pivot Tables', 'Data Analysis', 'Data Visualization'],
    visualClass: 'analytics-dashboard',
    githubUrl: 'https://github.com/jemish123?tab=repositories&q=IT+Support+Ticket',
  },
  {
    id: 2,
    title: 'RCB – IPL Strategy Analysis Using SQL',
    category: 'SQL & Strategy',
    overview:
      "Performed data-driven analysis of IPL match and ball-by-ball datasets to evaluate Royal Challengers Bengaluru's performance and derive strategic insights.",
    problem:
      'Evaluating team strategy requires dissecting multi-season match and ball-by-ball records across venues, toss decisions, and match phases.',
    approach:
      'Structured relational queries in DBeaver using MySQL and PostgreSQL concepts to compute 20+ analytical KPIs covering powerplay, death-over bowling, and batting dependency.',
    highlights: [
      'Analyzed ball-by-ball, match, player, venue, toss, and wicket data',
      'Developed 20+ analytical KPIs',
      'Evaluated venue-wise win percentages, toss impact, chase success, player consistency, and bowling efficiency',
      'Identified patterns in home/away performance, death-over bowling, and batting dependency',
      'Derived recommendations for team composition and match strategy',
    ],
    technologyStack: ['SQL', 'DBeaver', 'MySQL / PostgreSQL', 'Data Analysis'],
    visualClass: 'sports-analytics',
    githubUrl: 'https://github.com/jemish123?tab=repositories&q=RCB',
  },
  {
    id: 3,
    title: 'ERP Reporting & Automation',
    category: 'ERP & Automation',
    overview:
      'Developed automated data workflows and ERP integrations to reduce manual operations and improve business reporting.',
    problem:
      'Manual reconciliation of invoices, payments, and customer records across ERP and accounting systems created delays and operational overhead.',
    approach:
      'Built 25+ automated Python and Odoo ERP workflows alongside REST API and XML-RPC integrations (including Xero Accounting synchronization) backed by PostgreSQL.',
    highlights: [
      'Implemented 25+ automated data workflows',
      'Delivered reporting solutions across multiple client projects',
      'Developed third-party REST API and XML-RPC integrations',
      'Automated synchronization of 10K+ invoices, payments, and customer records',
    ],
    technologyStack: ['Python', 'Odoo ERP', 'PostgreSQL', 'REST APIs', 'XML-RPC', 'Xero'],
    visualClass: 'workflow-automation',
    githubUrl: 'https://github.com/jemish123?tab=repositories&q=ERP',
  },
]

const categories = ['All', 'Data Analytics', 'SQL & Strategy', 'ERP & Automation'] as const

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [activeProject])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <section id="projects" className="section relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header & Interactive Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
              Selected Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 p-1.5 bg-card/80 backdrop-blur-md border border-border/70 rounded-2xl w-fit"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors ${
                    isActive ? 'text-white' : 'text-text-secondary hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 bg-primary rounded-xl shadow-md shadow-primary/25"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="h-full"
              >
                <TiltCard className="flex flex-col overflow-hidden p-0 group">
                  {/* Project Header with Visual Preview */}
                  <div className="p-6 pb-4">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-primary/10 text-primary border border-primary/20 mb-2">
                          {project.category}
                        </span>
                        <h3 className="text-xl font-bold text-text leading-snug">
                          {project.title}
                        </h3>
                      </div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 bg-surface/80 border border-border/60 rounded-lg hover:border-primary/50 hover:text-primary text-text-secondary transition-all shrink-0"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github size={16} />
                      </a>
                    </div>

                    {/* Interactive Visual Preview */}
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      style={{ transform: 'translateZ(20px)' }}
                      className={`w-full h-40 rounded-xl bg-gradient-to-br text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                        project.visualClass === 'analytics-dashboard'
                          ? 'from-blue-800/30 to-slate-800/30'
                          : project.visualClass === 'sports-analytics'
                          ? 'from-blue-600/30 to-purple-600/30'
                          : 'from-emerald-800/30 to-blue-800/30'
                      } border border-border/50 relative overflow-hidden group-hover:border-primary/40 transition-colors`}
                      aria-label={`Open details for ${project.title}`}
                    >
                      <div className="absolute inset-0 p-4">
                        {project.visualClass === 'analytics-dashboard' && (
                          <>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <div className="px-2 py-0.5 rounded bg-primary/25 text-[11px] font-mono text-primary">
                                97K+ Tickets
                              </div>
                              <div className="flex gap-1">
                                <span className="w-6 h-3 bg-primary/25 rounded" />
                                <span className="w-6 h-3 bg-secondary/25 rounded" />
                                <span className="w-6 h-3 bg-tertiary/25 rounded" />
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2 items-end h-20 pt-2">
                              <div className="h-10 bg-primary/35 rounded-t-md group-hover:h-14 transition-all duration-300" />
                              <div className="h-16 bg-secondary/35 rounded-t-md group-hover:h-12 transition-all duration-300" />
                              <div className="h-12 bg-tertiary/35 rounded-t-md group-hover:h-16 transition-all duration-300" />
                            </div>
                          </>
                        )}

                        {project.visualClass === 'sports-analytics' && (
                          <>
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-xs font-medium text-text-secondary">
                                RCB Strategy KPIs
                              </span>
                              <span className="text-xs text-primary font-semibold">
                                20+ Metrics
                              </span>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <div className="flex justify-between text-xs mb-1">
                                  <span className="text-text-secondary">Powerplay Impact</span>
                                  <span className="text-text font-mono">75%</span>
                                </div>
                                <div className="w-full h-2 bg-border/40 rounded-full overflow-hidden">
                                  <div className="w-3/4 group-hover:w-4/5 h-full bg-primary rounded-full transition-all duration-500" />
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-xs mb-1">
                                  <span className="text-text-secondary">Death Over Economy</span>
                                  <span className="text-text font-mono">62%</span>
                                </div>
                                <div className="w-full h-2 bg-border/40 rounded-full overflow-hidden">
                                  <div className="w-3/5 group-hover:w-2/3 h-full bg-tertiary rounded-full transition-all duration-500" />
                                </div>
                              </div>
                            </div>
                          </>
                        )}

                        {project.visualClass === 'workflow-automation' && (
                          <>
                            <div className="flex justify-center items-center gap-3 mb-4 pt-2">
                              <div className="w-11 h-11 bg-primary/25 border border-primary/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Target size={18} className="text-primary" />
                              </div>
                              <div className="h-0.5 w-6 bg-gradient-to-r from-primary to-secondary" />
                              <div className="w-11 h-11 bg-secondary/25 border border-secondary/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform delay-75">
                                <Code size={18} className="text-secondary" />
                              </div>
                              <div className="h-0.5 w-6 bg-gradient-to-r from-secondary to-tertiary" />
                              <div className="w-11 h-11 bg-tertiary/25 border border-tertiary/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform delay-150">
                                <BarChart3 size={18} className="text-tertiary" />
                              </div>
                            </div>
                            <div className="flex justify-between text-[11px] font-mono text-text-secondary px-1">
                              <span>Odoo ERP</span>
                              <span>REST / XML-RPC</span>
                              <span>Xero Sync</span>
                            </div>
                          </>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 pt-2 flex flex-col flex-1">
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">
                      {project.overview}
                    </p>

                    <ul className="space-y-2 mb-5 flex-1">
                      {project.highlights.slice(0, 3).map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                          <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                      {project.highlights.length > 3 && (
                        <li className="text-xs text-primary font-medium pl-5">
                          + {project.highlights.length - 3} more outcomes in details
                        </li>
                      )}
                    </ul>

                    {/* Technology Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologyStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 text-xs font-medium bg-surface border border-border/50 text-text-secondary rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2 border-t border-border/50">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-surface border border-border/60 rounded-xl text-sm font-medium text-text-secondary hover:text-primary hover:border-primary/50 transition-all"
                      >
                        <Github size={15} />
                        <span>Code</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary/10 border border-primary/40 rounded-xl text-sm font-medium text-primary hover:bg-primary hover:text-white transition-all"
                      >
                        <ExternalLink size={15} />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative z-51 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 mb-3">
                    <Layers size={12} />
                    {activeProject.category}
                  </span>
                  <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-text">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-2 rounded-xl bg-surface border border-border/60 text-text-secondary hover:text-text hover:border-primary/50 transition-colors"
                  aria-label="Close project details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-text mb-1.5">Overview</h4>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-surface/80 border border-border/60">
                    <h4 className="text-sm font-semibold text-text mb-1.5">Problem Statement</h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface/80 border border-border/60">
                    <h4 className="text-sm font-semibold text-text mb-1.5">Approach & Tools</h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {activeProject.approach}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text mb-3">Key Outcomes</h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text mb-2.5">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologyStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 text-xs font-medium bg-surface border border-border/60 text-text rounded-xl"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/60">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary flex-1"
                  >
                    <Github size={18} />
                    View on GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="btn btn-secondary flex-1"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
