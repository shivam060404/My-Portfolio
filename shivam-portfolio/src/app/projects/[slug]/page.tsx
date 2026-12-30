import Replay from "@/components/Replay";
import { meta } from "@/lib/seo";
import { projects } from "@/lib/content";
import { Results } from "@/components/Work";
import Link from "next/link";
import { readMarkdown } from "@/lib/markdown";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function get({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return meta(p.path, p.title + " · Shivam Kumar", p.summary);
}
export default async function Page(props: Props) {
  const p = await get(props),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article id="overview">
      <small>
        Project 0{p.featuredOrder} / {p.technologies.join(" · ")}
      </small>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p>{p.role}</p>
      <figure>
        {p.steps.map((s, i) => (
          <span key={s}>
            {i > 0 ? " → " : ""}
            {s}
          </span>
        ))}
        <figcaption>System flow</figcaption>
      </figure>
      {p.demo === "gateway" && <Replay />}
      {p.demo === "arena" && <Results />}
      <div
        dangerouslySetInnerHTML={{ __html: readMarkdown(p.body, p.slug).html }}
      />
      {p.links.map((l) => (
        <a key={l.href} href={l.href} className="btn">
          {l.label} ↗
        </a>
      ))}
      <p>
        <Link href={next.path}>Next → {next.title}</Link>
      </p>
    </article>
  );
}
