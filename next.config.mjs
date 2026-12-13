/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/cybersecurity.html', destination: '/programs/cybersecurity', permanent: true },
      { source: '/artificial-intelligence.html', destination: '/programs/artificial-intelligence', permanent: true },
      { source: '/ar', destination: '/', permanent: true },
      { source: '/ar/cybersecurity', destination: '/programs/cybersecurity', permanent: true },
      { source: '/ar/artificial-intelligence', destination: '/programs/artificial-intelligence', permanent: true },
      { source: '/en/cybersecurity', destination: '/en/programs/cybersecurity', permanent: true },
      { source: '/en/artificial-intelligence', destination: '/en/programs/artificial-intelligence', permanent: true },
    ]
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
      ],
    }]
  },
}

export default nextConfig
