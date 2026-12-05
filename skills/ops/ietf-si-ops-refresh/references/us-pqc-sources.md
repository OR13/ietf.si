# U.S. post-quantum migration research

Read for accelerated migration announcements, federal acquisition context, and agent-security briefs. Source IDs below resolve to bounded collection URLs in `automation/sources.yaml`. Snapshot assessed December 5, 2026; verify current text before reuse.

## Source roles

| Source IDs | Use |
| --- | --- |
| `federal-register-pqc`, `federal-register-ai` | Discover presidential documents, agency notices, proposed and final rules. Record document number, type, agency, publication/effective dates, docket/RIN if present, corrections and supersession. |
| `govinfo-pqc-order` | Official Federal Register edition of EO 14412. Compare operative sections with subsequent instruments; a search snippet is not authority. |
| `omb-memoranda`, `omb-pqc-migration` | Find subsequent memoranda and read M-26-15's actual migration requirements, deadlines, priorities and scope. |
| `nist-pqc-research-statement`, `nist-pqc-publications` | Separate current research assessment from standards, transition schedules, draft consultation and final publications. |
| `nsa-pqc-acceleration` | NSS guidance, CNSA requirements and linked technical advisory. Do not apply NSS requirements to all systems. |
| `oncd-nsa-cisa-cryptography-statement`, `whitehouse-joint-cryptography-statement` | Cross-government urgency and industry context; distinguish statements from new legal obligations. |
| `cisa-pqc-product-categories`, `gsa-pqc-acquisition` | Product availability and acquisition implementation. A category listing is not product validation or proof of compliance. |
| `tls-documents`, `jose-documents` | Protocol mechanisms and draft changes to assess against those policy objectives. |

Federal Register collection retrieves up to 100 newest PQC matches, not an exhaustive 14-day feed. Filter by actual publication date for the digest, inspect pagination, and record uncovered pages. For deeper discovery, search “post-quantum”, “quantum-resistant”, “cryptographic agility”, “CNSA”, and exact order/memorandum numbers. Narrow by agency or instrument only after broad discovery. Follow the operative document and verify status in the official edition/GovInfo; FederalRegister.gov's presentation/API is a discovery interface. Do not interpret an unavailable API as no new policy.

## Recent starting points

- **December 2, 2026 — NSA acceleration announcement:** prioritizes migration for national security system owners, operators and vendors. Read its linked [Immediate Actions to Push Toward Post-Quantum advisory](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) before attributing technical recommendations. The advisory link is discovered; its body must be retrieved and checked separately.
- **December 2 — ONCD/NSA/CISA joint statement:** calls for faster modernization while assessing that recent SI advances do not present an immediate, widespread threat. Preserve both qualifications; do not report that deployed cryptography is generally broken.
- **December 3 — NIST statement:** urges faster planned transition, prioritizing critical/high-risk systems, while expressing confidence in NIST PQC standards. Check the current text and any subsequent correction.
- **June policy baseline:** EO 14412 and OMB M-26-15. Compare the recent announcements against these instruments before claiming a new deadline or mandate. OMB's memorandum excludes national security systems; do not merge its scope with NSA's NSS guidance.

These are dated research leads, not automatically accepted OKF claims. Use the pinned source URLs in the inventory for citations. The [White House order](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/) and [NCCoE migration resources](https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/) provide further context; read the relevant sections rather than relying on summaries.

## Candidate brief

Record the announcement and underlying authority separately, with issuer, instrument type, publication/effective dates, affected actors, exact sections, previous position, new action and remaining uncertainty. Explain whether a changed timeline concerns key establishment, signatures, firmware roots of trust, product acquisition or inventory. Preserve implementation dependencies and counterevidence.

Map the mechanism to TLS/JOSE using versioned drafts and explicit/inferred/speculative labels. Compare meeting-era text with later revisions. Medical records and banking payments are useful scenarios, not evidence that federal agency rules bind every hospital or bank. Research applicable sector obligations separately before making such claims. Cryptographic protection does not establish authority to release a record or transfer money.

Keep network requests inside configured host and resource budgets. Discovery of a link does not change the allowlist. Record blocked sources and pagination limits; retain last-good evidence without renewing its freshness. Raw collection does not read PDFs, perform semantic review, or publish findings.

Collection check on December 5: NSA returned HTTP 403 for both announcement pages. Retain those failures as unconfirmed. The White House PDF is a separately configured fallback for the joint statement; it is the same statement, not independent evidence. Do not infer successful retrieval of NSA’s linked advisory from retrieval of the joint statement.
