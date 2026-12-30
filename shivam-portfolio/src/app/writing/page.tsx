import { posts } from "@/lib/writing";
import { meta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
export const metadata = meta(
  "/writing",
  "Writing · Shivam Kumar",
  "Engineering notes on model evaluation and agent workflows.",
);
export default function Page() {
  if (!posts.length) notFound();
  return (
    <article>
      <h1>Writing</h1>
      {posts.map((p) => (
        <section key={p.slug}>
          <small>
            {p.date} · {p.tags.join(" / ")}
          </small>
          <h2>
            <Link href={p.path}>{p.title}</Link>
          </h2>
          <p>{p.summary}</p>
        </section>
      ))}
    </article>
  );
}
