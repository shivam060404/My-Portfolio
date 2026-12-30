import { assistantConfig } from "@/lib/assistant-service";
import { index } from "@/lib/passages";
import { meta } from "@/lib/seo";
import Search from "./Search";
export const metadata = meta(
  "/ask",
  "Ask Shivam",
  "Find answers in public portfolio passages with links to their sources.",
);
export default function Page() {
  return (
    <article>
      <small>Portfolio assistant</small>
      <h1>Ask Shivam</h1>
      <Search index={index} modelEnabled={Boolean(assistantConfig())} />
    </article>
  );
}
