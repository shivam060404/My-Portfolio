import { posts } from "./writing";
import { projects } from "./content";
import { z } from "zod";
const candidate = process.env.SITE_ORIGIN;
export const origin = candidate
  ? z
      .url({ protocol: /^https$/ })
      .refine((v) => new URL(v).origin === v)
      .parse(candidate)
  : undefined;
export const live = !!origin && process.env.VERCEL_ENV === "production";
export const routes = [
  ...(posts.length ? ["/writing", ...posts.map((p) => p.path)] : []),
  "/ask",
  "/lab",
  "/",
  "/projects",
  "/experience",
  "/about",
  "/contact",
  "/resume",
  "/research",
  ...projects.map((p) => p.path),
];
export function meta(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: origin ? { canonical: origin + path } : undefined,
    openGraph: {
      title,
      description,
      images: origin ? [origin + "/social.png"] : [],
    },
  };
}
