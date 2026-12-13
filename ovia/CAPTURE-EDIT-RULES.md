# OVIA Capture Edit Rules

The rule set every Capture Proof edit follows. The gate script ovia/check-screenplay.mjs enforces the machine-checkable rules. The remaining rules bind the human review before any upload.

## Caption rules

- One concrete action per caption, active voice, present tense.
- Maximum 65 characters per caption.
- Printable ASCII only. The upstream vector font renders accented letters as boxes, so French and Spanish caption tracks use unaccented spellings in renders. Public pages and documents keep full accents as usual.
- No em dashes. No standalone first person singular. We voice or impersonal phrasing only.
- Captions never overlap and stay in story order.

## Mask rules

- Every form field that can hold personal data gets a named mask in the master screenplay before recording starts.
- A redaction covers the full field rect with at least 4 px padding, across the full interval where typed content can appear.
- The cover frame sits inside a redaction interval whenever a masked field is on screen, so thumbnails stay safe.
- Typing events record in protected or count display mode. Literal text mode stays off for anything typed into a field.
- The rendered file gets watched at final size before approval. A mask list alone proves nothing.

## Camera rules

- One zoom per proof point. Zoom range 1.2 to 2.2 for readability.
- Return to full frame for context between proof points.
- The accent colour follows the house preset: blue for a feature showcase, green for a verified fix, red for a bug reproduction. A different accent needs a recorded reason in the master.

## Approval rules

- A named human approves one exact file for one exact destination.
- The approval record holds the file name, the destination, the approver, and the date.
- No upload, post, or client send happens on agent initiative.
- Every upload link counts as reachable beyond the intended audience until proven otherwise. Private client work stays in private channels.

## Data rules

- Test accounts only. Production accounts stay off screen.
- Client data stays inside the client boundary. Recordings, frames, and screenplays follow the same boundary as the underlying work.
- Raw frame directories stay on disk only until the final render wins approval, then come off disk.
