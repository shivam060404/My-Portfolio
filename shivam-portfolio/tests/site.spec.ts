import { createRequire } from "node:module";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const resolveModule = createRequire(process.cwd() + "/package.json").resolve;
import { expect, test as base, type Page } from "@playwright/test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { routes } from "../src/lib/seo";
const runFile = promisify(execFile);
const test = base.extend({
  launchOptions: async (
    { launchOptions, browserName },
    runWithLaunchOptions,
  ) => {
    if (browserName !== "firefox" || process.platform !== "darwin") {
      await runWithLaunchOptions(launchOptions);
      return;
    }

    // Firefox 157 resolves profile metadata through the macOS home directory.
    // Give the test browser its own directory (microsoft/playwright#42768).
    const runtime = await mkdtemp(join(tmpdir(), "portfolio-firefox-"));
    try {
      await runWithLaunchOptions({
        ...launchOptions,
        env: {
          ...process.env,
          ...launchOptions.env,
          CFFIXED_USER_HOME: runtime,
        },
      });
    } finally {
      // macOS applies deny-delete ACLs to standard directories in the test home.
      await runFile("/bin/chmod", ["-R", "-P", "-N", runtime]);
      await rm(runtime, { recursive: true, force: true });
    }
  },
});

async function visitForAudit(page: Page, path: string) {
  // Prepare axe through Playwright before navigation so the app's CSP stays in force.
  await page.addInitScript({ path: resolveModule("axe-core/axe.min.js") });
  return page.goto(path);
}

async function expectAccessible(page: Page, context: string) {
  const violations = await page.evaluate(async () => {
    const { axe } = window as unknown as { axe: typeof import("axe-core") };
    const result = await axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return result.violations.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({
        target,
        failureSummary,
      })),
    }));
  });
  expect(violations, context).toEqual([]);
}

test("static evidence", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    for (const path of routes) {
      expect((await page.goto(path))?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }
    await page.goto("/projects/agentic-mcp-gateway");
    await expect(
      page.getByRole("list", { name: "Static workflow walkthrough" }),
    ).toContainText("Retry Sheets");
    expect((await page.goto("/projects/no-such-project"))?.status()).toBe(404);
  } finally {
    await page.close();
  }
});
test("keyboard", async ({ page }) => {
  await visitForAudit(page, "/");
  const trigger = page.getByLabel("Command menu");
  await page.waitForLoadState("networkidle");
  const skip = page.getByRole("link", { name: "Skip to content", exact: true });
  await skip.focus();
  await skip.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await trigger.focus();
  await trigger.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Search pages" }),
  ).toBeFocused();
  await expectAccessible(page, "Open navigation dialog");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByLabel("Switch theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
});
for (const touch of [true, false])
  test("replay " + touch, async ({ browser, baseURL }) => {
    const page = await browser.newPage({
      baseURL,
      hasTouch: touch,
      reducedMotion: "reduce",
      viewport: { width: touch ? 360 : 1200, height: 800 },
    });
    try {
      const requests: string[] = [];
      await page.route("**/*", (route) => {
        if (new URL(route.request().url()).origin !== baseURL)
          requests.push(route.request().url());
        return route.continue();
      });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      for (const name of [
        "Run workflow",
        "Reject",
        "Reset",
        "Run workflow",
        "Approve",
        "Continue",
        "Retry Sheets",
      ]) {
        const b = page.getByRole("button", { name, exact: true });
        if (touch) await b.tap();
        else await b.press("Enter");
      }
      await expect(page.getByText(/3 of 3 complete/)).toBeVisible();
      expect(requests).toEqual([]);
    } finally {
      await page.close();
    }
  });
for (const [width, height] of [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1440, 900],
])
  test("layout " + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await visitForAudit(page, "/");
    await page.waitForLoadState("networkidle");
    for (const theme of ["dark", "light"]) {
      if (theme === "light") await page.getByLabel("Switch theme").click();
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));
      await page.screenshot({
        path: info.outputPath(theme + ".png"),
        fullPage: true,
      });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        `${theme} theme should fit the viewport`,
      ).toBeLessThanOrEqual(width);
      await expectAccessible(page, `Homepage at ${width}px in ${theme} theme`);
    }
  });
test.describe("Published route accessibility", () => {
  // Set the budget before page setup. WebKit's setup exceeded 40 seconds under load.
  test.describe.configure({ timeout: 90_000 });
  for (const path of routes.filter((path) => path !== "/")) {
    test(`route accessibility ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 320, height: 800 });
      expect((await visitForAudit(page, path))?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("html")).toHaveClass(/dark/);
      await expectAccessible(page, `${path} at 320px in dark theme`);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBeLessThanOrEqual(320);

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.getByRole("button", { name: "Switch theme" }).click();
      await expect(page.locator("html")).toHaveClass(/light/);
      await expectAccessible(page, `${path} at 1440px in light theme`);
    });
  }
});

test("mobile navigation and search", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page.getByRole("dialog").getByText("Ask Shivam").click();
  await page.getByRole("button", { name: "Was the defender perfect?" }).click();
  await expect(page.getByText(/79.2% unsafe recall/)).toBeVisible();
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: /Shivam Kumar/ }),
  ).toBeVisible();
  await page.goForward();
  await expect(page.locator("h1")).toHaveText("Ask Shivam");
});

test("clipboard failure leaves a selectable address and email link", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw new Error("Clipboard denied");
        },
      },
    });
  });
  await page.goto("/contact");
  await page.waitForLoadState("networkidle");
  await expect(
    page.getByText(/Open to AI engineering opportunities/),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "LinkedIn", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/shivam-kumar-8962b72b8/",
  );
  await expect(
    page.getByRole("link", { name: "GitHub", exact: true }),
  ).toHaveAttribute("href", "https://github.com/shivam060404");
  await expect(
    page.getByRole("link", { name: "Download Résumé", exact: true }),
  ).toHaveAttribute("download", "Shivam_Kumar_Resume.pdf");
  const email = page.locator('main a[href^="mailto:"]');
  const address = (await email.getAttribute("href"))?.slice(7) ?? "";
  expect(address).toMatch(/@/);
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status")).toContainText("copy it manually");
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(
    address,
  );
});

test("lab experiments show metrics, graph dependencies and reset coverage", async ({
  page,
}) => {
  // WebKit can spend several seconds per click under parallel browser load.
  test.setTimeout(60_000);
  await visitForAudit(page, "/lab");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Arena", exact: true }).click();
  await expect(page.getByRole("table")).toContainText("71.4%");
  await page.getByRole("button", { name: "Onboarding graph" }).click();
  await page.getByRole("button", { name: "Welcome" }).click();
  await expect(
    page.getByText("Welcome requires Review and Equipment."),
  ).toBeVisible();
  await page.getByRole("button", { name: "UAV search" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await expect(page.getByText(/Step 1 · Coverage 2/)).toBeVisible();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByText(/Step 0 · Coverage 1/)).toBeVisible();
  await expectAccessible(page, "UAV search controls");
});

test("assistant citation opens the source heading", async ({ page }) => {
  await page.goto("/ask");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Was the defender perfect?" }).click();
  await page.getByRole("link", { name: /Reading the evaluation/ }).click();
  await expect(page).toHaveURL(/#trust-safety-arena-reading-the-evaluation$/);
  await expect(
    page.getByRole("heading", { name: "Reading the evaluation" }),
  ).toBeInViewport();
});

test("local assistant retains context and clears the conversation", async ({
  page,
}) => {
  await visitForAudit(page, "/ask");
  await page.waitForLoadState("networkidle");
  const provider = page.getByRole("checkbox", { name: "Use Sarvam AI" });
  if (await provider.count()) await provider.uncheck();
  await page.getByRole("button", { name: "Was the defender perfect?" }).click();
  await page.getByRole("button", { name: "Ask", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Was the defender perfect?" }),
  ).toBeVisible();
  await page
    .getByRole("searchbox", { name: "Ask a follow-up" })
    .fill("And what about unsafe recall?");
  await page.getByRole("button", { name: "Ask", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "And what about unsafe recall?" }),
  ).toBeVisible();
  await expect(page.getByText(/79.2% unsafe recall/).last()).toBeVisible();
  await expectAccessible(page, "Ask Shivam with a cited conversation");
  await page.getByRole("button", { name: "Clear conversation" }).click();
  await expect(
    page.getByRole("heading", { name: "Was the defender perfect?" }),
  ).toHaveCount(0);
});

test("résumé PDF can be viewed and downloaded with the expected filename", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Read résumé online", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(
    page.getByRole("link", { name: "View PDF", exact: true }),
  ).toHaveAttribute("href", "/resume.pdf");
  const pdf = await page.request.get("/resume.pdf");
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

  const downloadPromise = page.waitForEvent("download");
  await page
    .getByRole("link", { name: "Download Résumé", exact: true })
    .click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Shivam_Kumar_Resume.pdf");
  expect(await download.failure()).toBeNull();
});
