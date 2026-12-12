// Fails when content/site.ts has not been reviewed for too long.
// Run by .github/workflows/freshness.yml every Monday and on pull requests.
import { readFileSync } from "node:fs";

const MAX_AGE_DAYS = Number(process.env.MAX_AGE_DAYS ?? 120);
const source = readFileSync(new URL("../content/site.ts", import.meta.url), "utf8");
const match = source.match(/updated:\s*"(\d{4}-\d{2}-\d{2})"/);

if (!match) {
  console.error("Could not find `updated: \"YYYY-MM-DD\"` in content/site.ts");
  process.exit(1);
}

const updated = new Date(`${match[1]}T00:00:00Z`);
const ageDays = Math.floor((Date.now() - updated.getTime()) / 86_400_000);

if (ageDays > MAX_AGE_DAYS) {
  console.error(
    `content/site.ts was last reviewed ${ageDays} days ago (${match[1]}). ` +
      `Check the Now list, role and location, then bump \`updated\`.`,
  );
  process.exit(1);
}

console.log(`content/site.ts reviewed ${ageDays} days ago (${match[1]}). OK.`);
