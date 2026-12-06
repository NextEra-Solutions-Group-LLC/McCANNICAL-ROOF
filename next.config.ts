import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "i.ibb.co.com" },
      { protocol: "https", hostname: "blog.mccannicalroofing.com" },
      { protocol: "https", hostname: "docker-image-production-292a.up.railway.app" },
      { protocol: "https", hostname: "secure.gravatar.com" },
      { protocol: "https", hostname: "*.gravatar.com" },
    ],
  },
  async redirects() {
    return [
      // Existing redirects
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/service-areas", destination: "/service-area", permanent: true },
      { source: "/reviews", destination: "/#reviews", permanent: true },
      { source: "/latest-news", destination: "/blog", permanent: true },
      {
        source: "/storm-damage-roof-repair-cedar-park-tx",
        destination: "/blog/storm-damage-roof-repair-cedar-park-tx",
        permanent: true,
      },

      // Added: Old service & location pages
      {
        source: "/wdt_services/residential-roofing",
        destination: "/services/residential-roofing",
        permanent: true,
      },
      {
        source: "/wdt_services/gutters",
        destination: "/services/professional-gutters",
        permanent: true,
      },
      {
        source: "/roofing-contractor-leander-tx",
        destination: "/service-area",
        permanent: true,
      },

      // Added: Old root-level blog posts
      {
        source: "/dont-miss-the-deadline-for-hail-damage-insurance-claims",
        destination: "/blog/dont-miss-the-deadline-for-hail-damage-insurance-claims",
        permanent: true,
      },

      // Added: Wildcard WordPress tags, categories, and RSS feeds
      { source: "/tag/:slug*", destination: "/blog", permanent: true },
      { source: "/category/:slug*", destination: "/blog", permanent: true },
      { source: "/:path*/feed", destination: "/blog", permanent: true },
      { source: "/feed", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;