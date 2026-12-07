import fs from "node:fs";
import path from "node:path";

const banned = [
  /for sale/i,
  /\bmerch\b/i,
  /\bshop\b/i,
  /add to cart/i,
  /wildcats/i,
  /nations league gold/i,
  /red bull serbia/i,
  /red star/i,
  /beat the #1/i,
  /\bcaptain\b/i,
];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (/\.(tsx|ts|jsx|js|mjs)$/.test(name)) out.push(full);
  }
  return out;
}

let failed = false;
for (const file of [...walk("app"), ...walk("components")]) {
  const text = fs.readFileSync(file, "utf8");
  for (const rule of banned) {
    if (rule.test(text)) {
      console.error(`Banned phrase ${rule} in ${file}`);
      failed = true;
    }
  }
}

const site = fs.readFileSync("content/site.ts", "utf8");
if (/publish:\s*true/.test(site)) {
  console.error("A withheld claim is set to publish. Add a source before turning it on.");
  failed = true;
}

if (failed) process.exit(1);
console.log("copy check ok");
