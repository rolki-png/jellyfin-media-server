// Human-run once per login-gated UI: opens a headed browser, you sign in, the session is saved.
// Usage: bash .cursor/issue-loop/ui-drive.sh --login <url> <name>
const fs = require("fs");
const path = require("path");
const os = require("os");
const readline = require("readline");
const { chromium } = require("playwright");
const [url, name] = process.argv.slice(2);
const dir = process.env.ISSUE_LOOP_SESSIONS || path.join(os.homedir(), ".config/issue-loop/sessions");
(async () => {
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const browser = await chromium.launch({ channel: "chrome", headless: false });
  const context = await browser.newContext();
  await (await context.newPage()).goto(url);
  await new Promise((r) => readline.createInterface({ input: process.stdin }).question("Sign in, then press Enter here. ", r));
  const out = path.join(dir, `${name}.json`);
  await context.storageState({ path: out });
  fs.chmodSync(out, 0o600);
  await browser.close();
  console.log(`SESSION_SAVED ${out}`);
  process.exit(0);
})();
