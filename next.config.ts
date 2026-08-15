import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "rlspencerroofing.com" }],
        destination: "https://www.rlspencerroofing.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
