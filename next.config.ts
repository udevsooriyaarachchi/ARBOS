
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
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

export default nextConfig;
