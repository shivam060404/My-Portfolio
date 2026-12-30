const csp =
  "default-src 'self'; script-src 'self' 'unsafe-inline'" +
  (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "") +
  "; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
export default {
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/api/ask": ["./src/content/projects/**/*.mdx", "./src/content/writing/**/*.mdx"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "Content-Security-Policy": csp,
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Referrer-Policy": "no-referrer",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
