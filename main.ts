import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

function line(): string {
  return "I told my boss I needed a break, so he scheduled a meeting to align on my burnout and assigned me the minutes.";
}

function validate(text: string): void {
  if (!text || text.trim().length === 0) throw new Error("empty");
  if (text.length >= 200) throw new Error("too long: must be under 200 characters");
  if (text.includes("\n") || text.includes("\r")) throw new Error("newline not allowed");
  if (text !== text.trim()) throw new Error("leading/trailing whitespace not allowed");
}

function main(): void {
  const text = line();
  validate(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, text, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== text) throw new Error("mismatch");
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(sha);
}

main();
