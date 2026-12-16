// Lightweight custom router - no external dependencies needed
// Uses URL hash for routing (e.g., /#about, /#projects)

interface RouteConfig {
  path: string
  component: string
  label: string
  adminOnly?: boolean
}

export const routes: RouteConfig[] = [
  { path: '/', component: 'HomePage', label: 'Home' },
  { path: '/about', component: 'AboutPage', label: 'About' },
  { path: '/experience', component: 'ExperiencePage', label: 'Experience' },
  { path: '/projects', component: 'ProjectsPage', label: 'Projects' },
  { path: '/skills', component: 'SkillsPage', label: 'Skills' },
  { path: '/education', component: 'EducationPage', label: 'Education' },
  { path: '/analytics', component: 'AnalyticsPage', label: 'Analytics', adminOnly: true },
  { path: '/contact', component: 'ContactPage', label: 'Contact' },
]

export const getRouteByPath = (path: string): RouteConfig | undefined => {
  return routes.find((route) => route.path === path)
}

export const getRouteByComponent = (component: string): RouteConfig | undefined => {
  return routes.find((route) => route.component === component)
}

export const getPublicRoutes = (): RouteConfig[] => {
  return routes.filter((route) => !route.adminOnly)
}

export const getAdminRoutes = (): RouteConfig[] => {
  return routes.filter((route) => route.adminOnly)
}

// Get current route from window hash
export const getCurrentRoute = (): RouteConfig | undefined => {
  const hash = window.location.hash.replace('#', '') || '/'
  return getRouteByPath(hash)
}

// Navigate to a route by updating hash
export const navigateTo = (path: string) => {
  window.location.hash = path
}
