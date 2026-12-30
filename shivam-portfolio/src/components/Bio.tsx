import { education, awards, experience, email, github } from "@/data/profile";
import { projects } from "@/lib/content";
import Link from "next/link";
export function Timeline({
  heading: Heading = "h3",
}: { heading?: "h2" | "h3" } = {}) {
  return experience.map((e, i) => (
    <div className="item" key={e.title}>
      <div>
        <small>{e.dates}</small>
        <Heading>{e.title}</Heading>
        <p>{e.body}</p>
      </div>
      {i === 0 ? (
        <figure>
          <span>Document event</span>
          <span aria-hidden="true">→</span>
          <span>Validation</span>
          <span aria-hidden="true">→</span>
          <span>Reminder or escalation</span>
          <figcaption>
            Illustrative onboarding flow · fictional example
          </figcaption>
        </figure>
      ) : (
        <Link className="accent" href={projects[2].path}>
          Read the research →
        </Link>
      )}
    </div>
  ));
}
export function Bio() {
  return (
    <>
      <p>{education}</p>
      {awards.map((a) => (
        <p key={a}>{a}</p>
      ))}
    </>
  );
}
export function Contact() {
  return (
    <div className="actions">
      <a className="accent" href={"mailto:" + email}>
        {email}
      </a>
      <a href={github}>GitHub ↗</a>
    </div>
  );
}
