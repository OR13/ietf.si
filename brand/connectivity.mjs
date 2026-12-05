import {chartedCables,facilities} from './data/connectivity/network.mjs';
import {surfaceRoute,backboneRoutes} from './backbone.mjs';
export const physicalLayers=[
  {id:'cables',routes:backboneRoutes,color:'#8fb4ff',opacity:.65,dash:[]},
  {id:'charted',routes:chartedCables.flatMap(c=>c.parts.map(surfaceRoute)),color:'#8fb4ff',opacity:.4,dash:[2,2]}
];
export const facilityPoints=facilities.map(f=>({...f,...surfaceRoute([[f.lon,f.lat]])[0]}));
