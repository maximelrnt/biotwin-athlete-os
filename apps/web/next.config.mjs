/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@biotwin/shared-types'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
