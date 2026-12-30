import { origin, live } from "@/lib/seo";
export default function robots() {
  return {
    rules: { userAgent: "*", ...(live ? { allow: "/" } : { disallow: "/" }) },
    sitemap: live ? origin + "/sitemap.xml" : undefined,
  };
}
