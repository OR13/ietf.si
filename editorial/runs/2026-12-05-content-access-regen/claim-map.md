# Claim map: content-access-regen candidate

Evidence cutoff 2026-12-05. Source IDs are the packet IDs (S1 Web Bot Auth draft, S2 AIPREF vocabulary, S3 AIPREF attachment, S4 S. 5766, S5 Copyright Office Part 3). All quotes were checked against the retained bytes in `packet/sources/`.

## Directly reported facts

| # | Claim in the candidate | Source and locator |
|---|---|---|
| F1 | S. 5766 is titled the Stealth Bot Prohibition Act; introduced 2026-11-18; read twice and referred to Senate Commerce, Science, and Transportation; that referral is the latest action. | S4 bill text caption and § 1; `s5766-status.xml` `<latestAction>`, `<actions>` |
| F2 | Two cosponsors (Blumenthal, Blackburn) were added 2026-12-03. | S4 `s5766-status.xml` `<cosponsors>`, `sponsorshipDate` |
| F3 | The bill would prohibit deploying a “stealth bot” to access a site “in a manner that is reasonably likely to damage, impair, or burden the technical or commercial operation” of it. | S4 § 2(a)(1) |
| F4 | A “stealth bot” is one that interacts with a site “without prior disclosure of its identity and purpose,” in particular by failing to identify itself or to disclose “any proposed use and purpose of page content (including ... training ...)” “at the time access is requested and in a format that the website operator can access.” | S4 § 2(c)(7)(A)(i)–(ii) |
| F5 | Violations would be treated as FTC Act rule violations, with a per-violation penalty cap of $53,000 (hence “penalize”). | S4 § 2(b)(1)(A), (B)(iii) |
| F6 | The bill names no protocol, standard or standards body. | S4, whole text (absence checked by reading the full extraction) |
| F7 | In Web Bot Auth, a valid signature over a resolved URL “proves that a holder of a key that URL publishes signed the covered message”; it “says nothing about who operates the Agent, whether the Agent is benign, or whether the request is authorized.” | S1 § 4.1 |
| F8 | Resolving the URL shows only that the named host served that key set; not that the operator is honest or “the same party everyone knows about.” | S1 § 4.4 |
| F9 | The draft defines no purpose or intent header. § 5.2.4 says an agent “might include an HTTP header expressing its intent and sign it” as an example only; the change log records “Remove the purpose field from the Web Bot Auth example.” Authorization and delegation are out of scope. | S1 § 5.2.4, § 4.6, change log (architecture-04) |
| F10 | AIPREF attachment lets a server express preferences through a Content-Usage HTTP header field and a Content-Usage robots.txt rule; the example value is `train-ai=n`. | S3 § 1, § 1.2, § 2, § 3; label in S2 § 6.1 |
| F11 | “An entity that receives usage preferences has a choice whether to follow those preferences.” The vocabulary does not ensure preferences are followed. | S2 § 3.2 (section marked as lacking consensus) |
| F12 | Preferences in robots.txt “only implies that a server is the source of those preferences”; absent explicit identification, no assumption can be made about origin. | S2 § 3.1 (section marked as lacking consensus) |
| F13 | The Copyright Office wrote that it should not be sufficient for AI companies “to merely honor platform-level flags, like robots.txt, because in many cases copyright owners have no control over the platforms where their works appear.” | S5 § V.C, printed p. 105 (PDF p. 109), n. 588 |
| F14 | All three IETF documents are Internet-Drafts with intended status Standards Track, none an RFC; S2 says its contents “DO NOT REFLECT CONSENSUS.” | S1, S2, S3 front matter; S2 Note to Readers |

## Consequential inferences and dependencies

- I1. The bill’s disclosure concept has two parts (identity and purpose); Web Bot Auth as drafted addresses only the first. Depends on F4, F7, F9. Mapping is inferred: the bill does not mention the draft and the draft does not mention the bill. The draft’s introduction lists “Regulatory compliance requiring transparency of automated systems” as a general motivation (S1 § 1), which is not a reference to S. 5766.
- I2. Even on identity, the draft establishes a key-to-URL association, not the legal person operating the bot. Depends on F7, F8. Whether that would count as a bot “identify[ing] itself” under § 2(c)(7)(A)(i) is a legal question no record here answers; the bill’s only named example is “a valid and accurate user-agent string.”
- I3. AIPREF “runs the other way”: it carries the site’s statement about use to the bot, not the bot’s statement of intended use to the site. Depends on F10 and S3 § 2. Qualification: S3 § 2 also allows Content-Usage on a request (for example a PUT), but that states preferences about the request’s own content, not the client’s intended use of what it fetches.
- I4. The copyright owner who does not run the site has no channel of its own in these drafts. Depends on F12, F13 and on S3 § 1.3, which says embedded and registry-based preferences are not defined in that document. S2 § 3 contemplates multiple declaring parties and § 3.1 says a future method “could explicitly define the source,” so the gap is in the current attachment mechanisms, not a design prohibition.
- I5. The Copyright Office’s 2025 concern and the vocabulary draft’s caveat describe the same limit. This is my connection; the report predates these revisions and does not discuss AIPREF. Its statement is conditioned on Congress considering an exception with an opt-out; the Office recommended no intervention at that time (S5 p. 106).

## Who is affected

- Website operators: can publish preferences and, if they deploy verification, attribute requests to a signing URL and set policy per URL (S1 § 4.1). Neither act binds the recipient or settles a legal claim.
- Bot operators: can make themselves recognizable across requests; cannot, with these drafts, make a standardized purpose disclosure. Individuals behind agents face correlation risk (S1 § 7.1); the bill has a rule of construction for individuals (S4 § 2(c)(7)(C)).
- Copyright owners who do not control the hosting site: depend on the site operator’s choices.
- FTC and state attorneys general: would enforce only if the bill were enacted; effective 180 days after enactment (S4 § 2(b), (e)).

## Alternative reading or gap that would most change the judgment

- The bill may not need any new protocol. “In a format that the website operator can access” could be met by a user-agent string plus published crawler documentation, or by a signed header of the operator’s own design (S1 § 5.2.4 permits one). If so, the absence of a purpose field in the drafts is not a gap relative to the bill. No committee report, hearing or agency reading exists to resolve this (packet gap).
- The bill’s prohibition in § 2(a)(1) also requires burdensome conduct, and § 2(a)(2) separately covers bots made to appear human for generative AI use; § 2(c)(7)(B) lists exclusions. The body compresses these; a critic may want (a)(2) or the exclusions mentioned.
- Working-group mail and meeting records were not collected, so I make no claim about whether either group intends to add a purpose signal or a rightsholder channel.
- Missing record: the Copyright Office AI page cited in the packet status for S5 is not retained; I relied only on the PDF’s own cover note for its pre-publication status.

## Advice versus issuer direction

The candidate gives no advice. No issuer in the packet directs anyone to adopt either protocol; the bill is not law, the drafts are not standards, and the Copyright Office report is nonbinding. Nothing here says that signing requests or honoring Content-Usage would establish compliance with S. 5766 or with copyright law; S2 § 1 says expressing preferences is “without prejudice to applicable laws.”
