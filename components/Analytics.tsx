import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

/**
 * Cookieless, privacy-friendly page view analytics (Vercel Web Analytics).
 * Off unless NEXT_PUBLIC_ANALYTICS_ENABLED="true". It sets no cookies, so no consent banner is needed.
 */
export function Analytics() {
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true") return null;
  return <VercelAnalytics />;
}
