/** Every public page. Used by the sitemap and the Playwright smoke tests. */
export const routes = [
  { path: "/", priority: 1 },
  { path: "/find-fix-prove", priority: 0.9 },
  { path: "/services", priority: 0.9 },
  { path: "/ai-services", priority: 0.8 },
  { path: "/plans", priority: 0.9 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
] as const;
