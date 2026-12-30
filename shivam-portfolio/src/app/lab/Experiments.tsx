"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { grid } from "@/lib/grid";
const Replay = dynamic(() => import("@/components/Replay"));
const nodes = ["Application", "Review", "Equipment", "Welcome"];
const deps = [[], ["Application"], ["Review"], ["Review", "Equipment"]];
const { route, blocked } = grid(42);
export default function Experiments({ charts }: { charts: React.ReactNode[] }) {
  const [mode, set] = useState(-1),
    [step, move] = useState(0),
    [node, pick] = useState(0),
    [all, show] = useState(false);
  return (
    <>
      <div className="actions">
        {["Arena", "Gateway", "Onboarding graph", "UAV search"].map(
          (name, i) => (
            <button
              key={name}
              className="btn"
              aria-pressed={mode === i}
              onClick={() => {
                set(i);
                move(0);
                pick(0);
                show(false);
              }}
            >
              {name}
            </button>
          ),
        )}
      </div>
      {mode === 0 && (
        <figure>
          {charts[Number(all)]}
          <button className="btn" onClick={() => show(!all)}>
            {all ? "Reset" : "Show all reported metrics"}
          </button>
        </figure>
      )}
      {mode === 1 && <Replay />}
      {mode === 2 && (
        <figure>
          <div className="actions">
            {nodes.map((n, i) => (
              <button
                className="btn"
                aria-pressed={node === i}
                key={n}
                onClick={() => pick(i)}
              >
                {n}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p>
              {nodes[node]} requires{" "}
              {deps[node].join(" and ") || "no earlier steps"}.
            </p>
            {deps[node].length > 0 && (
              <ul aria-label="Direct prerequisites">
                {deps[node].map((dependency) => (
                  <li key={dependency}>
                    {dependency} → {nodes[node]}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button onClick={() => pick(0)}>Reset</button>
        </figure>
      )}
      {mode === 3 && (
        <figure>
          <div className="grid" aria-hidden>
            {blocked.map((b, i) => (
              <div key={i}>
                {b
                  ? "×"
                  : i === route[step]
                    ? "◆"
                    : route.slice(0, step).includes(i)
                      ? "●"
                      : "·"}
              </div>
            ))}
          </div>
          <p aria-live="polite">
            Step {step} · Coverage {new Set(route.slice(0, step + 1)).size}/
            {blocked.filter((b) => !b).length} open cells
          </p>
          <div className="actions">
            <button
              className="btn"
              disabled={step === route.length - 1}
              onClick={() => move(step + 1)}
            >
              Next step
            </button>
            <button onClick={() => move(0)}>Reset</button>
          </div>
          <figcaption>Seed 42 · × obstacle · ◆ drone · ● explored</figcaption>
        </figure>
      )}
    </>
  );
}
