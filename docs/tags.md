# Article tags

Every briefing must cite at least one verified IETF-stream RFC or an adopted IETF working group Internet-Draft. The build derives public tags from the briefing's source links:

- **RFCs:** show every cited, verified RFC by number, linked to the RFC Editor, plus its IETF area from Datatracker. RFC publication does not imply Standards Track status.
- **Adopted drafts:** show only the responsible working group's area. Cite the exact revision and describe it as work in progress, not an RFC or a consensus standard. Drafts that advance to IETF Last Call, IESG review, or the RFC Editor queue remain eligible if already adopted by a working group.
- **U.S. government:** keep the relevant, registered entities. The build does not infer a government tag from a domain name.

Do not add working group, draft, or free-form topic tags. Do not cite individual submissions as briefing evidence. A draft filename, discussion on a WG list, adoption call, or intended status does not show adoption. If only individual work supports the angle, find an eligible primary source that supports the actual claim or hold the briefing.

## Add or recheck a source

1. Verify the document and its IETF stream in Datatracker. For RFCs, confirm the published number in the RFC Editor and take the area from the document's group (or the group's parent area). For a draft, check the exact revision, that it is current as evidence for the article, and the Datatracker WG status/history showing adoption of that document, not just of a successor. Record the actual group and its area. Do not present an expired, withdrawn, or replaced draft as current.
2. Add the verified RFC number or exact draft revision to `automation/ietf-sources.json`, with the area ID, status, stream, checked date, and the responsible group acronym for drafts. Use an official RFC Editor or Datatracker RFC URL, or an exact Datatracker/IETF archive draft URL, in the bibliography. New or unrecognized document records must be verified before the build will accept them. The build uses a checked-in snapshot, not a live Datatracker request: recheck status when preparing a new publication.
3. Add new RFC, area or government entries to the controlled registry in `automation/tags.json`. Verify the linked identity on the relevant official site. Never guess an area from the subject. Multiple RFCs or drafts in the same area produce one area chip.
4. Supply only registered government IDs in a new article's `tags` field (an empty array is fine). For already-reviewed articles, record government tag corrections and removal of legacy manual tags in `site/briefing-tags.json`. The original `site/briefings.json` remains bound to its editorial record. Homepage cards, article chips, and JSON-LD all receive the same effective tags.

Tags are navigation metadata, not additional citations. The five-source limit still applies. Do not load tag landing pages into the author's context unless needed as evidence.
