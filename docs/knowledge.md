# Knowledge authoring

`knowledge/` is a self-contained [OKF 0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/527e81aff55992be21507e97004286789126f88c/SPEC.md) bundle, pinned to the specification reviewed for this scaffold. This is Open Knowledge Format, not an Open Knowledge Foundation Data Package. The bundle is distributed in Git; it is not rendered on the launch website.

Use lowercase, hyphenated Markdown filenames. Paths without `.md` are concept IDs; keep them stable. Use ordinary Markdown links and relative paths inside the bundle. Root `index.md` declares the version; subdirectory indexes and `log.md` have no frontmatter. Index and log files are reserved and are not concepts.

Each concept requires a nonempty `type`. This project's authoring convention additionally asks for `title`, `description`, `sources`, a generation actor/time, and a dated status assessment. Suggested types are `Policy Instrument`, `IETF Work`, and `Policy Mapping`; these are local type names, not standardized OKF types.

Use this shape when evidence is available (replace every example value before saving a concept):

```yaml
---
type: Policy Instrument
title: Descriptive document title
description: One sentence describing this record.
resource: https://primary-source.example/document
tags: [us, ai]
status: draft
generated: { by: "agent:research-assistant", at: "2026-12-04T16:00:00Z" }
x-ietf-si-as-of: "2026-12-04"
x-ietf-si-instrument-status: proposed
sources:
  - id: primary-text
    resource: https://primary-source.example/document
    title: Exact source title and version
    x-ietf-si-retrieved: "2026-12-04"
---
```

`status` is the knowledge record's lifecycle, not the instrument's legal status or an IETF draft's status. Use `x-ietf-si-*` extensions for domain-specific fields. `generated.by` identifies the actual writer; do not invent a person or tool version. Use `verified` only for a real check, with the actual actor and timestamp; never label machine output human-reviewed. Add `stale_after` only when a review deadline is known. Preserve unknown metadata on edits.

Attribute individual external claims with `[^primary-text]` and a matching footnote definition. Its label must match `sources[].id`; include a section locator in the prose or footnote. Record publication, effective, comment-deadline, retrieval, and status-check dates separately where relevant. Do not copy full copyrighted source documents into the bundle.

For policy records, include jurisdiction, issuer, instrument type, authority, binding/nonbinding character, current legal status, affected actors, and exact provisions. Use Congress.gov, FederalRegister.gov, GovInfo.gov, WhiteHouse.gov, agency publications, and authoritative court material as appropriate; press releases and secondary reporting are discovery aids.

For IETF records, include Datatracker URI, draft revision or RFC number, group and charter scope, stream/category/status, dates checked, and technical applicability. Verify adoption, replacement, expiry, and RFC updates/obsoletes relationships. A draft is not an adopted standard; an RFC number alone does not establish Standards Track status.

For mappings, link the policy and IETF concepts, cite both sources at claim level, and state the relationship (`explicit`, `inferred`, or `speculative`), mechanism, limitations, contradictory evidence, and open questions. A protocol can support a control without satisfying a legal obligation. “No supported mapping found” is a valid outcome.

Update the relevant index and append a dated entry under the newest date in `knowledge/log.md`. The repository check validates basic structure and local links; it is not a complete OKF conformance validator or a factual review.
