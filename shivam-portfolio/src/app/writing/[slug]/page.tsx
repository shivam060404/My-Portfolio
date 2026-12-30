import { posts } from "@/lib/writing";
import { meta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readMarkdown } from "@/lib/markdown";
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function get({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return meta(p.path, p.title, p.summary);
}
export default async function Page(props: Props) {
  const p = await get(props);
  return (
    <article id="overview">
      <small>
        {p.date} {p.updated && "· Updated " + p.updated} · {p.tags.join(" / ")}
      </small>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      <div
        dangerouslySetInnerHTML={{ __html: readMarkdown(p.body, p.slug).html }}
      />
      <Link href={"/projects/" + p.related}>Related project →</Link>
    </article>
  );
}
