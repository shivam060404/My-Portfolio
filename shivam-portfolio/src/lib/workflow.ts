export const fixture = ["GitHub", "Slack", "Sheets"] as const;
export const messages = [
  "Plan ready · awaiting approval",
  "Issue #1042 created",
  "Slack received #1042 · Sheets failed",
  "Sheets updated with #1042 · 3 of 3 complete",
];
export type State = {
  id: number;
  phase: "idle" | "waiting" | "issue" | "failure" | "done" | "rejected";
};
export const initial: State = { id: 0, phase: "idle" };
export type Action =
  "Start" | "Approve" | "Reject" | "Continue" | "Retry Sheets" | "Reset";
export function transition(s: State, e: { action: Action; id: number }): State {
  if (e.action === "Start" && fixture.join(",") !== "GitHub,Slack,Sheets")
    return s;
  if (e.id !== s.id) return s;
  if (e.action === "Reset") return { ...initial, id: s.id + 1 };
  const path: Record<
    State["phase"],
    Partial<Record<Action, State["phase"]>>
  > = {
    idle: { Start: "waiting" },
    waiting: { Approve: "issue", Reject: "rejected" },
    issue: { Continue: "failure" },
    failure: { "Retry Sheets": "done" },
    done: {},
    rejected: {},
  };
  const phase = path[s.phase][e.action];
  return phase ? { id: s.id + Number(e.action === "Start"), phase } : s;
}
