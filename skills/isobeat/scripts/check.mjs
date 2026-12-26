#!/usr/bin/env node
/**
 * node scripts/check.mjs file.svg [more.svg ...] [--look picture.png]
 * Measures the text of each drawing in a real browser and reports words that
 * leave the frame at any time, or touch each other in the still picture. Needs Chrome, Chromium or Edge; set
 * CHROME to its path if it is not found.
 *
 * --look also saves one picture with a frame from the end of every beat, for
 * anyone who cannot watch the animation.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browser = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find(p => p && existsSync(p));
const args = process.argv.slice(2);
const look = args.includes("--look") ? args.splice(args.indexOf("--look"), 2)[1] : undefined;
const files = args;
if (!files.length) (console.error("Usage: node scripts/check.mjs file.svg [more.svg ...]"), process.exit(1));
if (!browser) (console.error("No Chrome, Chromium or Edge found, so nothing was checked. Look at the drawing instead."), process.exit(2));

const measure = `
const out = [];
const shown = n => { for (; n && n.tagName !== "DIV"; n = n.parentNode) if (+getComputedStyle(n).opacity < 0.05) return false; return true; };
for (const box of document.querySelectorAll("div")) {
  const frame = box.firstElementChild.getBoundingClientRect();
  const seen = [...box.querySelectorAll("text.name,text.note,text.say")].map(t => ({ t, r: t.getBoundingClientRect(), say: t.matches(".say") }));
  for (const { t, r } of seen)
    if (r.left < frame.left + 8 || r.right > frame.right - 8 || r.top < frame.top + 3 || r.bottom > frame.bottom - 3)
      out.push(box.title + ": outside the frame: " + t.textContent);
  const names = seen.filter(n => !n.say && shown(n.t));
  names.forEach((a, i) => names.slice(i + 1).forEach(b => {
    if (a.t.textContent !== b.t.textContent && a.r.left < b.r.right && b.r.left < a.r.right && a.r.top + 3 < b.r.bottom && b.r.top + 3 < a.r.bottom)
      out.push(box.title + ": touching: " + a.t.textContent + " / " + b.t.textContent);
  }));
}
document.body.innerHTML = "<pre>BEGIN" + JSON.stringify(out).replace(/</g, "&lt;") + "END</pre>";`;
/** The drawing once per beat, frozen just before the next beat begins. */
function frames(svg, n) {
  const id = svg.match(/ id="([^"]+)"/)[1];
  const times = svg.match(/data-beats="([^"]+)"/)[1].split(" ").map(Number);
  return times.slice(1).map((end, i) => {
    const at = i === times.length - 2 ? end - 0.8 : end - 0.3;
    const own = `${id}-f${n}-${i}`;
    return svg.replaceAll(id, own).replace("</style>", `#${own} *{animation-delay:-${at}s!important;animation-play-state:paused!important}</style>`);
  });
}

const dir = mkdtempSync(join(tmpdir(), "isobeat-"));
try {
  const page = join(dir, "check.html");
  const drawings = files.map(f => `<div title="${f}" style="width:560px">${readFileSync(f, "utf8")}</div>`).join("");
  writeFileSync(page, `<!DOCTYPE html><meta charset="utf-8"><style>*{animation:none!important}</style>${drawings}<script>${measure}</script>`);
  const html = execFileSync(browser, ["--headless=new", "--disable-gpu", `--user-data-dir=${join(dir, "profile")}`, "--dump-dom", pathToFileURL(page).href], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60000, maxBuffer: 1 << 28 });
  const problems = JSON.parse(html.match(/BEGIN(.*)END<\/pre>/s)[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"));
  console.log(problems.length ? problems.join("\n") : `${files.length} checked, all text fits`);
  if (look) {
    const all = files.flatMap((f, n) => frames(readFileSync(f, "utf8"), n));
    const rows = Math.ceil(all.length / 2);
    const tallest = Math.max(...all.map(svg => +svg.match(/viewBox="0 0 \d+ (\d+)/)[1]));
    const sheet = join(dir, "look.html");
    writeFileSync(sheet, `<!DOCTYPE html><meta charset="utf-8"><body style="margin:0;display:grid;grid-template-columns:560px 560px;gap:8px;align-items:start">${all.join("")}`);
    execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${join(dir, "profile")}`, `--window-size=1128,${rows * (tallest + 8)}`, `--screenshot=${resolve(look)}`, pathToFileURL(sheet).href], { stdio: "ignore", timeout: 60000 });
    console.log(`${look}: one frame per beat, left to right`);
  }
  process.exitCode = problems.length ? 1 : 0;
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
}
