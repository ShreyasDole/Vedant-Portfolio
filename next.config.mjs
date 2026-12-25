export default {
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/services", destination: "/about", permanent: false }, { source: "/resume", destination: "/Vedant-Patil-Resume.pdf", permanent: false }];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};
