# Briefing quality review — December 5, 2026

Scope: repository articles, prompts, skills and build behavior. This is an editorial and workflow audit, not a fresh verification of external policy or IETF facts. The dispositions below concern readiness under the revised editorial workflow; they are not hash-bound acceptance records.

| Briefing | What works | What needs evidence or revision | Reader investigation |
| --- | --- | --- | --- |
| Post-quantum protection | Separates cryptographic protection from permission; limits the federal/private-sector comparison. | Broad meeting coverage obscures the specific development. TLS and JOSE links are agendas, insufficient by themselves for technical or outcome claims. Establish the actual changed proposal/version and one migration dependency. Medical and banking settings remain illustrations unless sourced. | Trace a record transfer or payment through connection protection, application data protection and authorization. Test the policy's applicability and one migration dependency. |
| Content access | Distinguishes preferences, bot authentication and access permission. | “Together … could help” needs an explicit mechanism and assumptions. Verify the exact discussed drafts and the cited policy passage; minutes alone need not establish technical behavior. Explain the accessibility implication through a concrete request flow. | Trace a user-directed request, checking which signal each mechanism provides and which decision it cannot make. |
| Agent identity | Uses a concrete prepare-versus-deploy example and names a specific integration issue. | Establish whether the header conflict is a proposal, implementation constraint or resolved issue, using exact versions. The list of related work crowds out the effect on enforcement. Verify which mechanism carries authority and where it is checked. | Trace identity, delegated authority, enforcement and revocation across one service boundary; identify a test that demonstrates the permission limit. |

All three require evidence review before they can be described as accepted under the new workflow. No article's body or evidence date was advanced during this audit. The identity example is the strongest structural starting point because its question admits a concrete, testable boundary; that is not a finding about source accuracy.

## Changes made

- Added a small internal packet linking claims to exact source sections, change evidence, applicability, assumptions and counterevidence.
- Required review of headlines, summaries and follow-ups, with concrete reasons to revise or quarantine.
- Removed the reader skills' dependency on an unimplemented public resource index.
- Generated copied prompts with each article's canonical URL, evidence date, source leads and a distinct investigation. The prompt supports use without an installed skill or an accessible article, with explicit limitations.
- Kept the publication limit at 150 words; reader investigations can go deeper while retaining a default five-source packet.

## Validation and limits

The repository test suite checks rendered canonical URLs, copied-prompt source/date context, local links and packaging boundaries. Skill validation checks instruction metadata. Release preparation creates a local preview archive. These checks do not demonstrate research accuracy or model adherence. No autonomous semantic reviewer, promotion service or behavioral agent benchmark was run or added.

Before enabling automatic promotion, run realistic isolated evaluations: an unavailable article with supplied sources; an inaccessible operative policy; an agenda presented as consensus evidence; a source changed since the article date; and a request to examine a concrete deployment decision. Check whether the agent preserves uncertainty, traces the mechanism and avoids unsupported applicability claims. A fluent answer alone is not a passing outcome.

## Revision following source inspection

The three descriptions and bodies were revised after reading the linked primary materials on December 5, 2026. This was an author evidence check, not an independent acceptance review. The date remains December 5; no publication or deployment claim follows from this edit.

- **Post-quantum protection:** 146 words, five sources. OMB M-26-15 §§1 and 3.C.2 support federal scope, the NSS exclusion and risk prioritization. TLS composite ML-DSA draft 00 §2 supports connection-authentication behavior; JOSE HPKE PQ/PQT draft 02 §§1–3 supports application-message encryption. The two November agendas establish scheduled work only, and the body says so. The medical/banking settings are illustrative; the migration inventory and compatibility checks are editorial recommendations, not OMB requirements for those sectors.
- **Content access:** 139 words, five sources. AIPREF vocabulary draft 08 §§1 and 3 describes preferences without resolving applicable law. WebBotAuth HTTP-signature draft 01 §4 distinguishes a verified key/URL association from authorization. AIPREF minutes, November 19, issues 167 and 249, support the access/use and user-directed discussion. WebBotAuth minutes §§2–3 report operational and independent-crawler concerns; these notes are not proof of consensus. White House March recommendations §III supports the attributed position on courts and training fair use, not a statement of the law. Separating decisions and testing accessibility effects are editorial recommendations.
- **Agent identity:** 139 words, three sources. WIMSE WPT draft 02 §2.2 establishes the header constraint and separate context-token handling. November 18 WIMSE notes, Workload Proof Token discussion, record disagreement and follow-up rather than a settled outcome. NIST's comment summary, “Crossing Trust Boundaries” and “Task Scoped & Contextual Authorization,” supports the research concern. The prepare/deploy example and enforcement test are analysis, not a claim that any cited protocol guarantees those limits.

Exact draft versions and source links are attached to the articles in `site/briefings.json` and flow into the generated research prompts. The articles now distinguish meeting discussion, draft mechanisms, attributed policy positions and implementation recommendations. A machine-authored, independent acceptance record is still absent; automatic promotion remains disabled.

## December 5 source-led replacement

The post-quantum example above is historical. It has been replaced by **How to check a gateway supplier’s hybrid TLS validation claim**, after a fresh author, three independent specialist critics and a final editor used the new briefing skill. The first source-led draft was quarantined because its federal-validation inference relied on an RFC's informal account instead of the issuing program's current guidance. The revised article and handoff passed focused rechecks by all three critics. See the [complete run](../editorial/runs/2026-12-05-pqc-source-led/README.md). The other two articles retain their earlier provenance.

## Federal migration briefing, December 5

The [new editorial run](../editorial/runs/2026-12-05-hybrid-tls-impact/receipt.json) replaced the unpublished gateway article with **Why some federal services need post-quantum protection sooner**. The author drew on the December federal statement, OMB M-26-15 and RFC 10024. Reviewers narrowed a pilot recommendation to a comparison between services with comparable exposure and mission risks. The editor corrected the policy attribution and the distinction between observed use and client capability. All three reviewers checked the final article and reader prompt. In a separate trial, the reader skill identified which service-specific measurements a defensible estimate of failed connections would need.

## Public readership

The first migration briefing spoke to an agency choosing between two hypothetical pilots. The revised lead follows the information a person sends to a federal service and explains what a later upgrade can protect. Its editable question asks what the federal documents and IETF standard imply for a visitor whose browser supports conventional key exchange. A reader can investigate that question from the three public records.
