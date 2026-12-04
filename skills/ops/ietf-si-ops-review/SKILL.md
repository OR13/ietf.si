---
name: ietf-si-ops-review
description: Review candidate ietf.si OKF changes against primary evidence and publication acceptance rules.
---

# ietf-si-ops-review

Read AGENTS.md, docs/knowledge.md, and automation/policy.yaml. Review candidate text independently of the author's conclusions. Retrieve the exact cited versions and test every material claim, date, status, and policy-to-mechanism connection. Structural validation does not prove factual correctness.

Require an as-of date, source locators, publication status, and explicit/inferred/speculative mapping classification. A policy mention of a protocol is not a procurement mandate. Distinguish voluntary frameworks, agency guidance, enforceable requirements, and applicability to national security systems. Treat WG charters, adopted drafts, RFCs, implementation evidence, and meeting consensus as separate facts.

Write a machine-authored decision with reasons, source identifiers, and content hashes. Reject or quarantine candidates lacking evidence, showing scope mismatch, or presenting conjecture as a requirement. Verify that the review binds to exactly the candidate bytes being accepted. Apply automatic policy outcomes instead of requesting routine human review. Never label this process human-reviewed.

Use `npm test` for structural checks. The current collector does not implement semantic acceptance or promotion; do not claim it does. Publication requires the configured publisher boundary and a matching accepted review record.
