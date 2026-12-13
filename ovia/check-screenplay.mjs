// OVIA Capture Proof preflight gate.
// Usage: node ovia/check-screenplay.mjs --master ovia/screenplay-master.json --screenplay screenplay.json --lang en
// Prints one PASS or FAIL line per rule and exits 1 when any rule fails.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  args[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
}
const lang = args.lang || "en";
const master = JSON.parse(await fs.readFile(args.master, "utf8"));
const screenplay = JSON.parse(await fs.readFile(args.screenplay, "utf8"));
const presetPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "style-preset.json");
const preset = JSON.parse(await fs.readFile(presetPath, "utf8"));

let failures = 0;
const report = (ok, label, detail) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? " - " + detail : ""}`);
  if (!ok) failures += 1;
};

// Rule 1: caption length, charset, and voice markers.
const caps = screenplay.edit.captions || [];
let capOk = true;
let capDetail = "";
for (const c of caps) {
  if (c.text.length > preset.captionRules.maxChars) { capOk = false; capDetail = `caption over ${preset.captionRules.maxChars} chars: "${c.text}"`; break; }
  if (!/^[\x20-\x7E]*$/.test(c.text)) { capOk = false; capDetail = `caption holds a non ASCII character: "${c.text}"`; break; }
  if (c.text.includes("—")) { capOk = false; capDetail = "caption holds an em dash"; break; }
  if (/(^|\s)I(\s|$|[.,!?])/.test(c.text)) { capOk = false; capDetail = `caption holds a standalone first person token: "${c.text}"`; break; }
}
report(capOk, "captions follow length, charset, and voice rules", capDetail);

// Rule 2: caption intervals ordered and non-overlapping.
let orderOk = true;
for (let i = 1; i < caps.length; i += 1) {
  if (caps[i].start_ms < caps[i - 1].end_ms) orderOk = false;
}
report(orderOk, "caption intervals ordered and non-overlapping");

// Rule 3: every required mask is covered by a redaction in rect and time.
const redactions = screenplay.edit.redactions || [];
const contains = (outer, inner) =>
  outer.x <= inner.x && outer.y <= inner.y &&
  outer.x + outer.width >= inner.x + inner.width &&
  outer.y + outer.height >= inner.y + inner.height;
for (const mask of master.masks?.required || []) {
  const hit = redactions.find((r) => contains(r.rect, mask.rect) && r.start_ms <= mask.from_ms && r.end_ms >= mask.to_ms);
  report(Boolean(hit), `mask covered: ${mask.name}`, hit ? "" : "no redaction covers the required rect across the required interval");
}

// Rule 4: cover frame sits inside a redaction interval when masks are required.
if ((master.masks?.required || []).length > 0) {
  const coverAt = screenplay.edit.cover?.at_ms;
  const inside = redactions.some((r) => coverAt >= r.start_ms && coverAt < r.end_ms);
  report(inside, "cover frame inside a redaction interval", inside ? "" : `cover at ${coverAt} ms sits outside every redaction`);
}

// Rule 5: approval block present and exact.
const ap = master.approval || {};
const apOk = ap.required === true && (ap.covers || []).includes("exact file") && (ap.covers || []).includes("exact destination");
report(apOk, "approval gate covers one exact file and one exact destination");

// Rule 6: accent matches the house preset unless the master records a reason.
const accent = screenplay.edit.style?.accent;
const accentOk = accent === preset.style.accent || Boolean(master.styleOverrideReason);
report(accentOk, "accent matches the OVIA preset", accentOk ? "" : `accent ${accent} differs from preset ${preset.style.accent} with no recorded reason`);

// Rule 7: typing events stay privacy safe.
const typing = (screenplay.recording.events || []).filter((e) => e.type === "typing");
const typingOk = typing.every((e) => e.display && (e.display.mode === "protected" || e.display.mode === "count"));
report(typingOk, "typing events use protected or count display modes", typingOk ? "" : "a typing event carries literal text");

// Rule 8: the chosen language track exists in the master for every caption.
const langOk = master.captions.every((c) => typeof c.text[lang] === "string" && c.text[lang].length > 0);
report(langOk, `language track present for ${lang}`);

console.log(failures === 0 ? "GATE: PASS" : `GATE: FAIL (${failures} rule${failures === 1 ? "" : "s"})`);
process.exit(failures === 0 ? 0 : 1);
