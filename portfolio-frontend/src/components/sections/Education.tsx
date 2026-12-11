import { ExternalLink, GraduationCap, BookOpen, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'

const education = [
  {
    degree: 'Bachelor of Technology – Computer Engineering',
    institution: 'BVM Engineering College',
    period: '2018–2022',
    topics: ['Programming Fundamentals', 'Data Structures', 'Operating Systems', 'Computer Networks', 'Database Management'],
    credential: 'https://www.nos.org/',
  },
  {
    degree: 'Professional Certificate Course in Data Science',
    institution: 'Newton School',
    period: 'January 2026',
    topics: [
      'Excel, SQL, Power BI',
      'Python Programming',
      'Statistics, Probability',
      'Hypothesis Testing',
      'Machine Learning Engineering Foundations',
    ],
    credential: 'https://www.nos.org/',
  },
  {
    degree: 'Google IT Automation with Python',
    institution: 'Coursera',
    period: 'September 2020',
    topics: [
      'Python Scripting',
      'Git and GitHub',
      'System Administration',
      'Cloud Resource Management',
      'IT Automation',
    ],
    credential: 'https://www.coursera.org/specializations/google-it-automation',
  },
]

export default function Education() {
  return (
    <section id="education" className="section relative">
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
            Education & Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-card border border-border/50 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 flex flex-col"
            >
              {/* Icon */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <GraduationCap size={20} />
                </div>
                <h3 className="text-lg font-bold text-text line-clamp-2">{item.degree}</h3>
              </div>

              {/* Institution and Period */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-text-secondary">
                  <BookOpen size={14} />
                  <span className="font-medium">{item.institution}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <ExternalLink size={14} className="text-primary" />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Topics */}
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-text mb-3">Topics Covered</h4>
                <ul className="space-y-2">
                  {item.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <Code2 size={12} className="text-primary mt-0.5 shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Credential Link */}
              <a
                href={item.credential}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-medium text-text-secondary hover:text-primary hover:border-primary transition-all"
              >
                <ExternalLink size={14} />
                Verification
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}