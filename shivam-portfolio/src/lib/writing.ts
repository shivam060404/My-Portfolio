import { base, files, unique, projects } from "./content";
import { z } from "zod";
const article = base
  .extend({
    date: z.iso.date().optional(),
    updated: z.iso.date().optional(),
    tags: z.array(z.string().trim().min(1)).nonempty(),
    related: z.string().refine((s) => projects.some((p) => p.slug === s)),
  })
  .refine(
    (a) =>
      a.status === "draft" || (!!a.date && (!a.updated || a.updated >= a.date)),
  );
export function articles(input: unknown[]) {
  const parsed = article.array().parse(input);
  unique(parsed.map((a) => a.slug));
  return parsed
    .filter((a) => a.status === "published")
    .map((a) => ({ ...a, path: "/writing/" + a.slug, date: a.date! }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
export const posts = articles(files("src/content/writing"));
