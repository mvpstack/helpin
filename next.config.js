/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  experimental: {
    appDir: false
  },
  swcMinify: true,
  webpack: (config, { isServer }) => {
    // Désactiver react-pdf côté serveur
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push('react-pdf');
    }
    return config;
  }
}

module.exports = nextConfig