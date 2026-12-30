"use client";
import Link from "next/link";
import { ThemeProvider, useTheme } from "next-themes";
import { useRef, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Sun, Moon, X, Search } from "lucide-react";
export function Shell({
  children,
  extra,
  commands,
}: {
  children: React.ReactNode;
  extra: string[];
  commands: string[][];
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <Nav extra={extra} commands={commands} />
      {children}
    </ThemeProvider>
  );
}
function Nav({ extra, commands }: { extra: string[]; commands: string[][] }) {
  const { theme, setTheme } = useTheme(),
    path = usePathname(),
    ref = useRef<HTMLDialogElement>(null);
  const [q, query] = useState("");
  const links = [
    "Home",
    "Projects",
    "Experience",
    "Research",
    ...extra,
    "About",
  ].map((n) => [
    n,
    n === "Home" ? "/" : "/" + n.toLowerCase().replace("ai ", ""),
  ]);
  function open() {
    query("");
    ref.current?.showModal();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !(e.target as HTMLElement).closest("input,textarea,[contenteditable]")
      ) {
        e.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const link = ([n, u]: string[]) => (
    <Link
      onClick={() => ref.current?.close()}
      key={u}
      aria-current={path === u ? "page" : undefined}
      href={u}
    >
      {n}
    </Link>
  );
  return (
    <header>
      <div className="wrap row">
        <Link className="brand" href="/">
          <svg width="32" height="32" viewBox="-16 -16 32 32" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + 30 * i + ")"}
                d="M0 -15V15"
                stroke="currentColor"
                strokeWidth="3.8"
              />
            ))}
          </svg>
          Shivam Kumar
        </Link>
        <nav>{links.map(link)}</nav>
        <div className="tools">
          <button
            className="shortcut"
            onClick={open}
            aria-label="Command menu"
            aria-haspopup="dialog"
          >
            <Search size={15} /> ⌘ K
          </button>
          <button
            aria-label="Switch theme"
            aria-pressed={theme === "light"}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <Link className="talk" href="/contact">
            Let’s talk <ArrowUpRight />
          </Link>
          <button
            className="mobile"
            aria-label="Menu"
            aria-haspopup="dialog"

            onClick={open}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog ref={ref} aria-label="Navigate">
        <div className="row">
          <input
            autoFocus
            placeholder="Search pages"
            aria-label="Search pages"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <button aria-label="Close" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
        {[...links, ["Contact", "/contact"], ["Résumé", "/resume"], ...commands]
          .filter(([n]) => n.toLowerCase().includes(q.toLowerCase()))
          .map(link)}
      </dialog>
    </header>
  );
}
