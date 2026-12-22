# Briefing review record

The coordinator keeps fetched source bodies and working drafts under `.state/candidates/`. Retain the completed run in `editorial/runs/<runId>/` with the selected evidence metadata, claim map, reviewed candidate, three independent reports, any rechecks, editor's adjudication, final candidate, rendered reader prompt and receipt. The release pipeline ships public site files separately. Record a partial run as partial.

## Author inputs

Construct a fresh file by selecting fields with the following meanings. The coordinator opens the actual file before sending it to the author. Inspect the neutral question, source metadata and free text for editorial conclusions. Record the file hash sent.

| Allowed context | Contents |
| --- | --- |
| Assignment | Neutral question, audience, evidence cutoff and applicable time window. Supply the blank article fields, word and source limits separately. |
| Primary source | ID, document title, issuer, version or instrument, URL, publication and retrieval dates, status and date checked, locator, relevant excerpt or faithful paraphrase, representation, fetched-byte SHA-256 and path to those source bytes. |
| Evidence limits | Source-specific limits, failed retrievals, dated qualifications, a material contrary passage or the precise record missing. Preserve qualifications and counterevidence even if they point away from the commissioning angle. |

Keep the previous article's title, route, prose and prompt, proposed framing or finding, researcher-derived claim map, recommendations and suggested line of inquiry outside the author packet. Do not pass a combined file or tell the author to explore its parent directory. A researcher may maintain hypotheses in a separate work file. A primary document's own title, recommendation or caveat remains valid evidence with attribution.

## Evidence and critique

The research packet identifies the neutral question, evidence cutoff, selected primary versions, relevant passages, URL, retrieval time, status check and fetched-byte SHA-256 for each. Identify whether the hash covers a PDF, HTML, text or other representation. Record the author’s reasoning in a separate claim map after drafting. Name the reader, the consequence the records support, the passage or mechanism that connects the two, and any dependency that could change the assessment. Give each critic the same frozen candidate, claim map, evidence and exact default prompt generated for that candidate, along with the primary-source URLs. A critic should open the exact source or independently inspect the retained original bytes. Record which occurred, any failed retrieval and the consequence for the finding.

Each report identifies its role and version, agent, input file hashes and disposition (`accept`, `revise` or `quarantine`). Record the central claim tested and its result even when no issue is found. Use the following fields for each issue.

| Record | What to enter |
| --- | --- |
| Issue ID and passage | A unique role-prefixed ID, article field or claim ID, and the words at issue |
| Finding and impact | What the reader could reasonably conclude, and why this matters |
| Evidence | Source ID, exact section or dated decision that supports the objection or limits the inference |
| Resolution | A concrete edit, verification or omission and which uncertainty would remain |
| Severity | Use `blocker` for missing authority, an unsupported central claim or an evidence conflict that prevents acceptance. Use `major` for a material but repairable misreading and `minor` for clarity or presentation. |

An editor records a resolution for every issue. If a critic finds no material error, accept that outcome with the checks performed. Never require a quota of objections. The editor may reject a suggested substitution if the cited evidence supports the original wording. A blocker needs an evidentiary resolution, a narrower supported finding, or a hold. If the final draft changes a claim, source, scope or status, record the affected critic's assessment of the exact revision. Maintain the original report throughout.

## Slopcheck

Runs generated from 2026-12-23 retain two reports from `scripts/slopcheck.mjs`, pinned to the upstream commit of the [Claude-isms lists](claudisms/README.md): `slopcheck-reviewed.json` for the frozen candidate and `slopcheck-final.json` for the accepted candidate (the same bytes may serve both when the editor changes nothing). Each report binds the candidate hash, the rendered prose (headline, deck, judgment, body) and the pinned rules hash, and numbers its findings `SC-1`, `SC-2`, …. Bind them in `artifacts.slopcheckReviewed` and `artifacts.slopcheckFinal`. Each original critic report records `inputs.slopcheckSha256` for the reviewed report; each focused recheck records the final report's hash. The adjudication carries `slopcheck` and `slopcheckFinal` arrays with one `{id, action: revised|kept, reason}` entry per finding. A finding is a candidate for the copy critic and editor, never an automatic edit, and `kept` needs the item exception or evidentiary reason. `npm run check` verifies the binding and coverage without the binary.

## Receipt and binding

The run receipt is the index to the retained files. Capture these data in the receipt or in the linked, hashed reports.

| Data | Record |
| --- | --- |
| Run | `runId`, machine-authored origin, stable article identifier, generation time in UTC, final editorial disposition and known limits |
| Personnel | Identify the five completed roles with role ID/version, agent handle or returned run ID, selected model ID, reasoning effort and basis of identification. Track interrupted or superseded attempts separately with the reason, including any exposure to prior framing. An abandoned prewriting attempt earns no article authorship or independent-review credit. Record an immutable snapshot only if the runtime exposes one. Distinguish a requested configuration from a returned identity or selection. Leave unavailable observations null. |
| Inputs and outputs | For each role identify files or immutable payloads received and produced. Map the article's generation model to the writing role(s), and retain the separate reviewer and editor identities. Preserve prior provenance when regenerating. |
| Review binding | In `artifacts`, store `{path, sha256}` for `evidence`, `claimMap`, `reviewedCandidate`, `reviewedHandoff`, `adjudication`, `finalCandidate` and `finalHandoff`. Put the three original reports in `reviews` and later focused rechecks in a separate array. Use relative paths and lowercase SHA-256. |
| Decision | Identify the final editor, the exact final hash accepted, and how to compare the retained article and prompt to the site record and its actual generated handoff. Keep the initial draft hashes attached to the original reviews. |

Freeze once by writing the files, then hash their bytes, including encoding and trailing newline. Use `shasum -a 256 path/to/file` on macOS. Keep the editor's accepted hashes in `finalDecision.candidateSha256` and `finalDecision.handoffSha256`. Store the final prompt as UTF-8 with one trailing LF.

For site articles with a `generationRunId`, `npm run check` calls [verifyEditorialRun](../../../../scripts/lib/editorial.mjs). It checks distinct role agents, artifact hashes, equality of the final article object to the site entry, and exact prompt text regenerated using the receipt’s handoff format and the production base in `site/config.json`. Set `handoffFormat` to `briefing-update` for new reviews. A mismatch invalidates the binding. Reconcile the inputs and repeat the affected check before claiming acceptance.

A machine review is evidence of what those agents checked. The receipt does not establish corroboration among independent primary sources, human review, automated scheduling or deployment.

## Fields checked by the repository

Use `role`, `version`, `agent`, `modelId`, `reasoningEffort`, `modelSnapshot` and `identityBasis` for each receipt role. The five role IDs are `author`, `ietf-critic`, `policy-critic`, `copy-critic` and `editor`. The receipt has `origin: machine-authored` and an actual `decision`; only `accept` can bind a site article.

For a v2 run, bind the original default prompt in `artifacts.reviewedHandoff`. Each original critic report uses `inputs.candidateSha256`, `inputs.evidenceSha256`, `inputs.claimMapSha256` and `inputs.handoffSha256` for that original freeze. Focused rechecks use the same four fields for the revised freeze. Historical receipts retain the inputs their critics actually checked. Set `revisionType: substantive` when applicable, list the affected `requiredRecheckRoles`, and retain `artifacts.rechecks`, `artifacts.finalEvidence` and `artifacts.finalClaimMap`. A changed central finding or cited source requires all three roles; a narrower substantive change requires the affected roles. Each required recheck must accept its exact final inputs before the editor accepts.

The editor's adjudication contains its `agent`, `disposition` and `finalDecision.candidateSha256` / `finalDecision.handoffSha256`. Those hashes must match the receipt and final artifacts. The reviewed evidence uses `sources[].url`; every final citation must resolve to that selected packet of at most five sources. Use the [first completed run](../../../../editorial/runs/2026-12-05-pqc-source-led/receipt.json) as a concrete file-format reference, never as a source of a future article's conclusions.
