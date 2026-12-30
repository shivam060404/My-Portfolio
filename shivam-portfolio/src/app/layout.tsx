import Link from "next/link";
import { posts } from "@/lib/writing";
import { live, origin } from "@/lib/seo";
import { github } from "@/data/profile";
export const metadata = { robots: { index: live, follow: live } };
import { projects } from "@/lib/content";
import "./globals.css";
import { Shell } from "@/components/Nav";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shivam Kumar",
              url: origin,
              sameAs: [github],
            }),
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Shell
          extra={posts.length ? ["AI Lab", "Writing"] : ["AI Lab"]}
          commands={[
            ["Ask Shivam", "/ask"],
            ...projects.map((p) => [p.title, p.path]),
          ]}
        >
          <main id="main" className="wrap" tabIndex={-1}>
            {children}
          </main>
          <footer className="wrap actions">
            <Link href="/projects">Projects</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/research">Research</Link>
            <Link href="/about">About</Link>
            <Link href="/ask">Ask Shivam ↗</Link>
            <Link href="/lab">AI Lab</Link>
            <Link href="/resume">Read résumé online</Link>
            <Link href="/contact">Contact</Link>
          </footer>
        </Shell>
      </body>
    </html>
  );
}
