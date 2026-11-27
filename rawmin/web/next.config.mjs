/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/custom-formulation',
        destination: '/custom-cosmetics',
        permanent: true,
      },
      {
        source: '/private-label-manufacturing',
        destination: '/private-label',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
