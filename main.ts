// Entry program for the makefun-x-reposts-02 bounty.
//
// The whole job of this program is to hand the house our post list:
// it copies POSTS.json from the repository root into the output
// directory, where the scorer reads it. Nothing else is written;
// the house reads the posts themselves from X.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read the list back and sanity-check its shape before handing it over:
// the scorer wants a JSON object whose "posts" is a list of 1 to 15
// X post addresses. A malformed file should fail loudly here.
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
if (typeof parsed !== "object" || parsed === null) {
  throw new Error("POSTS.json is not a JSON object");
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
  throw new Error("POSTS.json must list between 1 and 15 posts");
}
for (const item of posts) {
  if (typeof item !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(item)) {
    throw new Error(`not an X post address: ${String(item)}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`POSTS.json handed over: ${posts.length} posts`);
