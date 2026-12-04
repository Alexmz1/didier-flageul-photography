/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // TEMPORAIRE : quota Vercel dépassé (402). À retirer au prochain cycle de facturation.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'utfs.io',
        port: '',
        pathname: '/f/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/webp'],
    deviceSizes: [640, 1080, 1920, 2560],
    imageSizes: [128, 256, 384],
    qualities: [85],
    minimumCacheTTL: 2678400, // 31 jours
  },
};

export default nextConfig;
