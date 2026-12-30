"use client";
import { useReducer, useRef, useEffect } from "react";
import { Play, RotateCcw } from "lucide-react";
import { initial, transition, messages, fixture, Action } from "@/lib/workflow";

const plan = fixture;
export default function Replay({ hero = false }: { hero?: boolean }) {
  const [{ id, phase }, send] = useReducer(transition, initial);
  const primary = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (id > 0) primary.current?.focus({ preventScroll: true });
  }, [id, phase]);
  const idle = phase === "idle",
    waiting = phase === "waiting",
    rejected = phase === "rejected";
  const log = rejected
    ? [messages[0], "Rejected · 0 actions completed"]
    : messages.slice(
        0,
        ["idle", "waiting", "issue", "failure", "done"].indexOf(phase),
      );
  const action: Action = idle
    ? "Start"
    : waiting
      ? "Approve"
      : phase === "issue"
        ? "Continue"
        : phase === "failure"
          ? "Retry Sheets"
          : "Reset";
  const controls = (
    <div className="actions">
      <button
        key={action}
        ref={primary}
        className="btn primary"
        onClick={() => send({ action, id })}
        onKeyDown={(event) => {
          if (event.repeat && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
          }
        }}
      >
        {idle && <Play size={15} fill="currentColor" />}
        {idle ? "Run workflow" : action}
      </button>
      {waiting && (
        <button className="btn" onClick={() => send({ action: "Reject", id })}>
          Reject
        </button>
      )}
      {!idle && action !== "Reset" && (
        <button
          aria-label="Reset"
          onClick={() => send({ action: "Reset", id })}
        >
          <RotateCcw size={17} />
        </button>
      )}
    </div>
  );
  return (
    <div className={hero && idle ? "launch" : "simulation"}>
      {hero && idle ? (
        <>{controls}</>
      ) : (
        <>
          <small>MCP Gateway · Run {idle ? id + 1 : id}</small>
          <strong>
            Create a GitHub issue, then notify Slack and update the tracker.
          </strong>
          <div className="flow">
            {plan[0]}
            <svg width="54" height="56" aria-hidden>
              <path
                d="M0 28H16Q26 28 26 15H53M16 28Q26 28 26 41H53"
                fill="none"
                stroke="currentColor"
              />
            </svg>
            <div>
              {plan[1]}
              <br />
              {plan[2]}
            </div>
          </div>
          <code>token = [REDACTED]</code>
          <ol aria-live="polite">
            {log.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
          {controls}
        </>
      )}
      <noscript>
        <ol aria-label="Static workflow walkthrough">
          <li>Validate the plan and pause for human approval.</li>
          <li>
            Rejection ends the run with zero actions. Approval creates GitHub
            issue #1042.
          </li>
          <li>Slack receives #1042 and Sheets reports a simulated failure.</li>
          <li>Retry Sheets for #1042. GitHub and Slack stay complete.</li>
        </ol>
      </noscript>
      <div className="caption">Simulation · no external actions</div>
    </div>
  );
}
