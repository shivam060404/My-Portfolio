import Replay from "@/components/Replay";
import { ResumeDownload } from "@/components/ResumeDownload";
import Link from "next/link";
import { ArrowRight, MapPin, ArrowUpRight } from "lucide-react";
import { Work } from "@/components/Work";
import { Timeline, Bio, Contact } from "@/components/Bio";
import { projects } from "@/lib/content";
export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <small>Agentic systems & applied AI</small>
          <h1>
            Shivam Kumar
            <br />
            <span>AI Engineer</span>
          </h1>
          <p>
            I build AI agents that coordinate tools and study how models behave
            under pressure.
          </p>
          <div className="actions">
            <Link href="/projects" className="btn primary">
              Explore projects <ArrowRight />
            </Link>
            <ResumeDownload />
            <Link href="/resume" className="resume-text-link">
              Read résumé online
            </Link>
          </div>
          <div className="location">
            <MapPin size={15} /> Gandhinagar, India
          </div>
        </div>
        <div className="field">
          <div className="orb" />
          <Replay hero />
        </div>
      </section>
      <section id="work">
        <div className="row heading">
          <h2>Featured work</h2>
          <Link href="/projects">
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <Work />
      </section>
      <section>
        <h2>Experience</h2>
        <Timeline />
      </section>
      <section className="item">
        <div>
          <h2>Expertise</h2>
          {projects.map((p, i) => (
            <p key={p.slug}>
              <Link href={p.path}>
                {
                  [
                    "Model evaluation · GRPO, PyTorch",
                    "Agent orchestration · FastAPI, SSE",
                    "Search and control · DQN",
                    "Data analysis · Pandas",
                  ][i]
                }{" "}
                ↗
              </Link>
            </p>
          ))}
        </div>
        <div>
          <h2>Education & recognition</h2>
          <Bio />
        </div>
      </section>
      <section>
        <h2>Let’s talk</h2>
        <Contact />
      </section>
    </>
  );
}
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/",
  "AI Engineer · Shivam Kumar",
  "AI agents, reinforcement learning and applied AI projects by Shivam Kumar.",
);
