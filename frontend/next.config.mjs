import { resolveSiteUrl } from "./src/lib/site-url.mjs";
import { resolveApiUrl } from "./src/lib/api-url.mjs";

// On Vercel the API shares the site's domain (see ../vercel.json).
if (!process.env.NEXT_PUBLIC_API_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.NEXT_PUBLIC_API_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/api`;
}

// Fail before a production build/start can emit localhost SEO URLs.
resolveSiteUrl();
resolveApiUrl(process.env.NEXT_PUBLIC_API_URL, process.env.NODE_ENV === "production");

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  env: { NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? "" },
  async redirects() {
    return [
      {
        source: "/admin/login",
        destination: "/login",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
