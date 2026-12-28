const T=THREE,K=homeKit(T),$=s=>document.querySelector(s);
const data={1:['图文作品集'],5:['书桌电脑'],7:['复古电视机'],9:['荣誉相册']};
const canvas=$('#scene'),dialog=$('dialog'),stage=$('#stage'),tabs=[...document.querySelectorAll('nav button')];
const items=[],surfaces=[],ray=new T.Raycaster(),pt=new T.Vector2(),V=(...v)=>new T.Vector3(...v);
let renderer,scene,cam,room,solo,mode='inside',idx=6,yaw=0,pitch=.4,zoom=1,drag=null,hover=0,raf=0;
function dialogFor(t){
 hide();if(!record.paused)disc(false);
 const p=projects.find(i=>i.t===t);$('.bar b').textContent=p.name;
 dialog.setAttribute('aria-label',p.name);openCollection(t,$('article'));
 dialog.showModal();if(inRoom())exploration.visit(t);dialog.scrollTop=0;$('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>{if(!dialog.open){if([1,9].includes(grip?.id))letGo();$('article').replaceChildren();refresh()}};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
projects.forEach(p=>{
 const t=p.t,a=document.createElement('section');
 const img='<img alt="" src="'+studyThumbnails[t]+'">';
 a.innerHTML='<button class="open">'+img+'<b>'+p.name+'</b></button><footer><span>'+p.kind+'</span></footer>';
 a.querySelector('.open').onclick=()=>dialogFor(t);
 $('#grid').append(a);
});
const shadowMap=document.createElement('canvas');shadowMap.width=shadowMap.height=128;
const ctx=shadowMap.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);
gradient.addColorStop(0,'rgba(64,32,9,.7)');gradient.addColorStop(.56,'rgba(70,32,10,.34)');gradient.addColorStop(1,'rgba(88,39,12,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowMap),transparent:true,depthWrite:false,opacity:.57});
function shadow(p,x,y,z,w,d){
 const g=K.mesh(p,new T.PlaneGeometry(w,d),mat,x,y+.008,z);g.rotation.x=-1.5708;return g
}
function init(){
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 scene=new T.Scene();cam=ortho;
 scene.add(new T.HemisphereLight(0xffefd9,0xf6c792,1.46));
 const key=new T.DirectionalLight(0xffedd3,2.25);key.position.set(-13,6.656,-2.379);scene.add(key);
 const fill=new T.DirectionalLight(0xffecd9,1.19);fill.position.set(3,5,9);scene.add(fill);
 const rim=new T.DirectionalLight(0xffd9a9,.54);rim.position.set(4,6,-5);scene.add(rim);
 key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-11,right:11,top:12,bottom:-10,near:.1,far:38});key.shadow.normalBias=.013;key.shadow.radius=3.2;key.shadow.bias=-.00012;
 const objects=K.group(scene);
 room=study(T,K,scene,(t,x,y,z,w,a,{root,size,actions})=>{
  const s=w/size.x;
  objects.add(root);root.scale.setScalar(s);root.position.set(x,y,z);root.rotation.y=a;
  root.traverse(o=>{if(o.isMesh){o.userData.t=t;}});
  const im={root,size,actions,s,y,t};items.push(im);
  im.foot=shadow(objects,x,y,z,w*1.26,s*size.z*1.2)
 },refresh,key);
 room.add(objects);
 notesBoard.init(room.userData.papers,refresh);
 const floor=shadow(scene,0,-.435,1.15,23,22);room.add(floor);
 renderer.shadowMap.autoUpdate=false;
 scene.traverse(n=>{if(n.isMesh)surfaces.push(n)});outline=makeOutline();
 
 go(({'#room':'room','#inside':'inside','#shelf':'shelf'})[location.hash]||'inside');
}
const tip=$('#hoverCard'),perspective=new T.PerspectiveCamera(65,1,.037,85),ortho=new T.OrthographicCamera(-8,8,4,-4,.1,150);
const touches=new Map(),bound=(x,l,h)=>Math.max(l,Math.min(h,x)),interior=()=>mode==='inside',inRoom=()=>mode==='room'||interior();
const embedded=window.parent!==window;
let saved=null,gesture=null,walk=V(0,3.74,2.88),offset=V(),renderSpan=10;
const labels=new Map(projects.map(p=>[p.t,p]));
// Study exploration. One award per collection, only once its dialog opens.
const exploration=(()=>{
 const ids=[5,7,1,9],names=['电脑','电视','图文书','荣誉相册'];
 const key='victor.study.stars.v1';
 function read(){
  try{const a=JSON.parse(localStorage.getItem(key));return new Set(ids.filter(t=>Array.isArray(a)&&a.includes(t)))}catch{return new Set()}
 }
 let found=read(),pending=0,timeout=0,flight=null;
 function save(){try{localStorage.setItem(key,JSON.stringify([...found]))}catch{}}
 const star='<svg class="prize" viewBox="0 0 40 40" aria-hidden="true"><path d="M17 5Q20 0 23 5L27 12 35 13Q40 14 37 19L31 25 32 33Q32 38 27 36L20 32 13 36Q8 38 8 33L9 25 3 19Q0 14 5 13L13 12Z" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 17L16 16 20 9" fill="none" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const triangle='<svg viewBox="0 0 38 32" aria-hidden="true"><path d="M7 2H31Q38 2 34 9L23 27Q19 33 15 27L4 9Q0 2 7 2Z" stroke="#fffbed" stroke-width="2.6" fill="currentColor"/><path d="M6 8Q5 5 9 5H29Q33 5 32 8Z" fill="#fff" opacity=".36"/><path d="M8 12L16 24Q19 29 22 24L30 12Q19 21 8 12" fill="#632b0e" opacity=".13"/><path class="tick" d="M13.5 13.5L18 18 25 10" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const layer=document.createElement('div');layer.className='triangles';canvas.after(layer);
 const hud=document.createElement('aside');hud.className='starHunt';
 hud.innerHTML='<button class="tally" aria-controls="starLog" aria-expanded="false"><b>书房集星</b><span class="slots">'+ids.map(t=>'<i data-slot="'+t+'">'+star+'</i>').join('')+'</span><strong></strong><svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true"><path d="M2 3L6 7L10 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="starLog" hidden><b></b><ul>'+names.map(n=>'<li>'+star+'<span>'+n+'</span><small></small></li>').join('')+'</ul><button class="replay" hidden>再探索一次</button></div><div class="finishStars" hidden role="status"></div>';
 stage.append(hud);
 const tally=hud.querySelector('.tally'),log=hud.querySelector('#starLog'),slots=[...hud.querySelectorAll('i')],replay=hud.querySelector('.replay'),finish=hud.querySelector('.finishStars');
 const reward=document.createElement('div');reward.className='starReward';reward.setAttribute('role','status');reward.hidden=true;dialog.append(reward);
 const marks=new Map();
 const guide=document.createElement('button');
 guide.type='button';guide.id='exitGuide';guide.hidden=true;
 guide.setAttribute('aria-label','星星已集齐，走出书房前往项目经历');
 guide.innerHTML='<span class="lit">'+star+'<svg class="pointer" viewBox="0 0 24 12" aria-hidden="true"><path d="M3 2L12 9L21 2" fill="none" stroke="#fff7cf" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
 canvas.after(guide);
 guide.onclick=()=>{if(found.size===ids.length&&!guide.hidden)startExit()};
 function placeGuide(){
  guide.hidden=found.size!==ids.length||!inRoom()||!!departure||!!grip||dialog.open||!!gesture||!!drag?.moved;
  if(guide.hidden)return;
  // Follow the upper door panel, or show the direction of the door at the screen edge.
  const w=stage.clientWidth,h=stage.clientHeight,m=w<640?29:35;
  const p=V(0,4.48,.21).applyMatrix4(room.userData.extras[10].node.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
  const behind=p.z>=0,side=p.x>=0?1:-1;
  p.applyMatrix4(cam.projectionMatrix);
  const x=(p.x+1)*w/2,y=(1-p.y)*h/2;
  const lateral=behind||x<m||x>w-m;
  const right=behind?side>0:x>w-m;
  const xx=lateral?(right?w-m:m):x;
  const low=Math.min(h*.45,hud.offsetTop+hud.offsetHeight+m+6),high=Math.max(low,h-Math.min(h*.3,96));
  const yy=behind?h*.48:bound(y,low,high);
  const rot=lateral?(right?-90:90):y<low?180:0;
  guide.style.left=Math.round(xx)+'px';guide.style.top=Math.round(yy)+'px';
  guide.style.setProperty('--point',rot+'deg')
 }
 function toggle(open){
  log.hidden=!open;tally.setAttribute('aria-expanded',String(open));if(open)finish.hidden=true
 }
 tally.onclick=()=>toggle(log.hidden);
 document.addEventListener('pointerdown',e=>{if(!hud.contains(e.target))toggle(false)},true);
 document.addEventListener('focusin',e=>{if(!hud.contains(e.target))toggle(false)});
 function paint(){
  const total=found.size,full=total===ids.length;
  if(!full)guide.hidden=true;
  hud.classList.toggle('complete',full);
  tally.querySelector('strong').textContent=total+' / 4';
  tally.querySelector('b').textContent=full?'已集齐':'书房集星';
  tally.setAttribute('aria-label','书房集星，已收集 '+total+' 颗，共 4 颗，查看探索记录');
  log.querySelector('b').textContent=full?'四颗星星都找到了！':'点击三角或物品，每处可收集一颗星';
  replay.hidden=!full;
  [...log.querySelectorAll('li')].forEach((row,i)=>{
   const got=found.has(ids[i]);slots[i].classList.toggle('lit',got);row.classList.toggle('lit',got);
   row.querySelector('small').textContent=got?'已收集':'待探索';
   const mark=marks.get(ids[i]);
   if(mark){
    mark.classList.toggle('visited',got);
    mark.setAttribute('aria-label',labels.get(ids[i]).action+'，'+(got?'已收集星星':'探索并获得星星'))
   }
  })
 }
 function clearFx(){
  clearTimeout(timeout);flight?.remove();flight=null;finish.hidden=true;reward.hidden=true;
  for(const slot of slots)slot.classList.remove('shine')
 }
 replay.onclick=()=>{clearFx();pending=0;found.clear();save();paint();toggle(false);tally.focus({preventScroll:true})};
 window.addEventListener('storage',e=>{if(e.key===key){found=read();pending=0;clearFx();paint();refresh()}});
 for(const t of ids){
  const btn=document.createElement('button');
  btn.type='button';btn.dataset.work=t;btn.hidden=true;btn.innerHTML=triangle;
  btn.style.setProperty('--lag',(-.37*marks.size)+'s');
  btn.onclick=()=>{if(!drag&&!grip&&!dialog.open&&inRoom()&&!btn.hidden&&!layer.hidden){stride.cancel();act(t)}};
  btn.onpointerenter=e=>{if(e.pointerType!=='touch')peek(e,t)};
  btn.onpointerleave=hide;
  layer.append(btn);marks.set(t,btn)
 }
 paint();
 function visit(t){
  toggle(false);clearFx();
  if(!ids.includes(t)||found.has(t))return;
  found.add(t);save();paint();pending=t;
  const all=found.size===4;
  reward.innerHTML=star+'<b>'+(all?'四颗星星集齐啦！':names[ids.indexOf(t)]+'  +1 星')+'</b><span>'+found.size+' / 4</span>';
  reward.hidden=false;
  timeout=setTimeout(()=>reward.hidden=true,2200)
 }
 dialog.addEventListener('close',()=>{reward.hidden=true;if(!inRoom())pending=0});
 function celebrate(t){
  pending=0;clearFx();
  const slot=slots[ids.indexOf(t)],mark=marks.get(t),from=mark.getBoundingClientRect(),to=slot.getBoundingClientRect();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fly=!reduced&&!mark.hidden&&showWorks&&from.width>0;
  if(fly){
   const f=document.createElement('div');f.className='starFlight lit';f.innerHTML=star;flight=f;
   document.body.append(f);
   const dx=from.left+from.width/2,dy=from.top+from.height/2,tx=to.left+to.width/2,ty=to.top+to.height/2;
   const at=(x,y,a,s)=>'translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+a+'deg) scale('+s+')';
   f.animate([{transform:at(dx,dy,-24,.35),opacity:0},{transform:at(dx,dy,10,1.15),opacity:1,offset:.25},{transform:at((dx+tx)/2,Math.max(32,(dy+ty)/2-65),-14,1),offset:.63},{transform:at(tx,ty,0,.49)}],{duration:880,easing:'ease-in-out'}).onfinish=()=>f.remove()
  }
  slot.classList.add('shine');slot.style.animationDelay=fly?'800ms':'0ms';
  if(found.size===4){
   finish.innerHTML='<b>书房探索完成！</b><span>跟着星星走出书房</span>';
   finish.hidden=false;finish.style.animationDelay=fly?'730ms':'0ms';
   timeout=setTimeout(()=>finish.hidden=true,3800)
  }
 }
 function place(active){
  layer.hidden=!active;
  placeGuide();
  if(active){
   const w=stage.clientWidth,h=stage.clientHeight;
   const targets=[],small=w<640,half=small?13:19;
   const tallyBottom=hud.offsetTop+hud.offsetHeight+half+4,edge=hud.offsetWidth/2+half;
   for(const {root,size,t} of items){
    const mark=marks.get(t);if(!mark)continue;
    const project=(u,v,z=0)=>V(size.x*u,size.y*v,size.z*z).applyMatrix4(root.matrixWorld).project(cam);
    const top=project(0,t===7?.83:1),cx=(top.x+1)*w/2;
    let y=(1-top.y)*h/2;
    if(t===1||t===9)for(const u of [-.44,.44])for(const z of [-.4,.4])y=Math.min(y,(1-project(u,.98,z).y)*h/2);
    const x=Math.round(bound(cx,half+2,w-half-2));
    y=Math.round(bound(y-half-(small?5:9),Math.abs(x-w*.5)<edge?tallyBottom:half+5,h-half-4));
    const visible=top.z>=-1&&top.z<=1&&cx>=0&&cx<=w&&y<h-half-5&&
     !targets.some(a=>Math.hypot(a.x-x,a.y-y)<half*1.39)&&
     [[0,.5],[0,.26],[.22,.63],[-.22,.63],[0,.82]].some(([u,v])=>{
      const p=project(u,v);return Math.abs(p.x)<1&&Math.abs(p.y)<1&&pick(p.x,p.y)===t
     });
    mark.hidden=!visible;
    if(visible){
     targets.push({x,y});mark.style.left=x+'px';mark.style.top=y+'px'
    }
   }
  }
  if(pending&&!dialog.open&&!grip&&inRoom())celebrate(pending)
 }
 function focus(t){marks.forEach((m,k)=>m.classList.toggle('targeted',t===k))}
 return {place,focus,visit,leave(){pending=0;toggle(false);clearFx();layer.hidden=true;guide.hidden=true},dismiss(){if(log.hidden)return false;toggle(false);return true}}
})();
function makeOutline(){
 const mask=new T.WebGLRenderTarget(1,1,{depthBuffer:true});
 const black=new T.MeshBasicMaterial({color:0,side:T.DoubleSide}),white=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});
 const quad=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={image:{value:mask.texture},px:{value:new T.Vector2()}};
 const shader=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms,
  vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 uv0;
   uniform sampler2D image;
   uniform vec2 px;
   void main(){
    float self=texture2D(image,uv0).r;
    if(self>.995) discard;
    float edge=0.;float inner=0.;float bloom=0.;
    for(int i=0;i<12;i++){
     float a=float(i)*.5235988;
     vec2 stepUV=vec2(cos(a),sin(a))*px;
     edge=max(edge,texture2D(image,uv0+stepUV*1.33).r);
     inner+=texture2D(image,uv0+stepUV*4.0).r;
     bloom+=texture2D(image,uv0+stepUV*7.5).r;
    }
    float alpha=clamp(.58*edge+inner*.037+bloom*.022,0.,.69)*(1.-self);
    gl_FragColor=vec4(mix(vec3(1.,.647,.147),vec3(1.,.99,.814),edge),alpha);
   }`});
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),shader));
 const meshes=[];
 room.traverse(o=>{if(o.isMesh&&!o.material.transparent)meshes.push(o)});
 const hidden=[];
 room.traverse(o=>{if(o.isMesh&&o.material.transparent)hidden.push(o)});
 return ()=>{
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(1.25,1600/w);
  mask.setSize(Math.round(w*scale),Math.round(h*scale));
  uniforms.px.value.set(1/w,1/h);
  const old=meshes.map(m=>m.material);
  for(const m of meshes)m.material=labels.has(m.userData.t)?white:black;
  const state=hidden.map(m=>m.visible);for(const m of hidden)m.visible=false;
  renderer.setRenderTarget(mask);renderer.render(scene,cam);
  renderer.setRenderTarget(null);
  meshes.forEach((m,i)=>m.material=old[i]);hidden.forEach((m,i)=>m.visible=state[i]);
  renderer.autoClear=false;renderer.render(quad,camera);renderer.autoClear=true
 }
}
let outline,showWorks=true,sitting=null;
const rise=$('#rise'),pause=$('#pause'),lightToggle=$('#lights');
lightToggle.setAttribute('aria-label','作品光圈与探索三角');
lightToggle.onclick=()=>{showWorks=!showWorks;lightToggle.setAttribute('aria-pressed',showWorks);refresh()};
function snapshot(){
 return {mode,yaw,pitch,zoom,walk:walk.clone(),offset:offset.clone(),sitting}
}
function returnView(state){
 ({yaw,pitch,zoom,sitting}=state);walk.copy(state.walk);offset.copy(state.offset);rise.hidden=!sitting;refresh()
}
function sit(id){
 stride.cancel();
 const before=sitting?.before||snapshot();
 if(mode!=='inside')go('inside');
 const [x,h,z,angle,tilt]=({16:[-3.151,3.52,-.726,.97,.25],17:[4.15,3.12,1.56,.558,.126],18:[-3.28,3.16,6.89,-.275,.185]})[id];
 sitting={id,before,eye:V(x,h,z)};
 yaw=angle;pitch=tilt;zoom=.87;rise.hidden=false;refresh()
}
function stand(){
 if(!sitting)return;
 const before=sitting.before;sitting=null;go(before.mode);returnView(before)
}
rise.onclick=stand;
const record=new Audio('projects/needle.mp3');record.loop=true;record.volume=.43;record.preload='metadata';
function disc(on){
 const entry=room.userData.extras[14];entry.on=on;entry.act(on);
 pause.hidden=!on;entry.kind=on?'暂停唱片':'播放唱片';
 if(on)record.play().catch(()=>{if(!record.paused||entry.on)disc(false)});
 else record.pause();
 renderer.shadowMap.needsUpdate=true;refresh()
}
pause.onclick=()=>disc(false);
record.addEventListener('pause',()=>{if(room?.userData.extras[14].on&&record.paused)disc(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!record.paused)disc(false)});
if(embedded)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&!record.paused)disc(false)}).observe(document.body);
window.addEventListener('pagehide',()=>{if(!record.paused)disc(false)});
function bookAt(entry,position){
 entry.progress=position;
 entry.node.position.z=1.02*position;
 entry.node.rotation.x=.18*position;
 entry.on=position>.5;entry.kind=entry.on?'点击或向上拖动放回':'点击或向下拖动抽出';
 renderer.shadowMap.needsUpdate=true;refresh()
}
function slide(entry,to){
 const from=entry.progress||0,now=performance.now(),token=entry.token=(entry.token||0)+1;
 function tick(t){
  if(token!==entry.token)return;
  const f=bound((t-now)/330,0,1);bookAt(entry,from+(to-from)*(1-(1-f)**3));
  if(f<1)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
let minutes=10*60+9,synced=false;
function syncClock(){
 const d=new Date();minutes=d.getHours()%12*60+d.getMinutes();synced=true;
 room.userData.setTime(minutes);refresh()
}
setInterval(()=>{if(synced&&room)syncClock()},10000);
function clockAngle(e){
 const face=room.userData.extras[12].node;
 const r=canvas.getBoundingClientRect();
 pt.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
 ray.setFromCamera(pt,cam);
 const local=ray.ray.clone().applyMatrix4(face.matrixWorld.clone().invert());
 const v=local.intersectPlane(new T.Plane(V(0,0,1),-.161),V());
 return v?Math.atan2(v.x,v.y):0
}
function handleHand(e,dx,dy){
 if(!inRoom()||!drag.t||drag.orbit||drag.pan||drag.free)return false;
 const t=drag.t,entry=room.userData.extras[t];
 if(t===12&&drag.knob){
  const now=clockAngle(e);
  let change=now-drag.angle;
  minutes+=Math.atan2(Math.sin(change),Math.cos(change))*30/Math.PI;
  drag.angle=now;synced=false;
  room.userData.setTime(minutes);refresh()
 }else if(t>=20&&t<100&&!drag.bookGrab){
  if(!drag.moved&&(interior()||Math.abs(dx)>Math.abs(dy))){drag.bookGrab=true;return false}
  entry.token=(entry.token||0)+1;
  bookAt(entry,bound((entry.progress||0)+(dy+dx*.35)/69,0,1))
 }else return false;
 drag.moved=true;drag.hand=true;drag.x=e.clientX;drag.y=e.clientY;
 return true
}

let grip=null;
const handScene=new T.Scene(),handCam=new T.OrthographicCamera(-1,1,1,-1,.01,12000);
handCam.position.z=5400;
handScene.add(new T.HemisphereLight(0xfffbf1,0xffddbd,2.21));
for(const [x,y,z,k] of [[-4,6,6,2.3],[3,2,5,1.08],[3,3,-5,1.3]]){
 const sun=new T.DirectionalLight(0xfff8ea,k);sun.position.set(x,y,z);handScene.add(sun)
}
// Standing eye, measured footprints and floor navigation in room coordinates.
const stride=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const walls=[-6.82,6.94,-5.39,7.848],radius=.246;
 const boxes=[
  [-1.959,2.22,-5.93,-4.151],[2.26,7.37,-5.98,-4.29],[-2.071,2.096,-.962,1.16],
  [2.45,5.892,-.302,3.136],[-5.613,-.929,5.558,8.254]
 ];
 const circles=[[-2.667,-5.01,.503],[3.399,3.48,.702],[-3.236,-.711,.998]];
 const held=new Set(),buttons=[...document.querySelectorAll('#pace56 button')];
 const keys={w:'w',s:'s',a:'a',d:'d',arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
 let route=[],last=0,phase=0,bob=0,marker=null,arrival=0,network=null;
 const ringMat=new T.MeshBasicMaterial({color:0xfff7cc,transparent:true,opacity:.95,depthWrite:false,side:T.DoubleSide});
 function onFloor(x,z){
  if(x<walls[0]||x>walls[1]||z<walls[2]||z>walls[3])return false;
  const a=x+5.089,b=z+2.413;
  if((x< -5.02&&z<.12)||(x< -3.12&&z< -4.07))return false;
  if(Math.abs(a*.258-b*.966)<2.55+radius&&Math.abs(a*.966+b*.258)<1.066+radius)return false;
  for(const [l,r,near,far] of boxes){
   const dx=x-bound(x,l,r),dz=z-bound(z,near,far);
   if(dx*dx+dz*dz<radius*radius)return false
  }
  return circles.every(([a,b,r])=>(x-a)**2+(z-b)**2>=(r+radius)**2)
 }
 function clear(a,b){
  const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.045);
  for(let i=1;i<=n;i++)if(!onFloor(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false;
  return true
 }
 function grid(){
  const nodes=new Map(),edges=[1,-1,256,-256,255,257,-255,-257];
  for(let i=0;i<=95;i++)for(let j=0;j<=91;j++){
   const x=-6.82+.15*i,z=-5.39+.15*j;
   if(onFloor(x,z))nodes.set(i*256+j,{x,z,id:i*256+j})
  }
  for(const p of nodes.values())p.edges=edges.map(k=>nodes.get(p.id+k)).filter(n=>n&&clear(p,n));
  return [...nodes.values()]
 }
 function path(goal){
  if(onFloor(goal.x,goal.z)&&clear(walk,goal))return [goal];
  network??=grid();
  const dist2=(p,g)=>(p.x-g.x)**2+(p.z-g.z)**2;
  const start=network.reduce((a,b)=>dist2(a,walk)<dist2(b,walk)?a:b);
  const queue=[start],prev=new Map([[start,null]]);let end=start;
  for(const a of queue){
   if(dist2(a,goal)<dist2(end,goal))end=a;
   for(const b of a.edges)if(!prev.has(b)){prev.set(b,a);queue.push(b)}
  }
  let points=[];
  if(dist2(end,goal)>.55**2)return [];
  for(let p=end;p;p=prev.get(p))points.push(p);
  const steps=[];let from=walk;
  while(points.length){
   const i=points.findIndex(p=>clear(from,p));if(i<0)return [];
   from=points[i];steps.push(from);points.splice(i)
  }
  return steps
 }
 function stopPath(){
  route=[];arrival=0;if(marker)marker.visible=false;refresh()
 }
 function cancel(){
  held.clear();last=0;bob=0;stopPath();
  for(const b of buttons)b.classList.remove('held');
  refresh()
 }
 function nudge(x,z){
  const count=Math.max(1,Math.ceil(Math.hypot(x,z)/.045));
  for(let i=0;i<count;i++){
   if(onFloor(walk.x+x/count,walk.z))walk.x+=x/count;
   if(onFloor(walk.x,walk.z+z/count))walk.z+=z/count
  }
 }
 function move(right,front){
  nudge(right*Math.cos(yaw)-front*Math.sin(yaw),-right*Math.sin(yaw)-front*Math.cos(yaw))
 }
 function key(k,down){
  if(departure)return;
  if(!keys[k])return;
  if(!down){if(held.delete(k))refresh();return}
  if(grip||dialog.open||!interior()||sitting)return;
  if(held.has(k))return;
  if(!held.size)last=performance.now();
  {
   route=[];if(marker)marker.visible=false;arrival=0;hide();
   const d=keys[k];move(d==='a'?-.11:d==='d'?.11:0,d==='w'?.11:d==='s'?-.11:0);
   held.add(k)
  }
  refresh()
 }
 function tick(){
  if(!interior()||sitting||grip||dialog.open)return;
  if(!held.size&&!route.length&&!arrival&&!bob)return;
  const now=performance.now(),dt=bound((now-last)*.001,0,.165);last=now;
  const x=walk.x,z=walk.z;
  if(held.size){
   const active=new Set([...held].map(k=>keys[k]));
   const r=Number(active.has('d'))-Number(active.has('a')),f=Number(active.has('w'))-Number(active.has('s'));
   const speed=2.38*dt/Math.max(1,Math.hypot(r,f));move(r*speed,f*speed)
  }else if(route.length){
   const dest=route[0],dx=dest.x-x,dz=dest.z-z,dist=Math.hypot(dx,dz);
   const k=Math.min(1,2.85*dt/Math.max(.0001,dist));
   walk.x+=dx*k;walk.z+=dz*k;
   if(k>=1||dist<.001){walk.x=dest.x;walk.z=dest.z;route.shift();if(!route.length)arrival=now}
  }
  if(arrival&&now-arrival>250){marker.visible=false;arrival=0}
  if(marker?.visible)ringMat.opacity=arrival?Math.max(0,1-(now-arrival)/250):.88;
  const moved=Math.hypot(walk.x-x,walk.z-z);
  phase+=moved*5.8;
  bob=!reduced&&moved>.0001?.028*Math.sin(phase):bob*.57;
  if(Math.abs(bob)<.0007)bob=0;
  if(held.size||route.length||arrival||bob)refresh()
 }
 function click(e){
  if(sitting||!interior()||grip)return;
  const r=canvas.getBoundingClientRect();
  pt.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
  ray.setFromCamera(pt,cam);
  const first=ray.intersectObjects(surfaces,false).find(({object:o})=>{
   if(o.material.transparent)return false;
   for(let n=o;n;n=n.parent)if(!n.visible)return false;
   return true
  });
  if(!first||first.point.y>.085||first.point.y<-.02)return;
  const points=path(first.point);
  if(!points.length)return;
  cancel();route=points;last=performance.now();
  if(!marker){
   marker=new T.Mesh(new T.RingGeometry(.132,.17,48),ringMat);marker.rotation.x=-Math.PI/2;scene.add(marker)
  }
  const end=points.at(-1);marker.position.set(end.x,.065,end.z);marker.visible=true;
  refresh()
 }
 for(const b of buttons){
  const k=b.dataset.walk;let tapped=-Infinity;
  b.onpointerdown=e=>{e.preventDefault();if(e.button!==0)return;tapped=performance.now();b.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});key(k,true);b.classList.add('held')};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{b.classList.remove('held');key(k,false)};
  b.onclick=e=>{if(e.detail===0&&!e.pointerType&&performance.now()-tapped>450){key(k,true);key(k,false)}}
 }
 window.addEventListener('keyup',e=>key(e.key.toLowerCase(),false));
 window.addEventListener('blur',cancel);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 dialog.addEventListener('beforetoggle',e=>{if(e.newState==='open')cancel()});
 if(embedded){
  new IntersectionObserver(es=>{if(es[0].intersectionRatio<.55)cancel()},{threshold:.55}).observe(document.body);
  window.addEventListener('message',e=>{
   if(e.source!==window.parent||!e.data||e.data.kind!=='victor:walk')return;
   if(e.data.stop)cancel();else key(e.data.key,e.data.down)
  })
 }
 return {key,keys,click,stopPath,cancel,move,tick,onFloor,path,get bob(){return bob},get walking(){return held.size>0||route.length>0}}
})();

// A right hand in the camera layer. Palm and sleeve share a wrist,
// each finger follows its own curved, tapered path around the object.
function createReach(){
 const hand=new T.Group();handScene.add(hand);hand.visible=false;
 const skin=new T.MeshStandardMaterial({color:0xe9a177,roughness:.63});
 const nail=new T.MeshStandardMaterial({color:0xffc5ad,roughness:.4});
 const suit=new T.MeshStandardMaterial({color:0x242333,roughness:.82});
 const linen=new T.MeshStandardMaterial({color:0xfff4df,roughness:.76});

 function ball(mat,x,y,z,a,b,c){
  const m=new T.Mesh(new T.SphereGeometry(1,24,18),mat);m.position.set(x,y,z);m.scale.set(a,b,c);hand.add(m);return m
 }
 function section(mat,profile,steps=24){
  const geo=new T.BufferGeometry(),indices=[],n=profile.length;
  const coords=new T.BufferAttribute(new Float32Array(n*steps*3),3);
  geo.setAttribute('position',coords);
  for(let j=0;j<n-1;j++)for(let k=0;k<steps;k++){
   let a=j*steps+k,b=j*steps+(k+1)%steps;
   indices.push(a,b,a+steps,b,b+steps,a+steps)
  }
  geo.setIndex(indices);
  let m=new T.Mesh(geo,mat);m.frustumCulled=false;hand.add(m);
  return (points)=>{
   const path=new T.CatmullRomCurve3(points);
   let axis=V(0,0,1);
   for(let j=0;j<n;j++){
    const [t,r,d=r]=profile[j],center=path.getPoint(t),dir=path.getTangent(t);
    if(Math.abs(axis.dot(dir))>.98)axis=V(1,0,0);
    const side=V().crossVectors(axis,dir).normalize();
    axis=V().crossVectors(dir,side).normalize();
    for(let k=0;k<steps;k++){
     const angle=k*Math.PI*2/steps,dx=r*Math.cos(angle),dy=d*Math.sin(angle);
     coords.setXYZ(j*steps+k,center.x+dx*side.x+dy*axis.x,center.y+dx*side.y+dy*axis.y,center.z+dx*side.z+dy*axis.z)
    }
   }
   coords.needsUpdate=true;geo.computeVertexNormals()
  }
 }
 const sleeve=section(suit,[[0,0],[.012,79,67],[.45,66,54],[.88,48,39],[.975,46,37],[1,41,32]]);
 const cuff=section(linen,[[0,35,30],[.1,40,32],[.74,39,36],[.82,38,35],[.87,36,33],[.89,32,29],[.89,0]]);
 // Catmull-Clark subdivision. Every knuckle shares its base with the palm.
 // Compile the topology once. Only positions and normals change during a grasp.
 function refine(count,faces){
  const edges=[],ids=new Map(),adj=Array.from({length:count},()=>({neighbors:[],faces:[]}));
  const quads=[],offset=count+faces.length;
  faces.forEach((ring,f)=>{
   const sides=ring.map((a,i)=>{
    const b=ring[(i+1)%ring.length],k=Math.min(a,b)*count+Math.max(a,b);
    adj[a].faces.push(count+f);
    if(!ids.has(k)){
     ids.set(k,edges.length);edges.push([a,b]);
     adj[a].neighbors.push(b);adj[b].neighbors.push(a)
    }
    const edge=ids.get(k);edges[edge].push(count+f);return offset+edge
   });
   ring.forEach((a,i)=>quads.push([a,sides[i],count+f,sides[(i+ring.length-1)%ring.length]]))
  });
  const out=new Float32Array((offset+edges.length)*3);
  function apply(input){
   for(let f=0;f<faces.length;f++){
    const poly=faces[f];
    for(let d=0;d<3;d++){
     let sum=0;for(const a of poly)sum+=input[3*a+d];
     out[(count+f)*3+d]=sum/poly.length
    }
   }
   for(let i=0;i<edges.length;i++){
    const [a,b,c,e]=edges[i];
    for(let d=0;d<3;d++)out[(offset+i)*3+d]=(input[a*3+d]+input[b*3+d]+out[c*3+d]+out[e*3+d])*.25
   }
   for(let i=0;i<count;i++){
    const {neighbors,faces:fs}=adj[i],n=fs.length;
    for(let d=0;d<3;d++){
     let sum=0;
     for(let k=0;k<n;k++)sum+=input[3*neighbors[k]+d]+out[3*fs[k]+d];
     out[i*3+d]=input[i*3+d]*(n-2)/n+sum/(n*n)
    }
   }
   return out
  }
  return {apply,count:out.length/3,faces:quads}
 }
 const skinGeo=new T.BufferGeometry(),surface=new T.Mesh(skinGeo,skin);
 surface.frustumCulled=false;hand.add(surface);
 let pass1,pass2,indices,packed;
 const nailTip=ball(nail,0,0,0,6.7,8.5,1.7);
 function shape(curl){
  const coords=[],faces=[];
  function point(v){coords.push(v.x,v.y,v.z);return coords.length/3-1}
  function join(a,b){
   a.forEach((id,i)=>{const j=(i+1)%a.length;faces.push([id,a[j],b[j],b[i]])})
  }
  // Across the palm, the edges rise slightly around the held object.
  const rows=[
   [90,-80,11,26,20,.84],[67,-60,8,28,21,.81],[51,-47,6,31,20,.65],
   [32,-37,3,36,18,.48],[10,-31,1,41,16,.26],[-10,-27,0,44,14,.13],[-25,-25,0,44,12,.10]
  ];
  const grid=rows.map(([x,y,z,width,thick,slope],i)=>{
   const lanes=[];
   for(let j=0;j<=4;j++){
    const u=(j-2)*.5,edge=Math.abs(u),p=i/6;
    const mid=y+u*u*p*2-u*p*2;
    lanes.push([-1,0,1].map(t=>point(V(x+t*thick*slope+u*p*4,
     mid+t*thick*(1-.16*edge**3),z+width*u*(1-.035*t*t)))))
   }
   return lanes
  });
  for(let i=0;i<grid.length-1;i++){
   const a=grid[i],b=grid[i+1];
   for(let j=0;j<4;j++){
    faces.push([a[j][2],b[j][2],b[j+1][2],a[j+1][2]],
     [a[j][0],a[j+1][0],b[j+1][0],b[j][0]])
   }
   for(let k=0;k<2;k++){
    faces.push([a[0][k],b[0][k],b[0][k+1],a[0][k+1]]);
    if(i!==2&&i!==3)faces.push([a[4][k],a[4][k+1],b[4][k+1],b[4][k]])
   }
  }
  const base=(r,j)=>[r[j][0],r[j+1][0],r[j+1][1],r[j+1][2],r[j][2],r[j][1]];
  for(let i=0;i<4;i++){
   faces.push(base(grid[0],i).reverse());
   const u=i-1.5,z=u*22,dx=[-7,-11,-3,10][i],dy=[-15,-3,6,12][i];
   let ring=base(grid.at(-1),i);
   const path=new T.CatmullRomCurve3([
    V(-25+u*2,-25-u,z),V(-43+u,-25+dy*.14,z*1.04),
    V(-69+dx*.48,-21+curl*(6+dy*.55),z*1.06+curl*12),
    V(-94+dx*.9+curl*5,-17+curl*(22+dy),z*1.09+curl*23),
    V(-111+dx+curl*(21+u*5.8),-14+curl*(52+dy),z*1.12+curl*32)
   ]);
   const radius=[9.4,10.8,11.25,10.7][i];
   for(const [t,s] of [[.13,1],[.29,1],[.46,.96],[.61,.93],[.73,.9],[.84,.83],[.93,.8],[.98,.59],[1,.28]]){
    const c=path.getPoint(t),dir=path.getTangent(t),up=V().crossVectors(dir,V(0,0,1)).normalize();
    const side=V().crossVectors(up,dir).normalize();
    const next=[[-.79,-1],[.79,-1],[1.06,0],[.79,1],[-.79,1],[-1.06,0]].map(([a,b])=>
     point(c.clone().addScaledVector(up,radius*s*b).addScaledVector(side,radius*s*a)));
    join(ring,next);ring=next
   }
   faces.push(ring)
  }
  const [a,b,c]=grid.slice(2,5).map(r=>r[4]);
  let ring=[a[0],a[1],a[2],b[2],c[2],c[1],c[0],b[0]];
  const tip=V(67-56*curl,48-2*curl,69+curl*12);
  const line=new T.CatmullRomCurve3([V(32,-37,38),V(41,-25,55),V(48-5*curl,-3,65),
   V(60-24*curl,24-5*curl,68+7*curl),tip]);
  let axis=V(1,0,0);
  for(const [t,r] of [[.14,18],[.28,16],[.42,14],[.57,13.2],[.68,13.1],[.8,12.6],[.9,12],[.96,9.5],[1,4.5]]){
   const mid=line.getPoint(t),dir=line.getTangent(t),side=V().crossVectors(dir,axis).normalize();
   axis=V().crossVectors(side,dir).normalize();
   const next=ring.map((_,j)=>{
    const angle=(j-1)*Math.PI/4;
    return point(mid.clone().addScaledVector(axis,r*Math.cos(angle)).addScaledVector(side,r*Math.sin(angle)))
   });
   join(ring,next);ring=next
  }
  faces.push(ring);
  const dir=line.getTangent(.85),right=V().crossVectors(dir,V(0,0,1)).normalize(),front=V().crossVectors(right,dir);
  nailTip.position.copy(line.getPoint(.855)).addScaledVector(front,10.65);
  nailTip.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(right,dir,front));
  if(!pass1){
   const active=[...new Set(faces.flat())],map=new Map(active.map((id,i)=>[id,i]));
   indices=active.flatMap(i=>[3*i,3*i+1,3*i+2]);packed=new Float32Array(indices.length);
   pass1=refine(active.length,faces.map(r=>r.map(id=>map.get(id))));pass2=refine(pass1.count,pass1.faces);
   skinGeo.setIndex(pass2.faces.flatMap(([a,b,c,d])=>[a,b,c,a,c,d]));
   skinGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(pass2.count*3),3))
  }
  for(let i=0;i<indices.length;i++)packed[i]=coords[indices[i]];
  const attr=skinGeo.attributes.position;attr.array.set(pass2.apply(pass1.apply(packed)));
  attr.needsUpdate=true;skinGeo.computeVertexNormals()
 }
 let lastCurl=-1,lastLength=0;
 function pose(curl,length){
  if(Math.abs(lastLength-length)>1){
   lastLength=length;
   sleeve([V(87+length*.54,-78-length,110),V(84+length*.25,-76-length*.44,57),V(77,-74,12)]);
   cuff([V(86,-81,15),V(72,-67,12),V(51,-48,10)])
  }
  if(Math.abs(lastCurl-curl)<.008)return;
  lastCurl=curl;
  shape(curl)
 }
 function render(g,obj,reach,curl){
  hand.visible=interior()&&reach>.001;if(!hand.visible)return;
  const span=g.size.clone().multiply(obj.scale);
  const w=stage.clientWidth,h=stage.clientHeight;
  const size=bound(Math.max(span.x,span.y,span.z)/180,.62,1.49)*Math.min(1,w/330,h/330);
  const cup=g.prop==='cup';
  const baseX=obj.position.x+Math.min((cup?14:38)*size,span.x*.15);
  const baseY=obj.position.y-span.y*.45+size*(cup?7:g.prop==='fruit'?8:6);
  const extra=1-reach;
  hand.position.set(baseX+extra*(w*.28-baseX),baseY-extra*(h*.5+baseY+148),Math.min(span.z*.33,(cup?31:22)*size)+extra*58);
  hand.scale.setScalar(size*(1+.06*extra));
  pose(curl,Math.max(145,(hand.position.y+h*.5)/size+80))
 }
 return {render,hide(){hand.visible=false}}
}
const reach56=createReach();

function grabItem(id,e){
 stride.cancel();
 if(grip)putAway();
 const item=items.find(o=>o.t===id),extra=room.userData.extras[id];
 const node=item?.root||extra?.node;
 if(!node)return;
 if(extra&&id>=20)extra.token=(extra.token||0)+1;
 const home=node.parent,position=node.position.clone(),rot=node.quaternion.clone(),scale=node.scale.clone();
 const holder=new T.Group(),center=new T.Group();handScene.add(holder);holder.add(center);
 const box=new T.Box3().setFromObject(node,true),point=box.getCenter(V()).project(cam);
 const w=stage.clientWidth,h=stage.clientHeight;
 const x=point.x*w*.5,y=point.y*h*.5;
 const orientation=cam.quaternion.clone().invert().multiply(node.getWorldQuaternion(new T.Quaternion()));
 const sizeWorld=node.getWorldScale(V()).x;
 const span=interior()?Math.max(.4,2*Math.abs(box.getCenter(V()).applyMatrix4(cam.matrixWorldInverse).z)*Math.tan(cam.fov*Math.PI/360)):renderSpan;
 const actual=h*sizeWorld/span;
 center.add(node);node.position.set(0,0,0);node.quaternion.identity();node.scale.setScalar(1);
 const bounds=new T.Box3().setFromObject(node,true),s=bounds.getSize(V());node.position.sub(bounds.getCenter(V()));
 const px=Math.min(w*.67,h*.55,440);
 const end=Math.max(Math.min(actual*1.7,px/Math.max(s.x,s.y,s.z)),Math.min(210,px)/Math.max(s.x,s.y,s.z));
 const start=Math.min(actual,end*1.1);
 const to=new T.Quaternion().setFromEuler(new T.Euler(.18,-.24,-.06,'YXZ'));
 holder.position.set(x,y,0);holder.quaternion.copy(orientation);holder.scale.setScalar(start);
 const g=grip={id,size:s,reach:0,prop:extra?.type,home,node,position,rot,scale,holder,center,x,y,start,end,to,orientation,time:performance.now(),tx:x,ty:y,twist:0,previousHand:0,shadow:item?.foot};
 if(g.shadow)g.shadow.visible=false;
 if(g.prop==='cup'||g.prop==='bowl')g.to.setFromEuler(new T.Euler(.44,-.25,.015,'YXZ'));
 if(!e){g.tx=0;g.ty=0;g.auto=true}
 renderer.shadowMap.needsUpdate=true;
 canvas.style.cursor='grabbing';refresh()
}
function moveHeld(e,dx,dy){
 const g=grip;if(!g)return;
 const r=canvas.getBoundingClientRect();
 g.tx=bound(e.clientX-r.left-r.width*.5,-r.width*.44,r.width*.44);
 g.ty=bound(r.height*.5-e.clientY+r.top+21,-r.height*.4,r.height*.4);
 g.twist+=dx*.005;
 g.lean=bound((g.lean||0)+dy*.0025,-1,1);
 refresh()
}
function letGo(open=false){
 if(!grip)return;
 const g=grip;g.releaseCurl=g.curl||0;g.released=performance.now();g.open=open;
 g.fromReach=g.reach;g.from=g.holder.position.clone();g.sz=g.holder.scale.x;g.q=g.holder.quaternion.clone();
 refresh()
}
function putAway(){
 const g=grip;if(!g)return;
 g.home.add(g.node);g.node.position.copy(g.position);g.node.quaternion.copy(g.rot);g.node.scale.copy(g.scale);
 if(g.shadow)g.shadow.visible=true;
 reach56.hide();handScene.remove(g.holder);grip=null;
 renderer.shadowMap.needsUpdate=true;hide();refresh()
}
function renderHand(){
 const g=grip;if(!g)return;
 const w=stage.clientWidth,h=stage.clientHeight,now=performance.now();
 Object.assign(handCam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});handCam.updateProjectionMatrix();
 const age=now-g.time,delay=interior()?165:0;
 const t=bound((age-delay)/(g.auto?405:220),0,1),f=t*t*(3-2*t);
 let curl=bound((age-70)/230,0,1);
 g.reach=bound(age/215,0,1);g.reach=1-(1-g.reach)**3;
 const obj=g.holder;
 if(g.released!=null){
  const elapsed=now-g.released,a=bound(elapsed/240,0,1),u=a*a*(3-2*a);
  curl=g.releaseCurl*(1-bound((elapsed-140)/150,0,1));
  g.reach=g.fromReach*(1-bound((elapsed-195)/185,0,1)**2);
  obj.position.copy(g.from).lerp(V(g.x,g.y,0),u);obj.quaternion.slerpQuaternions(g.q,g.orientation,u);
  obj.scale.setScalar(g.sz+(g.start-g.sz)*u);
  if(a>=1&&(!interior()||g.reach<.001)){putAway();if(g.open)dialogFor(g.id);return}
  refresh()
 }else{
  obj.position.set(g.x+(g.tx-g.x)*f,g.y+(g.ty-g.y)*f+Math.sin(t*Math.PI)*14,0);
  obj.scale.setScalar(g.start+(g.end-g.start)*f);
  obj.quaternion.slerpQuaternions(g.orientation,g.to,f);obj.rotateY(g.twist);obj.rotateX(g.lean||0);
  if(g.prop){
   const phase=(now-g.time)/1000;
   const show=g.auto?Math.sin(Math.PI*bound((phase-.35)/1.18,0,1)):0;
   if(g.prop==='pillow'){
    const k=.23*(g.auto?show:Math.sin(Math.PI*t));
    obj.scale.multiply(V(1+k*.55,1-k,1+k*.33))
   }else if(g.prop==='fruit')obj.rotateY(show*3.2);
   else if(g.prop==='cup'){obj.rotateZ(-show*.19);obj.rotateX(show*.13)}
   else if(g.prop==='plant')obj.rotateZ(Math.sin(phase*10)*.065*Math.exp(-phase*2));
   else obj.rotateY(show*.58);
   if(g.auto&&phase>=1.55){g.auto=false;letGo()}
   if(t<1||g.auto||g.prop==='plant'&&phase<1.5)refresh();
  }else if(t<1||g.auto)refresh();
  if(!g.prop&&g.auto&&t===1){g.auto=false;dialogFor(g.id)}
 }
 g.curl=curl;reach56.render(g,obj,g.reach,curl);
 renderer.autoClear=false;renderer.clearDepth();renderer.render(handScene,handCam);renderer.autoClear=true
}
function hide(){
 if(hover)exploration.focus(0);hover=0;tip.hidden=true;canvas.style.cursor='grab';
}
function go(to){
 exploration.leave();
 stride.cancel();
 if(!renderer)to='shelf';
 putAway();hide();sitting=null;rise.hidden=true;
 if(to==='shelf'&&!record.paused)disc(false);
 mode=to;document.body.className=mode+(embedded?' embedded':'');
 tabs.forEach(b=>{const active=b.dataset.tab===mode;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)});
 $('#catalog').hidden=mode!=='shelf';stage.hidden=mode==='shelf';window.scrollTo(0,0);
 if(mode==='shelf')return;
 cam=interior()?perspective:ortho;
 renderer.shadowMap.needsUpdate=true;reset();size()
}
function reset(){
 stride.cancel();
 if(grip)putAway();if(sitting){stand();return}
 zoom=!interior()&&innerWidth<=600?1.19:1;offset.set(0,0,0);walk.set(.022,3.93,7.565);
 [yaw,pitch]=interior()?[.023,.097]:[.078,.381];
 hide();refresh()
}
function size(){
 if(!renderer||mode==='shelf')return;
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2750000/(w*h))));
 renderer.setSize(w,h,false);hide();refresh()
}
function cutaway(){
 const walls=room.userData.walls;
 let angle=Math.sin(yaw),z=Math.cos(yaw);
 for(const [wall,weight] of Object.entries({back:-z,front:z,east:angle,west:-angle,ceiling:1})){
  const visible=interior()||(wall!=='ceiling'&&weight<.096&&pitch<1.32);
  for(const n of walls[wall])n.visible=visible
 }
}
let departure=null;
const threshold=document.createElement('div');
threshold.id='threshold';document.body.append(threshold);
function parentPage(name){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(embedded)parent.postMessage('victor:'+name,'*');
 else location.href='index.html#'+(name==='id'?'about':'experience')
}
function inspectPass(){
 if(departure||dialog.open)return;
 stride.cancel();putAway();hide();exploration.leave();refresh();
 if(!record.paused)disc(false);
 parentPage('id')
}
function startExit(){
 if(departure||dialog.open)return;
 if(!renderer)return parentPage('show');
 if(sitting)stand();
 if(!interior())go('inside');
 stride.cancel();putAway();hide();exploration.leave();touches.clear();drag=gesture=null;
 if(!record.paused)disc(false);
 const exit=room.userData.exit;
 const approach={x:exit.x-1.18,z:exit.z};
 let path=stride.path(approach);
 if(!path.length){reset();path=stride.path(approach)}
 const nodes=[walk.clone(),...path.map(p=>V(p.x,3.93,p.z)),V(exit.x+1.12,3.93,exit.z)];
 let length=0;
 const edges=nodes.slice(1).map((b,i)=>{
  const a=nodes[i],start=length,d=a.distanceTo(b);length+=d;
  return {a,b,start,d}
 });
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 departure={start:performance.now(),from:snapshot(),edges,length,duration:reduced?260:1680+length*167,reduced};
 document.body.classList.add('departing');exit.hallway.visible=true;
 canvas.focus({preventScroll:true});refresh()
}
function cancelExit(){
 if(!departure)return;
 const prev=departure.from;
 departure=null;threshold.style.opacity=0;document.body.classList.remove('departing');
 room.userData.exit.hinge.rotation.y=0;room.userData.exit.hallway.visible=false;
 returnView(prev)
}
function crossDoor(){
 const d=departure,exit=room.userData.exit;
 const t=bound((performance.now()-d.start)/d.duration,0,1);
 const ease=u=>{u=bound(u,0,1);return u*u*(3-2*u)};
 if(!d.reduced){
  const u=bound((t-.16)/.84,0,1),distance=d.length*u*u*(3-2*u);
  const edge=d.edges.find(e=>distance<=e.start+e.d)||d.edges.at(-1);
  walk.lerpVectors(edge.a,edge.b,bound((distance-edge.start)/Math.max(.0001,edge.d),0,1));
  const turn=ease(t/.32),dx=walk.x-exit.x,dz=walk.z-exit.z;
  let angle=Math.atan2(Math.min(-.65,dx),dz);
  const first=Math.atan2(d.from.walk.x-exit.x,d.from.walk.z-exit.z);
  const base=d.from.yaw+Math.atan2(Math.sin(first-d.from.yaw),Math.cos(first-d.from.yaw));
  angle+=Math.round((base-angle)/(2*Math.PI))*2*Math.PI;
  yaw=d.from.yaw+(angle-d.from.yaw)*turn;
  pitch=d.from.pitch*(1-turn)+turn*(.09-.05*ease((u-.5)*2));
  zoom=d.from.zoom*(1-turn)+turn*.814;
  exit.hinge.rotation.y=1.51*ease((t-.48)/.33);
  threshold.style.opacity=ease((t-.84)/.16)
 }else threshold.style.opacity=ease(t);
 if(t>=1){if(!d.sent){d.sent=true;parentPage('show')}return}
 refresh()
}
$('#pass').onclick=inspectPass;
$('.jump').onclick=e=>{e.preventDefault();startExit()};
window.addEventListener('message',e=>{
 if(!embedded||e.source!==parent)return;
 if(e.data==='victor:leave'){
  cancelExit();stride.cancel();if(dialog.open)dialog.close();putAway();
  if(!record.paused)disc(false)
 }
 if(e.data==='victor:enter'){cancelExit();go('inside')}
});
let spinTimer;
function draw(){
 if(departure)crossDoor();
 else{
  stride.tick();
  if(interior()&&stride.walking&&walk.x>6.57&&Math.abs(walk.z-room.userData.exit.z)<.95&&Math.sin(yaw)<-.52)startExit()
 }
 room.userData.platter.rotation.y=-record.currentTime*3.49;
 const a=canvas.width/canvas.height;
 if(inRoom()){
  cutaway();
  for(const id of [16,17,18])room.userData.extras[id].node.visible=sitting?.id!==id;
  for(const item of room.userData.frontFurniture)item.visible=interior()||Math.cos(yaw)<.096||pitch>1.11;
 }
 if(interior()){
  cam.aspect=a;cam.fov=bound(bound(2*Math.atan(.867/a)*180/Math.PI,45,a<.49?114:110)/zoom,23,117);
  cam.position.copy(walk);cam.position.y+=stride.bob;
  if(sitting)cam.position.copy(sitting.eye);cam.lookAt(cam.position.clone().add(V(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))));
 }else{
  let focus;
  {
   const ux=Math.abs(Math.sin(yaw)),uz=Math.abs(Math.cos(yaw));
   const fitX=15.04*uz+14.69*ux,fitY=8.73*Math.cos(pitch)+(15.04*ux+14.69*uz)*Math.sin(pitch);
   renderSpan=Math.max(fitY*1.105,fitX*1.082/a)/zoom;
   focus=V(0,3.81,1.15).add(offset)
  }
  const x=renderSpan*a/2,y=renderSpan/2;
  Object.assign(cam,{left:-x,right:x,top:y,bottom:-y});
  cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(42).add(focus);
  cam.lookAt(focus)
 }
 cam.updateProjectionMatrix();cam.updateMatrixWorld();renderer.render(scene,cam);
 const highlight=!departure&&inRoom()&&showWorks&&!grip&&!stride.walking&&!drag?.moved&&!gesture;
 if(highlight)outline();
 exploration.place(highlight);
 if(grip)renderHand();
 if(!record.paused&&inRoom()){
  clearTimeout(spinTimer);
  spinTimer=setTimeout(refresh,52)
 }
}
function refresh(){
 if(!renderer||raf||mode==='shelf'||dialog.open)return;
 raf=requestAnimationFrame(()=>{raf=0;if(mode!=='shelf')draw()})
}
function pick(nx,ny){
 pt.set(nx,ny);
  ray.setFromCamera(pt,cam);
  const obj=ray.intersectObjects(surfaces,false).find(h=>{
   let n=h.object;
   if(n.material.transparent||n.material.opacity===0)return false;
   while(n){if(!n.visible)return false;n=n.parent}
   return true
  })?.object;
 return obj?.userData.t||0
}
function hit(e){
 const r=canvas.getBoundingClientRect();
 const offsets=e.pointerType==='touch'?[[0,0],[-8,0],[8,0],[0,-9],[0,9]]:[[0,0]];
 for(const [u,v] of offsets){
  const t=pick(2*(e.clientX+u-r.left)/r.width-1,1-2*(e.clientY+v-r.top)/r.height);
  if(t)return t
 }
 return 0
}
function peek(e,marker=0){
 if(!renderer||departure||stride.walking||drag||grip||gesture||dialog.open||e.pointerType==='touch'||mode==='shelf')return;
 const id=marker||hit(e);if(!id){hide();return}
 const p=labels.get(id)||room.userData.extras[id];
 if(hover!==id||tip.hidden){
  tip.querySelector('b').textContent=p.name;
  tip.querySelector('span').textContent=labels.has(id)?p.kind+' · '+data[id][0]:(id===12?'点击校时 · 拖动指针 · 抓住边框拿起':p.kind);
  tip.hidden=false;hover=id;exploration.focus(id);canvas.style.cursor=[8,10,19].includes(id)||labels.has(id)?'pointer':'grab'
 }
 const r=stage.getBoundingClientRect(),h=tip.offsetHeight,w=tip.offsetWidth;
 const left=e.clientX-r.left,top=e.clientY-r.top;
 tip.style.left=bound(left-w/2,8,r.width-w-8)+'px';
 tip.style.top=bound(top>h+26?top-h-18:top+24,6,r.height-h-6)+'px'
}
function act(t){
 hide();
 if(departure)return;
 if(t===8)return inspectPass();
 if(t===10)return startExit();
 if(labels.has(t)){if([1,9].includes(t)&&inRoom())grabItem(t);else dialogFor(t);return}
 if(t>=100){grabItem(t);return}
 if(t>=20){const b=room.userData.extras[t];slide(b,b.on?0:1);return}
 if(t===19){
  if(!record.paused)disc(false);
  notesBoard.open(dialog);return
 }
 if(t>=16){sit(t);return}
 if(t===12){syncClock();return}
 if(t===14){disc(record.paused);return}
 const extra=room.userData.extras[t];extra.on=!extra.on;extra.act(extra.on);renderer.shadowMap.needsUpdate=true;refresh()
}
function panBy(x,y){
 if(sitting)return;
 if(interior()){
  stride.move(x,-y);
 }else if(mode==='room'){
  offset.x=bound(offset.x+x*Math.cos(yaw)+y*Math.sin(yaw)*Math.sin(pitch),-7.2,7.2);
  offset.z=bound(offset.z-x*Math.sin(yaw)+y*Math.cos(yaw)*Math.sin(pitch),-3.89,3.89);
  offset.y=bound(offset.y-y*Math.cos(pitch),-2.93,3.07)
 }
 hide();refresh()
}
function scaleBy(k){
 hide();zoom=bound(zoom*k,interior()?.8:.68,mode==='room'?4.5:2.55);refresh()
}
function pair(){
 const [a,b]=[...touches.values()];
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(6,Math.hypot(a.x-b.x,a.y-b.y))}
}
function turn(dx,dy){
 const k=Math.max(.0056,Math.min(.013,Math.PI*2/canvas.clientWidth));
 yaw-=dx*k;
 pitch=bound(pitch+dy*(interior()?-.005:.006),mode==='room'?.072:-1.45,mode==='room'?1.47:1.45);refresh()
}
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointerdown=e=>{
 if(e.button>2||grip?.auto&&!grip.prop)return;
 if(grip)putAway();
 stride.stopPath();hide();canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size>1){if(grip)putAway();drag=null;gesture=pair();return}
 const id=hit(e);
 drag={id:e.pointerId,button:e.button,x:e.clientX,y:e.clientY,t:id,pan:e.shiftKey||e.button===1,orbit:e.altKey||e.button===2};
 drag.free=e.ctrlKey||e.metaKey;
 if((id>=100||interior()&&([1,9].includes(id)||id>=20))&&!drag.pan&&!drag.orbit){
  const held=drag;
  setTimeout(()=>{if(drag!==held||held.moved||grip||gesture||!inRoom())return;
   grabItem(id,e);held.moved=held.inspect=true;moveHeld(e,0,0)
  },160)
 }
 if(id===12){drag.angle=clockAngle(e);const n=room.userData.extras[12].node;
 const v=ray.ray.clone().applyMatrix4(n.matrixWorld.clone().invert()).intersectPlane(new T.Plane(V(0,0,1),-.161),V());
 drag.knob=v&&Math.hypot(v.x,v.y)<.988}
 canvas.style.cursor='grabbing'
};
canvas.onpointermove=e=>{
 if(!touches.has(e.pointerId)){peek(e);return}
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gesture&&touches.size>=2){
  const n=pair();scaleBy(n.d/gesture.d);
  const unit=(interior()?7:renderSpan)/canvas.clientHeight;
  panBy((gesture.x-n.x)*unit,(gesture.y-n.y)*unit);gesture=n;return
 }
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<5)return;
 if(handleHand(e,dx,dy))return;
 if(!drag.moved&&inRoom()&&drag.t&&![8,10,19].includes(drag.t)&&(!interior()||![13,16,17,18].includes(drag.t))&&!drag.orbit&&!drag.pan){
  grabItem(drag.t,e);drag.inspect=true
 }
 drag.moved=true;drag.x=e.clientX;drag.y=e.clientY;
 if(drag.inspect){moveHeld(e,dx,dy);return}
 if(drag.pan&&inRoom()){
  const k=(interior()?8:renderSpan)/canvas.clientHeight;
  panBy(-dx*k,-dy*k)
 }else turn(dx,dy)
};
function stop(e){
 if(!touches.delete(e.pointerId))return;
 if(gesture){if(touches.size<2)gesture=null;refresh();return}
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;hide();refresh();
 if(d.inspect&&grip){
  if([1,9].includes(d.t)&&e.type==='pointerup'){
   if(interior()&&performance.now()-grip.time<425){grip.auto=true;grip.tx=0;grip.ty=0;refresh()}
   else dialogFor(d.t)
  }else letGo()
 }
 if(d.hand&&d.t>=20){const b=room.userData.extras[d.t];slide(b,b.on?1:0)}
 if(d.moved&&embedded&&!document.fullscreenElement)window.parent.postMessage('victor:align','*');
 if(e.type==='pointerup'&&!d.moved&&d.button===0){
  if(d.t&&d.t===hit(e))act(d.t);
  else if(!d.t&&!d.pan&&!d.orbit)stride.click(e)
 }
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=stop;
canvas.onpointerleave=hide;
window.addEventListener('blur',()=>{if(grip&&!dialog.open)putAway();drag=gesture=null;touches.clear();hide()});
window.addEventListener('scroll',hide,{passive:true});
canvas.addEventListener('wheel',e=>{
 if(grip&&!grip.released){e.preventDefault();grip.twist+=e.deltaY*.006;refresh();return}
 if(e.ctrlKey||e.metaKey)return;
 if(embedded&&!e.shiftKey&&!document.fullscreenElement)return;
 e.preventDefault();scaleBy(Math.exp(-bound(e.deltaY||e.deltaX,-150,150)*.00165))
},{passive:false});
$('#restore').onclick=reset;$('#plus').onclick=()=>scaleBy(1.22);$('#minus').onclick=()=>scaleBy(1/1.22);

tabs.forEach(b=>b.onclick=()=>go(b.dataset.tab));
$('.logo').onclick=e=>{e.preventDefault();go('inside')};
$('#left').onclick=()=>turn(80,0);$('#right').onclick=()=>turn(-80,0);
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){window.open(location.href,'_blank','noopener')}};
document.addEventListener('fullscreenchange',()=>{hide();size()});
window.addEventListener('keydown',e=>{
 if(departure){e.preventDefault();if(e.key==='Escape')cancelExit();return}
 if(dialog.open||mode==='shelf'||e.ctrlKey||e.altKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='escape'&&exploration.dismiss())return;
 if(interior()&&stride.keys[k]){
  e.preventDefault();stride.key(k,true);return
 }
 if(k==='escape'&&stride.walking){stride.cancel();return}
 if(k==='escape'&&sitting){stand();return}
 if(k==='escape'&&grip){putAway();drag=null;touches.clear();return}
 if(e.target.tagName==='BUTTON'&&k==='enter')return;
 if(k==='m'&&!grip&&!drag)act(19);
 else if(k==='enter'&&hover)act(hover);
 else if('wasd'.includes(k)&&k.length===1)panBy(k==='a'?-.52:k==='d'?.52:0,k==='w'?-.52:k==='s'?.52:0);
 else if(k.startsWith('arrow')){hide();turn(k==='arrowleft'?40:k==='arrowright'?-40:0,k==='arrowup'?-27:k==='arrowdown'?27:0)}
 else if(k==='+'||k==='=')scaleBy(1.18);
 else if(k==='-')scaleBy(1/1.18);
 else if(k==='0')reset();else return;
 e.preventDefault()
});
window.onresize=size;
if(embedded){
 $('.logo').setAttribute('aria-label','返回首页');
 $('.jump').setAttribute('aria-label','走出书房，前往项目经历');
 window.addEventListener('message',e=>{if(e.source===window.parent&&e.data==='victor:scroll')hide()});
 function alignFrame(){if(!document.fullscreenElement)window.parent.postMessage('victor:align','*')}
 document.addEventListener('click',e=>{if(!e.target.closest('a,dialog')&&!dialog.open)alignFrame()},{capture:true});
 dialog.addEventListener('beforetoggle',e=>{if(e.newState==='open')alignFrame()});
 
 $('.logo').onclick=e=>{e.preventDefault();window.parent.postMessage('victor:home','*')};
 document.addEventListener('visibilitychange',hide)
}
new ResizeObserver(size).observe(stage);
try{init()}catch(e){console.error(e);renderer=null;go('shelf');tabs.filter(b=>b.dataset.tab!=='shelf').forEach(b=>b.hidden=true);document.querySelectorAll('#grid footer button').forEach(b=>b.hidden=true)}

