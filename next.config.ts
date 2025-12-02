/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', 
  trailingSlash: true, // helps with S3 static hosting
  images: {
    unoptimized: true,            // disable optimization
    domains: ['img.spoonacular.com'],
  },
};

export default nextConfig;

