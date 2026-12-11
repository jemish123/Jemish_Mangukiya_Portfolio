import { useState, useEffect, useRef } from 'react'
import { BarChart3, Database, Globe, Zap } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

interface CounterProps {
  end: number
  suffix?: string
  duration?: number
}

function Counter({ end, suffix = '', duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const isDecimal = end % 1 !== 0
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / 1000 / duration, 1)
      const current = progress * end

      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, isInView])

  return (
    <span ref={ref} className="font-semibold">
      {count}{suffix}
    </span>
  )
}

export default function About() {
  const [animatedClass, setAnimatedClass] = useState('')

  return (
    <section id="about" className="section relative">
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
            A Little About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full" />
        </motion.div>

        {/* Professional Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <p className="text-lg md:text-xl text-text-secondary text-balance max-w-4xl leading-relaxed">
            I'm a technically oriented professional with a Computer Engineering background and
            2.5+ years of experience working with ERP data systems, database operations, reporting
            automation, API integrations, and data analytics. I excel at translating business requirements
            into technical solutions, analyzing complex datasets to identify meaningful patterns, and
            automating repetitive business processes to improve efficiency.
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Years of Experience */}
          <CounterCard
            icon={<BarChart3 size={32} />}
            value={<Counter end={2.5} suffix={'+'} />}
            label="Professional Years"
          />

          {/* Solutions Delivered */}
          <CounterCard
            icon={<Zap size={32} />}
            value={<Counter end={20} suffix={'+'} />}
            label="Reporting & Automation Solutions"
          />

          {/* Client Projects */}
          <CounterCard
            icon={<Globe size={32} />}
            value={<Counter end={10} suffix={'+'} />}
            label="Client Projects Delivered"
          />

          {/* Records Synchronized */}
          <CounterCard
            icon={<Database size={32} />}
            value={<Counter end={10} suffix={'K+'} />}
            label="Records Synchronized"
          />
        </motion.div>
      </div>
    </section>
  )
}

interface CounterCardProps {
  icon: React.ReactNode
  value: React.ReactNode
  label: string
}

function CounterCard({ icon, value, label }: CounterCardProps) {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 group h-full transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <div className="flex flex-col items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
          {icon}
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-text mb-2">{value}</div>
          <p className="text-text-secondary text-sm">{label}</p>
        </div>
      </div>
    </div>
  )
}