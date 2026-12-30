const next = require("next");
const {
  createRequestResponseMocks,
} = require("next/dist/server/lib/mock-request");
const assert = require("node:assert/strict");
const fs = require("node:fs");
async function main() {
  const app = next({ dev: false, hostname: "localhost", port: 3000 });
  const handle = app.getRequestHandler();
  await app.prepare();
  const paths = Object.keys(
    JSON.parse(fs.readFileSync(".next/prerender-manifest.json")).routes,
  ).filter(
    (p) =>
      !p.startsWith("/_") &&
      !(
        p === "/writing" &&
        JSON.parse(fs.readFileSync(".next/server/app/writing.meta")).status ===
          404
      ),
  );
  const queue = new Set([
    ...paths,
    "/resume.pdf",
    "/writing",
    "/projects/missing",
    "/writing/missing",
  ]);
  for (const url of queue) {
    const { req, res } = createRequestResponseMocks({
      url,
      socket: new (require("node:net").Socket)(),
      method: "GET",
      headers: { host: "localhost" },
    });
    await handle(req, res);
    console.log(url, res.statusCode);
    if (url === "/") {
      assert.match(
        res.getHeader("content-security-policy"),
        /frame-ancestors .none./,
      );
      assert.equal(res.getHeader("referrer-policy"), "no-referrer");
    }
    if (url === "/resume.pdf") {
      await res.hasStreamed;
      assert.equal(res.getHeader("content-type"), "application/pdf");
      assert.deepEqual(
        Buffer.concat(res.buffers),
        fs.readFileSync("public/resume.pdf"),
      );
    }
    assert.equal(
      res.statusCode,
      paths.includes(url) || url === "/resume.pdf" ? 200 : 404,
    );
  }
  await app.close();
}
main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e.stack);
    process.exit(1);
  });
