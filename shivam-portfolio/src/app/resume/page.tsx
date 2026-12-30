import { Bio, Contact, Timeline } from "@/components/Bio";
import { ResumeDownload } from "@/components/ResumeDownload";
import { projects } from "@/lib/content";
import Link from "next/link";
export default function Page() {
  return (
    <article>
      <h1>Shivam Kumar</h1>
      <small>AI Engineer · Gandhinagar, India</small>
      <div className="actions resume-actions">
        <ResumeDownload />
        <a href="/resume.pdf" className="btn">
          View PDF
        </a>
      </div>
      <p className="resume-actions">
        The HTML résumé below is available for reading and printing.
      </p>
      <Contact />
      <h2>Experience</h2>
      <Timeline />
      <h2>Projects</h2>
      {projects.map((p) => (
        <p key={p.slug}>
          <Link href={p.path}>{p.title}</Link> · {p.role}
        </p>
      ))}
      <h2>Education & recognition</h2>
      <Bio />
    </article>
  );
}
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/resume",
  "Résumé · Shivam Kumar",
  "View or download Shivam Kumar’s résumé and read his education, experience and project summary.",
);
