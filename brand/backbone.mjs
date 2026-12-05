import { cables } from './data/cables/routes.mjs';
const vector=([lon,lat])=>{
  const a=lon*Math.PI/180,b=lat*Math.PI/180;
  return {x:Math.cos(b)*Math.sin(a),y:Math.sin(b),z:Math.cos(b)*Math.cos(a)};
};
// Preserve source vertices. Interpolate adjacent vertices on the surface,
// including across the date line; never invent joins between separate parts.
export function surfaceRoute(coordinates) {
  const points=[];
  for(let i=0;i<coordinates.length;i++) {
    const a=vector(coordinates[i]);
    if(i) {
      const b=vector(coordinates[i-1]);
      const angle=Math.acos(Math.max(-1,Math.min(1,a.x*b.x+a.y*b.y+a.z*b.z)));
      const steps=Math.ceil(angle/(Math.PI/360));
      for(let j=1;j<steps;j++) {
        const t=j/steps,u=Math.sin((1-t)*angle)/Math.sin(angle),v=Math.sin(t*angle)/Math.sin(angle);
        points.push({x:u*b.x+v*a.x,y:u*b.y+v*a.y,z:u*b.z+v*a.z});
      }
    }
    points.push(a);
  }
  return points;
}
// Endpoints are not assumed to be landing stations.
export const backboneRoutes=cables.flatMap(cable=>cable.parts.map(surfaceRoute));
