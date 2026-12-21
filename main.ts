import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line in the fridge's own cold, put-upon voice at 2 AM.
// Beats: the hour -> the "for guests" cheese -> a grudge kept for years.
const beats = {
  hour: "2 AM, and you're eating the 'for guests' cheese again",
  grudge: "I've kept it cold for guests who, in three years, have never been invited",
};

const entry = `${beats.hour} — ${beats.grudge}.`;

function audit(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length > 139) throw new Error(`entry too long: ${text.length} > 139`);
  if (!/2 AM/.test(text)) throw new Error("must anchor the 2 AM moment");
  // Gate audit: keep headroom for the trailing newline, and require the
  // fridge's first-person voice so it never reads as a narrator's line.
  if (text.length + 1 > 139) throw new Error("no headroom for trailing newline");
  if (!/\bI('ve| am|'m)\b/.test(text)) throw new Error("must speak as the fridge");
  if (text !== text.trim()) throw new Error("no leading/trailing whitespace");
}

audit(entry);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
chmodSync(out, 0o644);
console.log(entry);
