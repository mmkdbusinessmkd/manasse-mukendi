// Génère public/documents/CV-Manasse-Mukendi.pdf à partir de scripts/cv/cv.html.
// Usage : node scripts/build-cv.mjs [--output chemin.pdf]
// Nécessite Google Chrome, Chromium ou Microsoft Edge (ou la variable CHROME_PATH).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "scripts/cv/cv.html");
const outIndex = process.argv.indexOf("--output");
const output = resolve(outIndex > -1 ? process.argv[outIndex + 1] : resolve(root, "public/documents/CV-Manasse-Mukendi.pdf"));

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const browser = candidates.find((path) => existsSync(path));
if (!browser) throw new Error("Chrome, Chromium ou Edge introuvable. Indiquez son chemin dans CHROME_PATH.");

mkdirSync(dirname(output), { recursive: true });
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--allow-file-access-from-files",
  "--run-all-compositor-stages-before-draw",
  "--virtual-time-budget=4000",
  `--print-to-pdf=${output}`,
  pathToFileURL(source).href,
], { stdio: "inherit" });

console.log(`CV créé : ${output} (${Math.round(statSync(output).size / 1024)} Ko)`);
