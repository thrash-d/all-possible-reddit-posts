import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "reddit-posts.html"), "utf8");
const block = src.match(/\/\/ link-hash:start\r?\n([\s\S]*?)\/\/ link-hash:end/);
if (!block) throw new Error("link-hash block missing from reddit-posts.html");
const { encodePostLink, decodePostLink } = new Function(block[1] + "\nreturn { encodePostLink, decodePostLink };")();

const dials = { coh: 0, clap: 3, edits: 1, comms: 2, hive: 0 };
const hash = encodePostLink("ab12", dials);
assert.equal(hash, "#pab12.c0a3e1m2h0");
assert.deepEqual(decodePostLink(hash), { seed: "ab12", dials });
assert.deepEqual(decodePostLink("#pab12"), { seed: "ab12", dials: null });
assert.equal(decodePostLink("#pab12.c2a1e1m1"), null);
assert.equal(decodePostLink("#nope"), null);
console.log("link hash ok");
