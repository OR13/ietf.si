// Regenerate the no-JavaScript illustration: node brand/render-globe.mjs
import { writeFile } from 'node:fs/promises';
import { globePoints, coastlines, project } from './globe-geometry.mjs';
import { physicalLayers, facilityPoints } from './connectivity.mjs';
import { satelliteLayer } from './satellite-layer.mjs';
const size=680, radius=size*.37, rotation=1.6;
const xy=p=>[size/2+p.x*radius,size/2-p.y*radius].map(n=>n.toFixed(2));
const shapes=[];
for(const point of globePoints()) {
  const p=project(point,rotation); if(p.z<0)continue;
  const [x,y]=xy(p), alpha=point.land?.35+.6*p.z:.06+.07*p.z;
  shapes.push(`<circle cx="${x}" cy="${y}" r="${(point.land?.7+.25*p.z:.4).toFixed(2)}" opacity="${alpha.toFixed(3)}"/>`);
}
for(const ring of coastlines) {
  let pen=false,d='';
  for(const point of ring) {
    const p=project(point,rotation);if(p.z<0){pen=false;continue;}
    d+=`${pen?'L':'M'}${xy(p).join(',')}`;pen=true;
  }
  shapes.push(`<path d="${d}" fill="none" stroke="#b8ccff" stroke-opacity=".32" stroke-width=".55"/>`);
}
for(const physical of physicalLayers)for(const route of physical.routes) {
  let visible=false, path='';
  for(const point of route) {
    const p=project(point,rotation);
    if(p.z<0){visible=false;continue;}
    path+=`${visible?'L':'M'}${xy(p).join(',')}`;visible=true;
  }
  shapes.push(`<path d="${path}" fill="none" stroke="${physical.color}" stroke-opacity="${physical.opacity}" stroke-dasharray="${physical.dash.join(' ')}"/>`);
}
for(const point of facilityPoints) {
  const p=project(point,rotation);if(p.z<0)continue;
  const [x,y]=xy(p);shapes.push(`<circle cx="${x}" cy="${y}" r="1.8" fill="#fafbfc"/>`);
}
const layer=satelliteLayer(size,rotation);
for(const ring of layer.coverageRings) {
  let pen=false,d='';
  for(const point of ring) {
    if(!point){pen=false;continue;}
    d+=`${pen?'L':'M'}${point.x},${point.y}`;pen=true;
  }
  shapes.push(`<path d="${d}" fill="none" stroke="#8fb4ff" stroke-opacity=".26" stroke-width=".65"/>`);
}
if(layer.footprint.length)shapes.push(`<path d="${layer.footprint.map((p,i)=>`${i?'L':'M'}${p.x},${p.y}`).join('')}Z" fill="#e9c879" fill-opacity=".09" stroke="#e9c879" stroke-opacity=".65" stroke-width=".85"/>`);
for(const {from,to,selected} of layer.links)shapes.push(`<path d="M${from.x},${from.y}L${to.x},${to.y}" fill="none" stroke="#e9c879" stroke-opacity="${selected?.9:.24}" stroke-width="${selected?1.1:.65}" stroke-dasharray="1 3"/>`);
for(const dot of layer.dots)shapes.push(`<circle cx="${dot.x}" cy="${dot.y}" r="${dot.radius}" fill="${dot.color}"/>`);
await writeFile(new URL('./assets/globe-static.svg',import.meta.url),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 680" fill="#b8ccff"><desc>Adapted submarine cable geometry: EMODnet / Cogea Srl; © Shom, BSH, CICA, University of Malta / IOI-MOC. Globe illustration CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/ . Regional published routes, approximate positions; not for navigation. Additional charted cables: NOAA ENC Direct to GIS. Facility coordinates: Wikidata CC0, roles checked with operators. Not an official NOAA chart. Provenance: ../data/cables/README.md and ../data/connectivity/README.md</desc>${shapes.join('')}</svg>\n`);
