export const ROUTES = {
  dashboard: '/dashboard',
  portfolios: '/dashboard/portfolios',
  settings: '/dashboard/settings',
  templates: '/templates',
  editor: (id) => `/editor/${encodeURIComponent(id)}`,
  preview: (id) => `/preview/${encodeURIComponent(id)}`,
}
