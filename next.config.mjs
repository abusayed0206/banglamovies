/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // The remote providers serve sized images. Disable the legacy Next optimizer.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "a.ltrbxd.com",
      },
    ],
  },
};

export default nextConfig;
