/** @type {import('next').NextConfig} */
// Strict mode off: the engine attaches to the DOM once; double-mount in dev would double-init it.
const nextConfig = { reactStrictMode: false };
export default nextConfig;
