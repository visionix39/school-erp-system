/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      fallback: [
        { source: '/', destination: '/index.html' },
        { source: '/:path*', destination: '/index.html' },
      ],
    };
  },
};

export default nextConfig;
