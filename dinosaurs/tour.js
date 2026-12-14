import { MathUtils, Vector3 } from '../vendor/three.module.js';
import { createReel } from './island-reel-scene.js';
import { islandFootprintScale } from './island-continuous-flight.js';
import { reelGroundHeight } from './island-reel-walk.js';
import { landingRideHeight } from './island-reel-landing.js';
import { ellipse, lagoon, riverDistance, riverLevel } from './island-geography.js';
import { animatedModels } from './animated-models.js';
import { habitats } from './island-habitats.js';

const byId=id=>document.getElementById(id);
const view=byId('view'), drawer=byId('drawer'), list=byId('nearby');
const tour=byId('tour'), projector=byId('projector');
const animalTip=byId('animal-tip');
const chapter=byId('chapter'), pause=byId('pause'), pilotButton=byId('pilot');
const navigation=byId('navigation-screen'), mapFrame=byId('navigation-map');
const handles=[...tour.querySelectorAll('.handles button')];
function openPanel(id){
  for(const handle of handles){
    const panel=byId(handle.getAttribute('aria-controls'));
    panel.hidden=panel.id!==id;
    handle.setAttribute('aria-expanded',String(!panel.hidden));
  }
  keys.clear();
  clearHover();
  if(!navigation.hidden){
    if(!mapFrame.hasAttribute('src'))mapFrame.src=mapFrame.dataset.src;
    else sendPosition();
  }
}
const music=byId('tour-music'), musicToggle=byId('music-toggle');
let musicChosen=false;
const models=new Map(animatedModels.map(model=>[model.taxon,model]));
const flying=new Set(['Archaeopteryx','Microraptor']);
const facts=fetch(new URL('./tour-fossils.json',import.meta.url)).then(response=>response.ok?response.json():{}).catch(()=>({}));
const keys=new Set();
const flightKeys=new Set(['w','a','s','d','q','e','arrowleft','arrowright','arrowup','arrowdown']);
const forward=new Vector3(), right=new Vector3(), displacement=new Vector3();
const state={position:new Vector3(),eye:new Vector3(),target:new Vector3(),heading:0,bank:0,ground:false,gateOpen:false,gear:0};
const habitatFor=name=>habitats.find(habitat=>habitat.taxa.includes(name));
let live,reel,piloting=false,stopped=false,tourTime=21,renderTime=21,wildlifeTime=21;
let yaw=0,pitch=.21,zoom=22,updated=0,lastFrame=0,nearbyKey='',drag;
let selected;
let hoverPoint,lastHover=0,hovered;
let renderScale=1, averageFrame=20, scaleCheck=0;

const projectorActive=()=>tour.classList.contains('projector-active');

function resizeView(){
  const box=view.getBoundingClientRect();
  if(!box.width||!box.height)return;
  if(projectorActive()){
    live.resize(1920,1080);
    return;
  }
  const scale=renderScale*Math.min(1,1024/box.width,640/box.height);
  live.resize(Math.max(1,Math.round(box.width*scale)),Math.max(1,Math.round(box.height*scale)));
}

function closeDrawer(){
  selected=undefined;
  drawer.classList.remove('open');
  drawer.inert=true;
  list.value='';
}
function animalKind(name,habitat){
  return habitat?.marine?'Marine reptile':flying.has(name)?'Flying dinosaur':'Dinosaur';
}

function pickAnimal(x,y){
  const rect=live.canvas.getBoundingClientRect();
  return live.pick((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2);
}

function clearHover(){
  animalTip.hidden=true;
  hoverPoint=undefined;
}

function updateHover(now){
  if(!hoverPoint||now-lastHover<200)return;
  lastHover=now;
  const {x,y}=hoverPoint;
  if(drag||document.elementFromPoint(x,y)!==live.canvas){
    clearHover();
    return;
  }
  const name=pickAnimal(x,y);
  animalTip.hidden=!name;
  if(!name)return;
  if(name!==hovered){
    hovered=name;
    const habitat=habitatFor(name);
    byId('tip-name').textContent=name;
    byId('tip-detail').textContent=[animalKind(name,habitat),habitat?.name].filter(Boolean).join(' · ');
  }
  const rect=view.getBoundingClientRect();
  animalTip.style.left=Math.max(6,Math.min(x-rect.left+14,rect.width-animalTip.offsetWidth-6))+'px';
  const below=y-rect.top+16;
  animalTip.style.top=Math.max(6,below+animalTip.offsetHeight>rect.height
    ?y-rect.top-animalTip.offsetHeight-10:below)+'px';
}

function showAnimal(name){
  const model=models.get(name);
  if(!model)return;
  const habitat=habitatFor(name);
  const kind=animalKind(name,habitat);
  clearHover();
  openPanel('science-panel');
  selected=name;
  byId('animal-kind').textContent=kind;
  byId('animal-name').textContent=name;
  byId('animal-habitat').textContent=habitat?.description??'A resident of Saurian Safari.';
  const source=byId('animal-source');
  source.href=model.source;
  source.textContent=model.credit?('Model by '+model.credit+' ↗'):'Model source ↗';
  drawer.inert=false;
  drawer.classList.add('open');
  if([...list.options].some(option=>option.value===name))list.value=name;
  const pairs=[['Habitat',habitat?.name??'South Reserve']];
  const details=byId('animal-facts');
  const fill=()=>details.replaceChildren(...pairs.flatMap(([label,value])=>{
    const term=document.createElement('dt'), description=document.createElement('dd');
    term.textContent=label;description.textContent=value;
    return [term,description];
  }));
  fill();
  facts.then(catalog=>{
    if(selected!==name)return;
    const record=catalog[name];
    if(record){
      pairs.push(['Fossil sites',record.sites.toLocaleString()]);
      if(record.younger!==null&&record.older>record.younger)pairs.push(['Recorded ages',record.older+'–'+record.younger+' million years ago']);
      fill();
    }
  });
}

const arrived=()=>tourTime>=reel.duration;

function setPilot(value){
  if(value&&!piloting){
    const pose=live.pose();
    state.position.copy(pose.position);
    state.eye.copy(pose.eye);
    state.heading=pose.heading;
    displacement.subVectors(pose.eye,pose.position);
    state.gateOpen=arrived();
    state.ground=state.gateOpen;
    state.gear=state.ground?1:0;
    yaw=state.ground?pose.heading-Math.PI/2:Math.atan2(displacement.x,displacement.z);
    pitch=MathUtils.clamp(Math.atan2(displacement.y,Math.hypot(displacement.x,displacement.z)),.04,1.04);
    zoom=MathUtils.clamp(displacement.length(),9,66);
  }
  piloting=value;
  pilotButton.textContent=value?(arrived()?'Return to landing':'Resume guided flight')
    :arrived()?'Drive in':'Take controls';
  pause.hidden=value||arrived();
  byId('touch').hidden=!value;
  byId('mode').textContent=value?(state.ground?'Ground driving':'Manual flight')
    :arrived()?'Landed at the front gate':'Guided flight';
  updated=0;
}
function terrain(x,z){
  return reelGroundHeight(x/islandFootprintScale,z/islandFootprintScale);
}
function drivingSurface(x,z){
  const gate=live.gate;
  const approach=x-gate.x;
  const apron=(1-MathUtils.smoothstep(Math.abs(z-gate.z),8.2,10))*
    MathUtils.smoothstep(approach,-20,-8.8)*(1-MathUtils.smoothstep(approach,37,44));
  return MathUtils.lerp(terrain(x,z),gate.y,apron);
}
function setGround(ground){
  state.ground=ground;
  byId('mode').textContent=ground?'Ground driving':'Manual flight';
}
function control(key,direction){
  if(direction)keys.add(key);else keys.delete(key);
}
function fly(dt){
  const climbing=keys.has('e'), descending=keys.has('q')&&!climbing;
  if(state.ground&&climbing)setGround(false);
  yaw+=((keys.has('arrowleft')?1:0)-(keys.has('arrowright')?1:0))*dt*1.5;
  pitch=MathUtils.clamp(pitch+((keys.has('arrowup')?1:0)-(keys.has('arrowdown')?1:0))*dt,.04,1.12);
  forward.set(-Math.sin(yaw),0,-Math.cos(yaw));
  right.set(Math.cos(yaw),0,-Math.sin(yaw));
  displacement.set(0,0,0);
  displacement.addScaledVector(forward,(keys.has('w')?1:0)-(keys.has('s')?1:0));
  displacement.addScaledVector(right,(keys.has('d')?1:0)-(keys.has('a')?1:0));
  const moving=displacement.lengthSq()>0;
  if(moving){
    displacement.normalize();
    const heading=Math.atan2(-displacement.z,displacement.x);
    const turn=Math.atan2(Math.sin(heading-state.heading),Math.cos(heading-state.heading));
    state.heading+=turn*Math.min(1,dt*5.5);
    state.bank=MathUtils.lerp(state.bank,state.ground?0:-turn*.22,dt*4);
    const distance=dt*(state.ground?8:keys.has('shift')?76:39);
    const nextX=state.position.x+displacement.x*distance;
    const nextZ=state.position.z+displacement.z*distance;
    if(state.ground&&state.position.x>=live.gate.x+4&&nextX<live.gate.x+4&&
      (!state.gateOpen||Math.abs(nextZ-live.gate.z)>3.8)&&Math.abs(nextZ-live.gate.z)<60){
      state.position.z=nextZ;
    }else state.position.addScaledVector(displacement,distance);
  }else state.bank=MathUtils.lerp(state.bank,0,dt*4);
  state.position.y+=(Number(climbing)-Number(descending))*dt*20;
  state.position.x=MathUtils.clamp(state.position.x,-710,710);
  state.position.z=MathUtils.clamp(state.position.z,-710,710);
  const {x,z}=state.position;
  const floor=drivingSurface(x,z);
  const high=Math.max(floor,...[[3,0],[-3,0],[0,3],[0,-3]].map(([dx,dz])=>drivingSurface(x+dx,z+dz)));
  const islandX=x/islandFootprintScale,islandZ=z/islandFootprintScale;
  const wet=floor<.45||
    (floor<lagoon.y+.22&&ellipse(islandX,islandZ,lagoon.x,lagoon.z,lagoon.rx,lagoon.rz)<1.2)||
    (floor<riverLevel(islandZ)+.22&&riverDistance(islandX,islandZ,11)<11);
  const canLand=!wet&&high-floor<.85;
  const touchdown=floor+landingRideHeight;
  if(state.ground&&wet)setGround(false);
  if(!state.ground&&descending&&canLand&&state.position.y<=touchdown)setGround(true);
  if(state.ground){
    state.position.y=touchdown;
    state.bank=0;
    state.gear=1;
  }else{
    const clearance=canLand&&(descending||state.gear>0)?touchdown:Math.max(high+4.3,3);
    state.position.y=MathUtils.clamp(state.position.y,clearance,430);
    state.gear=canLand&&(descending||state.gear>0)?
      1-MathUtils.smoothstep(state.position.y-touchdown,1.9,5.4):0;
  }
  state.eye.copy(state.position).addScaledVector(forward,-zoom*Math.cos(pitch));
  state.eye.y=Math.max(state.eye.y+zoom*Math.sin(pitch),terrain(state.eye.x,state.eye.z)+2);
  state.target.copy(state.position).addScaledVector(forward,4.5);
}
function updateNearby(){
  const names=live.nearby();
  const signature=names.slice().sort().join('|');
  if(signature===nearbyKey)return;
  nearbyKey=signature;
  list.replaceChildren(new Option('Select an animal',''),...names.map(name=>new Option(name,name)));
  if(selected&&names.includes(selected))list.value=selected;
}

function sendPosition(){
  if(navigation.hidden||!mapFrame.contentWindow)return;
  const {position,heading}=live.pose();
  mapFrame.contentWindow.postMessage({
    type:'saurian-position',x:position.x/islandFootprintScale,z:position.z/islandFootprintScale,heading,
  },location.origin);
}

function goTo(time){
  if(!Number.isFinite(time)||time<0||time>=reel.duration)return;
  const wasLanded=arrived();
  const lagoonChapter=reel.chapters.find(item=>item.name==='Kelp Lagoon');
  const destination=time===lagoonChapter?.start?time+3.5:time+.08;
  tourTime=renderTime=wildlifeTime=destination;
  if(wasLanded){stopped=false;pause.textContent='Pause';}
  setPilot(false);
  clearHover();
  closeDrawer();
  refreshResidents();
}

async function refreshResidents(){
  try{
    await reel.prepare(tourTime,piloting?state.position.clone():undefined);
    byId('status').textContent='';
  }catch(error){
    console.error(error);
  }
}
function frame(now){
  const elapsed=now-lastFrame;
  const dt=Math.min(.10,elapsed/1000);
  lastFrame=now;
  wildlifeTime+=Math.min(.25,elapsed/1000);
  if(elapsed>0)averageFrame+=.045*(Math.min(elapsed,150)-averageFrame);
  if(now-scaleCheck>2500){
    scaleCheck=now;
    const next=averageFrame>34?Math.max(.58,renderScale-.12)
      :averageFrame<22?Math.min(1,renderScale+.06):renderScale;
    if(next!==renderScale){
      renderScale=next;
      if(next<=.76)live.setEffects(false);
      else if(next>=.9)live.setEffects(true);
      if(!projectorActive())resizeView();
    }
  }
  if(piloting){
    fly(dt);
    renderTime+=dt;
  }else if(!stopped){
    tourTime=Math.min(tourTime+dt,reel.duration);
    renderTime=tourTime;
    if(arrived()){stopped=true;setPilot(false);openPanel('control-panel');}
  }
  live.draw(renderTime,piloting?state:null,wildlifeTime);
  updateHover(now);
  if(now-updated>500){
    updated=now;
    updateNearby();
    const current=reel.chapters.findLast(item=>tourTime>=item.start);
    if(!piloting&&byId('warp-panel').hidden)chapter.value=String(current.start);
    refreshResidents();
    sendPosition();
  }
  requestAnimationFrame(frame);
}
function bind(){
  const setProjector=active=>{
    tour.classList.toggle('projector-active',active);
    document.body.classList.toggle('projector-active',active);
    projector.setAttribute('aria-pressed',String(active));
    projector.textContent=active?'Exit projector':'Projector (1080p)';
    averageFrame=20;
    scaleCheck=performance.now();
    resizeView();
  };
  projector.onclick=async()=>{
    if(projectorActive()){
      if(document.fullscreenElement===tour)await document.exitFullscreen();
      setProjector(false);
    }else{
      setProjector(true);
      if(document.fullscreenEnabled)await tour.requestFullscreen().catch(()=>{});
    }
  };
  tour.addEventListener('fullscreenchange',()=>{
    if(!document.fullscreenElement)setProjector(false);
  });
  const viewport=live.canvas;
  viewport.tabIndex=0;
  viewport.setAttribute('aria-label','Live park view. Click an animal, or take controls and fly with the keyboard.');
  music.volume=.60;
  const setMusicState=()=>{
    musicToggle.setAttribute('aria-pressed',String(!music.paused));
    musicToggle.textContent=music.paused?'Music':'Mute music';
  };
  music.addEventListener('play',setMusicState);
  music.addEventListener('pause',setMusicState);
  const startMusic=()=>{
    if(musicChosen)return;
    musicChosen=true;
    music.play().catch(()=>{musicChosen=false;});
  };
  musicToggle.onclick=()=>{
    musicChosen=true;
    if(music.paused)music.play().catch(()=>{musicToggle.textContent='Retry music';});
    else music.pause();
  };
  pilotButton.onclick=()=>{startMusic();setPilot(!piloting);openPanel(null);viewport.focus();};
  pause.onclick=()=>{
    stopped=!stopped;
    if(!stopped)startMusic();
    pause.textContent=stopped?'Play':'Pause';
  };
  for(const handle of handles){
    handle.onclick=()=>{
      const id=handle.getAttribute('aria-controls');
      openPanel(byId(id).hidden?id:null);
    };
  }
  byId('warp-go').onclick=()=>{
    goTo(Number(chapter.value));
    openPanel(null);
    viewport.focus();
  };
  byId('navigation-close').onclick=()=>openPanel(null);
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==mapFrame.contentWindow||navigation.hidden)return;
    if(event.data?.type==='saurian-map-ready')sendPosition();
    if(event.data?.type==='saurian-destination'){
      goTo(event.data.time);
      openPanel(null);
    }
  });
  byId('close').onclick=()=>{closeDrawer();viewport.focus();};
  list.onchange=()=>list.value?showAnimal(list.value):closeDrawer();
  window.addEventListener('keydown',event=>{
    const key=event.key.toLowerCase();
    if(key==='escape'){if(handles.some(handle=>handle.getAttribute("aria-expanded")==="true")){openPanel(null);viewport.focus();}else if(projectorActive()&&!document.fullscreenElement)setProjector(false);else if(piloting)setPilot(false);return;}
    if(!navigation.hidden)return;
    if(event.target.matches?.('input,select,button,textarea')||event.metaKey||event.ctrlKey||event.altKey)return;
    if(flightKeys.has(key)||key==='shift'){
      if(!piloting&&key!=='shift')setPilot(true);
      if(piloting){event.preventDefault();control(key,true);}
    }
  });
  window.addEventListener('keyup',event=>control(event.key.toLowerCase(),false));
  window.addEventListener('blur',()=>keys.clear());
  for(const button of byId('touch').querySelectorAll('[data-key]')){
    button.onpointerdown=event=>{
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      control(button.dataset.key,true);
    };
    button.onlostpointercapture=()=>control(button.dataset.key,false);
    button.onpointerup=()=>control(button.dataset.key,false);
  }
  viewport.onpointerdown=event=>{
    if(event.button!==0)return;
    clearHover();
    viewport.focus({preventScroll:true});
    viewport.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,dx:0,dy:0,moved:false};
  };
  viewport.onpointermove=event=>{
    if(!drag){
      if(event.pointerType==='mouse')hoverPoint={x:event.clientX,y:event.clientY};
      return;
    }
    if(drag.id!==event.pointerId)return;
    const x=event.clientX-drag.x,y=event.clientY-drag.y;
    if(!drag.moved&&Math.hypot(x,y)<5)return;
    if(!piloting)setPilot(true);
    drag.moved=true;
    yaw-=(x-drag.dx)*.008;
    pitch=MathUtils.clamp(pitch+(y-drag.dy)*.006,.04,1.12);
    drag.dx=x;drag.dy=y;
  };
  viewport.onpointerup=event=>{
    if(drag?.id!==event.pointerId)return;
    if(!drag.moved){
      const hit=pickAnimal(event.clientX,event.clientY);
      if(hit)showAnimal(hit);
    }
    drag=undefined;
  };
  viewport.onpointerleave=clearHover;
  viewport.onpointercancel=()=>{drag=undefined;clearHover();};
  viewport.addEventListener('wheel',event=>{
    event.preventDefault();
    if(!piloting)setPilot(true);
    zoom=MathUtils.clamp(zoom+event.deltaY*.026,9,66);
  },{passive:false});
}
try{
  reel=await createReel(960,540,{continuous:true,interactive:true});
  live=reel.live;
  view.append(live.canvas);
  resizeView();
  new ResizeObserver(resizeView).observe(view);
  const requested=Number(new URLSearchParams(location.search).get('start'));
  if(requested>0&&requested<reel.duration)tourTime=renderTime=wildlifeTime=requested;
  chapter.replaceChildren(...reel.chapters.map(item=>new Option(item.name,item.start)));
  refreshResidents();
  chapter.value=String(reel.chapters.findLast(item=>tourTime>=item.start).start);
  live.draw(tourTime);
  updateNearby();
  bind();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){stopped=true;pause.textContent='Play';}
  byId('loading').hidden=true;
  byId('controls').hidden=false;

  lastFrame=performance.now();
  scaleCheck=lastFrame;
  requestAnimationFrame(frame);
}catch(error){
  const text=/webgl|context/i.test(error?.message??'')
    ?'This browser could not start WebGL. Try a browser with graphics acceleration enabled, or '
    :'The 3D tour could not start. Reload the page to retry, or ';
  const reelLink=document.querySelector('header nav a:last-child').cloneNode();
  byId('status').replaceChildren(text,reelLink,'.');
  console.error(error);
}
