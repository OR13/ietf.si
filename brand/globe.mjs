import { globePoints, coastlines, project } from './globe-geometry.mjs';
import { physicalLayers, facilityPoints } from './connectivity.mjs';
import { satelliteLayer, orbitData } from './satellite-layer.mjs';
const holder=document.querySelector('[data-globe]');
const canvas=holder?.querySelector('canvas');
const context=canvas?.getContext('2d', {alpha:true});
if(holder && context) {
  const button=document.querySelector('[data-globe-toggle]');
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const points=globePoints();
  const enabled={cables:true,charted:true,facilities:true};
  let replaySeconds=0, focus=-1;
  let size=0,rotation=1.6,last=0,frame=0,inView=true,paused=media.matches;
  const shouldAnimate=()=>!paused&&!document.hidden&&inView;
  function draw() {
    context.clearRect(0,0,size,size);
    const radius=size*.37;
    // Opaque Earth: far-side land must not bleed through the front hemisphere.
    for(const point of points) {
      const p=project(point,rotation); if(p.z<0)continue;
      const alpha=point.land ? .35+.6*p.z : .06+.07*p.z;
      context.fillStyle=`rgba(184,204,255,${alpha})`;
      context.beginPath();
      context.arc(size/2+p.x*radius,size/2-p.y*radius,(point.land?.7+.25*p.z:.4)*size/680,0,Math.PI*2);
      context.fill();
    }
    context.strokeStyle='rgba(184,204,255,.32)';
    context.lineWidth=.55;
    context.beginPath();
    for(const ring of coastlines) {
      let pen=false;
      for(const point of ring) {
        const p=project(point,rotation);
        if(p.z<0){pen=false;continue;}
        const x=size/2+p.x*radius,y=size/2-p.y*radius;
        if(pen)context.lineTo(x,y);else context.moveTo(x,y);
        pen=true;
      }
    }
    context.stroke();
    for(const physical of physicalLayers) {
    if(!enabled[physical.id])continue;
    context.strokeStyle=physical.color;
    context.globalAlpha=physical.opacity;
    context.setLineDash(physical.dash);
    context.lineWidth=Math.max(.7,size/680);
    for(const route of physical.routes) {
      context.beginPath();
      let visible=false;
      for(const point of route) {
        const p=project(point,rotation);
        if(p.z<0){visible=false;continue;}
        const x=size/2+p.x*radius, y=size/2-p.y*radius;
        if(visible)context.lineTo(x,y);else context.moveTo(x,y);
        visible=true;
      }
      context.stroke();
    }
    }
    context.globalAlpha=1;context.setLineDash([]);
    if(enabled.facilities)for(const point of facilityPoints) {
      const p=project(point,rotation);if(p.z<0)continue;
      context.fillStyle='#fafbfc';context.beginPath();
      context.arc(size/2+p.x*radius,size/2-p.y*radius,1.8,0,Math.PI*2);context.fill();
    }
    const layer=satelliteLayer(size,rotation,replaySeconds,focus);
    focus=layer.focus;
    context.strokeStyle='rgba(143,180,255,.26)';context.lineWidth=.65;
    context.beginPath();
    for(const ring of layer.coverageRings) {
      let pen=false;
      for(const point of ring) {
        if(!point){pen=false;continue;}
        if(pen)context.lineTo(point.x,point.y);else context.moveTo(point.x,point.y);
        pen=true;
      }
    }
    context.stroke();
    if(layer.footprint.length) {
      context.beginPath();
      layer.footprint.forEach((p,i)=>i?context.lineTo(p.x,p.y):context.moveTo(p.x,p.y));
      context.closePath();context.fillStyle='rgba(233,200,121,.09)';context.fill();
      context.strokeStyle='rgba(233,200,121,.65)';context.lineWidth=.85;context.stroke();
    }
    context.setLineDash([1,3]);
    for(const {from,to,selected} of layer.links) {
      context.strokeStyle=selected?'rgba(233,200,121,.9)':'rgba(233,200,121,.24)';
      context.lineWidth=selected?1.1:.65;
      context.beginPath();context.moveTo(from.x,from.y);context.lineTo(to.x,to.y);context.stroke();
      if(!selected)continue;
      const progress=(replaySeconds/90)%1;
      context.fillStyle='#fafbfc';context.beginPath();
      context.arc(from.x+(to.x-from.x)*progress,from.y+(to.y-from.y)*progress,1.8,0,Math.PI*2);context.fill();
    }
    context.setLineDash([]);
    for(const dot of layer.dots) {
      context.fillStyle=dot.color;context.beginPath();
      context.arc(dot.x,dot.y,dot.radius,0,Math.PI*2);context.fill();
    }
  }
  function tick(time) {
    frame=0;
    if(!shouldAnimate()){last=0;return;}
    if(!last)last=time;
    const elapsed=time-last;
    if(elapsed>=1000/30) {
      rotation+=Math.min(elapsed,100)*.00007;
      replaySeconds=(replaySeconds+Math.min(elapsed,100)*.06)%orbitData.duration;
      last=time;draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    button.textContent=paused?'Play animation':'Pause animation';
    if(shouldAnimate()&&!frame){last=0;frame=requestAnimationFrame(tick);}
    else if(!shouldAnimate()&&frame){cancelAnimationFrame(frame);frame=0;last=0;}
  }
  function resize() {
    size=canvas.getBoundingClientRect().width;
    if(!size)return;
    const scale=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(size*scale);canvas.height=Math.round(size*scale);
    context.setTransform(scale,0,0,scale,0,0);
    draw();holder.classList.add('globe-ready');
  }
  const layerControls=document.querySelector('[data-globe-layers]');
  if(layerControls)layerControls.hidden=false;
  for(const input of document.querySelectorAll('[data-globe-layer]'))input.addEventListener('change',()=>{
    enabled[input.dataset.globeLayer]=input.checked;draw();
  });
  button.hidden=false;
  button.addEventListener('click',()=>{paused=!paused;sync();});
  media.addEventListener('change',()=>{paused=media.matches;draw();sync();});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window) new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{threshold:.05}).observe(holder);
  new ResizeObserver(resize).observe(canvas);
  resize();sync();
}
