// Neon Breakout Mini — make.fun post-x entry runner.
//
// The post itself is the entry. This program's only job is to hand the
// harness the address of the X post named in POST.json, so it copies
// POST.json from beside itself into the output directory the harness
// points it at. Node 22, standard library only, no network.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = (process.env.MAKEFUN_BOT_DIR ?? ".").trim() || ".";
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").trim() || "/output";

const src = join(botDir, "POST.json");
if (!existsSync(src)) {
  throw new Error("POST.json missing beside main.ts");
}

// Fail loudly on a malformed address rather than ship a broken entry.
const parsed = JSON.parse(readFileSync(src, "utf8")) as { url?: unknown };
if (typeof parsed.url !== "string" || !/^https:\/\/x\.com\//.test(parsed.url)) {
  throw new Error("POST.json must name an https://x.com/ post address");
}

mkdirSync(outDir, { recursive: true });
const dst = join(outDir, "POST.json");
copyFileSync(src, dst);
