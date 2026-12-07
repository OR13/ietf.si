---
type: Brand Guide
title: ietf.si brand system
description: An independent editorial identity inspired by si.gov, with accessible tokens and explicit institutional separation.
tags: [brand, design, editorial]
status: draft
generated: { by: "agent:codex", at: "2026-12-04T21:00:03Z" }
x-ietf-si-as-of: "2026-12-04"
sources:
  - id: noaa-charted-cables
    resource: https://encdirect.noaa.gov/arcgis/rest/services/encdirect/enc_general/MapServer/69
    title: NOAA ENC Direct to GIS, general submarine cable lines
    x-ietf-si-retrieved: "2026-12-04"
  - id: facility-evidence
    resource: https://www.databank.com/data-centers/new-york-city/
    title: DataBank New York facilities, supplemented by CoreSite LA1 and Digital Realty SEA10
    x-ietf-si-retrieved: "2026-12-04"
  - id: emodnet-cables
    resource: https://emodnet.ec.europa.eu/geonetwork/srv/api/records/39ebe289-410b-4a5d-88a4-51bfcde538de
    title: EMODnet submarine telecommunications actual routes, catalogue revision 2026-11-02
    x-ietf-si-retrieved: "2026-12-04"
  - id: shom-cables
    resource: https://services.data.shom.fr/static/specifications/spec_conduites_et_cables_sous-marins_2019.pdf
    title: Shom submarine cables specification, December 2018, pages 4–5
    x-ietf-si-retrieved: "2026-12-04"
  - id: ofcom-gateways
    resource: https://www.ofcom.org.uk/spectrum/space-and-satellites/non-geo-fss
    title: Ofcom existing gateway licences, including Morn Hill, Woodwalton, and Bude
    x-ietf-si-retrieved: "2026-12-04"
  - id: acma-register
    resource: https://www.acma.gov.au/radiocomms-licence-data
    title: ACMA Register of Radiocommunications Licences, downloadable data and reuse conditions
    x-ietf-si-retrieved: "2026-12-04"
  - id: fcc-gateways-may
    resource: https://docs.fcc.gov/public/attachments/DOC-411546A1.pdf
    title: FCC earth station grant notice, May 2025, selected SpaceX sites
    x-ietf-si-retrieved: "2026-12-04"
  - id: fcc-gateway-alaska
    resource: https://docs.fcc.gov/public/attachments/DOC-410693A1.pdf
    title: FCC earth station grant notice, April 2025, Anchorage gateway, page 12
    x-ietf-si-retrieved: "2026-12-04"
  - id: natural-earth
    resource: https://www.naturalearthdata.com/about/terms-of-use/
    title: Natural Earth public-domain map data
    x-ietf-si-retrieved: "2026-12-04"
  - id: celestrak-gp
    resource: https://celestrak.org/NORAD/documentation/gp-data-formats.php
    title: CelesTrak GP data formats
    x-ietf-si-retrieved: "2026-12-04"
  - id: satellite-js
    resource: https://github.com/shashwatak/satellite-js
    title: Satellite.js SGP4 implementation
    x-ietf-si-retrieved: "2026-12-04"
  - id: si-reference
    resource: https://www.si.gov/
    title: si.gov homepage and delivered styles, inspected December 4, 2026
    x-ietf-si-retrieved: "2026-12-04"
  - id: business-brief
    resource: "User-provided Policy-to-Protocol business framing in the repository conversation on December 4, 2026"
    title: Product and brand requirements
---

# Identity

Use **Super Intelligent** as the visible name and **Internet Standards** as the hero label. The domain remains **ietf.si**. The headline is **Make sense of what’s next.** Supporting copy: **Use AI to explore Internet standards and policy together.** This is the project’s intended value, not a claim that autonomous research and publishing are already operating.

The audience is anyone interested in both Internet standards and U.S. AI policy. Explain how a policy and a protocol connect, who is affected, and what the evidence leaves open. See the [positioning research](brand-positioning.md).

The identity section reads **Understand the Internet. Help shape its future.** Supporting line: **Explore how Internet standards and policy shape privacy, access, and transparency in the age of artificial intelligence.** Its three questions concern personal choice, barriers to participation, and decisions people can understand and question. These are questions to explore, not claims about implemented privacy features.

IETF still means Internet Engineering Task Force. Super Intelligent is our chosen brand name, not a technical claim about the models used or an institutional affiliation. Keep Independent analysis visible.

# Reference and interpretation

The inspected si.gov page uses deep navy, pale surfaces, red accents, blue highlights, Instrument Serif display typography, and Instrument Sans supporting text. It combines large headings with spacious sections and interactive motion.[^si-reference]

Adapt the palette and editorial scale. The second design review replaces serif typography with a single sans-serif family and flatter sections in response to the user’s December 4 feedback. Use original layouts and code, a plain text wordmark, and a distinct independent-publication masthead. Do not copy official wording, seals, logos, institutional claims, or interaction scripts. Source inspection succeeded; rendered browser inspection was unavailable in this session.

# Tokens

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#0B1652` | Primary text and masthead |
| Deep | `#070E3A` | Footer and dark section surfaces |
| Paper | `#FAFBFC` | Reading surface and inverse text |
| Mist | `#EEF1F8` | Secondary surface |
| Signal | `#FF3347` | Decorative rules and emphasis |
| Sky | `#8FB4FF` | Accent on dark backgrounds |
| Link | `#244CC1` | Links on light backgrounds |
| Muted | `#4B5678` | Secondary text on light backgrounds |
| On dark | `#C7D2EE` | Secondary text on dark backgrounds |

Use Ink/Paper, Paper/Ink, Link/Paper, Muted/Paper, and On-dark/Ink as the tested text pairs. Signal is not normal-size text on Paper. All new pairs require contrast testing. Never encode relationship, freshness, or document maturity with color alone.

The canonical implementation lives in repository file `brand/tokens.css`. `brand/guide.html` is a local specimen outside the public build. These are repository locations, not links outside the OKF bundle.

# Typography and layout

Name the primary typeface Noto Sans in the specimen. Keep visible guidance short: 16–18 px body text, short paragraphs, space between lines, and monospace for code and references. Arial and Helvetica remain fallbacks.

Use locally hosted Noto Sans for headings and body text, and Roboto Mono for code and references. Include both normal and italic faces. Source font files, pinned URLs, checksums, and SIL Open Font Licenses are retained in `brand/assets/fonts/`. Use medium display weights, tight heading spacing, regular body text, and monospace only for document identifiers and dates. No remote font service is needed. Use open rows and thin rules instead of raised panels, shadows, gradients, or pill-shaped badges.

Set body text to at least 16 px with a line height near 1.6 and a reading measure around 66 characters. Scale headings fluidly, keep labels readable, and use 20 px minimum mobile gutters. Limit the main container to about 76 rem. Use clear horizontal rules and generous section spacing; avoid ornamental dashboard cards where an editorial row or table is clearer.

# Components

- Masthead: wordmark, independent-analysis label, restrained navigation.
- Briefing. State a sourced conclusion about what a policy or standards development means for the people affected. Show the reasoning and primary references.
- Crosswalk: policy instrument/version, provision, technical document/version, relationship, mechanism, gap, and as-of date.
- Evidence badges: Explicit reference, Inferred, Speculative; separate badges for document maturity and freshness.
- Share card: 1200 × 630 PNG, 64 px safe area, concise truthful headline, wordmark, resource type, and Independent analysis.
- Footer/About/newsletter: independence notice plus methodology and correction links when implemented.

# Voice and editorial behavior

**Clear language. Rigorous analysis.**

Independent briefings on Internet standards and U.S. AI policy.

Assume curiosity and judgment. Explain unfamiliar terms where they matter. Name who sets a policy, who builds a protocol, and who experiences the effects. Give readers enough evidence to question the conclusion.

Lead with the consequence that makes a development worth covering. Explain the mechanism in direct sentences. Attribute facts and make the basis of an inference clear. Compare policy intent with technical capability, identify scope and tradeoffs, examine relevant counterevidence, and state uncertainty and what would change the assessment.

Each brief makes one defensible analytical point. Keep the core body within 150 words and the evidence packet within five primary sources. See repository instructions in `docs/editorial.md` for generation and review, and [positioning research](editorial-positioning.md) for the Ground News comparison. Interface accessibility guidance remains in the following section rather than mixed into editorial voice.

# Accessibility and interaction

Reading and citations work without JavaScript. Search is a progressive enhancement over a static index. Provide keyboard-visible focus, meaningful link labels, accessible tables, sufficient contrast, reduced-motion behavior, and a working 320 px layout. Avoid custom cursors, forced animations, moving text, and scroll hijacking.

# Particle globe and design review 02

The local specimen uses a rotating particle globe capped at 36 rem on navy. Natural Earth 1:50m land polygons replace the coarse handmade continents; about 15,000 particles and fine coastline strokes improve detail, with the far hemisphere hidden. The source geography is public domain.[^natural-earth]

Satellites and gateway sites are simple points. The satellite layer uses a 280-object sample of CelesTrak GP elements (160 Starlink, 60 OneWeb, 60 Kuiper), stratified across inclination and ascending-node bins, retrieved December 4, 2026, propagated using satellite.js SGP4, transformed from ECI to Earth-fixed coordinates, and interpolated between 30-second samples.[^celestrak-gp][^satellite-js] A dated 90-minute replay starts at 2026-12-04T07:14:29.989Z and loops at 60× speed. This is not live telemetry, an operational-status assertion, or the entire constellation. Altitude is proportional to the 6378.137 km spherical rendering radius; marker sizes are enlarged. Spherical Earth, interpolation, and GP prediction error limit precision. The camera rotation is independent of orbital time.

The 47 gateway points use documented locations: 20 U.S. FCC sites, three Ofcom sites (Morn Hill and Woodwalton for Starlink; Bude for Kuiper), and 24 Australian Starlink Fixed Earth sites. UK licensing-centre grid references are converted from EPSG:27700 to EPSG:4326 using pyproj. Australian records are selected by corporate licensee and Granted Earth/Fixed Earth status, with device site IDs joined to site coordinates. No individual licensees’ personal information is retained. Based on Australian Communications and Media Authority information.[^fcc-gateways-may][^fcc-gateway-alaska][^ofcom-gateways][^acma-register]

Each entry in `brand/data/gateways.mjs` records its operator, country, source and location evidence. ACMA archive hash and selection criteria are retained in `brand/data/acma-provenance.json`, and its licence is included. These are documented locations, not confirmed operating sites or a complete inventory. Links require an exact operator match; unknown operators are rejected. No OneWeb gateway coordinates have been added, so OneWeb satellites have no gateway links. White/teal/lavender satellite markers identify Starlink/OneWeb/Kuiper; explain this inside the methodology disclosure. Highlight one satellite pass at a time with a subtle gold surface footprint at a shared illustrative 25° elevation mask, not an operator-specific beam or licence limit. Show every fourth sampled satellite’s footprint as a faint blue outline without fill, clipping their far-side segments at the globe’s limb. Keep that satellite in focus until it approaches the limb. Show faint dotted links to all front-facing same-operator sampled gateways within the footprint. Highlight one highest-elevation route with a brighter dotted line and moving point; route selection is illustrative, not live routing. Prefer a satellite with candidate links when the current pass no longer has any. Start the camera over North America so the documented sample is visible. The boundary is computed on the sphere from altitude and minimum elevation. This models geometric visibility, not beam patterns, capacity, licensing, service coverage, or an operational connection. Hide satellites behind the sphere. Keep the hero free of captions, status text, and visible controls. Put replay dates, model limits, source links, and the keyboard-accessible pause/play control inside the collapsed “About the globe data” disclosure.

The animation runs at up to 30 fps with pixel ratio capped at two. The pause control inside the disclosure stops both rotation and replay. Reduced-motion preferences start stationary, and offscreen/hidden tabs suspend work. A generated SVG uses the same initial orbital frame as the canvas. No network data fetch is required at page load. Checked-in inputs, source URLs, hashes, and replay parameters live in `brand/data/`; `node brand/prepare-globe.mjs` prepares geometry and tracks, and `node brand/render-globe.mjs` regenerates the fallback. Source refresh is manual; no live refresh automation is claimed.

Review findings: the first design relied too heavily on serif headings, boxed specimens, and alternating color panels. The revision uses one sans-serif family, open rows, and a single dominant visual. Browser access was unavailable during this revision; rendered desktop/mobile layout and animation still need visual verification.

# Independence notice

> ietf.si is an independent publication providing policy and technical analysis. It is not affiliated with, endorsed by, or sponsored by the Internet Engineering Task Force (IETF), the Internet Society (ISOC), IETF Administration LLC, the IETF IPMC, or any government agency.

This is a disclosure, not legal clearance. Follow the [rights and independence research](rights-and-independence.md). Use WebSite, WebPage, or appropriate publication types in JSON-LD; never label this project GovernmentOrganization.

# Launch boundary

The public page and share image continue to say only `coming soon...`. The brand specimen is a local working artifact. A full content launch, public About page, newsletter delivery, and new social cards remain separate implementation steps.

[^si-reference]: Retrieved HTML and embedded CSS, including color variables and font declarations; no source code or official assets copied into the project.
[^business-brief]: User request to build a brand guide resembling si.gov and develop the Policy-to-Protocol framing.

[^natural-earth]: Terms of Use declares all versions of Natural Earth raster and vector map data public domain. The retained GeoJSON snapshot is from the Natural Earth repository’s ne_50m_land.geojson.
[^celestrak-gp]: GP format documentation defines JSON/OMM fields and SGP4 mean-element theory. Retained source elements, individual epochs, hashes, and selection criteria are in brand/data.
[^satellite-js]: MIT-licensed SGP4/SDP4 propagation and coordinate transforms; package version pinned in package-lock.json.

[^fcc-gateways-may]: SpaceX license entries on pages 10–16, 19–20, 22, 25, 27, and 32–33 provide the selected coordinates. These historical grants are not a check of current operational status.
[^fcc-gateway-alaska]: Anchorage AK Gateway, E220122, SES-LIC-20220822-00894, coordinates on page 12.

[^ofcom-gateways]: Existing gateway licence table links the three retained licences. Per-record sources point to schedules with the licensing centre grid reference; a licence does not establish observed operation.
[^acma-register]: The downloadable register permits derivative works with the attribution used above. Retained Australian entries are corporate Starlink fixed earth licence records retrieved December 4, 2026; no live routing or service status is inferred.

# Published submarine cable geometry

The globe replaces schematic arcs and invented city nodes with 283 selected telecommunications features from EMODnet WFS layers supplied by Shom, BSH, CICA, and University of Malta / IOI-MOC. Coverage is regional, including French overseas waters, not a complete global inventory. This data was downloaded from the EMODnet Portal; the data originator is Cogea Srl.[^emodnet-cables]

Preserve every source vertex and multipart boundary; interpolate adjacent vertices on the surface without lifting or smoothing the route. Exclude disused, planned, unknown-type, and power records using source-specific fields. Malta operating status is unspecified; source in-use labels elsewhere are not live verification. Shom category 4 means telephone, with empty status meaning in function in its specification; positional accuracy varies and can be approximate.[^shom-cables] Do not equate telecommunications with confirmed Internet fibre or inferred endpoints with verified landings. Leave gaps visible.

Retained inputs, hashes, request URLs, selection rules, and licence links are in `brand/data/cables/`. Rebuild with `node brand/prepare-cables.mjs` and `node brand/render-globe.mjs`. Attribute EMODnet/Cogea and providers inside the methodology disclosure. The combined adapted cable data and globe illustrations use CC BY-SA 4.0 to retain the Shom share-alike terms; unrelated code is unaffected.

[^emodnet-cables]: Catalogue revision 2026-11-02; WFS snapshots retrieved 2026-12-04. Catalogue licence CC BY 4.0; upstream Shom terms CC BY-SA 4.0 are retained separately in the dataset README. Feature dates and survey precision are not guaranteed by the catalogue revision.
[^shom-cables]: Product specification sections 3 and 4.2, pages 4–5: positional limits and category/status dictionary. No navigation use.

# Connectivity expansion and title

The local browser title is now **Internet Standards — Brand guide**, per the user request. The globe adds a separately selectable layer of 187 NOAA charted telephone-cable features, with retained source dates and an explicit unspecified-operating-status label. Render faint dashed lines, preserving geometry and multipart breaks. Charted presence is not evidence of present Internet traffic; some source dates are decades old.[^noaa-charted-cables]

Four white surface markers represent 60 Hudson Street, 111 Eighth Avenue, One Wilshire, and the Westin Building. Operator pages support building roles and addresses; Wikidata supplies CC0 building-level coordinates. This is a small U.S. sample, not global coverage or a survey. Never connect points based on proximity. Source URLs, coordinate records, hashes, rights, and offline generation instructions are retained in `brand/data/connectivity/`.[^facility-evidence]

Controls for published routes, charted cables, and buildings live in the existing collapsed disclosure; no hero caption is restored. Default static SVG includes all three layers. PeeringDB bulk redistribution and PCH noncommercial terms prevent treating their public APIs as unrestricted publication inputs. No data from either is shipped. Broader licensed submarine geometry, terrestrial fibre, landing-site verification, and logical routing overlays remain outstanding.

[^noaa-charted-cables]: General layer 69; query CATCBL=telephone, EPSG:4326, retrieved 2026-12-04. CONDTN is null in all 187 retained records; SORDAT preserved. NOAA agreement permits reuse subject to terms; this is an altered illustration, not an official chart or navigation product.
[^facility-evidence]: DataBank LGA1/LGA2 facility listings; CoreSite LA1 at https://www.coresite.com/data-center/la1-los-angeles-ca and Digital Realty SEA10 at https://www.digitalrealty.com/data-centers/americas/seattle/sea10 checked 2026-12-04. Exact Wikidata IDs and source snapshots appear in the connectivity README.

# Specimen cleanup

The identity section no longer includes the globe disclosure or visual-reference paragraph. Source credits and accuracy notes are retained on `brand/globe-sources.html`, linked from the footer. The pause control is in the footer; layer switches have been removed from the specimen. This supersedes earlier disclosure-placement instructions above.

## Editorial examples

Stack three briefs in the brand specimen. Give each a plain-English headline, a compact excerpt from the accepted article and links to the relevant entities and primary records. Place “Explore with agent skills” at the lower right. The action reveals a short, copyable research prompt that starts with the article URL. Back to brief and Escape restore the reading view. Respect reduced motion and keep both the article and research task accessible without JavaScript.

The full article can break the core body into short paragraphs. Include older material when it is still operative or needed to establish what changed. Date older meeting coverage explicitly. Subject, examples and implications follow from each article’s sources.

Public article tags use the controlled entity registry in `automation/tags.json` and `docs/tags.md`. Use verified IETF RFC numbers and areas, plus relevant U.S. government entities. An adopted WG draft gets only its area; do not tag working groups or drafts. Render tags before Sources with matching link styles and a quiet date on the same row. On narrow screens, wrap the metadata.

Brief headings and paragraphs use the full article panel width; avoid narrower nested reading-width limits in this specimen.

## Brief spacing refinement

Applied Impeccable layout/polish guidance while preserving the approved full-width measure and fonts. Use 32px article padding (24px on small screens), a 16px heading-to-body gap, a 20px body-to-attribution gap, and a compact 44px action target. Attribution uses 13px type with identical tags/source styles; date remains on the same row. Consolidate article styles rather than appending competing overrides.

On wide screens, inset the paragraph’s right edge by 9rem to leave open space above the right-aligned action. Headings and attribution retain full width; paragraphs return to full width at 850px and below. This refines the earlier full-width paragraph direction.

On mobile (600px and below), tags and sources use separate labelled rows with wrapping link lists and larger type; the date sits below. Links wrap without clipping or loose separators.

## Sharing: photographic and typographic editions

Maintain two 1200:630 compositions with the same editorial story. The photographic edition leads with real infrastructure photography on the left and an Ink-on-Paper text field on the right; keep text off the image for dependable contrast. The typography edition uses Paper on Ink, a large headline and a short supporting line. Ink backgrounds are reserved for compositions without photography. Do not introduce a gray sharing background. Both retain a 64px proportional safe inset, the publication name, independent-analysis identification and domain. Responsive previews scale the composition rather than rearranging the social image.

Exemplar headline: “Who gets to act?” Supporting copy: “Agent identity, delegated authority, and the standards connecting them.” Section copy: “See the change. Share the context.” Followed by the accepted independent-analysis positioning. Keep implementation notes out of this section.

The local photographic asset is Kevin Ache’s server-rack photograph under the Unsplash License. Source, licence URL, retrieval date and checksum are in `brand/assets/sharing/provenance.json`; show photographer credit below the preview. It is illustrative infrastructure, not evidence of a deployment discussed in a brief. These local HTML compositions do not change the placeholder site's production OpenGraph image.

Sharing examples use one subtle Line separator between complete editions. Keep captions attached to their compositions with spacing, without a border touching the image.

The photographic text panel uses 3.2% card-width horizontal insets and 4% vertical insets; supporting copy spans the available panel width instead of a narrow character measure. The typography-only edition keeps its original safe inset.

Place the photo credit inside the text panel, directly below Independent analysis. Let sharing headlines and decks wrap naturally without hard-coded line breaks; use zero-minimum grid columns to avoid intrinsic-width overflow.

## Who we are

Identify ietf.si as an independent project by Orie Steele, linking his name to https://or13.io/. Name the audience as anyone interested in Internet standards and U.S. AI policy. Mention the source links and the question readers can explore with AI. Retain the institutional independence disclosure as secondary text. Omit publishing instructions from the visible section. Attribution supplied by the user.

## Header and footer

Keep the header sticky with project-document links beside the wordmark and a separate section-navigation row. Highlight the section in view with an underline and `aria-current="location"`; offset anchors by the measured header height. On small screens, let section links scroll horizontally. Place the institutional affiliation disclosure in the footer rather than repeating it in About.

## Content home page

The user authorized the home page on December 5, 2026. It contains briefings and the hero/globe. Purpose and About are omitted from home. Product strategy in the guide links to home. The static build includes a separate brand guide and only allowlisted browser assets. Globe source documentation lives in `docs/globe-sources.md` on GitHub; remove the separate website source page. The affiliation disclosure remains in the footer.

## Home briefing list

Follow the globe hero with a vertically scrollable list of briefing previews. Each entire entry is a native link to `/YYYY-MM/{slug}/`, with a title, short summary, entity labels and evidence date. Put the globe above the briefings; keep Purpose and About off the home page. Article pages keep the short body, citations, copyable agent prompt and adjacent-article links. Render pages and Article JSON-LD at build time from `site/briefings.json`; preserve distinct canonicals and sitemap entries. Evidence dates are not publication timestamps.

## Article references

Briefing detail pages end with a numbered References list, using bracketed numbers and hanging indents. Show linked document titles, institutional or document identification, known dates, exact draft revisions and relevant sections. Keep draft status visible. References sit outside the sliding agent-prompt panel so they remain available in both views and without JavaScript. Tags and the evidence date stay with the article; omit the former inline source row.

## Full-page analytic brief

Give the headline and deck room to introduce the subject. Lead the analysis with the consequence for the people or institutions involved. Keep the reasoning and its important qualification in reading order. Readers should be able to follow the argument from headline to numbered references, including on a narrow screen. The [intelligence standards record](intelligence-briefing-standards.md) explains the editorial basis.

## Article provenance dateline

Place the linked writing model and generation or publication time above the headline. Let the two items wrap on narrow screens. Put entity tags below the deck. Use the shared page width and responsive gutters for the headline, deck, article text and references. Show the evidence cutoff beside the references.

## Regenerated article layout

Read the title, deck and opening together and remove repeated conclusions. Keep references scannable with linked titles and smaller metadata for dates, versions and sections. Use one “Up next:” link, rotating through the current briefing collection. Unpublished local drafts with a real generation timestamp display “Generated … ago”; published articles use publication time.
