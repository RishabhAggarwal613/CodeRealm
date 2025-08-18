// next.config.mjs
/** @type {import('next').NextConfig} */

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "";
const wsBase  = process.env.NEXT_PUBLIC_WS_URL || "";

// Build a safe CSP that still allows your API + WebSocket endpoints
const connectSrc = ["'self'", "https:", "wss:"]
  .concat(apiBase ? [apiBase] : [])
  .concat(wsBase ? [wsBase] : []);
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "img-src 'self' https: data: blob:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",
  `connect-src ${connectSrc.join(" ")}`,
  "frame-ancestors 'self'",
].join("; ");

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    turbopack: true,
  },

  // Allow remote images (tighten as needed or set NEXT_IMAGE_DOMAINS)
  images: {
    // Prefer domains from env, e.g.: NEXT_IMAGE_DOMAINS="images.unsplash.com,avatars.githubusercontent.com"
    domains: (process.env.NEXT_IMAGE_DOMAINS || "")
      .split(",")
      .map((d) => d.trim())
      .filter(Boolean),
    remotePatterns: [
      // Add common hosts you actually use; remove if not needed
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },

  async rewrites() {
    // Proxy your backend API if provided
    return apiBase
      ? [{ source: "/api/:path*", destination: `${apiBase}/:path*` }]
      : [];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: CSP },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
