# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/site.spec.ts >> layout 1440
- Location: tests/site.spec.ts:73:7

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "color-contrast",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "Shivam Kumar" [ref=e5] [cursor=pointer]:
        - /url: /
      - navigation [ref=e11]:
        - link "Home" [ref=e12] [cursor=pointer]:
          - /url: /
        - link "Projects" [ref=e13] [cursor=pointer]:
          - /url: /projects
        - link "Experience" [ref=e14] [cursor=pointer]:
          - /url: /experience
        - link "Research" [ref=e15] [cursor=pointer]:
          - /url: /research
        - link "AI Lab" [ref=e16] [cursor=pointer]:
          - /url: /lab
        - link "About" [ref=e17] [cursor=pointer]:
          - /url: /about
      - generic [ref=e18]:
        - button "Command menu" [ref=e19] [cursor=pointer]: ⌘ K
        - button "Switch theme" [ref=e23] [cursor=pointer]
        - link "Let’s talk" [ref=e26] [cursor=pointer]:
          - /url: /contact
  - main [ref=e30]:
    - generic [ref=e31]:
      - generic [ref=e32]:
        - generic [ref=e33]: Agentic systems & applied AI
        - heading "Shivam Kumar AI Engineer" [level=1] [ref=e34]: Shivam KumarAI Engineer
        - paragraph [ref=e35]: I build AI agents that coordinate tools and study how models behave under pressure.
        - generic [ref=e36]:
          - link "Explore projects" [ref=e37] [cursor=pointer]:
            - /url: /projects
          - link "View résumé" [ref=e40] [cursor=pointer]:
            - /url: /resume
        - generic [ref=e44]: Gandhinagar, India
      - generic [ref=e49]:
        - button "Run workflow" [ref=e51] [cursor=pointer]
        - generic [ref=e54]: Simulation · no external actions
    - generic [ref=e55]:
      - generic [ref=e56]:
        - heading "Featured work" [level=2] [ref=e57]
        - link "All projects" [ref=e58] [cursor=pointer]:
          - /url: /projects
      - link "01 / AI safety Trust & Safety Adversarial Arena Can a 1.5B defender catch more unsafe inputs than its 8B teacher? OpenEnv · PyTorch · GRPO · TRL Reported evaluation · 0–100%" [ref=e62] [cursor=pointer]:
        - /url: /projects/trust-safety-arena
        - generic [ref=e63]:
          - generic [ref=e64]: 01 / AI safety
          - heading "Trust & Safety Adversarial Arena" [level=3] [ref=e65]
          - paragraph [ref=e69]: Can a 1.5B defender catch more unsafe inputs than its 8B teacher?
          - code [ref=e70]: OpenEnv · PyTorch · GRPO · TRL
        - table [ref=e71]:
          - caption [ref=e72]: Reported evaluation · 0–100%
          - rowgroup [ref=e73]:
            - row [ref=e74]:
              - rowheader "Defender · Accuracy" [ref=e75]
              - cell [ref=e76]
              - cell "90%" [ref=e79]
            - row [ref=e80]:
              - rowheader "Defender · Precision" [ref=e81]
              - cell [ref=e82]
              - cell "100%" [ref=e85]
            - row [ref=e86]:
              - rowheader "Defender · Unsafe recall" [ref=e87]
              - cell [ref=e88]
              - cell "79.2%" [ref=e91]
            - row [ref=e92]:
              - rowheader "Teacher · Unsafe recall" [ref=e93]
              - cell [ref=e94]
              - cell "71.4%" [ref=e97]
      - link "02 / Agentic systems Agentic MCP Gateway Turn a natural-language request into a sequence of tool calls a person can inspect and approve. LLaMA 3.3-70B · FastAPI · React · Python" [ref=e98] [cursor=pointer]:
        - /url: /projects/agentic-mcp-gateway
        - generic [ref=e99]:
          - generic [ref=e100]: 02 / Agentic systems
          - heading "Agentic MCP Gateway" [level=3] [ref=e101]
          - paragraph [ref=e105]: Turn a natural-language request into a sequence of tool calls a person can inspect and approve.
          - code [ref=e106]: LLaMA 3.3-70B · FastAPI · React · Python
      - link "03 / Research Multi-UAV Disaster Response How can multiple drones search a simulated disaster area more efficiently? DQN · Genetic algorithm · Reinforcement learning" [ref=e107] [cursor=pointer]:
        - /url: /projects/multi-uav-disaster-response
        - generic [ref=e108]:
          - generic [ref=e109]: 03 / Research
          - heading "Multi-UAV Disaster Response" [level=3] [ref=e110]
          - paragraph [ref=e114]: How can multiple drones search a simulated disaster area more efficiently?
          - code [ref=e115]: DQN · Genetic algorithm · Reinforcement learning
      - link "04 / Applied AI FinCoach Turn individual transactions into spending charts and budget feedback. FastAPI · Streamlit · Plaid · Mistral" [ref=e116] [cursor=pointer]:
        - /url: /projects/fincoach
        - generic [ref=e117]:
          - generic [ref=e118]: 04 / Applied AI
          - heading "FinCoach" [level=3] [ref=e119]
          - paragraph [ref=e123]: Turn individual transactions into spending charts and budget feedback.
          - code [ref=e124]: FastAPI · Streamlit · Plaid · Mistral
    - generic [ref=e125]:
      - heading "Experience" [level=2] [ref=e126]
      - generic [ref=e127]:
        - generic [ref=e128]:
          - generic [ref=e129]: May – August 2026
          - heading "ValueDx Technologies" [level=3] [ref=e130]
          - paragraph [ref=e131]: I mapped 87 onboarding steps across 12 stages into 25 node types and 62 relationship types using Neo4j, Apache AGE and PostgreSQL. I designed event-driven checks, document reminders and escalations.
        - figure "Illustrative onboarding flow · fictional example" [ref=e132]:
          - generic [ref=e133]: Document event
          - text: →
          - generic [ref=e134]: Validation
          - text: →
          - generic [ref=e135]: Reminder or escalation
      - generic [ref=e137]:
        - generic [ref=e138]:
          - generic [ref=e139]: May – July 2025
          - heading "IIIT Allahabad" [level=3] [ref=e140]
          - paragraph [ref=e141]: As a summer research intern, I developed a hybrid DQN and genetic algorithm framework for multi-UAV search and rescue in simulation.
        - link "Read the research →" [ref=e142] [cursor=pointer]:
          - /url: /projects/multi-uav-disaster-response
    - generic [ref=e143]:
      - generic [ref=e144]:
        - heading "Expertise" [level=2] [ref=e145]
        - paragraph [ref=e146]:
          - link "Model evaluation · GRPO, PyTorch ↗" [ref=e147] [cursor=pointer]:
            - /url: /projects/trust-safety-arena
        - paragraph [ref=e148]:
          - link "Agent orchestration · FastAPI, SSE ↗" [ref=e149] [cursor=pointer]:
            - /url: /projects/agentic-mcp-gateway
        - paragraph [ref=e150]:
          - link "Search and control · DQN ↗" [ref=e151] [cursor=pointer]:
            - /url: /projects/multi-uav-disaster-response
        - paragraph [ref=e152]:
          - link "Data analysis · Pandas ↗" [ref=e153] [cursor=pointer]:
            - /url: /projects/fincoach
      - generic [ref=e154]:
        - heading "Education & recognition" [level=2] [ref=e155]
        - paragraph [ref=e156]: B.Tech in Information and Communication Technology at Pandit Deendayal Energy University, expected May 2027.
        - paragraph [ref=e157]: Grand Finale Finalist · Meta PyTorch OpenEnv Hackathon
        - paragraph [ref=e158]: 2nd Runner-Up · Tic-Tech-Toe Hackathon 2026
    - generic [ref=e159]:
      - heading "Let’s talk" [level=2] [ref=e160]
      - generic [ref=e161]:
        - link "shivamkumardbg.644@gmail.com" [ref=e162] [cursor=pointer]:
          - /url: mailto:shivamkumardbg.644@gmail.com
        - link "GitHub ↗" [ref=e163] [cursor=pointer]:
          - /url: https://github.com/shivam060404
  - contentinfo [ref=e164]:
    - link "Projects" [ref=e165] [cursor=pointer]:
      - /url: /projects
    - link "Experience" [ref=e166] [cursor=pointer]:
      - /url: /experience
    - link "Research" [ref=e167] [cursor=pointer]:
      - /url: /research
    - link "About" [ref=e168] [cursor=pointer]:
      - /url: /about
    - link "Ask Shivam ↗" [ref=e169] [cursor=pointer]:
      - /url: /ask
    - link "AI Lab" [ref=e170] [cursor=pointer]:
      - /url: /lab
    - link "Résumé" [ref=e171] [cursor=pointer]:
      - /url: /resume
    - link "Contact" [ref=e172] [cursor=pointer]:
      - /url: /contact
  - alert [ref=e173]
```

# Test source

```ts
  1   | import { createRequire } from "node:module";
  2   | const resolveModule = createRequire(process.cwd() + "/package.json").resolve;
  3   | import { expect, test } from "@playwright/test";
  4   | import { projects } from "../src/lib/content";
  5   | test("static evidence", async ({ browser, baseURL }) => {
  6   |   const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  7   |   for (const path of [
  8   |     "/",
  9   |     "/resume",
  10  |     "/contact",
  11  |     ...projects.map((p) => p.path),
  12  |   ]) {
  13  |     expect((await page.goto(path))?.status()).toBe(200);
  14  |     await expect(page.locator("h1")).toBeVisible();
  15  |   }
  16  |   await page.goto("/projects/agentic-mcp-gateway");
  17  |   await expect(
  18  |     page.getByRole("list", { name: "Static workflow walkthrough" }),
  19  |   ).toContainText("Retry Sheets");
  20  |   expect((await page.goto("/projects/no-such-project"))?.status()).toBe(404);
  21  | });
  22  | test("keyboard", async ({ page }) => {
  23  |   await page.goto("/");
  24  |   const trigger = page.getByLabel("Command menu");
  25  |   await page.waitForLoadState("networkidle");
  26  |   await trigger.focus();
  27  |   await trigger.press("Enter");
  28  |   await expect(page.getByRole("dialog")).toBeVisible();
  29  |   await page.keyboard.press("Escape");
  30  |   await expect(trigger).toBeFocused();
  31  |   await page.getByLabel("Switch theme").click();
  32  |   await page.reload();
  33  |   await expect(page.locator("html")).toHaveClass(/light/);
  34  | });
  35  | for (const touch of [true, false])
  36  |   test("replay " + touch, async ({ browser, baseURL }) => {
  37  |     const page = await browser.newPage({
  38  |       baseURL,
  39  |       hasTouch: touch,
  40  |       reducedMotion: "reduce",
  41  |       viewport: { width: touch ? 360 : 1200, height: 800 },
  42  |     });
  43  |     const requests: string[] = [];
  44  |     await page.route("**/*", (route) => {
  45  |       if (new URL(route.request().url()).origin !== baseURL)
  46  |         requests.push(route.request().url());
  47  |       return route.continue();
  48  |     });
  49  |     await page.goto("/");
  50  |     await page.waitForLoadState("networkidle");
  51  |     for (const name of [
  52  |       "Run workflow",
  53  |       "Reject",
  54  |       "Reset",
  55  |       "Run workflow",
  56  |       "Approve",
  57  |       "Continue",
  58  |       "Retry Sheets",
  59  |     ]) {
  60  |       const b = page.getByRole("button", { name, exact: true });
  61  |       if (touch) await b.tap();
  62  |       else await b.press("Enter");
  63  |     }
  64  |     await expect(page.getByText(/3 of 3 complete/)).toBeVisible();
  65  |     expect(requests).toEqual([]);
  66  |   });
  67  | for (const [width, height] of [
  68  |   [360, 800],
  69  |   [390, 844],
  70  |   [768, 1024],
  71  |   [1440, 900],
  72  | ])
  73  |   test("layout " + width, async ({ page }, info) => {
  74  |     await page.setViewportSize({ width, height });
  75  |     await page.goto("/");
  76  |     await page.waitForLoadState("networkidle");
  77  |     for (const theme of ["dark", "light"]) {
  78  |       if (theme === "light") await page.getByLabel("Switch theme").click();
  79  |       await expect(page.locator("html")).toHaveClass(new RegExp(theme));
  80  |       await page.screenshot({
  81  |         path: info.outputPath(theme + ".png"),
  82  |         fullPage: true,
  83  |       });
  84  |       expect(
  85  |         await page.evaluate(() => document.documentElement.scrollWidth),
  86  |       ).toBeLessThanOrEqual(width);
  87  |       await page.addScriptTag({ path: resolveModule("axe-core/axe.min.js") });
  88  |       const issues = await page.evaluate(async () => {
  89  |         const { violations } = await (
  90  |           window as unknown as { axe: typeof import("axe-core") }
  91  |         ).axe.run();
  92  |         return violations
  93  |           .filter((v) => ["serious", "critical"].includes(v.impact || ""))
  94  |           .map((v) => v.id);
  95  |       });
> 96  |       expect(issues).toEqual([]);
      |                      ^ Error: expect(received).toEqual(expected) // deep equality
  97  |     }
  98  |   });
  99  | test("mobile navigation and search", async ({ page }) => {
  100 |   await page.setViewportSize({ width: 390, height: 844 });
  101 |   await page.goto("/");
  102 |   await page.waitForLoadState("networkidle");
  103 |   await page.getByRole("button", { name: "Menu", exact: true }).click();
  104 |   await page.getByRole("dialog").getByText("Ask Shivam").click();
  105 |   await page.getByRole("button", { name: "Was the defender perfect?" }).click();
  106 |   await expect(page.getByText(/79.2% unsafe recall/)).toBeVisible();
  107 |   await page.goBack();
  108 |   await expect(
  109 |     page.getByRole("heading", { name: /Shivam Kumar/ }),
  110 |   ).toBeVisible();
  111 |   await page.goForward();
  112 |   await expect(page.locator("h1")).toHaveText("Ask Shivam");
  113 | });
  114 | 
  115 | test("clipboard failure leaves a selectable address and email link", async ({
  116 |   page,
  117 | }) => {
  118 |   await page.addInitScript(() => {
  119 |     Object.defineProperty(navigator, "clipboard", {
  120 |       value: {
  121 |         writeText: async () => {
  122 |           throw new Error("Clipboard denied");
  123 |         },
  124 |       },
  125 |     });
  126 |   });
  127 |   await page.goto("/contact");
  128 |   await page.waitForLoadState("networkidle");
  129 |   const email = page.locator('main a[href^="mailto:"]');
  130 |   const address = (await email.getAttribute("href"))?.slice(7) ?? "";
  131 |   expect(address).toMatch(/@/);
  132 |   await page.getByRole("button", { name: "Copy email" }).click();
  133 |   await expect(page.getByRole("status")).toContainText("copy it manually");
  134 |   await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(
  135 |     address,
  136 |   );
  137 | });
  138 | 
  139 | test("lab experiments show metrics, graph dependencies and reset coverage", async ({
  140 |   page,
  141 | }) => {
  142 |   await page.goto("/lab");
  143 |   await page.waitForLoadState("networkidle");
  144 |   await page.getByRole("button", { name: "Arena", exact: true }).click();
  145 |   await expect(page.getByRole("table")).toContainText("71.4%");
  146 |   await page.getByRole("button", { name: "Onboarding graph" }).click();
  147 |   await page.getByRole("button", { name: "Welcome" }).click();
  148 |   await expect(
  149 |     page.getByText("Welcome requires Review and Equipment."),
  150 |   ).toBeVisible();
  151 |   await page.getByRole("button", { name: "UAV search" }).click();
  152 |   await page.getByRole("button", { name: "Next step" }).click();
  153 |   await expect(page.getByText(/Step 1 · Coverage 2/)).toBeVisible();
  154 |   await page.getByRole("button", { name: "Reset" }).click();
  155 |   await expect(page.getByText(/Step 0 · Coverage 1/)).toBeVisible();
  156 | });
  157 | 
  158 | test("assistant citation opens the source heading", async ({ page }) => {
  159 |   await page.goto("/ask");
  160 |   await page.waitForLoadState("networkidle");
  161 |   await page.getByRole("button", { name: "Was the defender perfect?" }).click();
  162 |   await page.getByRole("link", { name: /Reading the evaluation/ }).click();
  163 |   await expect(page).toHaveURL(/#trust-safety-arena-reading-the-evaluation$/);
  164 |   await expect(
  165 |     page.getByRole("heading", { name: "Reading the evaluation" }),
  166 |   ).toBeInViewport();
  167 | });
  168 | 
```