import { expect, it } from "vitest";
import { projects, published, arena } from "../src/lib/content";
it("excludes drafts", () =>
  expect(published([{ ...arena, status: "draft" }])).toEqual([]));
it("validates project order", () =>
  expect(projects.map((p) => p.demo)).toEqual([
    "arena",
    "gateway",
    "uav",
    "fincoach",
  ]));
it.each([
  { slug: "" },
  { title: " " },
  { media: "/missing.png" },
  { links: [{ label: "bad", href: "javascript:x" }] },
  { metrics: [{ ...arena.metrics[0], value: Infinity }] },
])("rejects %j", (bad) =>
  expect(() => published([{ ...arena, ...bad }])).toThrow(),
);
it.each([{ slug: "other" }, { featuredOrder: 2 }])(
  "rejects collisions %j",
  (bad) => expect(() => published([arena, { ...arena, ...bad }])).toThrow(),
);
import { articles } from "../src/lib/writing";
const note = {
  slug: "note",
  title: "Note",
  summary: "Summary",
  tags: ["Design"],
  body: "## Flow",
  related: arena.slug,
  status: "draft",
};
it("omits unreviewed writing", () => expect(articles([note])).toEqual([]));
it("requires dates before publishing", () =>
  expect(() => articles([{ ...note, status: "published" }])).toThrow());
it("orders public articles and generates paths", () =>
  expect(
    articles(
      ["01", "02"].map((d) => ({
        ...note,
        slug: "note-" + d,
        status: "published",
        date: "2026-01-" + d,
      })),
    ).map((p) => p.path),
  ).toEqual(["/writing/note-02", "/writing/note-01"]));

import { readMarkdown } from "../src/lib/markdown";
it("uses unique citation anchors and leaves code fence contents in the passage", () => {
  const source =
    "## Retry Sheets\n\nRetry **once**.\n\n```md\n## Example\n```\n\n## Retry Sheets\n\nCheck status.";
  const { html, sections } = readMarkdown(source, "gateway");
  expect(sections.map(({ id }) => id)).toEqual([
    "overview",
    "gateway-retry-sheets",
    "gateway-retry-sheets-2",
  ]);
  expect(sections[1].text).toContain("Retry once.");
  expect(html).toContain('id="gateway-retry-sheets-2"');
});
