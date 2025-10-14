/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', 
  trailingSlash: true, // helps with S3 static hosting
};

export default nextConfig;

