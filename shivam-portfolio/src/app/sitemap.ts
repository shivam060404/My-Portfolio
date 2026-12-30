import { routes, origin } from "@/lib/seo";
export default function sitemap() {
  return origin ? routes.map((path) => ({ url: origin + path })) : [];
}
