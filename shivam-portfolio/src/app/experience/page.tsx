import { Timeline } from "@/components/Bio";
export default function Page() {
  return (
    <section>
      <h1>Experience</h1>
      <Timeline heading="h2" />
    </section>
  );
}
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/experience",
  "Experience · Shivam Kumar",
  "Graph modelling at ValueDx and summer research at IIIT Allahabad.",
);
