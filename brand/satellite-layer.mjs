import { gateways } from './data/gateways.mjs';
import { project } from './globe-geometry.mjs';
import { orbitData } from './data/orbits.mjs';
export { orbitData };
// Published gateway coordinates; operating status and routing are not known.
export const stations=gateways.map(g=>{
  const lat=g.latitude*Math.PI/180,lon=g.longitude*Math.PI/180;
  return {id:g.id,operator:g.operator,x:Math.cos(lat)*Math.sin(lon),y:Math.sin(lat),z:Math.cos(lat)*Math.cos(lon)};
});
export function orbitalPositions(seconds=0) {
  const t=Math.max(0,Math.min(seconds,orbitData.duration))/orbitData.step;
  const i=Math.min(Math.floor(t),orbitData.tracks[0].samples.length-2), f=t-i;
  return orbitData.tracks.map(track=>{
    const a=track.samples[i],b=track.samples[i+1];
    return {operator:track.operator,x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,z:a[2]+(b[2]-a[2])*f};
  });
}
export function compatible(ground,sat) { return Boolean(ground.operator)&&ground.operator===sat.operator; }
export function visible(p) { return p.z>=0||p.x*p.x+p.y*p.y>1; }
export function elevation(ground,sat) {
  const dx=sat.x-ground.x,dy=sat.y-ground.y,dz=sat.z-ground.z;
  return Math.asin((dx*ground.x+dy*ground.y+dz*ground.z)/Math.hypot(dx,dy,dz));
}
// Spherical visibility cap for a minimum elevation; no beam/service assumptions.
export function footprintBoundary(sat,minElevation=25*Math.PI/180) {
  const r=Math.hypot(sat.x,sat.y,sat.z);
  const n={x:sat.x/r,y:sat.y/r,z:sat.z/r};
  const alpha=Math.acos(Math.cos(minElevation)/r)-minElevation;
  const reference=Math.abs(n.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0};
  const cross=(a,b)=>({x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x});
  const u=cross(n,reference), length=Math.hypot(u.x,u.y,u.z);
  for(const key of ['x','y','z'])u[key]/=length;
  const v=cross(n,u);
  return Array.from({length:97},(_,i)=>{
    const a=2*Math.PI*i/96;
    return Object.fromEntries(['x','y','z'].map(key=>[key,n[key]*Math.cos(alpha)+(u[key]*Math.cos(a)+v[key]*Math.sin(a))*Math.sin(alpha)]));
  });
}
export function satelliteLayer(size,rotation,seconds=0,previousFocus=-1) {
  const radius=size*.37, dots=[], links=[];
  const screen=p=>({x:size/2+p.x*radius,y:size/2-p.y*radius});
  const satellites=orbitalPositions(seconds);
  // Keep a pass in focus until it approaches the limb; prefer a nearby station.
  let focus=previousFocus;
  const bestElevation=sat=>Math.max(-Math.PI/2,...stations.filter(g=>compatible(g,sat)).map(g=>elevation(g,sat)));
  if(!satellites[focus]||project(satellites[focus],rotation).z<.35||bestElevation(satellites[focus])<25*Math.PI/180) {
    focus=satellites.map((sat,i)=>({i,z:project(sat,rotation).z,score:Math.max(-Math.PI/2,...stations.filter(g=>compatible(g,sat)).map(g=>elevation(g,sat)))}))
      .filter(p=>p.z>.5).sort((a,b)=>b.score-a.score)[0]?.i ?? -1;
  }
  const focused=satellites[focus];
  let footprint=[];
  if(focused) {
    footprint=footprintBoundary(focused).map(p=>project(p,rotation)).map(screen);
    const candidates=stations.filter(ground=>compatible(ground,focused)).map(ground=>({ground,angle:elevation(ground,focused)}))
      .filter(({ground,angle})=>angle>=25*Math.PI/180&&project(ground,rotation).z>=0)
      .sort((a,b)=>b.angle-a.angle);
    for(const [i,{ground,angle}] of candidates.entries())links.push({from:screen(project(ground,rotation)),to:screen(project(focused,rotation)),selected:i===0,stationId:ground.id,operator:focused.operator,elevation:angle});
  }
  for(const ground of stations) {
    const p=project(ground,rotation);if(p.z<0)continue;
    dots.push({...screen(p),radius:Math.max(1.7,size/240),color:'#e9c879',kind:'station'});
  }
  satellites.forEach((sat,i)=>{
    const p=project(sat,rotation);if(!visible(p))return;
    dots.push({...screen(p),radius:Math.max(i===focus?2:1.15,size/(i===focus?240:340)),color:i===focus?'#e9c879':({starlink:'#fafbfc',oneweb:'#93d5d1',kuiper:'#b3a9ed'}[sat.operator]),kind:'satellite'});
  });
  // Outline other footprints without filling overlaps; break paths at the limb.
  const coverageRings=satellites.flatMap((sat,i)=>(i===focus||i%4!==0)?[]:[
    footprintBoundary(sat).map(point=>{
      const p=project(point,rotation);
      return p.z>=0?screen(p):null;
    })
  ]).filter(ring=>ring.some(Boolean));
  return {dots,links,footprint,focus,coverageRings};
}
