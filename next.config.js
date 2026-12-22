/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Export static storefront assets for Cloudflare Pages.
  output: "export",
};
module.exports = nextConfig;
