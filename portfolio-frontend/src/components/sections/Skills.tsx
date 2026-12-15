import { useState } from 'react'
import {
  BarChart3,
  Database,
  Zap,
  PackageCheck,
  GitBranch,
  Code2,
  Flame,
  Network,
  FileJson,
} from 'lucide-react'
import { motion } from 'framer-motion'
import TiltCard from '../ui/TiltCard'

const skillGroups = [
  {
    name: 'Data Analytics',
    icon: BarChart3,
    skills: [
      { name: 'SQL', icon: Database },
      { name: 'Microsoft Excel', icon: FileJson },
      { name: 'Power BI', icon: BarChart3 },
      { name: 'DAX', icon: Flame },
      { name: 'Statistics', icon: BarChart3 },
      { name: 'Hypothesis Testing', icon: Database },
      { name: 'Data Visualization', icon: BarChart3 },
    ],
  },
  {
    name: 'Programming & Data Science',
    icon: Code2,
    skills: [
      { name: 'Python', icon: Code2 },
      { name: 'Pandas', icon: Database },
      { name: 'NumPy', icon: Database },
      { name: 'Matplotlib', icon: BarChart3 },
      { name: 'Seaborn', icon: BarChart3 },
      { name: 'SciPy', icon: Database },
    ],
  },
  {
    name: 'Databases',
    icon: Database,
    skills: [
      { name: 'MySQL', icon: Database },
      { name: 'PostgreSQL', icon: Database },
    ],
  },
  {
    name: 'ERP & Automation',
    icon: PackageCheck,
    skills: [
      { name: 'Odoo ERP', icon: PackageCheck },
      { name: 'API Integration', icon: Network },
      { name: 'XML-RPC', icon: Code2 },
      { name: 'REST APIs', icon: Network },
      { name: 'Workflow Automation', icon: Zap },
    ],
  },
  {
    name: 'Tools & Platforms',
    icon: GitBranch,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitBranch },
      { name: 'DBeaver', icon: Database },
      { name: 'Excel', icon: FileJson },
      { name: 'Google Sheets', icon: FileJson },
    ],
  },
]

export default function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>('All')
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  const visibleGroups =
    selectedGroup === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.name === selectedGroup)

  return (
    <section id="skills" className="section relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
              Technical Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-2 p-1.5 bg-card/80 backdrop-blur-md border border-border/70 rounded-2xl w-fit"
          >
            {['All', ...skillGroups.map((g) => g.name)].map((cat) => {
              const isActive = selectedGroup === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedGroup(cat)}
                  className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-colors ${
                    isActive ? 'text-white' : 'text-text-secondary hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visibleGroups.map((group, groupIndex) => (
            <motion.div
              key={group.name}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              className="h-full"
            >
              <TiltCard className="p-6">
                {/* Group Header */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary">
                      <group.icon size={20} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-text">{group.name}</h3>
                  </div>
                  <span className="text-xs font-mono text-text-muted">
                    {group.skills.length}
                  </span>
                </div>

                {/* Interactive Skills List */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill === skill.name
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setSelectedSkill((prev) =>
                            prev === skill.name ? null : skill.name
                          )
                        }
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-primary/15 border-primary text-primary shadow-md shadow-primary/15'
                            : 'bg-surface/90 border-border/60 text-text hover:border-primary/40 hover:text-primary'
                        }`}
                      >
                        <skill.icon
                          size={15}
                          className={
                            isSelected ? 'text-primary' : 'text-text-secondary'
                          }
                        />
                        <span>{skill.name}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
