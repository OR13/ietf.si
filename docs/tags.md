# Article tags

`automation/tags.json` is the controlled registry for public article tags. Article markup references its stable IDs with `data-tag`. Display labels and links must match the registry. Tags and citations use exactly the same link styles.

Only these entity kinds are permitted:

- `ietf-wg`: an IETF working group, verified against its Datatracker group record.
- `irtf-rg`: an IRTF research group, verified against its Datatracker group record. IRTF calls these research groups rather than working groups.
- `us-government-entity`: a named U.S. government agency, office, department or other governmental body, verified on an official government website.

Use namespaced IDs: `ietf:tls`, `irtf:cfrg`, `us:nist`. Examples do not authorize unregistered tags. Add a registry record with official name, concise label, kind, canonical identity URL and verification date before using a new tag. Preserve IDs when labels change. Recheck group type and entity identity; a `.gov` URL alone does not prove a name represents a body.

Tag only entities materially discussed in the article or responsible for its cited policy. Do not tag subjects, sectors, use cases, products, documents, meetings, or slogans. “Agent Security,” “Medical care,” “Banking,” “Post-quantum,” and “IETF 127” may be article language, but cannot be tags. A protocol acronym qualifies only when it also identifies the registered working group being discussed. Exclude BOFs, informal lists, companies and nongovernmental standards bodies.

The registry covers entities used so far; it is not an exhaustive government/group directory. Add verified entries as needed. Historical group tags may remain for historical coverage; they must not imply the group is currently active.

Record corrections to a published briefing's tags by slug in `site/briefing-tags.json`. The site build uses those corrections on the homepage, article pages, and JSON-LD. The reviewed article in `site/briefings.json` stays bound to its editorial record.

Tags identify entities; they are not claim citations. Do not load tag landing pages into an article's LLM context unless needed as evidence. If used as evidence, they count toward the same five-source limit. Internal OKF project taxonomy is separate from these public article tags.

`npm run check` validates allowed kinds, unique IDs, URL shapes and agreement between the specimen's tag links and the registry. Semantic eligibility and relevance remain part of operational review.
