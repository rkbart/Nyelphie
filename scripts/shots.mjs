#!/usr/bin/env node
// Screenshots the admin panel through system Chrome, skipping the login form by
// signing the admin cookie directly. Needs a server running at the given URL.
// Usage: npm run shots [url] [1440x900,760x700]
import { execFileSync } from "node:child_process";
import { createHmac } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const url = process.argv[2] ?? "http://localhost:3000/admin";
const sizes = (process.argv[3] ?? "1440x900,760x700").split(",");
const outDir = "shots";
const state = join(outDir, ".auth.json");

for (const size of sizes) {
  if (!/^\d+x\d+$/.test(size.trim())) throw new Error(`Bad size "${size}", expected WxH`);
}

// Same fallbacks as lib/auth.ts, so this works without a .env file.
const password = process.env.ADMIN_PASSWORD || "nyelphie-demo";
const secret = process.env.ADMIN_SECRET || "nyelphie-dev-secret-change-me";
const token = createHmac("sha256", secret).update(`admin:${password}`).digest("hex");

const { hostname, pathname } = new URL(url);
mkdirSync(outDir, { recursive: true });
writeFileSync(
  state,
  JSON.stringify({
    cookies: [{ name: "nyelphie_admin", value: token, domain: hostname, path: "/", expires: -1, httpOnly: true, secure: false, sameSite: "Lax" }],
    origins: [],
  }),
);

const slug = pathname.split("/").filter(Boolean).join("-") || "home";

try {
  for (const size of sizes) {
    const file = join(outDir, `${slug}-${size.trim()}.png`);
    execFileSync(
      "npx",
      ["--yes", "playwright@latest", "screenshot", "--channel", "chrome", `--load-storage=${state}`,
        `--viewport-size=${size.trim().replace("x", ",")}`, "--wait-for-timeout=1500", url, file],
      { stdio: "inherit" },
    );
    console.log(file);
  }
} finally {
  rmSync(state, { force: true }); // a live admin session, never keep it
}
