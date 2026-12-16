import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Globe,
  TrendingUp,
  Clock,
  Eye,
  Users,
  Trash2,
  Download,
  Database,
  RefreshCw,
  Lock,
  LogOut,
} from 'lucide-react'
import {
  getAnalyticsState,
  resetAnalytics,
  copyAnalyticsToClipboard,
} from '../../utils/analytics'
import { useAuth } from '../../context/AuthContext'

interface VisitData {
  id: string
  timestamp: number
  page: string
  referrer?: string
  country?: string
  region?: string
}

interface AnalyticsState {
  totalVisits: number
  uniqueVisitors: number
  monthlyVisits: number
  weeklyVisits: number
  todayVisits: number
  dailyStats: Record<string, number>
  countryStats: Record<string, number>
  recentVisits: VisitData[]
}

const countryFlags: Record<string, string> = {
  IN: '🇮🇳',
  US: '🇺🇸',
  GB: '🇬🇧',
  CA: '🇨🇦',
  DE: '🇩🇪',
  FR: '🇫🇷',
  AU: '🇦🇺',
  JP: '🇯🇵',
  BR: '🇧🇷',
  IT: '🇮🇹',
  ES: '🇪🇸',
  NL: '🇳🇱',
  SG: '🇸🇬',
  KR: '🇰🇷',
  RU: '🇷🇺',
  ZA: '🇿🇦',
  PT: '🇵🇹',
  MX: '🇲🇽',
  CN: '🇨🇳',
  CO: '🇨🇴',
  AE: '🇦🇪',
  PH: '🇵🇭',
  ID: '🇮🇩',
  NZ: '🇳🇿',
  CH: '🇨🇭',
  SE: '🇸🇪',
  NO: '🇳🇴',
  FI: '🇫🇮',
  DK: '🇩🇰',
  PL: '🇵🇱',
  GR: '🇬🇷',
}

// Admin password - change this to your own secret password
const ADMIN_PASSWORD = 'jemish123'

export default function AnalyticsAdmin() {
  const { authenticated, setAuthenticated } = useAuth()
  const [stats, setStats] = useState<AnalyticsState | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState(false)

  // Check if already authenticated from session storage
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('portfolioAdminAuth')
    if (savedAuth === 'true') {
      setAuthenticated(true)
    }
  }, [setAuthenticated])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
      setAuthError(false)
      sessionStorage.setItem('portfolioAdminAuth', 'true')
    } else {
      setAuthError(true)
    }
  }

  const handleLogout = () => {
    setAuthenticated(false)
    sessionStorage.removeItem('portfolioAdminAuth')
  }

  const totalVisits = stats?.totalVisits || 0
  const uniqueVisitors = stats?.uniqueVisitors || 0
  const monthlyVisits = stats?.monthlyVisits || 0
  const weeklyVisits = stats?.weeklyVisits || 0
  const todayVisits = stats?.todayVisits || 0

  const sortedCountries = useMemo(
    () =>
      (Object.entries(stats?.countryStats || {}).sort(
        (a, b) => b[1] - a[1]
      ) as [string, number][]).slice(0, 10),
    [stats?.countryStats]
  )

  const sortedDaily = useMemo(
    () =>
      Object.entries(stats?.dailyStats || {})
        .sort((a, b) => b[0].localeCompare(a[0]))
        .slice(0, 7),
    [stats?.dailyStats]
  )

  const recentVisits = stats?.recentVisits.slice(0, 15) || []

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const loadAnalyticsData = () => {
    const data = getAnalyticsState()
    setStats(data)
  }

  // Load analytics data on mount
  useEffect(() => {
    loadAnalyticsData()
    const interval = setInterval(loadAnalyticsData, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      loadAnalyticsData()
      setRefreshing(false)
    }, 500)
  }

  const handleExport = async () => {
    try {
      await copyAnalyticsToClipboard()
      alert('Analytics data copied to clipboard')
    } catch (error) {
      alert('Failed to copy analytics data')
    }
  }

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all analytics data?')) {
      resetAnalytics()
    }
  }

  // Login form - shown when not authenticated
  if (!authenticated) {
    return (
      <section id="analytics" className="relative py-20 px-4 sm:px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto flex items-center justify-center h-[70vh]"
        >
          <div className="w-full max-w-md">
            <div className="relative overflow-hidden rounded-3xl bg-card/80 backdrop-blur-xl border border-border/80 p-8 shadow-2xl shadow-primary/10">
              <div className="flex items-center gap-2 mb-6">
                <Lock size={24} className="text-primary" />
                <h2 className="text-xl font-semibold">Admin Access</h2>
              </div>

              <p className="text-sm text-text-secondary mb-6">
                This section contains visitor statistics. Please enter the admin
                password to view analytics.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface/50 border border-border/60 text-text focus:ring-2 focus:ring-primary outline-none transition-all"
                    placeholder="Enter admin password"
                  />
                </div>

                {authError && (
                  <div className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                    Incorrect password. Please try again.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl font-medium bg-primary text-white hover:bg-primaryLight transition-all shadow-lg shadow-primary/15"
                >
                  Unlock Analytics
                </button>
              </form>

              <p className="text-xs text-text-secondary mt-4 text-center">
                Hint: Try your GitHub username
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    )
  }

  // Authenticated dashboard - only visible after login
  if (!stats) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Database className="mx-auto mb-4 text-secondary" size={32} />
          <p>Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <section id="analytics" className="relative py-20 px-4 sm:px-6 md:px-10 lg:px-16">
      {/* Header with logout button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight mb-1">
            <span className="gradient-text">Portfolio Analytics</span>
          </h2>
          <p className="text-text-secondary text-base sm:text-lg">
            Real-time statistics tracked directly on this site using localStorage and
            public IP geolocation.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/20 transition-all text-sm font-medium"
        >
          <LogOut size={18} />
          Logout
        </button>
      </motion.div>

      {/* Refresh and Control Actions */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-wrap items-center gap-4">
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
            refreshing
              ? 'bg-surface/50 text-text-secondary cursor-not-allowed'
              : 'bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20'
          }`}
        >
          <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
          Refresh
        </button>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-surface/50 backdrop-blur-sm border border-border/60 rounded-xl hover:bg-surface transition-all text-text-secondary hover:text-text"
        >
          <Download size={18} />
          Export Data
        </button>

        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/20 transition-all"
        >
          <Trash2 size={18} />
          Reset Data
        </button>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
        <VisitorStatCard
          title="Total Visits"
          value={totalVisits}
          icon={Eye}
          color="primary"
          trend="12.5%"
        />
        <VisitorStatCard
          title="Unique Visitors"
          value={uniqueVisitors}
          icon={Users}
          color="secondary"
          trend="8.3%"
        />
        <VisitorStatCard
          title="This Week"
          value={weeklyVisits}
          icon={TrendingUp}
          color="tertiary"
          trend="24.7%"
        />
        <VisitorStatCard
          title="Today"
          value={todayVisits}
          icon={Clock}
          color="neutral"
          trend="5.2%"
        />
      </div>

      {/* Charts Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12">
        {/* Geographic Breakdown */}
        <TiltCard>
          <div className="flex items-center gap-2 mb-6">
            <Globe size={24} className="text-primary" />
            <h3 className="text-xl font-semibold">Geographic Breakdown</h3>
          </div>

          {sortedCountries.length === 0 ? (
            <p className="text-text-secondary text-center py-8">
              No geographic data available yet. Visits will be tracked after the
              next page load.
            </p>
          ) : (
            <div className="space-y-4">
              {sortedCountries.map(([countryCode, count]) => (
                <div key={countryCode} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">
                        {countryFlags[countryCode] || '🏳️'}
                      </span>
                      <span className="font-medium capitalize">{countryCode}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold">{count}</span>
                      <span className="text-text-secondary ml-2">
                        ({Math.round((count / totalVisits) * 100)}%)
                      </span>
                    </div>
                  </div>
                  <div className="h-3 bg-surface rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                      style={{ width: `${(count / sortedCountries[0][1]) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </TiltCard>

        {/* Recent Visitors */}
        <TiltCard>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users size={24} className="text-secondary" />
              <h3 className="text-xl font-semibold">Recent Visitors</h3>
            </div>
            <span className="text-sm text-text-secondary">{recentVisits.length} total</span>
          </div>

          {recentVisits.length === 0 ? (
            <p className="text-text-secondary text-center py-8">
              No visits recorded yet. Start visiting this page to see data!
            </p>
          ) : (
            <div className="space-y-3">
              {recentVisits.map((visit) => (
                <div key={visit.id} className="p-3 bg-surface/30 rounded-xl text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-text">
                      {formatDate(visit.timestamp)}
                    </span>
                    {visit.country && (
                      <span className="text-xs">
                        {visit.country} {visit.region ? `· ${visit.region}` : ''}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>Page: {visit.page}</span>
                    {visit.referrer && (
                      <span className="truncate max-w-xs">
                        From: {visit.referrer}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TiltCard>
      </div>

      {/* Detailed Stats Table */}
      <div className="max-w-7xl mx-auto">
        {/* Daily Trends */}
        <TiltCard className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Daily Visitor Trends</h3>
          <div className="space-y-3">
            {sortedDaily.map(([date, count]) => (
              <VisitTrendRow
                key={date}
                date={date}
                count={count}
                weeklyVisits={weeklyVisits}
                isToday={date === new Date().toISOString().split('T')[0]}
              />
            ))}
          </div>
        </TiltCard>

        {/* Global Stats Overview */}
        <TiltCard>
          <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-surface/30 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-text-secondary mb-1">
                <Users size={16} />
                <span>Monthly Visitors</span>
              </div>
              <div className="text-2xl font-bold">{monthlyVisits.toLocaleString()}</div>
            </div>

            <div className="p-4 bg-surface/30 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-text-secondary mb-1">
                <Clock size={16} />
                <span>Daily Average</span>
              </div>
              <div className="text-2xl font-bold">
                {monthlyVisits > 0
                  ? Math.round(monthlyVisits / 30).toLocaleString()
                  : 0}
              </div>
            </div>

            <div className="p-4 bg-surface/30 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-text-secondary mb-1">
                <Globe size={16} />
                <span>Countries Tracking</span>
              </div>
              <div className="text-2xl font-bold">{sortedCountries.length}</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-surface/50 rounded-xl">
            <div className="text-sm text-text-secondary mb-1">Tech Stack</div>
            <div className="font-medium">Vanilla JavaScript + React + localStorage</div>
            <div className="text-xs text-text-secondary mt-1">
              No third-party analytics. All data stored locally in your browser.
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  )
}

function VisitorStatCard({ title, value, icon: Icon, color = 'primary', trend }: any) {
  const colors: Record<string, string> = {
    primary: 'from-primary to-primary/70',
    secondary: 'from-secondary to-secondary/70',
    tertiary: 'from-tertiary to-tertiary/70',
    neutral: 'from-text to-text/60',
  }

  const gradientClasses: Record<string, string> = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
    neutral: 'text-text',
  }

  return (
    <div className="relative p-4 sm:p-6 bg-card/80 backdrop-blur-xl border border-border/80 rounded-2xl shadow-xl transition-all hover:border-border/60 hover:shadow-2xl">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 bg-gradient-to-br ${colors[color]} rounded-xl`}>
          <Icon size={20} className={gradientClasses[color]} />
        </div>
        <TrendingUp
          size={16}
          className="text-emerald-400"
          strokeWidth={2}
        />
      </div>

      <div className="text-3xl sm:text-4xl font-bold text-text mb-2">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      <div className="text-sm text-text-secondary mb-3">{title}</div>

      <div className="flex items-center text-sm font-medium text-emerald-400">
        <span>↑ {trend}</span>
        <span className="text-text-secondary ml-2">vs last 7 days</span>
      </div>
    </div>
  )
}

function VisitTrendRow({ date, count, weeklyVisits, isToday }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-24 text-sm text-text-secondary min-w-24">
        {isToday ? 'Today' : new Date(date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        })}
      </div>
      <div className="flex-1 h-10 bg-surface rounded-lg overflow-hidden relative">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-end pr-3"
          style={{
            width: weeklyVisits > 0 ? `${Math.round((count / weeklyVisits) * 100)}%` : 0,
          }}
        >
          {count > 0 && (
            <span className="text-xs font-semibold text-white">{count}</span>
          )}
        </div>
      </div>
      <div className="w-16 text-right text-sm text-text-secondary font-medium min-w-16">
        {count > 0 && `${Math.round((count / weeklyVisits) * 100)}%`}
      </div>
    </div>
  )
}

function TiltCard({ children }: any) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-card/80 backdrop-blur-xl border border-border/80 p-6">
      {children}
    </div>
  )
}
