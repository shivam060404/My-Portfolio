import { readMarkdown } from "./markdown";
import { posts } from "./writing";
import { projects, unique } from "./content";
import { experience, awards, education } from "../data/profile";
import { routes } from "./seo";
import type { Passage } from "./search";
export const index: Passage[] = [
  ...[...projects, ...posts].flatMap((p) => {
    const { sections } = readMarkdown(p.body, p.slug);
    return sections
      .map(({ id, heading, text }) => ({
        id: p.path + "#" + id,
        title: p.title,
        heading: heading || "Overview",
        path: p.path + "#" + id,
        text:
          id === "overview"
            ? [p.summary, "role" in p ? p.role : "", text]
                .filter(Boolean)
                .join(" ")
            : text,
        keywords:
          "demo" in p
            ? [
                p.demo,
                ...p.technologies,
                ...(heading === "Reading the evaluation"
                  ? ["perfect", "defender", "results", "metrics"]
                  : []),
              ].join(" ")
            : p.tags.join(" "),
      }))
      .filter((p) => p.text);
  }),
  ...experience.map((e) => ({
    id: e.title,
    title: e.title,
    heading: e.dates,
    path: "/experience",
    text: e.body,
    keywords: "experience internship",
  })),
  {
    id: "education",
    title: "Education",
    heading: "Degree",
    path: "/about",
    text: education,
    keywords: "university study college",
  },
  {
    id: "awards",
    title: "Recognition",
    heading: "Hackathons",
    path: "/about",
    text: awards.join(". "),
    keywords: "awards",
  },
];
unique(index.map((p) => p.id));
for (const p of index)
  if (!routes.includes(p.path.split("#")[0]) || !p.text)
    throw Error("Missing passage target");
