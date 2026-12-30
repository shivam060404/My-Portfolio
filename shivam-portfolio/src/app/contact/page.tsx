import Copy from "@/components/Copy";
import { ResumeDownload } from "@/components/ResumeDownload";
import { github, linkedin } from "@/data/profile";
import { meta } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

export const metadata = meta(
  "/contact",
  "Contact · Shivam Kumar",
  "Contact Shivam Kumar about AI engineering opportunities, startup collaborations and applied AI research.",
);

export default function Page() {
  return (
    <article className="contact-page">
      <small>Gandhinagar, India</small>
      <h1>Let’s talk.</h1>
      <p className="lead">
        Open to AI engineering opportunities, startup collaborations and applied
        AI research.
      </p>
      <Copy />
      <div className="actions contact-links">
        <a className="btn" href={linkedin}>
          LinkedIn <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="btn" href={github}>
          GitHub <ArrowUpRight aria-hidden="true" />
        </a>
        <ResumeDownload />
      </div>
    </article>
  );
}
