import { CheckCircle2, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import TiltCard from '../ui/TiltCard'

const experiences = [
  {
    company: '4devnet',
    role: 'Python / ERP Developer',
    location: 'Ahmedabad',
    period: 'June 2024 – Present',
    achievements: [
      'Customized 10+ end-to-end ERP modules across Sales, Purchase, Inventory, and Manufacturing',
      'Reduced manual data and workflow handling efforts by approximately 30%',
      'Worked with Python, Odoo ERP automation, and database optimization',
    ],
  },
  {
    company: 'Serynto Technologies',
    role: 'Python / ERP Developer',
    location: 'Surat',
    period: 'March 2024 – May 2026',
    achievements: [
      'Collaborated with 5+ functional consultants and client stakeholders',
      'Delivered 20+ reporting and automation solutions across 10+ client projects',
      'Analyzed transactional data across Sales, Inventory, and Accounting',
      'Designed and maintained 25+ automated data workflows',
      'Reduced manual data handling by 40%, saving approximately 20 hours per month',
      'Built REST API and XML-RPC integrations, including Xero Accounting synchronization',
      'Automated synchronization and reconciliation of 10K+ invoices, payments, and customer records',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Professional Journey
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-tertiary -translate-x-1/2" />

          {/* Timeline Items */}
          {experiences.map((experience, index) => {
            const isLeft = index % 2 === 0
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true, amount: 0.25 }}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 mb-12 last:mb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute left-3 md:left-1/2 top-6 w-4 h-4 bg-background border-2 border-primary rounded-full -translate-x-1/2 z-10 shadow-sm shadow-primary/40" />

                {/* Card */}
                <div
                  className={`pl-10 md:pl-0 ${
                    isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
                  }`}
                >
                  <TiltCard intensity={6} className="p-6 md:p-8">
                    {/* Company Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="text-xl md:text-2xl font-bold text-text">{experience.role}</h3>
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-text-secondary shrink-0">
                        <MapPin size={14} className="text-primary" />
                        <span>{experience.location}</span>
                      </div>
                    </div>

                    {/* Company Name and Period */}
                    <div className="flex flex-wrap items-center gap-2 mb-6 text-sm text-text-secondary">
                      <span className="font-semibold text-primary">{experience.company}</span>
                      <span className="w-1 h-1 bg-text-muted rounded-full" />
                      <span>{experience.period}</span>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-3 text-sm sm:text-base">
                      {experience.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3 text-text-secondary">
                          <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}