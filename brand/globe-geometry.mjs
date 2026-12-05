import { particles, coasts } from './data/earth.mjs';
export function globePoints() {
  return particles.map(([x,y,z,land])=>({x,y,z,land:!!land}));
}
export const coastlines=coasts.map(ring=>ring.map(([x,y,z])=>({x,y,z})));
export function project(p,rotation,tilt=0.12) {
  const x=p.x*Math.cos(rotation)+p.z*Math.sin(rotation);
  const z=-p.x*Math.sin(rotation)+p.z*Math.cos(rotation);
  return {x,y:p.y*Math.cos(tilt)-z*Math.sin(tilt),z:p.y*Math.sin(tilt)+z*Math.cos(tilt)};
}
