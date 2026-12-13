// Build a Screenplay v1 file for one language from an OVIA master screenplay.
// Usage: node ovia/build-screenplay.mjs --master ovia/screenplay-master.json --lang fr --out screenplay.fr.json
import fs from "node:fs/promises";

const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  args[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
}
const lang = args.lang || "en";
const master = JSON.parse(await fs.readFile(args.master, "utf8"));

const captions = master.captions.map((c) => ({
  start_ms: c.start_ms,
  end_ms: c.end_ms,
  text: c.text[lang] || c.text.en
}));

const screenplay = {
  version: 1,
  recording: master.recording,
  edit: { ...master.edit, captions },
  render: master.render
};

await fs.writeFile(args.out, JSON.stringify(screenplay, null, 2));
console.log(`screenplay written for lang=${lang} to ${args.out} with ${captions.length} captions`);
