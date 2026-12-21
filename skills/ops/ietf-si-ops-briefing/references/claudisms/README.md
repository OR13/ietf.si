# Claude-isms item lists

The copy critic and the final editor use these two lists to find prose tics in a briefing. Each item names a tic, gives an example and says how to fix it. A match marks a candidate for revision, not an error.

- [Items 1–93](items-001-093.md), first published 2026-09-11
- [Items 94–128](items-094-128.md), first published 2026-12-08

## Provenance

The four files beside this note are unmodified copies from [apchat-agent/claudisms-skill](https://github.com/apchat-agent/claudisms-skill) at commit `5187b68dffe5e4ece1c7be1107c79ad7dd12df86`, retrieved 2026-12-21. The item lists come from `skill/references/`. `LICENSE` (Apache License 2.0) and `NOTICE` come from the repository root and cover the lists. `NOTICE` credits the sources the lists paraphrase.

The upstream repository also contains a skill procedure and a Rust checker, `slopcheck`. Neither is included here. The briefing workflow has no rewrite pass after review, because any copy change after a freeze invalidates the critics' hashes. The lists therefore inform the copy critic's findings and the editor's adjudication.

To update, copy the files again from a newer upstream commit, record that commit here, and bump the versions of the role cards that cite item numbers if any numbering changes.
