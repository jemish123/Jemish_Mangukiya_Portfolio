// Self-hosted Analytics Manager
// Stores data in localStorage and uses public IP API for basic geolocation

interface VisitData {
  id: string
  timestamp: number
  page: string
  referrer?: string
  userAgent?: string
  country?: string
  region?: string
}

interface AnalyticsState {
  totalVisits: number
  uniqueVisitors: number
  monthlyVisits: number
  weeklyVisits: number
  todayVisits: number
  dailyStats: Record<string, number> // date -> count
  countryStats: Record<string, number> // country code -> count
  recentVisits: VisitData[]
}

// Get current date in YYYY-MM-DD format
function getDateKey(): string {
  return new Date().toISOString().split('T')[0]
}


// Load analytics state from localStorage
function loadAnalyticsState(): AnalyticsState {
  try {
    const stored = localStorage.getItem('portfolioAnalytics')
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.warn('Failed to load analytics state:', error)
  }

  // Initialize default state
  const defaultState: AnalyticsState = {
    totalVisits: 0,
    uniqueVisitors: 0,
    monthlyVisits: 0,
    weeklyVisits: 0,
    todayVisits: 0,
    dailyStats: {},
    countryStats: {},
    recentVisits: [],
  }

  return defaultState
}

// Save analytics state to localStorage
function saveAnalyticsState(state: AnalyticsState): void {
  try {
    localStorage.setItem('portfolioAnalytics', JSON.stringify(state))
  } catch (error) {
    console.warn('Failed to save analytics state:', error)
  }
}

// Check if this is a new visitor
function isNewVisitor(): boolean {
  const visitorId = localStorage.getItem('portfolioVisitorId')
  if (!visitorId) {
    // Generate new visitor ID
    const newId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem('portfolioVisitorId', newId)
    return true
  }
  return false
}

// Get basic country information from IP
async function getVisitorLocation(): Promise<{ country?: string; region?: string }> {
  try {
    // Try to get user's location from IP
    const response = await fetch('https://ipapi.co/json/', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      // Use a shorter timeout
      signal: AbortSignal.timeout(3000),
    })

    if (response.ok) {
      const data = await response.json()
      return {
        country: data.country_code,
        region: data.region,
      }
    }
  } catch (error) {
    // Silently fail - we don't want blocked analytics
    // Continue without geographic data
  }

  return {}
}

// Increment visit counter and update stats
export async function trackVisit(page: string = '/'): Promise<void> {
  const state = loadAnalyticsState()
  const dateKey = getDateKey()
  const isNew = isNewVisitor()

  // Increment unique visitor count if this is a new visitor
  if (isNew) {
    state.uniqueVisitors += 1
  }

  // Update overall stats
  state.totalVisits += 1
  state.monthlyVisits += 1
  state.weeklyVisits += 1
  state.todayVisits += 1

  // Update daily stats
  state.dailyStats[dateKey] = (state.dailyStats[dateKey] || 0) + 1

  // Get visitor location
  const location = await getVisitorLocation()

  // Update country stats
  if (location.country) {
    state.countryStats[location.country] = (state.countryStats[location.country] || 0) + 1
  }

  // Add to recent visits (limit to last 100)
  const visit: VisitData = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
    page,
    referrer: document.referrer || undefined,
    userAgent: navigator.userAgent,
    country: location.country,
    region: location.region,
  }

  state.recentVisits.unshift(visit)
  if (state.recentVisits.length > 100) {
    state.recentVisits = state.recentVisits.slice(0, 100)
  }

  // Save state
  saveAnalyticsState(state)
}

// Get current analytics state
export function getAnalyticsState(): AnalyticsState {
  return loadAnalyticsState()
}

// Reset analytics data (for testing/admin)
export function resetAnalytics(): void {
  if (confirm('Are you sure you want to reset all analytics data? This cannot be undone.')) {
    localStorage.removeItem('portfolioAnalytics')
    localStorage.removeItem('portfolioVisitorId')
    window.location.reload()
  }
}

// Export analytics data as JSON
export function exportAnalytics(): string {
  const state = getAnalyticsState()
  return JSON.stringify(state, null, 2)
}

// Copy analytics data to clipboard
export function copyAnalyticsToClipboard(): Promise<void> {
  const data = exportAnalytics()
  return navigator.clipboard.writeText(data)
}
