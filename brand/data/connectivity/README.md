# Additional physical infrastructure

Retrieved and checked 2026-12-04. Rebuild offline with `node brand/prepare-connectivity.mjs`, then `node brand/render-globe.mjs`. Source snapshots and hashes are retained here; `network.mjs` is the small browser dataset.

## Charted cable segments

187 telephone-cable features from [NOAA ENC Direct to GIS, General.Cable_Submarine_line](https://encdirect.noaa.gov/arcgis/rest/services/encdirect/enc_general/MapServer/69), queried in EPSG:4326. The exact query and response checksum are in `provenance.json`. The response is not transfer-limit truncated. Select only CATCBL `telephone` with unspecified CONDTN; power, unknown-category, and telegraph records are excluded by the query. Preserve all vertices and disconnected paths. Do not convert cable-area polygons into invented centre lines. No duplication across chart cells is interpreted as separate physical cable systems.

Dashed, subdued blue lines distinguish this layer from the EMODnet routes. **Operating status is unspecified.** Charted presence does not imply active service; some SORDAT source dates are decades old. Dates and chart names remain attached to generated features. Completeness, seabed precision, fibre technology, current Internet carriage, and landing sites are unverified. Overlap with EMODnet or adjacent charts is possible. This expands U.S. chart coverage, not global end-to-end coverage.

NOAA's [ENC user agreement](https://charts.noaa.gov/ENCs/Agreement.shtml), section 2, permits downloading, use, and redistribution subject to its terms. This globe is an altered illustrative derivative, **not an official NOAA chart or a product for navigation**. No NOAA endorsement is implied. Existing CC BY-SA terms for the combined globe illustration remain in effect; NOAA source data is not relicensed by this notice.

## Interconnection buildings

Four individually researched buildings, not a copied commercial directory. Positions are Wikidata P625 building coordinates ([CC0 structured data](https://www.wikidata.org/wiki/Wikidata:Licensing)); roles are supported by these operator pages:

| Building | Coordinate record | Operator evidence |
| --- | --- | --- |
| 60 Hudson Street, New York | [Q4641667](https://www.wikidata.org/wiki/Q4641667) | [DataBank LGA1](https://www.databank.com/data-centers/new-york-city/hudson-street/) |
| 111 Eighth Avenue, New York | [Q170438](https://www.wikidata.org/wiki/Q170438) | [DataBank New York facilities](https://www.databank.com/data-centers/new-york-city/) |
| One Wilshire, Los Angeles | [Q21540371](https://www.wikidata.org/wiki/Q21540371) | [CoreSite LA1](https://www.coresite.com/data-center/la1-los-angeles-ca) |
| Westin Building, Seattle | [Q7988917](https://www.wikidata.org/wiki/Q7988917) | [Digital Realty SEA10](https://www.digitalrealty.com/data-centers/americas/seattle/sea10) |

The retained Wikidata query result provides coordinates; URLs and the check date accompany each generated record. Operator pages support the role/address, not a survey of the building coordinates. Points are building-level estimates, not equipment or cross-connect locations. No network membership or inter-building link is inferred. Nearby New York markers may overlap at globe scale; don't displace them to fake separation. No operator text, images, contacts, or customer lists are reproduced.

## Deferred sources and missing layers

- [PeeringDB AUP](https://www.peeringdb.com/aup): restricts redistribution and commercial applications. No PeeringDB data is included. Approval would be needed before incorporating its bulk directory into this distributable publication.
- [PCH directory](https://www.pch.net/ixp/data): CC BY-NC-SA 3.0; omitted from this commercially oriented publication.
- [TeleGeography FAQ](https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions): broader geocoded submarine data is licensed. No current commercial geometry has been copied.
- Terrestrial fibre, verified landing stations, BGP topology and observed packet paths remain unimplemented. Their absence is stated in the specimen. Logical relationships must not be drawn as measured fibre routes.

Refreshes are manual. A download timestamp is not an operating-status check. Unknown status must remain visible in styling and disclosure. A failed refresh must not overwrite the retained snapshot or advance its date.
