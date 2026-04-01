/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['127.0.2.2'],
  output: 'export',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
