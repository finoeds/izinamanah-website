/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  basePath: isProd ? '/izinamanah-website' : '',
  assetPrefix: isProd ? '/izinamanah-website/' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
