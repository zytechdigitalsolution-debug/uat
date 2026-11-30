import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Static pages cannot carry per-request nonces, so inline scripts that Next.js
// emits for hydration need 'unsafe-inline'. Everything else is locked to 'self'.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// STATIC_EXPORT=1 builds plain HTML files for shared hosting (cPanel); see scripts/build-cpanel.sh.
// There the headers come from cpanel/.htaccess and the form posts to cpanel/contact.php.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStaticExport
  ? { output: "export", poweredByHeader: false, reactStrictMode: true }
  : {
      // Emits a self-contained server in .next/standalone, used by the Dockerfile.
      output: "standalone",
      poweredByHeader: false,
      reactStrictMode: true,
      async headers() {
        return [{ source: "/(.*)", headers: securityHeaders }];
      },
    };

export default nextConfig;
