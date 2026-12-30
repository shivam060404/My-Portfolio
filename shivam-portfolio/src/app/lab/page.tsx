import { projects } from "@/lib/content";
import { meta } from "@/lib/seo";
import { Results } from "@/components/Work";
import dynamic from "next/dynamic";
import Link from "next/link";
const Experiments = dynamic(() => import("./Experiments"));
export const metadata = meta(
  "/lab",
  "AI Lab · Shivam Kumar",
  "Explore model recall, workflow approvals, graph dependencies and simulated search.",
);
export default function Page() {
  return (
    <article>
      <small>Interactive experiments</small>
      <h1>AI Lab</h1>
      <Experiments
        charts={[<Results key="recall" recall />, <Results key="all" />]}
      />
      <h2>What to look for</h2>
      <p>
        <Link href={projects[0].path}>Arena</Link> · Accuracy counts all correct
        decisions. Unsafe recall counts the unsafe examples caught out of all
        unsafe examples.
      </p>
      <p>
        <Link href={projects[1].path}>Gateway</Link> · Reject a plan or approve
        the issue and retry just the failed update.
      </p>
      <p>
        <Link href="/experience">Onboarding graph</Link> · Select a stage to
        inspect its prerequisites in a fictional process.
      </p>
      <p>
        <Link href={projects[2].path}>UAV search</Link> · Follow a depth-first
        traversal around obstacles. This illustrates coverage without running
        the research model.
      </p>
    </article>
  );
}
