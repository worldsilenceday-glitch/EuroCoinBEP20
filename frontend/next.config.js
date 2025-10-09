/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable App Router (Next.js 13+)
  experimental: {
    appDir: true,
  },
  
  // Environment variables for client-side
  env: {
    BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001',
    CONTRACT_ADDRESS: process.env.NEXT_PUBLIC_TOKEN_ADDRESS || '',
    BSC_RPC_URL: process.env.NEXT_PUBLIC_BSC_RPC_URL || 'https://bsc-dataseed.binance.org/',
  },
  
  // Image optimization
  images: {
    domains: ['localhost'],
    unoptimized: true, // Required for Netlify static export
  },
  
  // Output configuration for Netlify
  output: 'standalone',
  
  // Enable trailing slashes for better SEO
  trailingSlash: true,
  
  // Disable TypeScript checking during build for faster deployment
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // Disable ESLint during build
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Compiler options for smaller bundle size
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

module.exports = nextConfig
