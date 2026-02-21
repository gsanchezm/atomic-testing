import fs from "node:fs";
import path from "node:path";

const VERBOSE = process.env.VERBOSE === "1";
const ALLOWED_PREFIXES = ["features/", "qa-gen/", "src/features/", "src/tests/", "tests/"];

const input = fs.readFileSync(0, "utf8");

// Strip markdown fences that LLMs sometimes wrap around the output.
// Handles: ```json, ```typescript, ```gherkin, ``` (bare), etc.
const cleaned = input
  .replace(/^```[\w-]*\r?\n/gm, "")
  .replace(/^```\s*$/gm, "");

// Match @@@ file blocks. Uses a two-pass approach to handle the last block
// correctly (no trailing @@@ required).
const blocks = [];
const headerRe = /^@@@\s+(.+)/gm;
const headers = [];
let hm;
while ((hm = headerRe.exec(cleaned)) !== null) {
  headers.push({ path: hm[1].trim(), index: hm.index, afterMatch: hm.index + hm[0].length });
}

for (let i = 0; i < headers.length; i++) {
  const contentStart = headers[i].afterMatch;
  const contentEnd = i + 1 < headers.length ? headers[i + 1].index : cleaned.length;
  const content = cleaned.slice(contentStart, contentEnd).replace(/^\r?\n+/, "").replace(/\s+$/, "\n");
  blocks.push({ path: headers[i].path, content });
}

let wrote = 0;
const written = [];

for (const block of blocks) {
  const rel = block.path;
  if (!rel) continue;

  // Path traversal protection: must start with an allowed prefix
  const isAllowed = ALLOWED_PREFIXES.some((prefix) => rel.startsWith(prefix));
  if (!isAllowed) {
    process.stderr.write(`SKIP (path not allowed): ${rel}\n`);
    continue;
  }

  // Resolve and verify path stays within cwd
  const outPath = path.resolve(process.cwd(), rel);
  const cwd = process.cwd();
  if (!outPath.startsWith(cwd)) {
    process.stderr.write(`SKIP (path traversal blocked): ${rel}\n`);
    continue;
  }

  // Validate JSON files
  if (rel.endsWith(".json")) {
    try {
      JSON.parse(block.content);
    } catch (e) {
      process.stderr.write(`WARN: invalid JSON in ${rel}: ${e.message}\n`);
    }
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, block.content, "utf8");
  wrote++;
  written.push(rel);

  if (VERBOSE) {
    process.stderr.write(`  -> ${rel}\n`);
  }
}

process.stdout.write(`Wrote ${wrote} file(s)\n`);
if (wrote > 0 && VERBOSE) {
  for (const f of written) process.stderr.write(`  ${f}\n`);
}

if (wrote === 0 && headers.length === 0) {
  process.stderr.write(
    "WARN: No @@@ file blocks found in input. The LLM output may have used an unexpected format.\n" +
    "      First 200 chars of input:\n" +
    "      " + input.slice(0, 200).replace(/\n/g, "\\n") + "\n"
  );
  process.exit(1);
}
