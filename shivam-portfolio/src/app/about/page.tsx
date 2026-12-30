import { Bio, Contact } from "@/components/Bio";
export default function Page() {
  return (
    <article>
      <h1>About Shivam</h1>
      <p>
        I’m an AI engineer based in Gandhinagar, India. I’m interested in how
        agents decide what to do next, when to ask a person for approval and how
        to measure what a model misses.
      </p>
      <h2>Education & recognition</h2>
      <Bio />
      <Contact />
    </article>
  );
}
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/about",
  "About · Shivam Kumar",
  "Engineering interests, education and hackathon recognition.",
);
