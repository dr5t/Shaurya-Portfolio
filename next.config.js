const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.iconscout.com" },
      { protocol: "https", hostname: "img.icons8.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
}

module.exports = nextConfig
