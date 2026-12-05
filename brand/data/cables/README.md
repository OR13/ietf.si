# Submarine telecommunications geometry

Downloaded 2026-12-04 from the [EMODnet Portal](https://emodnet.ec.europa.eu/en/), data originator Cogea Srl. [Dataset catalogue](https://emodnet.ec.europa.eu/geonetwork/srv/api/records/39ebe289-410b-4a5d-88a4-51bfcde538de), revision 2026-11-02. Providers: © Shom; Germany's Federal Maritime and Hydrographic Agency (BSH); Centro Informático Científico de Andalucía (CICA); University of Malta / International Ocean Institute–Malta Operational Centre.

## Rights

EMODnet's aggregate is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The retained Shom layer has the upstream [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) terms, as stated in [Shom metadata](https://services.data.shom.fr/geonetwork/Service/api/records/BDML_CABLES_PACK.xml). Preserve both provider and EMODnet attribution. The adapted combined `routes.mjs` and globe illustrations incorporating it (including `brand/assets/globe-static.svg`) are distributed under CC BY-SA 4.0. This does not change the licence of unrelated project code or content. No provider endorsement is implied.

## Selection and changes

Run `node brand/prepare-cables.mjs`, then `node brand/render-globe.mjs` from the repository root. The extraction is offline and deterministic. Raw WFS responses, response timestamps, request URLs, SHA-256 hashes, received counts, and selected counts are retained here. Retained raw responses include excluded records for audit; only `routes.mjs` is rendered.

- Shom: category 4 (telephone/telecommunications), empty status only. Its [product specification, page 5](https://services.data.shom.fr/static/specifications/spec_conduites_et_cables_sous-marins_2019.pdf) defines empty status as in function and 4 as unused/disused. Unknown cable category and disused cables are excluded.
- BSH: `FiberOpticDataCable` and `inUse` only. Planned, unknown, and out-of-use records are excluded.
- CICA: `CABLES DE TELEFONO OPERATIVOS` only; abandoned records excluded.
- Malta: six named telecommunications records; operating status is unspecified.
- Orange/SIGCables and UK offshore infrastructure layers are omitted because their status/type evidence was insufficient for this illustration. No withdrawn Dutch dataset is restored.

Source coordinates are preserved without smoothing, moving endpoints, snapping to cities, or drawing connections across gaps. Multipart features stay separate. The renderer interpolates adjacent vertices in steps of at most 0.5 degrees on a unit sphere, clips the far hemisphere, and removes the former fictional city markers. There are no independently verified landing-site markers.

## Limits

These are published telecommunications routes, not proof of fibre type, current Internet traffic, or present operational status. Source coverage is regional, includes French overseas waters, and may end at jurisdiction boundaries. Features/parts are not counts of unique cable systems. Overlapping providers can represent the same infrastructure. Catalogue revision and retrieval dates do not establish when each cable was surveyed or last updated. Shom explicitly notes variable positional accuracy, including approximate locations. No seabed depth, engineering survey precision, global completeness, or navigation suitability is claimed. Blank areas mean absent data, not absent cables.
