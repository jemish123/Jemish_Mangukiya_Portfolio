import { Code, BarChart3, Target, ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'IT Support Ticket Analysis & Visualization',
    overview:
      'Analyzed 97,000+ IT support tickets to uncover operational trends, performance bottlenecks, resolution patterns, and opportunities to improve support efficiency.',
    highlights: [
      'Analyzed 97K+ support ticket records',
      'Built an interactive Excel / Google Sheets dashboard',
      'Developed 8+ visualizations with KPI cards, slicers, and pivot tables',
      'Evaluated ticket severity, priority, resolution time, satisfaction, and agent performance',
      'Derived 10+ actionable insights and recommendations',
    ],
    technologyStack: ['Excel', 'Google Sheets', 'Pivot Tables', 'Data Analysis', 'Data Visualization'],
    visualClass: 'analytics-dashboard',
  },
  {
    id: 2,
    title: 'RCB – IPL Strategy Analysis Using SQL',
    overview:
      'Performed data-driven analysis of IPL match and ball-by-ball datasets to evaluate Royal Challengers Bengaluru\'s performance and derive strategic insights.',
    highlights: [
      'Analyzed ball-by-ball, match, player, venue, toss, and wicket data',
      'Developed 20+ analytical KPIs',
      'Evaluated venue-wise win percentages, toss impact, chase success, player consistency, and bowling efficiency',
      'Identified patterns in home/away performance, death-over bowling, and batting dependency',
      'Derived recommendations for team composition and match strategy',
    ],
    technologyStack: ['SQL', 'DBeaver', 'MySQL / PostgreSQL Concepts', 'Data Analysis'],
    visualClass: 'sports-analytics',
  },
  {
    id: 3,
    title: 'ERP Reporting & Automation',
    overview:
      'Developed automated data workflows and ERP integrations to reduce manual operations and improve business reporting.',
    highlights: [
      'Implemented 25+ automated data workflows',
      'Delivered reporting solutions across multiple client projects',
      'Developed third-party REST API and XML-RPC integrations',
      'Automated synchronization of 10K+ invoices, payments, and customer records',
    ],
    technologyStack: ['Python', 'Odoo ERP', 'PostgreSQL', 'REST APIs', 'XML-RPC', 'Xero'],
    visualClass: 'workflow-automation',
  },
]

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="projects" className="section relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Selected Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, amount: 0.3 }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className="bg-card border border-border/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 group"
            >
              {/* Project Header with Visual Preview */}
              <div className={`p-6 ${project.visualClass === 'sports-analytics' ? 'bg-gradient-to-br from-blue-600/20 to-purple-600/20' : ''}`}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-text">{project.title}</h3>
                  <div className="flex gap-2 shrink-0">
                    <a
                      href={`https://github.com/jemish-mangukiya?tab=repositories&q=${encodeURIComponent(project.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-card/50 border border-border/50 rounded-lg hover:bg-card hover:border-primary/50 transition-all"
                      aria-label="View GitHub"
                    >
                      <Github size={16} className="text-text-secondary group-hover:text-primary transition-colors" />
                    </a>
                    {/* Link to demo if available */}
                  </div>
                </div>

                {/* Visual Preview */}
                <div className={`w-full h-40 rounded-xl bg-gradient-to-br ${
                  project.visualClass === 'analytics-dashboard'
                    ? 'from-blue-800/30 to-gray-800/30'
                    : project.visualClass === 'sports-analytics'
                    ? 'from-blue-600/30 to-purple-600/30'
                    : 'from-green-800/30 to-blue-800/30'
                } border border-border/30 relative overflow-hidden`}>
                  {/* Dashboard Visualization */}
                  <div className="absolute inset-0 p-4">
                    {project.visualClass === 'analytics-dashboard' && (
                      // Analytics Dashboard Preview
                      <>
                        <div className="flex gap-2 mb-4">
                          <div className="w-20 h-4 bg-primary/30 rounded animate-pulse" />
                          <div className="flex-1 flex gap-1">
                            <div className="w-8 h-4 bg-primary/20 rounded" />
                            <div className="w-8 h-4 bg-primary/20 rounded" />
                            <div className="w-6 h-4 bg-tertiary/20 rounded" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-16 bg-primary/20 rounded-lg" />
                          <div className="h-20 bg-secondary/20 rounded-lg" />
                          <div className="h-14 bg-tertiary/20 rounded-lg" />
                          <div className="col-span-2 h-8 bg-border/30 rounded-lg" />
                        </div>
                      </>
                    )}
                    {project.visualClass === 'sports-analytics' && (
                      // Sports Analytics Preview
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-xs text-text-secondary">RCB Performance</div>
                          <div className="text-xs text-primary font-medium bat-text">Bat First - 68%</div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-text-secondary">Powerplay</span>
                              <span>2.4 Overs</span>
                            </div>
                            <div className="w-full h-2 bg-border/30 rounded-full overflow-hidden">
                              <div className="w-3/4 h-full bg-primary rounded-full" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-text-secondary">Death Overs</span>
                              <span>4.2 Overs</span>
                            </div>
                            <div className="w-full h-2 bg-border/30 rounded-full overflow-hidden">
                              <div className="w-1/2 h-full bg-tertiary rounded-full" />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    {project.visualClass === 'workflow-automation' && (
                      // Workflow Automation Preview
                      <>
                        <div className="flex justify-center items-center gap-2 mb-4">
                          <div className="w-12 h-12 bg-primary/30 rounded-full flex items-center justify-center">
                            <Target size={20} className="text-primary" />
                          </div>
                          <ArrowDown size={14} className="text-text-secondary" />
                          <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center">
                            <Code size={20} className="text-secondary" />
                          </div>
                          <ArrowDown size={14} className="text-text-secondary" />
                          <div className="w-12 h-12 bg-tertiary/30 rounded-full flex items-center justify-center">
                            <BarChart3 size={20} className="text-tertiary" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-primary/20 rounded-full" />
                          <div className="h-2 bg-secondary/20 rounded-full" />
                          <div className="h-2 bg-tertiary/20 rounded-full" />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Overview */}
                <p className="text-text-secondary text-sm leading-relaxed mb-4">{project.overview}</p>

                {/* Highlights */}
                <ul className="space-y-2 mb-6">
                  {project.highlights.slice(0, 3).map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <CheckIcon size={12} className="text-primary mt-0.5 shrink-0" />
                      <span className="line-clamp-2">{highlight}</span>
                    </li>
                  ))}
                  {project.highlights.length > 3 && (
                    <li className="text-xs text-text-muted">+ {project.highlights.length - 3} more achievements</li>
                  )}
                </ul>

                {/* Technology Stack */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologyStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-surface text-text-secondary rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={`https://github.com/jemish-mangukiya?tab=repositories&q=${encodeURIComponent(project.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-medium text-text-secondary hover:text-primary hover:border-primary transition-all"
                  >
                    <Github size={14} />
                    Code
                  </a>
                  <a
                    href="#contact"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary/10 border border-primary/50 rounded-lg text-sm font-medium text-primary hover:bg-primary hover:text-white transition-all"
                  >
                    <ExternalLink size={14} />
                    Details
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CheckIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function ArrowDown({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  )
}