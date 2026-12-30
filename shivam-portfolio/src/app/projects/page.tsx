import { Work } from "@/components/Work";
export default function Page() {
  return (
    <section>
      <h1>Projects</h1>
      <Work heading="h2" />
    </section>
  );
}
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/projects",
  "Projects · Shivam Kumar",
  "Explore four case studies in AI safety, tool orchestration, drone search and financial coaching.",
);
