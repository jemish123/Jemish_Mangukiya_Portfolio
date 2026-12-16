import { motion } from 'framer-motion'
import {
  Globe,
  MapPin,
  TrendingUp,
  Clock,
  Eye,
  Users,
} from 'lucide-react'

export default function Analytics() {
  // Sample data - replace with actual analytics API data
  const visitorStats = {
    totalVisits: 2847,
    uniqueVisitors: 1842,
    topCountries: [
      { country: 'India', flag: '🇮🇳', visitors: 1847, percentage: 64.7 },
      { country: 'United States', flag: '🇺🇸', visitors: 312, percentage: 10.9 },
      { country: 'United Kingdom', flag: '🇬🇧', visitors: 198, percentage: 6.9 },
      { country: 'Canada', flag: '🇨🇦', visitors: 145, percentage: 5.1 },
      { country: 'Germany', flag: '🇩🇪', visitors: 98, percentage: 3.4 },
    ],
    avgSessionDuration: '3m 24s',
    bounceRate: '42.1%',
  }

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

  return (
    <section id="analytics" className="relative py-20 px-4 sm:px-6 md:px-10 lg:px-16">
      {/* Section Header */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-12"
      >
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight mb-4"
        >
          <span className="gradient-text">Portfolio Analytics</span>
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-text-secondary text-base sm:text-lg max-w-2xl"
        >
          Real-time insights showing visitors from around the world. Track who's
          exploring your projects and where they're coming from.
        </motion.p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12"
      >
        <VisitorStatCard
          title="Total Visits"
          value={visitorStats.totalVisits}
          icon={Eye}
          color="primary"
          variants={itemVariants}
        />
        <VisitorStatCard
          title="Unique Visitors"
          value={visitorStats.uniqueVisitors}
          icon={Users}
          color="secondary"
          variants={itemVariants}
        />
        <VisitorStatCard
          title="Avg. Duration"
          value={visitorStats.avgSessionDuration}
          icon={Clock}
          color="tertiary"
          variants={itemVariants}
        />
        <VisitorStatCard
          title="Bounce Rate"
          value={visitorStats.bounceRate}
          icon={TrendingUp}
          color="neutral"
          variants={itemVariants}
        />
      </motion.div>

      {/* Traffic Sources & Geographic Breakdown */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {/* Geographic Breakdown */}
        <TiltCard variants={itemVariants}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Globe size={24} className="text-primary" />
              <h3 className="text-xl font-semibold">Top Countries</h3>
            </div>

            <div className="space-y-4">
              {visitorStats.topCountries.map((country) => (
                <motion.div
                  key={country.country}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{country.flag}</span>
                      <span className="font-medium">{country.country}</span>
                    </div>
                    <span className="text-sm font-semibold text-text-secondary">
                      {country.visitors} ({country.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-surface rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${country.percentage}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="mt-6 text-sm text-text-secondary"
            >
              Total countries tracked: {visitorStats.topCountries.length} +
            </motion.p>
          </motion.div>
        </TiltCard>

        {/* Traffic Sources */}
        <TiltCard variants={itemVariants}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <MapPin size={24} className="text-secondary" />
              <h3 className="text-xl font-semibold">Top Regions</h3>
            </div>

            <div className="space-y-3">
              {[
                { name: 'Maharashtra', visitors: 1430, color: 'from-primary to-primary/70' },
                { name: 'California', visitors: 832, color: 'from-secondary to-secondary/70' },
                { name: 'New York', visitors: 456, color: 'from-tertiary to-tertiary/70' },
                { name: 'Ontario', visitors: 234, color: 'from-primary/60 to-primary/30' },
                { name: 'Berlin', visitors: 178, color: 'from-secondary/60 to-secondary/30' },
                { name: 'Toronto', visitors: 145, color: 'from-tertiary/60 to-tertiary/30' },
              ].map((region, index) => (
                <motion.div
                  key={region.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                  className="group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-medium">{region.name}</span>
                    <span className="text-sm text-text-secondary">{region.visitors}</span>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((region.visitors / 1430) * 100, 100)}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                      className={`h-full bg-gradient-to-r ${region.color} rounded-full`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="mt-6 p-3 bg-surface/50 rounded-lg"
            >
              <div className="text-xs text-text-secondary mb-1">Insight</div>
              <div className="text-sm">
                Most visitors from <span className="font-semibold">Maharashtra</span>, India
              </div>
            </motion.div>
          </motion.div>
        </TiltCard>

        {/* Visitor Trends Summary */}
        <TiltCard variants={itemVariants}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Users size={24} className="text-tertiary" />
              Visitor Overview
            </h3>

            <div className="space-y-6">
              <div className="p-4 bg-surface/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary">Active Viewers Now</div>
                    <div className="text-2xl font-bold">14</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-surface/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Eye size={18} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary">Current Day</div>
                    <div className="text-2xl font-bold">847</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-surface/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-tertiary/10 rounded-lg">
                    <Clock size={18} className="text-tertiary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary">This Week</div>
                    <div className="text-2xl font-bold">5,892</div>
                  </div>
                </div>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://analytics.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full block py-3 px-4 bg-primary/10 border border-primary/30 rounded-xl text-center text-primary font-medium hover:bg-primary/20 transition-colors"
            >
              View Full Dashboard →
            </motion.a>
          </motion.div>
        </TiltCard>
      </motion.div>

      {/* Update Notice */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
        className="max-w-7xl mx-auto mt-12 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface/30 backdrop-blur-sm border border-border/60 rounded-full text-sm text-text-secondary">
          <Clock size={16} className="text-text-secondary" />
          <span>Last updated: December 16, 2026</span>
        </div>
      </motion.div>
    </section>
  )
}

// Individual stat card component
function VisitorStatCard({
  title,
  value,
  icon: Icon,
  color,
  variants,
}: {
  title: string
  value: string | number
  icon: any
  color: 'primary' | 'secondary' | 'tertiary' | 'neutral'
  variants: any
}) {
  const colors = {
    primary: 'from-primary to-primary/70',
    secondary: 'from-secondary to-secondary/70',
    tertiary: 'from-tertiary to-tertiary/70',
    neutral: 'from-text to-text/60',
  }

  const gradientClasses = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
    neutral: 'text-text',
  }

  return (
    <motion.div
      {...variants}
      className="group relative p-4 sm:p-6 bg-card/80 backdrop-blur-xl border border-border/80 rounded-2xl shadow-xl transition-all hover:border-border/60 hover:shadow-2xl"
    >
      {/* Background gradient decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent opacity-0 group-hover:opacity-30 transition-opacity rounded-2xl" />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2.5 bg-gradient-to-br ${colors[color]} rounded-xl`}>
            <Icon size={20} className={gradientClasses[color]} />
          </div>
          <TrendingUp size={20} className="text-emerald-400" />
        </div>

        <div className="text-3xl sm:text-4xl font-bold text-text mb-2">{value}</div>
        <div className="text-sm text-text-secondary">{title}</div>

        {/* Trend indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 flex items-center gap-1.5 text-sm text-emerald-400"
        >
          <span>↑ 12.5%</span>
          <span className="text-text-secondary">vs last month</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

// 3D Tilt Card component
function TiltCard({ children, variants }: { children: React.ReactNode; variants: any }) {
  return (
    <motion.div
      variants={variants}
      className="relative overflow-hidden rounded-3xl bg-card/80 backdrop-blur-xl border border-border/80 p-6"
    >
      {children}
    </motion.div>
  )
}
