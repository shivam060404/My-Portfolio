import { projects, arena } from "@/lib/content";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Results({ recall = false }: { recall?: boolean }) {
  return (
    <table>
      <caption>Reported evaluation · 0–100%</caption>
      <tbody>
        {arena.metrics
          .filter((m) => !recall || m.name === "Unsafe recall")
          .map((m) => (
            <tr key={m.context + m.name}>
              <th scope="row">
                {m.context} · {m.name}
              </th>
              <td>
                <div className="bar">
                  <div style={{ width: m.value + "%" }} />
                </div>
              </td>
              <td>{m.value}%</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
export function Work({
  heading: Heading = "h3",
}: { heading?: "h2" | "h3" } = {}) {
  return projects.map((p, i) => (
    <Link
      key={p.slug}
      href={p.path}
      className="item"
      aria-labelledby={`card-${p.slug}`}
    >
      <div>
        <small>
          0{i + 1} /{" "}
          {["AI safety", "Agentic systems", "Research", "Applied AI"][i]}
        </small>
        <Heading id={`card-${p.slug}`}>
          {p.title} <ArrowUpRight aria-hidden="true" />
        </Heading>
        <p>{p.summary}</p>
        <code>{p.technologies.slice(0, 4).join("  ·  ")}</code>
      </div>
      {i === 0 && <Results />}
    </Link>
  ));
}
