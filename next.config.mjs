/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // lets next/image optimise pictures that live on vistafashions.com
    remotePatterns: [
      { protocol: "https", hostname: "vistafashions.com", pathname: "/wp-content/uploads/**" },
    ],
    minimumCacheTTL: 60 * 60 * 24 * 31, // keep optimised images for 31 days
  },
  async headers() {
    // browsers keep your own images and videos for a day (and refresh quietly after)
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/videos/:path*", headers: cache },
    ];
  },
};

export default nextConfig;