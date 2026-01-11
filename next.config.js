
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // This is the correct configuration for Next.js 14+ with App Router.
  // It prevents the 'firebase-admin' package from being bundled into client-side code,
  // which is crucial for preventing errors and reducing bundle size.
  serverExternalPackages: ['firebase-admin'],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      { 
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        port: '',
        pathname: '/**',
      },
      { // Authorize Unsplash for linked images
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      { // Authorize Pexels for linked images
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      { // Authorize Postimages for linked images
        protocol: 'https',
        hostname: 'i.postimg.cc',
      },
      { // Authorize ImgBB for linked images
        protocol: 'https',
        hostname: 'i.ibb.co',
      }
    ],
  },
};

module.exports = nextConfig;
