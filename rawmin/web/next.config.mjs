/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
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
