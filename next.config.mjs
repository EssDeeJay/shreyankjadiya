/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The old share-image address, still cached by social networks.
      { source: "/og", destination: "/opengraph-image", permanent: true },
      // Addresses that people and AI agents guess. They're sections of the home page.
      ...Object.entries({
        "/contact": "/#contact",
        "/about": "/#about",
        "/projects": "/#projects",
        "/experience": "/#work",
        "/work": "/#work",
      }).map(([source, destination]) => ({ source, destination, permanent: false })),
    ];
  },
};

export default nextConfig;
