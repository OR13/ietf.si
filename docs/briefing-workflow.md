# From evidence to a briefing

Use the [internal briefing skill](../skills/ops/ietf-si-ops-briefing/SKILL.md) for a new article or substantive regeneration. Its five versioned role cards cover the author, IETF critic, US policy critic, copy critic and final editor. Keep the core body within 150 words, with breaks between distinct points. Select at most five primary sources for the drafting context and final citations. The headline, deck, opening conclusion, body and reader prompt share the same evidence budget. The scheduled collector operates under [automation policy](../automation/policy.yaml).

## Commission and collect

Commission a question for people following both Internet standards and U.S. AI policy. Ask what the policy and technical records clarify about the same development. The coordinator may use the existing story and the commissioning angle for discovery. Build and inspect a sources-only packet using the [author input fields](../skills/ops/ietf-si-ops-briefing/references/review-record.md#author-inputs). Supply the author with a fresh context containing the neutral question, intended audience, selected source material and format only. Withhold earlier titles, body text, slug, conclusions, editorial advice and user-suggested angles. An empty article field list can supply the schema without exposing an example article.

Save the research packet under `.state/candidates/<candidate-id>/`. Record the evidence date, window, stable source IDs, URLs, exact versions or instrument identifiers, issuers, publication and retrieval dates, verified status, sections, short excerpts or faithful paraphrases, and fetched-content SHA-256. Keep the source bytes for inspection. Record access failures. Discovery can extend beyond the final five sources. If essential counterevidence cannot fit, narrow or split the assignment.

Apply the [IETF source and tag policy](tags.md) before commissioning and again before release. Include at least one verified IETF-stream RFC or adopted working group draft; do not include individual submissions in briefing evidence. For a proposed mechanism, use the exact eligible draft revision, a session record for a discussion, and a dated adoption or consensus determination for an outcome. If a technical standard describes another body's legal or validation rule, check the current provision with that issuer before offering advice that depends on it. For rolling documents, identify the edition and section revision in the downloaded bytes. Enter material contrary evidence alongside the passage it challenges. A previous article can identify a primary record to retrieve.

## Establish relevance and write the assessment

A dated change, a pending choice or a documented disagreement can warrant a briefing. In the claim map identify who is affected, what the records imply for them and the policy provision or protocol behavior that explains why. Distinguish an observed effect from a consequence that depends on future adoption, implementation or a separate decision. Check the strongest credible alternative against the same evidence. If the relationship rests entirely on a common theme, return the gap.

Write one briefing in plain English. Derive its headline and short descriptive deck from the assessment. Place its principal conclusion immediately after the deck. Develop the reasoning in reading order. Explain the condition that most affects the conclusion where the reader needs it. Privacy, accessibility and transparency are useful questions to bring to reporting when the subject warrants them. The headline should promise only what the reporting delivers.

Keep the source IDs, locators, facts, inferences, assumptions and advice in the claim map. Identify one question a reader can investigate beyond the article. The coordinator restores the stable `urlMonth` and `slug` outside the author's context. Accepted OKF knowledge changes continue to use [source records and claim-level footnotes](knowledge.md).

## Independent challenge and decision

Freeze the full candidate, exact default reader prompt, packet and claim map. Send identical review inputs to three distinct critics without giving them each other's views. The IETF critic tests process, maturity and protocol behavior. The policy critic tests authority, scope, national-security implications and standards relationships. The copy critic checks what a reader learns from the opening, where the evidence supports it and which words a reader can do without. Each checks the actual passages relevant to its remit, including claims made outside the body. Archive the reports even when their findings disagree.

A separate final editor adjudicates each issue against the primary evidence. Record dispositions and distinguish the initial freeze reviewed by all three critics from the release candidate the editor approved. Affected critics recheck substantive revisions. Preserve the actual reports, exact accepted candidate, generated handoff and their hashes in the [run record](../skills/ops/ietf-si-ops-briefing/references/review-record.md). Use `accept`, `revise` or `quarantine` with reasons and report any missing independent review.

For an article with a run ID, `npm run check` verifies the distinct role agents, retained artifact hashes, site article against the accepted final object and copied prompt against the production canonical URL. This mechanical check covers the recorded binding. The agents named in the run assess the evidence and decide the substance. The scheduled collector remains collect-only, with automatic promotion disabled.

## Reader handoff

The page generates a short update request from the canonical briefing URL. The agent reads the briefing, uses its evidence date as a baseline, and attributes each update to a dated primary source. It explains the roles of relevant people, products and organizations. New receipts use `handoffFormat: briefing-update` to bind the exact copy block. Earlier receipts preserve the prompts reviewed in those runs.

## Dates and model identity

Keep a published article's URL and first-publication timestamp stable. Set `publishedAt` to null for an unpublished draft and `generatedAt` to the actual generation time in UTC. Advance `asOf` only after rechecking evidence. The article page distinguishes publication and generation time and provides an absolute timestamp. The evidence date accompanies the sources and the reader prompt.

Record the writing model from the actual generation run. Keep each role's model and reasoning setting in its receipt. Link the brief's `generationRunId` to that run and its `generationModelId` to the profile in `site/models.json`. Use the model ID as exposed, including dots, hyphens and any genuine snapshot suffix. Record the provider and display name separately. If the orchestrator selected a named model variant, use `generationModelPrecision: variant` and its observed `generationReasoningEffort`. Leave `generationModelSnapshot` null when no immutable snapshot was exposed. A family-only legacy record retains family precision until a new generation with stronger provenance. The historical record remains part of the run archive.

Model profiles at `/models/<id>/` use six fields from `site/models.json`. The fact keys are `identifier`, `release`, `lifecycle`, `context`, `cutoff` and `modalities`. Cite official specifications with a checked date and leave unavailable fields empty. Qualify API and application limits where they differ, and distinguish a deprecation from a scheduled shutdown in the lifecycle field. Briefing links show reasoning effort when the generation record includes it.
