import fs from "node:fs";
import { z } from "zod";
const str = z.string().trim().min(1);
export const base = z.object({
  title: str,
  summary: str,
  slug: str.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  status: z.enum(["draft", "published"]),
  body: str,
  media: str
    .regex(/^\/[\w/-]+\.\w+$/)
    .refine((p) => fs.existsSync("public" + p))
    .optional(),
});
export const schema = base.extend({
  role: str,
  technologies: z.array(str).nonempty(),
  featuredOrder: z.number().int().positive(),
  links: z.array(
    z.object({ label: str, href: z.url({ protocol: /^https$/ }) }),
  ),
  steps: z.array(str).min(2),
  metrics: z.array(
    z.object({
      name: str,
      value: z.number().min(0).max(100),
      unit: z.literal("%"),
      context: str,
    }),
  ),
  demo: z.enum(["arena", "gateway", "uav", "fincoach"]),
});
export function files(dir: string) {
  if (!fs.existsSync(dir)) return [];
  let entries: string[];
  try {
    entries = fs.readdirSync(dir);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT")
      return [];
    throw error;
  }
  return entries
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const [head, ...body] = fs
        .readFileSync(dir + "/" + f, "utf8")
        .split("\n---\n");
      return { ...JSON.parse(head), body: body.join("\n---\n") } as unknown;
    });
}
export function unique(values: (string | number)[]) {
  if (new Set(values).size !== values.length)
    throw Error("Duplicate content key");
}
export function published(input: unknown[]) {
  const data = schema.array().parse(input);
  unique(data.map((p) => p.slug));
  unique(data.map((p) => p.featuredOrder));
  return data
    .filter((p) => p.status === "published")
    .sort((a, b) => a.featuredOrder - b.featuredOrder)
    .map((p) => ({ ...p, path: "/projects/" + p.slug }));
}
export const projects = published(files("src/content/projects"));
export const arena = projects.find((p) => p.demo === "arena")!;
