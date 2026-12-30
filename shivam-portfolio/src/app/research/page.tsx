import Link from "next/link";
import { projects } from "@/lib/content";
export default function Page() {
  return (
    <article>
      <h1>Research</h1>
      <p>
        What should an agent learn from feedback? In simulated drone search, the
        goal is to cover terrain efficiently. In the Arena, a defender has to
        recognize unsafe inputs as its opponents adapt. Mission time and unsafe
        recall measure different costs of missing a target.
      </p>
      {[projects[2], projects[0]].map((p) => (
        <p key={p.slug}>
          <Link href={p.path}>{p.title} →</Link>
        </p>
      ))}
    </article>
  );
}
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/research",
  "Research · Shivam Kumar",
  "How reinforcement learning connects simulated search and model safety.",
);
