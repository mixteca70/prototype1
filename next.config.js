/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/prototype1" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/prototype1/" : "",
};

module.exports = nextConfig;
