import assert from "node:assert/strict";

const target = new URL(process.argv[2] ?? "http://localhost:3000");
assert.ok(
  target.protocol === "https:" ||
    (target.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(target.hostname)),
  "Use HTTPS for a deployment or HTTP for local testing.",
);
assert.equal(
  target.origin,
  target.href.replace(/\/$/, ""),
  "Supply only the site origin.",
);
const request = (path, options) =>
  fetch(new URL(path, target), {
    ...options,
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });

try {
  const page = await request("/ask");
  assert.equal(page.status, 200, "The assistant page is unavailable.");
  assert.match(
    await page.text(),
    /Use Sarvam AI/,
    "The deployed page is in local-only mode. Check the server environment and rebuild.",
  );
  const first = "Was the defender perfect?";
  for (const turn of [
    { question: first, history: [], expected: /79\.2%.*missed/i },
    {
      question: "And what about the teacher's unsafe recall?",
      history: [first],
      expected: /71\.4%/,
    },
  ]) {
    const response = await request("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: target.origin },
      body: JSON.stringify({ question: turn.question, history: turn.history }),
    });
    assert.equal(
      response.status,
      200,
      "The assistant endpoint returned an unexpected status.",
    );
    const result = await response.json();
    assert.equal(
      result.mode,
      "grounded",
      "Sarvam did not return a validated answer. Check provider access and inference budget.",
    );
    assert.ok(result.citations.length > 0, "No sources returned.");
    assert.match(
      result.citations.map(({ excerpt }) => excerpt).join(" "),
      turn.expected,
      "The source excerpts do not answer the test question.",
    );
    for (const { path, text, excerpt } of result.citations) {
      assert.ok(
        path.startsWith("/projects/trust-safety-arena#"),
        "Unexpected source.",
      );
      assert.ok(
        excerpt && text.includes(excerpt),
        "Excerpt is missing or differs from the cited passage.",
      );
      const citation = new URL(path, target);
      const source = await request(citation.pathname);
      assert.equal(source.status, 200);
      assert.ok(
        (await source.text()).includes(`id="${citation.hash.slice(1)}"`),
        "The cited passage does not exist on the source page.",
      );
    }
    console.log(
      "Verified a Sarvam-grounded answer and its published citation.",
    );
  }
} catch (error) {
  console.error(
    "Live assistant check failed:",
    error.name === "AssertionError"
      ? error.message.split("\n")[0]
      : (error.cause?.code ?? error.name),
  );
  process.exitCode = 1;
}
