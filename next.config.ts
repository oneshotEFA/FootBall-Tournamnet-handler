/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    useLightningcss: false,
    optimizeCss: false,
  },
};

module.exports = nextConfig;
