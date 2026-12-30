import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/services/gst-registration/",
        destination: "/services/gst-services/",
        permanent: true,
      },
      {
        source: "/services/gst-return-filing/",
        destination: "/services/gst-services/",
        permanent: true,
      },
      {
        source: "/services/business-tax-compliance/",
        destination: "/services/",
        permanent: true,
      },
      {
        source: "/terms/",
        destination: "/terms-of-use/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
