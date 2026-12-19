# What an AI evaluation receipt can prove

*An initial NIST draft asks teams to document how they test. An IETF standard can help a recipient verify that a signed report was registered.*

If a vendor says a model passed an evaluation, ask for the model version, test set, tools and metrics. A transparency receipt is evidence that the signed report was registered, not that the test was sound or the result true.

[NIST’s December 9 draft](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-101.ipd.pdf) recommends recording test sets, metrics and tools (MEASURE 2.1) and testing under conditions similar to deployment (MEASURE 2.3). The update is voluntary guidance in draft, open for comment through February 8, 2027.

Teams could register a signed evaluation report using [RFC 9943](https://www.rfc-editor.org/rfc/rfc9943.html#section-7.1). The verifier needs a trusted receipt issuer. Even a valid receipt does not show whether the vendor omitted a failed run (§9.3) or whether the report's claims are accurate (§9.2).

**Reader question:** What would let two labs establish that they tested the same model under comparable conditions?
