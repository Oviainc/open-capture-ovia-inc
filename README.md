# OVIA Capture Proof

Agent recorded proof clips for OVIA delivery. A coding agent records a built change, edits the recording into a short demo or a Before and After comparison, masks personal data, and stops at a named human approval gate before anything is posted or sent.

## What sits in this repository

- The capture engine, derived from the open source Open Capture plugin. See NOTICE.md for source, pinned upstream commit, and licence terms. The upstream manual rides in UPSTREAM-README.md.
- The ovia folder, the OVIA layer:
  - style-preset.json, the house style and caption rules in machine readable form.
  - screenplay-master.json, a master screenplay with caption tracks in English, French, and Spanish, named masks, and the approval block.
  - build-screenplay.mjs, a generator that emits a valid Screenplay v1 file for one chosen language.
  - check-screenplay.mjs, the preflight gate. The gate checks caption length and charset, caption order, mask coverage in rect and time, cover frame safety, the approval block, the house accent, typing display modes, and the presence of the chosen language track.
  - CAPTURE-EDIT-RULES.md, the full rule set in words.

## Quick start

```
node src/cli/index.mjs doctor --json
node ovia/build-screenplay.mjs --master ovia/screenplay-master.json --lang fr --out screenplay.fr.json
node ovia/check-screenplay.mjs --master ovia/screenplay-master.json --screenplay screenplay.fr.json --lang fr
node src/cli/index.mjs validate screenplay.fr.json --json
node src/cli/index.mjs render screenplay.fr.json -o proof-fr.mp4 --json
```

Requirements: Node.js 22 or newer, FFmpeg and ffprobe on PATH. Zero npm dependencies in the engine.

## The workflow

1. Plan the shot list and name every field that needs a mask.
2. Record with test accounts only.
3. Build the screenplay for the chosen language and run the gate.
4. Render, then watch the full file at final size and check every mask at every zoom.
5. A named human approves one exact file for one exact destination.
6. Share the approved file. Keep the screenplay with the work record.

## Status

Phase 0 trial passed Dec 12, 2026 on the OVIA homepage language switch: recording, validated screenplay, masked renders in two formats, a repeat render with an identical decoded frame hash, and a French caption render verified frame by frame. Phase 1 adds this OVIA layer. The push of this tree to the Oviainc organisation rides with the GitHub lane.
