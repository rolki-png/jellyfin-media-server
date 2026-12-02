// Drive one stack web UI through real clicks and keys, then capture proof.
// Usage: bash .cursor/issue-loop/ui-drive.sh <plan.json> <out-dir>
// plan: {"url": "...", "marker": {"title": "Panelarr"}, "steps": [
//   {"click": {"role": "link", "name": "Movies"}},
//   {"fill": {"role": "textbox", "name": "Search"}, "text": "Dune"},
//   {"press": "Enter"},
//   {"waitFor": {"role": "heading", "name": "Results"}},
//   {"screenshot": "after-search"}
// ]}
// Selectors are role + accessible name only. No CSS, no child indexes.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const [planPath, outDir] = process.argv.slice(2);
if (!planPath || !outDir) {
  console.error("usage: ui-drive.cjs <plan.json> <out-dir>");
  process.exit(2);
}
const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

const byRole = (page, sel) => page.getByRole(sel.role, { name: sel.name, exact: sel.exact ?? false });

(async () => {
  const browser = await chromium.launch({ channel: process.env.ISSUE_LOOP_BROWSER_CHANNEL || "chrome" });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    // Login-gated UIs: a session saved by `ui-drive.sh --login <url> <name>`, kept outside the repo.
    ...(plan.session ? { storageState: path.join(process.env.ISSUE_LOOP_SESSIONS || path.join(require("os").homedir(), ".config/issue-loop/sessions"), `${plan.session}.json`) } : {}),
    recordVideo: { dir: outDir, size: { width: 1280, height: 800 } },
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  page.on("pageerror", (e) => consoleErrors.push(String(e)));
  const failedRequests = [];
  page.on("response", (r) => r.status() >= 400 && failedRequests.push(`${r.status()} ${r.url()}`));

  let exit = 0;
  const log = [];
  try {
    // Bazarr and Plex long-poll, so networkidle is best-effort, never a gate.
    const resp = await page.goto(plan.url, { waitUntil: "load", timeout: 30000 });
    await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
    log.push(`goto ${plan.url} http=${resp && resp.status()}`);
    const title = await page.title();
    log.push(`title=${title}`);
    if (plan.marker?.title && !title.includes(plan.marker.title)) {
      throw new Error(`wrong app: title "${title}" lacks marker "${plan.marker.title}"`);
    }
    for (const step of plan.steps ?? []) {
      if (step.click) await byRole(page, step.click).first().click();
      else if (step.fill) await byRole(page, step.fill).first().fill(step.text ?? "");
      else if (step.press) await page.keyboard.press(step.press);
      else if (step.waitFor) await byRole(page, step.waitFor).first().waitFor({ timeout: step.timeoutMs ?? 15000 });
      else if (step.goto) await page.goto(step.goto, { waitUntil: "load" });
      else if (step.wait) await page.waitForTimeout(step.wait);
      else if (step.screenshot) await page.screenshot({ path: path.join(outDir, `${step.screenshot}.png`), fullPage: true });
      log.push(`ok ${JSON.stringify(step)}`);
      await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
    }
  } catch (e) {
    exit = 1;
    log.push(`FAIL ${e.message}`);
  }
  await page.screenshot({ path: path.join(outDir, "final.png"), fullPage: true }).catch(() => {});
  const aria = await page.locator("body").ariaSnapshot().catch((e) => `aria-unavailable: ${e.message}`);
  fs.writeFileSync(path.join(outDir, "aria.yml"), aria);
  log.push(`final_url=${page.url()}`);
  const video = page.video();
  await context.close();
  if (video) fs.renameSync(await video.path(), path.join(outDir, "recording.webm"));
  await browser.close();
  fs.writeFileSync(path.join(outDir, "console-errors.txt"), consoleErrors.join("\n"));
  fs.writeFileSync(path.join(outDir, "http-errors.txt"), failedRequests.join("\n"));
  fs.writeFileSync(path.join(outDir, "steps.txt"), log.join("\n") + "\n");
  console.log(log.join("\n"));
  console.log(`PROOF ${outDir} exit=${exit}`);
  process.exit(exit);
})();
