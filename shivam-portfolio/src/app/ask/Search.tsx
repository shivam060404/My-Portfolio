"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  cite,
  historyLimit,
  questionLimit,
  retrieve,
  type AssistantReply,
  type Citation,
} from "@/lib/assistant";
import type { Passage } from "@/lib/search";

const examples = [
  "Was the defender perfect?",
  "Gateway approval",
  "UAV",
  "Education",
];
type Turn = { question: string; reply: AssistantReply };

function Sources({ citations }: { citations: Citation[] }) {
  return citations.length ? (
    citations.map((p) => (
      <blockquote key={p.id}>
        <p>{p.excerpt ?? p.text}</p>
        {p.excerpt && p.excerpt !== p.text && (
          <details>
            <summary>Read full passage</summary>
            <p>{p.text}</p>
          </details>
        )}
        <Link href={p.path}>
          {p.title} · {p.heading} ↗
        </Link>
      </blockquote>
    ))
  ) : (
    <p>
      I couldn’t verify that from the published material. Try a project name or{" "}
      <Link href="/contact">contact Shivam</Link>.
    </p>
  );
}

export default function Search({
  index,
  modelEnabled,
}: {
  index: Passage[];
  modelEnabled: boolean;
}) {
  const [q, set] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState(false);
  const [useModel, setUseModel] = useState(modelEnabled);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  const history = turns.slice(-historyLimit).map((turn) => turn.question);
  const query = { question: q.trim(), history };
  const hits = query.question ? retrieve(index, query).map(cite) : [];

  function clear() {
    active.current?.abort();
    active.current = null;
    setPending(false);
    setTurns([]);
    set("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.question || active.current) return;
    let reply: AssistantReply = {
      mode: hits.length ? "local" : "insufficient",
      citations: hits,
    };
    if (modelEnabled && useModel && hits.length) {
      const controller = new AbortController();
      active.current = controller;
      setPending(true);
      try {
        const response = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(query),
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(10_000),
          ]),
        });
        if (response.ok) {
          const result: AssistantReply = await response.json();
          if (result.mode === "insufficient")
            reply = { mode: "insufficient", citations: [] };
          if (result.mode === "grounded") {
            const cited = result.citations.map((source) => {
              const hit = hits.find((hit) => hit.id === source.id);
              return hit &&
                typeof source.excerpt === "string" &&
                source.excerpt.trim() &&
                hit.text.includes(source.excerpt)
                ? { ...hit, excerpt: source.excerpt }
                : undefined;
            });
            if (
              cited.length > 0 &&
              cited.length <= 4 &&
              cited.every((source) => source !== undefined)
            ) {
              reply = { mode: "grounded", citations: cited };
            }
          }
        }
      } catch {
        // Use the browser's local results if the request fails.
      } finally {
        if (active.current === controller) {
          active.current = null;
          setPending(false);
        }
      }
      if (controller.signal.aborted) return;
    }
    setTurns((previous) => [
      ...previous.slice(-7),
      { question: query.question, reply },
    ]);
    set("");
  }

  return (
    <>
      <p>Ask about Shivam’s published projects, research, and experience.</p>
      <div aria-live="polite" className="assistant-conversation">
        {turns.map((turn, i) => (
          <section key={i}>
            <h2>{turn.question}</h2>
            {turn.reply.citations.length > 0 && (
              <small>
                {turn.reply.mode === "grounded"
                  ? "Answer from published sources · Sarvam AI"
                  : "Local source matches"}
              </small>
            )}
            <Sources citations={turn.reply.citations} />
          </section>
        ))}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="question">
          {turns.length ? "Ask a follow-up" : "Your question"}
        </label>
        <input
          type="search"
          id="question"
          maxLength={questionLimit}
          value={q}
          readOnly={pending}
          onChange={(e) => set(e.target.value)}
        />
        {modelEnabled && (
          <div className="assistant-mode">
            <label>
              <input
                type="checkbox"
                checked={useModel}
                disabled={pending}
                onChange={(e) => setUseModel(e.target.checked)}
              />{" "}
              Use Sarvam AI
            </label>
            <p>
              With Sarvam enabled, your question and up to three earlier
              questions are sent to Sarvam. This site keeps the conversation in
              this tab until you clear it or reload.
            </p>
          </div>
        )}
        <div className="actions">
          <button
            type="submit"
            className="btn primary"
            disabled={!q.trim() || pending}
          >
            {pending ? "Checking sources…" : "Ask"}
          </button>
          {(turns.length > 0 || pending) && (
            <button type="button" className="btn" onClick={clear}>
              Clear conversation
            </button>
          )}
        </div>
      </form>
      {!turns.length && (
        <div className="actions assistant-examples">
          {examples.map((example) => (
            <button
              type="button"
              key={example}
              className="btn"
              disabled={pending}
              onClick={() => set(example)}
            >
              {example}
            </button>
          ))}
        </div>
      )}
      {q.trim() && !pending && (
        <section className="assistant-matches">
          <small>Local source matches</small>
          <Sources citations={hits} />
        </section>
      )}
    </>
  );
}
