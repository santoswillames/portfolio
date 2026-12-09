/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site 100% estático: o build gera a pasta `out`, servida pela Cloudflare.
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'github.com',
        port: '',
        pathname: '/santoswillames.png',
      },
    ],
  },
}

export default nextConfig
