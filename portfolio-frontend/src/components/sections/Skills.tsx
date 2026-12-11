import { BarChart3, Database, Zap, PackageCheck, GitBranch, Code2, Flame, Network, FileJson } from 'lucide-react'
import { motion } from 'framer-motion'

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
  return (
    <section id="skills" className="section relative">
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
            Technical Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-card border border-border/50 rounded-2xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Group Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <group.icon size={20} />
                </div>
                <h3 className="text-xl font-bold text-text">{group.name}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {group.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: groupIndex * 0.1 + skillIndex * 0.05 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex items-center gap-3 px-4 py-3 bg-surface rounded-xl hover:bg-surface hover:border-border transition-colors cursor-default"
                  >
                    <skill.icon size={16} className="text-text-secondary shrink-0" />
                    <span className="font-medium text-text">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}