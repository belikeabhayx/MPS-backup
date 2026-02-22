import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
      },
      {
        protocol: "https",
        hostname: "mps.digital-monkey.in",
      }
    ],
  },
  async redirects() {
    return [
      {
        source: '/shop',
        destination: '/product-category',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
