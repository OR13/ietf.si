import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { json2satrec, propagate, gstime } from 'satellite.js';
import { globePoints, project } from '../brand/globe-geometry.mjs';
import { orbitalPositions, orbitData, visible, elevation, footprintBoundary, satelliteLayer, compatible, stations } from '../brand/satellite-layer.mjs';

test('Earth geographic axes, small islands, and open ocean remain distinct',()=>{
  const points=globePoints();
  const nearest=(lon,lat)=>{
    const a=lon*Math.PI/180,b=lat*Math.PI/180;
    const p={x:Math.cos(b)*Math.sin(a),y:Math.sin(b),z:Math.cos(b)*Math.cos(a)};
    return points.reduce((best,q)=>Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z)<Math.hypot(best.x-p.x,best.y-p.y,best.z-p.z)?q:best);
  };
  assert.equal(nearest(137,36).land,true); // Japan
  assert.equal(nearest(172,-43).land,true); // New Zealand
  assert.equal(nearest(20,-80).land,true); // Antarctica
  assert.equal(nearest(-140,0).land,false); // open Pacific
  for(const p of points)assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-1)<.00002);
  assert.ok(project({x:0,y:0,z:1},Math.PI/2,0).x>.9999);
});

test('Earth occludes rear satellites and ground elevation rejects below-horizon links',()=>{
  assert.equal(visible({x:0,y:0,z:-1.08}),false);
  assert.equal(visible({x:1.08,y:0,z:-.1}),true);
  assert.equal(visible({x:0,y:0,z:1.08}),true);
  const ground={x:0,y:0,z:1};
  assert.ok(Math.abs(elevation(ground,{x:0,y:0,z:1.08})-Math.PI/2)<1e-10);
  assert.ok(elevation(ground,{x:1.08,y:0,z:0})<0);
});

test('replay coordinate mapping and interpolation stay within 2 km of direct SGP4',async()=>{
  const elements=JSON.parse(await readFile(new URL('../brand/data/satellites.json',import.meta.url)));
  for(const seconds of [0,15,2715,5400]) {
    const date=new Date(Date.parse(orbitData.start)+seconds*1000),theta=gstime(date),positions=orbitalPositions(seconds);
    for(let i=0;i<elements.length;i++) {
      const p=propagate(json2satrec(elements[i]),date).position;
      // Independently apply ECI -> ECF rotation and the globe's axis convention.
      const expected={x:-p.x*Math.sin(theta)+p.y*Math.cos(theta),y:p.z,z:p.x*Math.cos(theta)+p.y*Math.sin(theta)};
      const actual=positions[i];
      assert.ok(Math.hypot(actual.x*6378.137-expected.x,actual.y*6378.137-expected.y,actual.z*6378.137-expected.z)<2);
      assert.ok(Math.hypot(actual.x,actual.y,actual.z)>1.04);
      assert.ok(Math.hypot(actual.x,actual.y,actual.z)<1.25);
    }
  }
});

test('coverage boundary lies on Earth at the configured 25-degree elevation',()=>{
  for(const sat of orbitalPositions(1200).slice(0,8)) {
    for(const ground of footprintBoundary(sat)) {
      assert.ok(Math.abs(Math.hypot(ground.x,ground.y,ground.z)-1)<1e-10);
      assert.ok(Math.abs(elevation(ground,sat)-25*Math.PI/180)<1e-10);
    }
  }
  let focus=-1;
  for(let seconds=0;seconds<5400;seconds+=60) {
    const layer=satelliteLayer(680,-.25+seconds/60*.07,seconds,focus);
    focus=layer.focus;
    assert.ok(layer.links.filter(link=>link.selected).length<=1);
    for(const link of layer.links)assert.ok(link.elevation>=25*Math.PI/180);
    assert.ok(layer.footprint.length>0);
    for(const point of layer.footprint)assert.ok(Number.isFinite(point.x)&&Number.isFinite(point.y));
  }
});

test('gateway sample supports multiple candidate links with one selected route',()=>{
  let multiple=false;
  for(let seconds=0;seconds<5400;seconds+=30) {
    const layer=satelliteLayer(680,1.6,seconds);
    if(layer.links.length>1) {
      multiple=true;
      assert.equal(layer.links.filter(link=>link.selected).length,1);
      assert.equal(new Set(layer.links.map(link=>link.stationId)).size,layer.links.length);
      assert.ok(layer.links[0].elevation>=Math.max(...layer.links.map(link=>link.elevation)));
    }
  }
  assert.ok(multiple,'At least one sampled pass should expose multiple candidate gateways');
});

test('expanded constellation sample never connects different operators',()=>{
  assert.equal(orbitData.tracks.length,280);
  assert.deepEqual(new Set(orbitData.tracks.map(t=>t.operator)),new Set(['starlink','oneweb','kuiper']));
  for(const a of ['starlink','oneweb','kuiper'])for(const b of ['starlink','oneweb','kuiper']) {
    assert.equal(compatible({operator:a},{operator:b}),a===b);
  }
  assert.equal(compatible({},{operator:'starlink'}),false);
  for(let seconds=0;seconds<5400;seconds+=300)for(const rotation of [0,1.6,-2.3]) {
    const layer=satelliteLayer(680,rotation,seconds);
    for(const link of layer.links) {
      assert.equal(stations.find(g=>g.id===link.stationId).operator,orbitData.tracks[layer.focus].operator);
    }
  }
});

test('cable projection preserves source vertices and crosses the date line locally',async()=>{
  const { surfaceRoute,backboneRoutes }=await import('../brand/backbone.mjs');
  const { cables }=await import('../brand/data/cables/routes.mjs');
  assert.equal(backboneRoutes.length,cables.reduce((n,c)=>n+c.parts.length,0));
  for(const route of backboneRoutes)for(const p of route)assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-1)<1e-9);
  const crossing=surfaceRoute([[179,0],[-179,0]]);
  assert.ok(crossing.every(p=>p.z<-.999));
  for(let i=1;i<crossing.length;i++)assert.ok(Math.hypot(crossing[i].x-crossing[i-1].x,crossing[i].z-crossing[i-1].z)<=.009);
  const bent=surfaceRoute([[0,0],[1,1],[2,0]]);
  assert.ok(bent.some(p=>Math.abs(p.y-Math.sin(Math.PI/180))<1e-12));
});

test('retained cable extraction excludes disused records and matches source coordinates',async()=>{
  const { cables }=await import('../brand/data/cables/routes.mjs');
  const provenance=JSON.parse(await readFile(new URL('../brand/data/cables/provenance.json',import.meta.url)));
  const { createHash }=await import('node:crypto');
  for(const source of provenance.sources) {
    const raw=await readFile(new URL(`../brand/data/cables/${source.layer}.geojson`,import.meta.url));
    assert.equal(createHash('sha256').update(raw).digest('hex'),source.sha256);
    const features=JSON.parse(raw).features;
    const selected=cables.filter(c=>c.layer===source.layer);
    assert.equal(selected.length,source.selected);
    for(const cable of selected) {
      const original=features.find(f=>f.id===cable.id);
      assert.ok(original);
      assert.deepEqual(cable.parts,original.geometry.coordinates);
      const p=original.properties;
      if(source.layer==='shomcables'){assert.equal(p.catcbl,4);assert.ok(!p.status);}
      if(source.layer==='bshcontiscables'){assert.equal(p.status,'inUse');assert.equal(p.featurespe,'FiberOpticDataCable');}
      if(source.layer==='cicacables')assert.equal(p.name,'CABLES DE TELEFONO OPERATIVOS');
      if(source.layer==='maltacables')assert.equal(cable.status,'unspecified');
    }
  }
});

test('additional infrastructure preserves chart geometry and never invents facility links',async()=>{
  const {chartedCables,facilities}=await import('../brand/data/connectivity/network.mjs');
  const {physicalLayers,facilityPoints}=await import('../brand/connectivity.mjs');
  const raw=JSON.parse(await readFile(new URL('../brand/data/connectivity/noaa-telephone.json',import.meta.url)));
  assert.ok(!raw.exceededTransferLimit);
  assert.equal(raw.spatialReference.wkid,4326);
  for(const cable of chartedCables) {
    const f=raw.features.find(f=>`noaa-${f.attributes.OBJECTID}`===cable.id);
    assert.equal(f.attributes.CATCBL,'telephone');
    assert.deepEqual(cable.parts,f.geometry.paths);
    assert.equal(cable.status,'unspecified');
    assert.equal(cable.sourceDate,f.attributes.SORDAT);
  }
  const charted=physicalLayers.find(l=>l.id==='charted');
  assert.ok(charted.dash.length>0);
  assert.equal(charted.routes.length,chartedCables.reduce((n,c)=>n+c.parts.length,0));
  for(const p of facilityPoints) {
    assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-1)<1e-10);
    assert.match(p.roleSource,/^https:\/\/(www\.)?(databank|digitalrealty|coresite)\.com\//);
    assert.match(p.coordinateSource,/^https:\/\/www.wikidata.org\/wiki\/Q/);
  }
  assert.equal(facilityPoints.length,facilities.length);
  const provenance=JSON.parse(await readFile(new URL('../brand/data/connectivity/provenance.json',import.meta.url)));
  const {createHash}=await import('node:crypto');
  for(const source of provenance.sources) {
    const bytes=await readFile(new URL(`../brand/data/connectivity/${source.file}`,import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),source.sha256);
  }
});
