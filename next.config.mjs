/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  // An app's page is at /<app>. Every other page comes first.
  async rewrites() {
    return { fallback: [
      { source: "/:slug([a-z0-9-]+)", destination: "/s/:slug" },
      { source: "/:slug([a-z0-9-]+)/download", destination: "/s/:slug/download" },
    ] };
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};
