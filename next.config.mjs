/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.vercel.app" },
      { protocol: "https", hostname: "**.moinabadfarmstays.com" },
      { protocol: "https", hostname: "github-readme-stats.vercel.app" },
    ],
  },
  // Allow cross-origin iframes from these domains for project previews
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-src 'self' https://*.vercel.app https://www.moinabadfarmstays.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
