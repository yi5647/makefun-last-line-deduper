// Last-line deduper.
// Reads the test file under /input; every distinct line
// appears once, at its last occurrence, output ordered by
// those last occurrences, byte-exact lines, single trailing
// newline. Writes /output/output.txt plus aliases.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function dedupe(lines: string[]): string[] {
  const last = new Map<string, number>();
  lines.forEach((line, i) => last.set(line, i));
  return [...last.entries()]
    .sort((a, b) => a[1] - b[1])
    .map(([line]) => line);
}

function readInput(): string {
  const candidates = ["/input/input.txt", "/input.txt", "/input/data.txt"];
  if (existsSync("/input")) {
    for (const name of readdirSync("/input").sort()) {
      candidates.push(join("/input", name));
    }
  }
  for (const path of candidates) {
    try {
      return readFileSync(path, "utf-8");
    } catch {
      // try the next candidate
    }
  }
  return "";
}

const text = readInput();
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const kept = dedupe(lines);
const body = kept.join("\n") + (kept.length ? "\n" : "");
mkdirSync("/output", { recursive: true });
for (const name of ["output.txt", "entry.txt", "result.txt"]) {
  writeFileSync(join("/output", name), body, "utf-8");
}
console.log(`kept ${kept.length} of ${lines.length} line(s) in /output/output.txt`);
