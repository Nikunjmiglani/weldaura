import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Only needed while images are still served from the old site.
    // After running `npm run images` and setting NEXT_PUBLIC_IMG_BASE=/images this is unused.
    remotePatterns: [
      { protocol: "https", hostname: "weldaura.com", pathname: "/wp-content/uploads/**" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;
