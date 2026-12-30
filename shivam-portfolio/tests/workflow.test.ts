import { expect, it } from "vitest";
import { initial, transition, Action, State } from "../src/lib/workflow";
function run(...events: Action[]) {
  return events.reduce<State>(
    (s, action) => transition(s, { action, id: s.id }),
    initial,
  );
}
it("guards early approval", () => expect(run("Approve")).toEqual(initial));
it("rejects without execution", () =>
  expect(run("Start", "Reject", "Approve").phase).toBe("rejected"));
it("blocks duplicate actions", () =>
  expect(run("Start", "Start", "Approve", "Approve")).toEqual({
    phase: "issue",
    id: 1,
  }));
it("fails then retries Sheets once", () => {
  expect(run("Start", "Approve", "Continue").phase).toBe("failure");
  expect(
    run("Start", "Approve", "Continue", "Retry Sheets", "Retry Sheets").phase,
  ).toBe("done");
});
it("invalidates old events", () => {
  const state = run("Start", "Approve", "Reset", "Start");
  expect(transition(state, { id: 1, action: "Approve" })).toBe(state);
});
