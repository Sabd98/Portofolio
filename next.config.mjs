/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Both options stop `next dev` from writing AGENTS.md into the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Kept off on purpose: serving images as static files leaves the image optimization endpoint unused.
  images: { unoptimized: true },
};

export default nextConfig;
