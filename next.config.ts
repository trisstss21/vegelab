import type { NextConfig } from "next";

// Vercel runs the site as before. Everywhere else (Cloudflare) it is exported
// as plain files into /out; security headers there come from public/_headers.
const onVercel = Boolean(process.env.VERCEL);

const config: NextConfig = onVercel
  ? {
      images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
      poweredByHeader: false,
      async headers() {
        return [
          {
            source: "/(.*)",
            headers: [
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
              { key: "X-Frame-Options", value: "SAMEORIGIN" },
            ],
          },
        ];
      },
    }
  : { output: "export", images: { unoptimized: true }, poweredByHeader: false };

export default config;
