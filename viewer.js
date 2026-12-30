const T=THREE,K=homeKit(T),$=s=>document.querySelector(s);
const data={1:['图文作品集'],5:['书桌电脑'],7:['复古电视机'],9:['荣誉相册']};
const canvas=$('#scene'),dialog=$('dialog'),stage=$('#stage'),tabs=[...document.querySelectorAll('nav button')];
const items=[],surfaces=[],ray=new T.Raycaster(),pt=new T.Vector2(),V=(...v)=>new T.Vector3(...v);
let renderer,scene,cam,room,solo,mode='inside',idx=6,yaw=0,pitch=.4,zoom=1,drag=null,hover=0,raf=0;
function dialogFor(t){
 hide();if(!record.paused)disc(false);
 const p=projects.find(i=>i.t===t);$('.bar b').textContent=p.name;
 dialog.setAttribute('aria-label',p.name);openCollection(t,$('article'));
 dialog.showModal();exploration.visit(t);dialog.scrollTop=0;$('#close').focus({preventScroll:true})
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
 const hemi=new T.HemisphereLight(0xffefd9,0xf6c792,1.46);scene.add(hemi);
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
 },refresh,key,hemi,fill,rim);
 room.add(objects);
 let page=0;
 for(const e of Object.values(room.userData.extras))if(e.type==='reading'){
  e.reading=readings[page++];e.name=e.reading[1];e.rest=e.node.position.clone()
 }
 room.userData.extras[8].kind='查看简历 · 下载 PDF';
 notesBoard.init(room.userData.papers,refresh);
 const floor=shadow(scene,0,-.435,1.15,23,22);room.add(floor);
 renderer.shadowMap.autoUpdate=false;
 scene.traverse(n=>{if(n.isMesh)surfaces.push(n)});outline=makeOutline();climate.init();
 
 go(({'#room':'room','#inside':'inside','#shelf':'shelf'})[location.hash]||'inside');
}
const tip=$('#hoverCard'),perspective=new T.PerspectiveCamera(65,1,.037,85),ortho=new T.OrthographicCamera(-8,8,4,-4,.1,150);
const touches=new Map(),bound=(x,l,h)=>Math.max(l,Math.min(h,x)),interior=()=>mode==='inside',inRoom=()=>mode==='room'||interior();
const embedded=window.parent!==window;
let saved=null,gesture=null,walk=V(0,3.74,2.88),offset=V(),renderSpan=10;
const labels=new Map(projects.map(p=>[p.t,p]));
// Study exploration. One award per collection, only once its dialog opens.
const exploration=(()=>{
 const ids=[5,7,1,9,8],names=['电脑','电视','图文书','荣誉相册','学生证'];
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
 hud.innerHTML='<button class="tally" aria-controls="starLog" aria-expanded="false"><b>书房集星</b><span class="slots">'+ids.map(t=>'<i data-slot="'+t+'">'+star+'</i>').join('')+'</span><strong></strong><svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true"><path d="M2 3L6 7L10 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="starLog" hidden><b></b><ul>'+names.map(n=>'<li>'+star+'<span>'+n+'</span><small></small></li>').join('')+'</ul><button class="replay" hidden>再探索一次</button></div>';
 stage.append(hud);
 const tally=hud.querySelector('.tally'),log=hud.querySelector('#starLog'),slots=[...hud.querySelectorAll('i')],replay=hud.querySelector('.replay');
 const reward=document.createElement('div');reward.className='starReward';reward.setAttribute('role','status');reward.hidden=true;dialog.append(reward);
 const showRoute=document.createElement('button');
 showRoute.textContent='查看光路指引 ↗';showRoute.className='showRoute87';
 replay.before(showRoute);showRoute.onclick=()=>{toggle(false);exitTrail.reveal(false)};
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
  log.hidden=!open;tally.setAttribute('aria-expanded',String(open));
 }
 tally.onclick=()=>toggle(log.hidden);
 document.addEventListener('pointerdown',e=>{if(!hud.contains(e.target))toggle(false)},true);
 document.addEventListener('focusin',e=>{if(!hud.contains(e.target))toggle(false)});
 function paint(){
  const total=found.size,full=total===ids.length;
  if(!full)guide.hidden=true;
  hud.classList.toggle('complete',full);
  tally.querySelector('strong').textContent=total+' / '+ids.length;
  tally.querySelector('b').textContent=full?'已集齐':'书房集星';
  tally.setAttribute('aria-label','书房集星，已收集 '+total+' 颗，共 5 颗，查看探索记录');
  log.querySelector('b').textContent=full?'五颗星星都找到了！':'看完四个作品集和学生证，点亮光路';
  showRoute.hidden=replay.hidden=!full;
  [...log.querySelectorAll('li')].forEach((row,i)=>{
   const got=found.has(ids[i]);slots[i].classList.toggle('lit',got);row.classList.toggle('lit',got);
   row.querySelector('small').textContent=got?'已收集':'待探索';
   const mark=marks.get(ids[i]);
   if(mark){
    mark.classList.toggle('visited',got);
    mark.setAttribute('aria-label',(ids[i]===8?'学生证 · 查看简历':labels.get(ids[i]).action)+'，'+(got?'已收集星星':'探索并获得星星'))
   }
  })
 }
 function clearFx(){
  clearTimeout(timeout);flight?.remove();flight=null;reward.hidden=true;
  for(const slot of slots)slot.classList.remove('shine')
 }
 replay.onclick=()=>{exitTrail.reset();clearFx();pending=0;found.clear();save();paint();toggle(false);refresh();tally.focus({preventScroll:true})};
 window.addEventListener('storage',e=>{if(e.key===key){found=read();pending=0;exitTrail.reset();clearFx();paint();refresh()}});
 for(const t of ids){
  const btn=document.createElement('button');
  btn.type='button';
  if(t===8){btn.dataset.resume='true';btn.setAttribute('aria-label','学生证 · 查看简历')}
  else btn.dataset.work=t;
  btn.hidden=true;btn.innerHTML=triangle;
  btn.style.setProperty('--lag',(-.37*marks.size)+'s');
  btn.onclick=()=>{if(!drag&&!grip&&!dialog.open&&inRoom()&&!btn.hidden&&!layer.hidden){stride.cancel();act(t)}};
  btn.onpointerenter=e=>{if(e.pointerType!=='touch')peek(e,t)};
  btn.onpointerdown=e=>touchHint.begin(e,t,btn);
  btn.onpointerleave=e=>{if(e.pointerType!=='touch')hide()};
  layer.append(btn);marks.set(t,btn)
 }
 paint();
 function visit(t){
  toggle(false);clearFx();
  if(!ids.includes(t)||found.has(t))return;
  found.add(t);save();paint();pending=t;
  const all=found.size===ids.length;
  reward.innerHTML=star+'<b>'+(all?'五颗星星集齐啦！':names[ids.indexOf(t)]+'  +1 星')+'</b><span>'+found.size+' / '+ids.length+'</span>';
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
  if(found.size===ids.length)exitTrail.reveal(true)
 }
 function place(active){
  layer.hidden=!active;
  placeGuide();
  if(active){
   const w=stage.clientWidth,h=stage.clientHeight;
   const targets=[],small=w<640,half=small?13:19;
   const tallyBottom=hud.offsetTop+hud.offsetHeight+half+4,edge=hud.offsetWidth/2+half;
   for(const {root,size,t} of [...items,{root:room.userData.extras[8].node,size:{x:.616,y:.766,z:.078},t:8}]){

    const mark=marks.get(t);if(!mark)continue;
    const project=(u,v,z=0)=>V(size.x*u,size.y*(t===8?v-.5:v),size.z*z).applyMatrix4(root.matrixWorld).project(cam);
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
 return {place,focus,visit,get complete(){return found.size===ids.length},get pending(){return pending},leave(){exitTrail.clear();pending=0;toggle(false);clearFx();layer.hidden=true;guide.hidden=true},dismiss(){if(log.hidden)return false;toggle(false);return true}}
})();
/* Floor markers share the walking route, with depth testing against the furniture. */
const exitTrail=(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let mesh,lastStart=null,chair=null,turn=null,started=0,timer=0,first=true,paused=false;
 const sound=new Audio('guide87.wav?v=90');sound.preload='none';sound.volume=.85;
 const note=document.createElement('aside');
 note.id='route87';note.hidden=true;
 note.innerHTML='<div role="status"><b>五颗星星集齐啦！</b><span>沿着光路推开房门，来看看我的项目经历吧。</span></div><button class="say87" aria-label="播放语音提示"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12"/></svg></button><button class="follow87">跟随光路 ↗</button>';
 stage.append(note);
 const speaker=note.querySelector('.say87'),line=note.querySelector('span');
 const text=line.textContent;
 let voiceEnabled=!embedded;
 function stopVoice(){if(!sound.paused)sound.pause();if(sound.currentTime)sound.currentTime=0}
 window.addEventListener('message',e=>{
  if(embedded&&e.source===parent&&e.data?.kind==='victor:sound'){
   voiceEnabled=e.data.enabled===true;
   if(!voiceEnabled)stopVoice()
  }
 });
 function speak(){
  if(!sound.paused){stopVoice();return}
  sound.currentTime=0;
  sound.play().catch(()=>{line.textContent=text})
 }
 function playing(){speaker.setAttribute('aria-label',sound.paused?'播放语音提示':'暂停语音提示');speaker.setAttribute('aria-pressed',String(!sound.paused))}
 sound.onplay=sound.onpause=sound.onended=playing;
 speaker.onclick=speak;
 note.querySelector('.follow87').onclick=startExit;
 function clear(){
  clearTimeout(timer);turn=null;stopVoice();note.hidden=true;
  if(mesh)mesh.visible=false
 }
 function resetTrail(){clear();first=true;lastStart=null;started=0}
 function interrupt(){turn=null}
 function hide(){clear();paused=true}
 function reveal(earned){
  if(paused||!inRoom()||!exploration.complete||departure||!stage.clientWidth)return;
  first=false;
  if(earned&&sitting)stand();
  climate.escape();climate.dismiss();
  const now=performance.now();
  started=now;
  note.hidden=false;
  if(earned&&voiceEnabled)speak();
  clearTimeout(timer);timer=setTimeout(()=>{if(!note.contains(document.activeElement))note.hidden=true},12500);
  if(interior()&&!sitting&&!drag&&!gesture&&!stride.walking){
   const {x,z}=room.userData.exit,dx=x-walk.x,dz=z-walk.z;
   const angle=Math.atan2(-dx,-dz),delta=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw));
   const goal=bound(Math.atan2(3.93,Math.hypot(dx,dz))*.88,.32,.63);
   turn={now,yaw,pitch,zoom,delta,goal};
  }
  refresh()
 }
 function create(){
  // One transparent, non-pickable batch. UV y increases towards the door.
  const g=new T.PlaneGeometry(.82,.86);
  g.rotateX(-Math.PI/2);
  g.setAttribute('order87',new T.InstancedBufferAttribute(new Float32Array(72),1));
  const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{t:{value:0},motion:{value:0}},
   vertexShader:`varying vec2 v;varying float id;attribute float order87;
    void main(){v=uv;id=order87;
     gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 v;varying float id;uniform float t,motion;
    void main(){
     vec2 p=v-.5;
     float arrow=length(vec2(max(abs(p.x)-.165,0.),p.y-.065+.76*min(.165,abs(p.x))));
     float wave=mix(.68,.5+.5*cos(5.*t-id*1.3),motion);
     float halo=exp(-11.*dot(p,p))*(1.-smoothstep(.26,.50,length(p)));
     float edge=1.-smoothstep(.018,.036,arrow);
     float a=halo*(.34+.32*wave)+exp(-14.*arrow)*.55+edge*.8;
     vec3 rgb=mix(vec3(1.,.55,.05),vec3(1.,.96,.68),edge);
     gl_FragColor=vec4(rgb,clamp(a,0.,1.)*mix(1.,smoothstep(-.8,0.,t*12.-id),motion));
    }`
  });
  mesh=new T.InstancedMesh(g,mat,72);mesh.frustumCulled=false;mesh.renderOrder=8;
  mesh.name='door-trail';mesh.count=0;scene.add(mesh)
 }
 function route(){
  const dest=room.userData.exit,way=stride.exitPath();
  if(!way.length){mesh.count=0;return}
  lastStart=walk.clone();chair=room.userData.extras[16].node.position.clone();
  const pts=[walk,...way,{x:dest.x-.32,z:dest.z}];
  const dummy=new T.Object3D();
  let distance=.25,count=0;
  // Space from the threshold backwards so the chevrons stay put while walking.
  for(let i=pts.length-1;i>0;i--){
   const a=pts[i],b=pts[i-1],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
   if(len<.001)continue;
   while(distance<len&&count<72){
    const x=a.x+distance*dx/len,z=a.z+distance*dz/len;
    dummy.position.set(x,.078,z);dummy.rotation.y=Math.atan2(dx,dz);
    dummy.updateMatrix();mesh.setMatrixAt(count++,dummy.matrix);distance+=.72
   }
   distance-=len
  }
  const order=mesh.geometry.getAttribute('order87');
  for(let i=0;i<count;i++)order.setX(i,count-i-1);
  order.needsUpdate=true;mesh.count=count;mesh.instanceMatrix.needsUpdate=true
 }
 function draw(){
  const active=!paused&&inRoom()&&exploration.complete&&!exploration.pending&&!dialog.open&&!grip&&!document.hidden&&stage.clientWidth>0;
  if(!active){if(mesh)mesh.visible=false;return}
  if(first&&!departure)reveal(false);
  if(!mesh)create();
  if(!departure&&(!lastStart||walk.distanceTo(lastStart)>.34||!chair.equals(room.userData.extras[16].node.position)))route();
  mesh.visible=true;
  const now=performance.now();
  if(turn){
   const t=reduce.matches?1:bound((now-turn.now)/1050,0,1),k=t*t*(3-2*t);
   yaw=turn.yaw+turn.delta*k;pitch=turn.pitch+(turn.goal-turn.pitch)*k;zoom=turn.zoom+(.81-turn.zoom)*k;
   if(t>=1)turn=null;else refresh()
  }
  const age=(now-started)/1000;
  const moving=!reduce.matches&&(age<10||!!departure);
  mesh.material.uniforms.motion.value=moving?1:0;
  mesh.material.uniforms.t.value=age;
  if(moving&&!turn&&!departure&&!stride.walking&&!drag&&!timerFrame)
   timerFrame=setTimeout(()=>{timerFrame=0;refresh()},55)
 }
 let timerFrame=0;
 function pause(){clearTimeout(timerFrame);timerFrame=0;hide()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice();interrupt()}else refresh()});
 document.addEventListener('pointerdown',interrupt,true);
 document.addEventListener('keydown',interrupt,true);
 canvas.addEventListener('wheel',interrupt,{passive:true});
 dialog.addEventListener('beforetoggle',e=>{if(e.newState==='open')clear()});
 return {draw,reveal,clear,interrupt,reset:resetTrail,pause,resume(){paused=false}}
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
  for(const m of meshes)m.material=(m.userData.t===8||labels.has(m.userData.t))?white:black;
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
 stride.cancel();stride.releasePose();
 const before=sitting?.before||snapshot();
 if(mode!=='inside')go('inside');
 if(id===16)for(const k of [200,201,202,206]){const d=room.userData.extras[k];d.token=(d.token||0)+1;positionPart(d,0)}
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
const readings=[["狐说 · 纪念哈贝马斯", "一、引言", ["2026年3月14日，德国思想家尤尔根·哈贝马斯逝世。九十六载人生中，这位法兰克福学派的第二代核心，以其公共领域理论、交往行为理论与有效性宣称理论等丰硕理论成果，深度扩充了媒介的功能的内涵。在他的理论关照下，媒介不再仅仅被视为一种单一的传播工具而存在，而是作为社会建构的一部分，发挥培育公共舆论、监督公共权力以及构建公民社会的作用。", "早在20世纪60年代，哈贝马斯便在《公共领域的结构转型》一书中指出了在政治权力和资本权力作用下公共领域面临的再封建化处境。六十年后，当翻开哈贝马斯逝世前的最后一本著作《公共领域的新结构转型》，我们或许得以从中窥见在数智传播技术日新月异的当下，原有的守门人机制的消失致使公共领域变得嘈杂，原有的协商机制在不同声音的碰撞中逐渐走向失能。"], "article.html"], ["狐说 · 纪念哈贝马斯", "二、哈贝马斯之问：新媒体赋权为何未能带来更优质的公共讨论？", ["新媒体技术的日新月异，改变了公共领域的媒介传播方式，但似乎并没有带来更加优质的公共讨论。", "传统意义上的公共领域，是一种相对单向的、高门槛的传播途径：无论是独属于上流贵族社会的时事沙龙，还是由有产男性市民精英主导的咖啡馆讨论，都具备一定的阶级排他性。传统的大众媒体经由专业媒体机构、职业从业者集中生产、编辑把关而成，产生的内容受到严格的新闻专业主义限制，本质上是少数机构向大量匿名受众单方向传递信息的过程，受众处于被动接收状态。在这样一种“守门人”机制的作用下，受众在公共领域中的发言权虽然有限，但经由专业把关生产出的内容仍然能够提供相对理性的公共讨论结果。", "然而新媒体技术的不断普及，很大程度上改变了传统公共领域的形式与结构：新媒体构建起平台化、全天候、跨地域的虚拟社交空间。人、信息、媒介与社会达成一种“脱域”式融合。[1]只需一部手机，用户便可参与到公共领域的讨论中，并能够从单向的内容接收者变为兼具内容生产与接收的主体。“它们（新媒体）从根本上改变了迄今为止在公共领域普遍存在的传播模式，因为它们在原则上赋予所有潜在用户以权力，使其成为独立和平等的作者。”[2]新媒体时代的公共领域似乎正越发脱离权力、阶层与资本的桎梏，走向平等参与与平等赋权。", "这似乎本该是哈贝马斯所期望的公共领域呈现的特征。然而，哈贝马斯对这样的转变却并不乐观。如今的公共领域讨论似乎并未由于赋权与参与范围的扩大呈现出更多元理性的观点。以哈贝马斯逝世这一事件为例：有些人在朋友圈致以哀悼，有些人则抨击这样的哀悼为“不懂装懂”，人们纷纷各抒己见，却仿佛在各说各话，甚至由于观点的不同吵得不可开交，然而，并没有有价值的共识从中形成。随着人们公共讨论中的声音日益走向不和谐，意见领域也越发充斥着噪声。在这样的环境下，人们选择加入同观点者构成的群组，屏蔽与自身所持观念不同的声音。因此，在如今的公共领域中，看似平等的讨论并没有带来更多元的理性，反而使人们走向了极化的两端。", "哈贝马斯认为，一个很重要的因素是公共领域与私人领域在此过程中的模糊：自媒体与流媒体的出现，使得每个人有机会在自发意见的随意交流中实现发声，短视频、图文动态等形式的媒体只需随手的编辑与发送，就能轻易地将原本在印刷媒体时代与大众媒体时代仅会出现在私人交流中的内容输入到公共领域中。“公共和私人都被重构为信息和象征性内容的领域，它们在很大程度上脱离了物理区域，并与不断发展的通信技术交织在一起，创造了一种非常不稳定的情况。”[3]", "与此同时，内容生产者的平民化与内容生产的即时性、去组织化使得新媒体环境中很难像传统大众媒体中的新闻工作者与机构一样，成为内容的“守门人”，保障公共商谈的流畅性与质量。由此而来的后果是公共领域与私人领域的边界逐渐消失，公共领域作为独立的理性批判空间的地位也无法得到保障。而越来越难以共存的多元观点、越来越情绪化的对话与被排斥的异见等因素，致使公共讨论走向封闭对立，公共领域的包容性逐渐丧失。", "同样不容忽视的一个因素是资本与权力的隐形影响。早在《公共领域的结构转型》中，哈贝马斯就曾指出，“大众传媒塑造出来的世界所具有的仅仅是公共领域的假象，即便是它对消费者所保障的完整的私人领域，也同样是幻象”。", "这样的现象在新媒体时代越发被放大：权力为强化其自身合理性，对公共议题进行隐性的筛选与引导，从而达成对舆论的操纵——“空降”热搜的时事热点、部分话题下的“人机”评论区等都是这种社会控制客观存在的体现；资本则为实现其流量层面的逐利目的，进行流量操纵，推动公共事件的娱乐化、情绪化；为了实现点击率的最大化，平台持续推送强化用户原有观点的内容，构建信息茧房；人们的互联网行为在无形中被资本与权力操纵下的平台所影响。一项针对25000名美国推特用户的研究就发现，随着用户行为趋势的变化，平台会通过影子封禁的方式限制其内容的可见度。[4]在资本与权力的双重影响下，公众逐渐被算法、流量与情绪裹挟，而失去了独立判断、批判性思考的能力，从理性的批判者退回为被动的消费者。公众——这个公共领域中最直接的参与者身份的变化，折射出公共领域的衰退与其作用的弱化。", "在算法、技术、资本、权力、用户心理等多方面因素的共同作用下，平台与用户间复杂的、多向的生态，带来了公共领域的巨大转型与公共性的异化。"], "article.html"], ["狐说 · 纪念哈贝马斯", "三、从赋权到离心：数智传播如何侵蚀协商民主的根基", ["60多年前，哈贝马斯在提出公共领域这一概念时，便将其界定为一种对于公共事务进行理性的自由的讨论、形成舆论，从而对国家、政府权力进行监督与制约的一种机制。在西方资产阶级民主思想的基础上，哈贝马斯又将民主的意义向深远的方向作出了进一步延伸，即真正的民主需要通过自由、平等、理性的对话与协商，形成公共意志监督国家公权力的运行，并向制度层面上转变。而公共领域作为一块不受权力、资本与私人利益所侵蚀的空间，其本身就是舆论产生与协商进行的重要场所。 “人们自由地进出这一场域，对公共话题自由表达，采取公共行动，捍卫公共利益。”[5]", "然而，正如哈贝马斯在《公共领域的新结构转型》中所言，“许多做法只有在参与者做出某些理想化假设时才会奏效”，这样的民主设想在实践过程中困难重重。一方面，它假定了参与讨论的主体自由、平等，并假定了他们都能够以一种理性、包容的态度，参与到对于不同观点的公共讨论中，以达成相互理解的理性共识。另一方面，它对于公共领域本身也有着极高的要求，即公共领域本身必须能够杜绝政治、资本等元素的影响，而提供一个绝对客观、包容的意见环境。只有在这样的条件下，似乎才能真正达成绝对民主的协商。", "但在现实的政治生活中，资本、权力等元素对话语权与舆论构建仍然有着至关重要的影响，并越发在公共领域中影响着人们的观点和立场。正如哈贝马斯对于特朗普的叙述：“每天他都在通过推特寻求民粹主义追求者的认同之后，政治已经陷入了持续的公众两极分化的漩涡”，其本身既是美国国家权力的象征，又是公共领域的意见领袖；他通过通过社交媒体煽动情绪、呼喊口号，并尝试对司法、媒体等独立的权力与监督机构加以控制。这表明，当资本与权力高度集中的情况下，公共领域作为对舆论影响力巨大的一块讨论空间，必然成为权力中心塑造自身合法性的重要方式，无论是直接的占领、削弱监督机制与监督权力，还是通过潜移默化的公关与宣传构建其所需要的舆论环境，都是公共领域在现实政治生活中难以独立客观存在的体现。", "随着新媒体时代公共领域的变迁，更多人获得了接入公共讨论、发表自身意见的机会，然而，其不但没能打破权力与资本对公共领域的侵蚀，反而带来了新的问题。新媒体时代多样的媒体内容供应与使用者多元的观点，为长期的批判性和无偏见舆论提供了先决条件，但这种用户层面上的自我赋权，也导致了“用户在并不充分掌握自媒体使用方式的情况下，产生了极强的对传统媒体的离心力”[6]。这种离心力使得获得了越来越多话语权的人们不愿再受到权力主导的内容把关机制的束缚，形式上，这诚然是赋予了公众更多的表达权利；然而实际上，人们的视野、政治素养、思考水平等因素，并不完全能够支撑其充分参与公共协商，向公共领域输入的噪声远大于有益的观点。与此同时，越来越多的信息与声音带来了对公共媒体与其生产新闻内容的的不信任，这种不信任并未带来对公权力监督的加强，反而造成了公众对政府的怀疑，因而减少对政治事务相关的严肃媒体内容的关注，严肃新闻的影响力下降。这一过程伴随着人们在碎片化的媒体浪潮中对严肃政治内容处理能力的下降，造成了公共领域政治讨论中某种形式的真空：公众被困于自己观点的回音室的孤岛内，而难以形成有效的协商与共识；公共领域呈现出消费主义和大众文化的面貌，而逐渐衰落，失去公信力。[7]民主的外延似乎拓宽了，但不同群体之间的裂隙并未因此弥合，反而有了扩大的趋势。"], "article.html"], ["狐说 · 纪念哈贝马斯", "四、回声与反思：制度重建能否拯救公共领域？", ["哈贝马斯作为公共领域理论的奠基人，当他站在数字时代日益分裂和碎片化的公共领域的废墟上回望时，期望的是能够通过制度化的设计与标准建构，通过法律化来建立规范的媒体结构，来保障内容的真实性与质量，从而使“公共领域具有包容性，并使公众舆论与意愿的形成具有协商性”[8]。由此可见，他希望能够通过规则的重建来将日益破碎分裂的公共领域实现重构。", "然而，正如沙巴尼批判性地指出，“在生活世界的过程中，主流媒体协调和影响了政治和行政领域的行动，使这些系统失去了基于围绕更普遍的利益的协议的规范性监管……主流媒介对于生活世界的共识驱动的商谈预警有一种同质化的效果，这种效果产生于可普遍化的利益的超越性特征”[9]，换言之，主流媒介本身会对使用主体间的商谈产生潜移默化的影响，从而难以真正达成共识与规范。凡是主流媒体的内容与形式产生的变化，必然相伴着社会结构的一定变迁，也必然伴随着资本权力与政治权力的重新分配。而其对媒体商谈亦不免产生影响。在新的媒介土壤与主流媒体变化之下，主体间商谈伦理的形式、规范与公正也会在潜移默化中产生根本的变化，而原有的规范和伦理，能否仅通过制定法规这样类似于“打补丁”的方式达成这种变化，仍然值得我们思考。", "而在新媒体深刻影响的公共领域之中，“守门人”的机制与形式并非如哈贝马斯所言完全消失，而是以一种更加深刻的方式，在无形之中筛选进入公共讨论的话语。只不过，这种筛选的标准不再是话语的质量与内容，而是纯粹的观点与立场：公共领域依照其政治正确的原则与公共领域的需要，筛选着进入公共讨论的话语，并在这之上达成某种表面上的共识。在涉及到黑人、犹太人、性少数群体的讨论中，即便有人会对于其主张有不同看法或态度，也会由于公共领域的政治正确原则而难以正面阐释自己的观点。在这样的运作机制上，主体在接入网络讨论的公共领域时，并非纯粹自由的表达者，而不免用话语来为自己戴上面具，以寻求特定的目的或免于成为众矢之的。"], "article.html"], ["狐说 · 纪念哈贝马斯", "五、未竟的追问：哈贝马斯留给数智时代的遗产", ["从20世纪60年代到今天，在60余年的变迁中，公共领域历经了由印刷媒体到数字媒体的嬗变。哈贝马斯敏锐地捕捉到了这样的过程中公共领域结构的变化，在晚年，又一次执起笔，写下对守门人消失、公域私域模糊、协商舆论失能等问题的思考，作出了相当准确的论断。公共领域的变迁并不是线性的，而是在连接方式、筛选机制与符号体系层面上产生了性质上的改变，哈贝马斯笔下的解决方案更多地停留在制度化重建的旧框架中，其历史局限性很大程度上体现于对互联网认识的滞后。", "而比起探究如何修补原有的公共领域，对于如今的数智时代而言，我们需要的，或许是如何在数字基础设施上重建公共性的新可能。而哈贝马斯—这位思考贯穿了六十余年的哲人，在他的最后一部著作中，与其说给出了答案，不如说为后来者留下了一个未竟的追问。"], "article.html"], ["RED Bridge · 文档节选", "社交场景里的英语学习", ["RED Bridge是面向小红书现有内容社区的AI功能迭代。产品以用户主动选择的English频道和英语沉浸模式为入口，优先推荐与个人兴趣和英语水平相匹配的优质英文笔记及视频，并提供原文阅读、语境释义、社交表达、语言收藏、练后反馈和原声学习等辅助功能。目标是将语言学习自然融入日常内容消费，降低寻找材料与参与跨语言互动的成本。", "团队通过MediaCrawler等工具采集小红书710篇笔记、4569条评论和B站100个视频、900条评论，共6279条研究记录。采用文本主题建模、语义分类及20条典型评论近读相结合的方法，分析英文内容供给、英语学习痛点和竞品使用体验。研究发现，在严格口径下仅5篇笔记包含可确认的纯英文文本，其中2篇达到拟定质量门槛；用户原话也体现了对局部理解、自主表达、轻量复习与字幕控制的期待。", "基于研究，最终V2.0原型将合格英文内容供给与可逆阅读作为核心，新增英文原声学习，弱化固定周期成长报告，形成七项功能。团队已完成离线高保真Demo及16组交互验收。产品定位、研究分析、竞品比较、功能规划和关键原型在正文展开，完整50张原型截图收录于附录。"], "bridge/index.html"], ["少年新闻报 · 红山玉龙", "一铲挖出“黑铁钩”", ["你可能好奇，C形龙是怎么被发现的呢？", "1971年，18岁的内蒙古青年张凤祥在整理自家土地。一铲下去，他摸出一个沉甸甸、弯钩似的硬家伙。", "几天后，它外面的泥壳和污垢一点点磨掉，里面竟露出温润的墨绿色玉石，既像龙，又像一只弯腰的大猪。张凤祥的父亲赶紧把它送到文化馆，可它在库房里沉睡了十多年。", "1984年，牛河梁红山文化墓葬出土玉猪龙，工作人员这才想起它。专家最终确认，这是一件五千多年前的红山文化玉龙。", "它被誉为“中华第一龙”，目前还是中国国家博物馆中禁止出境的文物。"], "edition/paper9.html"], ["少年新闻报 · 红山玉龙", "是龙？是猪？还是啥", ["这条玉龙高26厘米，用墨绿色的玉雕成。", "它的外观很有趣：身体弯弯的，好像英文字母“C”。而最有趣的是它的头：脑袋大大的，嘴巴向前伸，鼻头圆圆的，模样很像一只憨厚的小猪；可是脖子后面又有长长的鬣鬃，尾巴向上卷起，身体也像一条准备腾空的龙。", "它为什么长这样？专家还没有统一答案。有人认为，对自然的崇拜使得野猪成为了红山先民心里的“神兽”；也有人认为，龙的形象还吸收了熊、蛇、鳄鱼等动物的特点。", "或许，先民想把各种动物的长处集中起来，创造出一种更强大的神兽。"], "edition/paper9.html"], ["少年新闻报 · 红山玉龙", "传承千年的玉龙", ["红山文化中，不但出土了C形龙，还出土过不少玉猪龙等龙形玉器。目前已知的玉龙足足有30多件。", "它们不但出现在红山文化考古发现里，还有的来自春秋战国、秦代甚至清朝的墓葬中，成为了当时人们眼中的“稀世珍宝”。", "今天，C形玉龙已经成为红山文化的一张“名片”，道路护栏、景观灯、博物馆广场……到处都有它的身影，“玉龙故乡”成为当地的文旅名片。甚至，华夏银行的标志也以红山文化玉龙为灵感。"], "edition/paper9.html"], ["少年新闻报 · 月球地图", "月球的“成长故事”", ["这本“成长手册”，记录了月球的哪些“成长故事”？", "新图一共标出13519个撞击坑、81个撞击盆地、14类构造和17种岩石。圆坑记录小天体的撞击，大片月海和岩石，则保存着远古火山活动的痕迹。", "这本“成长手册”还校准了“月球时钟”。最新的研究证明，月球约20亿年前仍有火山活动。科学家因此调整年代界线，把月球晚期历史分得更细。", "“物质清单”也更新了。科学家在月球上的南极—艾肯盆地，识别出辉长苏长岩，这是一种可能来自月球深处的物质。富含稀土、磷等元素的克里普岩，分布也可能比过去估计的更广。"], "edition/paper10.html"], ["少年新闻报 · 月球地图", "“成长手册”怎么做？", ["画月球地图，可不是照着照片描一遍。", "科研人员收集探测任务取得的地形、影像、矿物等数据，再结合嫦娥五号、六号带回的样品，判断地貌形成的时间和原因。", "团队还根据图片的尺寸和比例尺了制定取舍标准：直径达到10公里的撞击坑通常才画入，月溪、月堑和断裂也要达到相应长度；较小却重要的特征，则特别保留。", "地图的符号、图例和颜色采用了我们国家的自主标准，并按照“新浅老深”的原则上色：年轻地层颜色较浅，古老地层颜色较深。", "这样一来，图片既清晰又美观，让人一眼就能看到月球的“成长经历”。"], "edition/paper10.html"], ["少年新闻报 · 月球地图", "月球探索新起点", ["这份成长手册里，对于背对我们的月背，我们有了新的认识。", "嫦娥六号实现人类首次月背采样。新图把采样点放进全月环境，标出月背较年轻的月海玄武岩年龄，记录当地火山活动。", "科学家由此一小份样品放进整个月球的故事里比较，了解月背和正面为何不同，开阔我们对于这片“未知之地”的视野。", "未来，新图还可以帮助科学家选择着陆地点、规划月球科研站、寻找资源，还能研究月壳厚度、岩浆活动和月球内部变化等。各国研究者也有了一幅交流发现、提出问题的新底图。"], "edition/paper10.html"], ["少年新闻报 · 蓬莱仙境", "传说中的蓬莱，美得像童话", ["在古人的想象里，蓬莱仙境位于东海之中，是神仙们居住的地方。", "那里有多美呢？根据《山海经》里的记载，蓬莱山上的鸟兽全是白色的，宫殿是用黄金和白银建成的，树上结的果子吃了能让人长生不老。", "光是想象一下，都觉得美呆了！", "大诗人李白就超级向往蓬莱，他在诗里写道：”我思仙人，乃在碧海之东隅。”意思就是：“我思念的仙人呀，就在碧海东边的蓬莱仙境里呢！”", "苏轼更是在亲眼看到蓬莱海市蜃楼后，激动地写下“东方云海空复空，群仙出没空明中”——东方的云海空濛辽阔，神仙们就在那空明之中若隐若现，好像随时都会走出来跟你打招呼一样！"], "edition/paper11.html"], ["少年新闻报 · 蓬莱仙境", "古人为什么这么痴迷蓬莱", ["古人这么痴迷蓬莱仙境，主要有两个原因。", "想要长生不老。古代皇帝们，比如秦始皇、汉武帝，坐拥天下，什么都不缺，唯一怕的就是\"会老、会死\"。他们听说蓬莱有长生不老药，就派了很多人出海去寻找，", "汉武帝还专门在海边建了一座小城，取名叫\"蓬莱\"，天天盼着能看到仙山。当然，他们最后都没找到，因为根本没有什么长生不老药。", "向往自由自在的神仙生活。神仙们无忧无虑，想去哪儿就去哪儿，多逍遥呀！", "就像八仙过海那样，想怎么过海就怎么过海，各显神通，多带劲！"], "edition/paper11.html"], ["少年新闻报 · 蓬莱仙境", "海市蜃楼——蓬莱是\"变\"出来的", ["其实，古人之所以觉得蓬莱是仙境，很大程度上是因为他们看到了一种神奇的自然现象——海市蜃楼。", "蓬莱这个地方，在山东半岛的最北端，三面环海。", "春夏之交，海面上的空气温度和上面的空气温度不一样，光线在经过不同温度的空气时，就会发生折射，就像你把一根筷子插进水里，筷子看起来像断了一样。", "这样一来，远方的岛屿、城市、楼阁的影像，就被\"搬\"到了半空中，看起来就像一座漂浮在空中的仙山！", "古人不懂科学，看到海面上突然出现高楼大厦、车水马龙，以为是神仙显灵了，于是就把那片海域想象成了神仙居住的地方。"], "edition/paper11.html"], ["少年新闻报 · 数学皇冠", "数学界的“诺贝尔奖”", ["菲尔兹奖称为“数学界的诺贝尔奖”。实际上，它比诺贝尔奖的要求更苛刻。", "它每4年才颁发一次，每次最多只发给4个人，而且获奖者必须不满40岁。从1936年设立到现在，全世界只有60多位数学家拿过这个奖。", "当地时间7月23日，在美国费城举行的2026年国际数学家大会开幕式上，中国数学家邓煜、王虹获得第21届菲尔兹奖。", "邓煜1989年出生，中学时就拿到国际数学奥林匹克竞赛的金牌，被保送进入北京大学数学科学学院。王虹1991年出生，16岁考入北京大学。", "这是中国籍数学家首次摘得这一国际数学界最高荣誉，中国也由此成为亚洲首个同一届诞生两位菲尔兹奖得主的国家。"], "edition/paper12.html"], ["少年新闻报 · 数学皇冠", "攻克“超级难题”", ["王虹和邓煜解决的，是困扰数学家上百年的超级难题。", "王虹攻克的是“三维挂谷猜想”。", "什么意思呢？想象一下：你手里拿着一根针，想让它在空中旋转，转到所有方向。这根针扫过的空间，最小能有多小？这个问题难倒了一代又一代数学家。王虹用一篇127页的论文，证明了这个猜想。", "邓煜解决的是“希尔伯特第六问题”的一部分。", "这个问题更“烧脑”：我们身边的空气由无数个微小粒子组成，每个粒子都在乱撞乱跑。但为什么这么多粒子凑在一起，却表现出稳定的“流动”规律？邓煜用数学方法，证明了从微观粒子的运动，可以推导出宏观流体的运动方程。"], "edition/paper12.html"], ["少年新闻报 · 数学皇冠", "怎么学好数学", ["他们到底怎么学好数学的？总结起来就是三点：", "首先，真的热爱。", "王虹一开始学的不是数学，而是地球与空间科学。但她太喜欢数学了，靠自学，转到了数学科学学院。她在法国留学期间曾学过建筑学，但发现自己还是喜欢数学，于是将所有精力都投入到数学上。", "其次，不怕困难、坚持到底。", "王虹说：“成功的秘诀可能是坚持和运气。在运气不好的时候多坚持一下，时间长了就会有好的运气。”邓煜也说过：“对数学专业的学生来说，唯一能对抗焦虑的，就是持之以恒的努力。”", "还有，敢于挑战“不可能”。", "他们选择的都是百年没人解决的难题，就像爬上一座没人登顶过的山，最终摘下“数学皇冠”。"], "edition/paper12.html"], ["少年新闻报 · 八仙传说", "八个凡人扮神仙", ["这部电影不讲八仙成仙之后的故事，而是聚焦在他们成仙之前。", "故事发生在蓬莱仙境——一座神仙和凡人一起生活的奇幻城市。", "吕洞宾、钟离权、张果老、铁拐李、何仙姑、韩湘子、曹国舅、蓝采和，这八个人本是普普通通的市井小民。他们为了赚钱，假扮神仙混进蓬莱，打算偷走藏宝阁里的宝物。", "可没想到，他们竟被百姓当成真神仙，只好硬着头皮帮忙：白天帮人捉贼，晚上偷偷挖地道。笑料一个接一个，最后还意外撞破了一个惊天大阴谋，被迫和真正的神仙斗智斗勇。", "电影里，神仙也要打卡上班、冲KPI（业绩考核），和我们身边的真实生活一模一样。"], "edition/paper13.html"], ["少年新闻报 · 八仙传说", "故事“反套路”", ["为什么这部动画这么火？原因有三个。", "故事太反套路了。以前的八仙故事总是讲他们神通广大、腾云驾雾，但这部电影里的八仙，全是满身缺点的小人物，但关键时刻却能团结起来，用普通人的智慧战胜神仙。", "第二，画面太美了。电影里的蓬莱仙境，参考了中国古画中的青绿山水，每一帧都像一幅画。巨鳌驮岛、云海仙府……看得人目不转睛。", "第三，笑点与泪点齐飞。前半段笑到肚子疼，后半段又让人感动得想哭。那句“做对的事就好”的台词，让很多大人都红了眼眶。"], "edition/paper13.html"], ["少年新闻报 · 八仙传说", "“八仙”传说从哪儿来", ["有意思的是，八仙里好几位在历史上真有其人。", "比如吕洞宾，历史上是唐朝末年的一位文人；张果老在《旧唐书》里有记载，唐玄宗曾请他到皇宫做客；韩湘子就是大诗人韩愈的侄孙。", "唐宋时期，“八仙”的故事开始有了零星的传说。到了元朝，戏曲里“八仙”频繁登场。", "到了明朝，一位叫吴元泰的作家写了《东游记》，才正式把这八个人固定下来。从此，“八仙过海”的故事就在民间广为流传，成了中国人最熟悉的神话之一。", "凡人也能成仙，普通人也能做了不起的事——这就是《八仙！》最想告诉我们的道理。"], "edition/paper13.html"], ["少年新闻报 · 延边明太鱼", "“应援神器”是一条鱼", ["同学们，你们见过这样的啦啦队吗？", "不拿荧光棒，不摇小旗子，而是举着一条鱼，在球场边整齐挥舞！", "今年夏天，“东北超”足球赛的赛场上，延边啦啦队的姑娘们身穿漂亮的朝鲜族传统服饰，人手两条风干明太鱼，跟着鼓点上下翻飞。明太鱼干在灯光下划出一道道弧线，像海浪一样壮观。", "更妙的是，这“应援神器”不光能加油，还能吃！散场后，球迷们直接撕下一块鱼肉塞进嘴里，边吃边点赞：“又好玩又好吃，绝了！”", "“东北超”赛场变成了一场热闹的“美食大会”。"], "edition/paper14.html"], ["少年新闻报 · 延边明太鱼", "这是一条什么鱼", ["明太鱼的学名叫黄线狭鳕，是货真价实的鳕鱼家族成员。你平时吃的“红烧鳕鱼”，主角很可能就是它。", "明太鱼和冷面、烤肉并称延边“三大美食标杆”。每年冬天，当地家家户户屋檐下都挂满风干明太鱼，经过冻融和风霜，鱼肉变得紧实有嚼劲。吃的时候用木槌轻轻一敲，手撕成一条条，蘸上特制的辣椒酱——那滋味，绝了！", "鱼肠和鱼籽能做鱼酱，鱼皮和鱼骨烘成零食，一条鱼从头到尾被安排得明明白白。2021年，朝鲜族明太鱼烹饪技艺还入选了吉林省非物质文化遗产呢。", "延边当地有句俗话：“冷不过珲春冬天，暖不过明太鱼汤。”一碗热腾腾的明太鱼汤下肚，再冷的天也不怕。"], "edition/paper14.html"], ["少年新闻报 · 延边明太鱼", "经济发动机", ["明太鱼不只是餐桌上的美食，它还是延边的“经济发动机”。", "延边是全国最大的干制明太鱼加工区，每年加工明太鱼6万多吨。40多家加工企业把一条鱼变成了无数种产品——硬板明太鱼、手撕鱼干、明太鱼酱……远销全国乃至海外。", "“东北超”火了之后，明太鱼的销量直接翻了3倍！延吉西市场的明太鱼摊位前排起长队，周末一天能卖上千条。有大连的球迷专程坐车来延边，就为了买几条明太鱼当伴手礼。", "更厉害的是，一条小鱼还带火了整个延边的旅游。", "6月份，延边旅游搜索量涨了近3倍，接待游客超过115万人次。赛场上的“鱼浪”变成了文旅热潮。"], "edition/paper14.html"], ["校园饮水机 · 调研节选", "按钮，按下去了吗？", ["根据个人的使用与观察结果，一些按钮式的饮水机存在按钮手感不清晰的问题，在按压时难以判断是否按下了按钮，在接水时这一问题对体验的影响并不大，但在关闭时，容易导致一次按压无法停止出水，导致水溢出来等问题。、", "而在按钮触感不清晰的情况下，系统对按下按键的响应往往也存在0.5-1秒的延迟。这一延迟时间并不长，但对于学习中的同学们来说，处于一种高度神经紧张的状态下，加上按钮难以提供清晰的手感以供判断是否已按下了按键，很容易将这一延迟错判为没有按下按键，从而再次按键重复执行。", "现有的研究成果也印证了这样的发现：王茜（2016）的情景描述中明确写道：“先按热水按钮，但按钮不灵敏，按了两三下才出水”[1]。而卞甘甜（2016）则从人机匹配角度指出，在饮水机操作层面应形成“自然匹配”，否则会增加大脑信息加工时间与失误。[2]", "这一问题根源在于机械开关触感设计不足，且长期使用后灰尘、供电问题加剧，缺乏长效护理；控制芯片存在处理延迟，且未设置“响应期间忽略重复指令”的基本逻辑设定，缺乏必要的安全保护；缺乏即时反馈通道（如灯亮、蜂鸣等），用户只能依赖出水动作确认。单从设计逻辑的层面看，我认为这种响应延迟的存在并不必要：既不能给予用户指示，也不存在安全层面的意义。如果确因技术原因无法避免这样的延迟，可以在设置里自动忽略多余的操作。"], "edition/study.html"], ["校园饮水机 · 调研节选", "水会从哪里出来？", ["在日常生活的观察中，我发现，部分饮水机的出水口并不外露，在使用杯口较窄的杯子时，有时难以直接对准位置，且出于卫生和公德心的考虑，不会直接用杯口对着出水口，一般都是放在下方，水流（尤其是热水）飞溅在杯壁上，不但影响使用，而且容易造成烫伤。", "在这一问题上，学者卞甘甜（2016）的测量结果给了我具体的数据支持：取水处高42cm，水杯高度在15~30cm之间，这个高度放置在取水台上接取热水时热水容易飞溅，因此很多同学选择手持水杯取水。她提出的解决方案是在热水口侧面加装可收起平板，或设置伸缩式出水口。", "而在我看来，问题核心在于未考虑杯型多样性与纵深方向定位缺失。即便出水口外露，用户仍不清楚杯子应放置在离出水口多远的距离。我认为可以通过在对应的接水处，参照市面上一般杯子的尺寸，画出一个放置区域，提示使用者将杯子放在合适的位置。卞甘甜提出的伸缩式出水口能同时解决对准与卫生问题。"], "edition/study.html"], ["少年新闻报 · 城市新鲜事", "能坐公交的“馕卡”", ["最近，新疆乌鲁木齐一张圆乎乎、金灿灿的“馕（náng）卡”走红了。", "它的造型就像刚出炉的小馕，连微焦的颜色和馕针花纹都很逼真。", "馕是新疆传统食品，它的制作技艺还是国家级非物质文化遗产。设计者花近半年时间，用软陶手工塑形，把家乡味道装进直径约5厘米的小卡片。每张卡纹理不同，还配有挂绳和可拆卸的“芝麻”，可以自己装饰。", "它可不只是纪念品：卡内装有全国交通互联互通芯片，能在全国330多个城市刷卡乘坐公交和地铁；在乌鲁木齐使用，还能享受九折乘车优惠。", "人们带着“馕卡”穿行各地，就像随身携带一张会“旅行”的新疆名片。"], "edition/paper11.html"]];
const effects={plant:2850,pillow:820,rock:1650,spin:1570};
const isSlide=e=>['drawer','hinge','reading'].includes(e?.type);
const canCarry=t=>[1,9].includes(t)||['cup','fruit','collectible'].includes(room.userData.extras[t]?.type);
const gentle=matchMedia('(prefers-reduced-motion: reduce)');
let watering=null,opening=null;
function playProp(e){
 if(e.type==='plant')watering=e;
 if(e.type==='rock'&&room.userData.extras[105].progress)return;
 const token=e.token=(e.token||0)+1,ms=effects[e.type];
 let last=performance.now(),elapsed=0;
 function frame(time){
  if(e.token!==token||e.type==='plant'&&watering!==e)return;
  elapsed+=Math.max(0,Math.min(ms*.16,time-last));last=time;
  const t=bound(elapsed/(gentle.matches?ms*.55:ms),0,1);
  if(e.type==='plant')room.userData.water(e,t);else e.act(t);
  if(t===1)renderer.shadowMap.needsUpdate=true;
  refresh();if(t<1)requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function positionPart(e,q){
 e.progress=q;e.on=q>.5;
 if(e.type==='reading'){
  e.node.position.copy(e.rest);e.node.position.z+=.84*q;
  e.node.rotation.x=.115*q;
  if(e===room.userData.extras[105]){
   const horse=room.userData.horse;
   horse.position.y=6.348-.128*bound((q-.57)/.43,0,1)
  }
 }else{
  e.act(q);if(e.type==="drawer")stride.updateChair();e.kind=q>.5?'点击或拖动合上':e.type==='drawer'?'点击或拖动拉开':'点击或拖动打开'
 }
 renderer.shadowMap.needsUpdate=true;refresh()
}
function cancelReading(){
 if(!opening)return;
 const e=opening;opening=null;slide(e,0)
}
function slide(e,to){
 const reading=e.type==='reading';
 if(reading&&to){
  stride.cancel();opening=e;
  if(e===room.userData.extras[105]){const horse=room.userData.extras[106];horse.token=(horse.token||0)+1;horse.act(1)}
 }
 if(reading&&!to&&opening===e)opening=null;
 const from=e.progress||0,now=performance.now(),token=e.token=(e.token||0)+1;
 const duration=gentle.matches?45:(reading?425:490)*Math.max(.32,Math.abs(to-from));
 function tick(t){
  if(token!==e.token)return;
  const f=bound((t-now)/duration,0,1);
  positionPart(e,from+(to-from)*f*f*(3-2*f));
  if(f<1)requestAnimationFrame(tick);
  else if(reading&&to&&opening===e){
   if(dialog.open||departure||!inRoom()||grip){cancelReading();return}
   opening=null;readBook(e)
  }
 }
 requestAnimationFrame(tick)
}
function readBook(e){
 if(!record.paused)disc(false);
 hide();stride.cancel();
 const [source,title,paragraphs,url]=e.reading;
 const pages=[];
 for(const text of paragraphs){
  const parts=text.match(/[^。！？]+[。！？]?[”’]?|[。！？]/gu)||[text];
  let line='';
  for(const s of parts){
   if(line&&line.length+s.length>156){pages.push([line]);line=''}
   line+=s
  }
  if(!line)continue;
  if(!pages.length||pages.at(-1).join('').length+line.length>168)pages.push([]);
  pages.at(-1).push(line)
 }
 if(pages.length===1&&paragraphs.length>1)pages.splice(0,1,paragraphs.slice(0,Math.ceil(paragraphs.length/2)),paragraphs.slice(Math.ceil(paragraphs.length/2)));
 const host=$('article');
 dialog.classList.remove('collectionModal');dialog.classList.add('readingBook');
 dialog.setAttribute('aria-label',title);$('.bar b').textContent='书房选读';
 host.innerHTML='<div class="openPages"><section class="bookCover"><small></small><h2></h2><i aria-hidden="true">✦</i><a target="_blank" rel="noopener">阅读原稿 ↗</a></section><section class="bookPage" aria-live="polite"></section></div><footer><button aria-label="上一页">←</button><small></small><button aria-label="下一页">→</button><button class="returnBook">放回原处</button></footer>';
 const page=host.querySelector('.bookPage'),[prev,next,put]=host.querySelectorAll('button');
 host.querySelector('a').href='projects/'+url;
 host.querySelector('h2').textContent=title;
 host.querySelector('small').textContent=source;
 let n=0;
 function turn(i){
  const sign=Math.sign(i-n);n=bound(i,0,pages.length-1);
  page.replaceChildren();
  for(const line of pages[n]){const p=document.createElement('p');p.textContent=line;page.append(p)}
  page.scrollTop=0;
  prev.disabled=n===0;next.disabled=n===pages.length-1;
  host.querySelector('footer small').textContent=(n+1)+' / '+pages.length;
  if(!gentle.matches&&sign)page.animate([{transform:'perspective(900px) rotateY('+(-sign*48)+'deg)',opacity:.44},{transform:'none',opacity:1}],{duration:285,easing:'ease-out'})
 }
 prev.onclick=()=>turn(n-1);next.onclick=()=>turn(n+1);put.onclick=()=>dialog.close();
 page.onclick=ev=>{if(!window.getSelection()?.toString())turn(n+(ev.clientX-page.getBoundingClientRect().left<page.clientWidth*.25?-1:1))};
 dialog.onkeydown=ev=>{if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();turn(n+(ev.key==='ArrowLeft'?-1:1))}};
 dialog.addEventListener('close',()=>{
  dialog.onkeydown=null;dialog.classList.remove('readingBook');slide(e,0)
 },{once:true});
 turn(0);dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true})
}

const climate=(()=>{
 const box=$('#daylight'),panel=$('#dayPanel'),knob=$('#dayToggle'),hint=$('#hint84'),tryIt=$('#try84'),clock=$('#hour84'),slider=$('#drape84');
 const presets=[...panel.querySelectorAll('[data-hour]')],switches=[...panel.querySelectorAll('[data-switch]')];
 const cur={time:990,desk:0,roof:1,drape:0},dest={...cur},jobs=new Map();
 const guided=new Set();let ready=false,auto=false,off=false,task=null,timer,cycle=0,last=0,anim=0;
 const mod=m=>((Math.round(m)%1440)+1440)%1440;
 const fmt=m=>String(Math.floor(mod(m)/60)).padStart(2,'0')+':'+String(mod(m)%60).padStart(2,'0');
 function update(){
  const m=mod(cur.time);
  room.userData.lighting.paint(cur.time,cur.drape,cur.desk,cur.roof);
  const label=fmt(m);
  knob.setAttribute('aria-label',label+'，调节书房时间、灯光和窗帘');
  if(knob.querySelector('time').textContent!==label)knob.querySelector('time').textContent=label;
  box.classList.toggle('night84',m>=1120||m<366);
  clock.value=m;clock.setAttribute('aria-valuetext',label);
  slider.value=Math.round(100*(1-cur.drape));slider.setAttribute('aria-valuetext','打开 '+slider.value+'%');
  presets.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.hour===mod(dest.time)));
  $('#sync84').setAttribute('aria-pressed',auto);
  const entries=room.userData.extras;
  for(const b of switches){
   const id=+b.dataset.switch,e=entries[id],name=id===13?'drape':id===11?'desk':'roof';
   e.on=dest[name]>=.5;
   e.kind=id===13?(e.on?'拉开窗帘':'合上窗帘')+' · 可左右拖动':(e.on?'关灯':'开灯');
   b.setAttribute('aria-pressed',id===13?!e.on:e.on);b.title=e.kind;
  }
  entries[12].kind=label+' · 点击换时段，拖动调时间';
  refresh()
 }
 function frame(now){
  anim=0;let shadow=false;
  for(const [name,j] of jobs){
   const u=bound((now-j.start)/j.ms,0,1);
   cur[name]=j.a+(j.b-j.a)*u*u*(3-2*u);
   if(u===1){cur[name]=j.b;jobs.delete(name)}
   if(name==='time'&&(now-last>45||u===1))shadow=true
  }
  if(shadow){renderer.shadowMap.needsUpdate=true;last=now}
  update();if(jobs.size)anim=requestAnimationFrame(frame)
 }
 function set(name,b,ms=0){
  dest[name]=b;
  if(!ms||gentle.matches){
   jobs.delete(name);cur[name]=b;
   if(name==='time')renderer.shadowMap.needsUpdate=true;
   update();return
  }
  jobs.set(name,{a:cur[name],b,start:performance.now(),ms});
  if(!anim)anim=requestAnimationFrame(frame)
 }
 function dismiss(){clearTimeout(timer);hint.hidden=true;task=null}
 function suggest(text,action,delay=480){
  dismiss();
  if(!panel.hidden||off||guided.has(text)||!ready||!inRoom())return;
  timer=setTimeout(()=>{
   if(!inRoom()||off||!stage.clientWidth||!panel.hidden||dialog.open||departure||grip||drag||document.hidden)return;
   cycle++;guided.add(text);tryIt.textContent=text;task=action;hint.hidden=false;timer=setTimeout(dismiss,8500)
  },delay)
 }
 function guide(cause){
  const m=mod(dest.time),dark=m<370||m>=1075,shut=dest.drape>.56;
  if(dark&&!dest.desk&&cause!==11)suggest('天色暗了，点亮台灯',()=>toggle(11));
  else if(dark&&dest.desk&&dest.roof&&cause!==46)suggest('关掉顶灯，留一盏暖光',()=>toggle(46));
  else if(dark&&!shut&&(dest.desk||dest.roof)&&cause!==13)suggest('拉上窗帘，留住灯光',()=>toggle(13));
  else if(!dark&&shut)suggest('拉开窗帘，让阳光进来',()=>toggle(13));
  else if(!dark&&cause===12)suggest('拉一拉窗帘，看光影移动',()=>toggle(13));
  else if(!dark&&cause===13)suggest('拨到黄昏，看夕阳西沉',()=>time(1085));
  else if(!dest.desk&&!dest.roof)suggest('打开顶灯',()=>toggle(46));
  else dismiss()
 }
 function time(m,instant=false,sync=false){
  auto=sync;dismiss();
  const delta=((mod(m)-mod(cur.time)+2160)%1440)-720;
  set('time',instant?m:cur.time+delta,instant?0:Math.min(1550,520+Math.abs(delta)*2.8));
  if(!instant&&panel.hidden)guide(12)
 }
 function toggle(id){
  const key=id===13?'drape':id===11?'desk':'roof';
  set(key,dest[key]>=.5?0:1,key==='drape'?920:360);
  guide(id)
 }
 function next(){
  const m=mod(dest.time);
  time([435,990,1085,1260].find(t=>t>m+3)??435)
 }
 function show(open){
  panel.hidden=!open;knob.setAttribute('aria-expanded',open);
  dismiss();hide();if(open)stride.cancel()
 }
 knob.onclick=()=>show(panel.hidden);
 $('#dayClose').onclick=()=>{show(false);knob.focus({preventScroll:true})};
 $('#skip84').onclick=()=>{off=true;dismiss()};
 tryIt.onclick=()=>{const action=task;dismiss();action?.()};
 const sync=()=>{if(auto){auto=false;update();return}const d=new Date();time(d.getHours()*60+d.getMinutes(),false,true)};
 $('#sync84').onclick=sync;
 setInterval(()=>{if(auto&&ready&&!jobs.has('time')){const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m!==mod(cur.time))time(m,true,true)}},12000);
 presets.forEach(b=>b.onclick=()=>time(+b.dataset.hour));
 switches.forEach(b=>b.onclick=()=>toggle(+b.dataset.switch));
 clock.oninput=()=>time(+clock.value,true);
 slider.oninput=()=>set('drape',1-slider.value/100);
 document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)){if(!panel.hidden)show(false);dismiss()}},true);
 box.addEventListener('keydown',e=>{
  if(e.key==='Escape'){show(false);knob.focus({preventScroll:true});e.stopPropagation()}
  if(e.target.tagName==='INPUT')e.stopPropagation()
 });
 return {
  init(){ready=true;update()},
  enter(){show(false);if(!cycle&&mod(dest.time)===990){
   if(matchMedia('(pointer:coarse)').matches)suggest('长按物品看提示，轻点互动',dismiss,1350);
   else suggest('点挂钟，看看黄昏',next,1350)
  }},
  toggle,next,dismiss,
  get closed(){return cur.drape>.97},
  dragTime(angle){time(cur.time+angle*360/Math.PI,true)},
  dragCurtain(dx,sign){dismiss();set('drape',bound(cur.drape+sign*dx/Math.max(95,stage.clientWidth*.162),0,1))},
  end(id){guide(id)},
  escape(){if(panel.hidden)return false;show(false);return true}
 }
})();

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
 if(!inRoom()||!drag.t||drag.orbit||drag.pan||drag.free||drag.moved&&!drag.hand)return false;
 const t=drag.t,entry=room.userData.extras[t];
 if(t===12&&drag.knob){
  const now=clockAngle(e);
  let change=now-drag.angle;
  climate.dragTime(Math.atan2(Math.sin(change),Math.cos(change)));
  drag.angle=now
 }else if(t===13){
  if(!drag.hand&&Math.abs(dy)>Math.abs(dx)*1.3)return false;
  if(!drag.hand&&climate.closed)drag.curtainSign=-Math.sign(dx);
  climate.dragCurtain(dx,drag.curtainSign)
 }else if(isSlide(entry)){
  if(!drag.hand){
   if(entry.type==='reading'&&interior()&&Math.abs(dx)<=Math.abs(dy)){
    drag.moved=true;drag.pullBook=true;stride.approach(t,null,true);return true
   }
   if(entry.type==='reading'&&Math.abs(dx)>Math.abs(dy))return false;
   if(sitting?.id===16&&entry.type==='drawer')return false;
   drag.startProgress=entry.progress||0;drag.hand=true;
   drag.horizontal=Math.abs(dx)>Math.abs(dy);
   drag.sign=(drag.startProgress>.5?-1:1)*Math.sign(dx);
   entry.token=(entry.token||0)+1
  }
  const delta=drag.horizontal?drag.sign*dx:dy;
  positionPart(entry,bound((entry.progress||0)+delta/72,0,1))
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
  [-1.959,2.22,-5.93,-4.151],[2.26,7.37,-5.98,-4.29],[-1.732,2.464,-1.29,.849],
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
 function exitPath(){
  const door=room.userData.exit;
  return path({x:door.x-1.18,z:door.z})
 }
 // Approach a free spot on the object's accessible side before the hand appears.
 let pickup=null,lean=0,returnPose=null;
 const flat=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const smooth=u=>{u=bound(u,0,1);return u*u*(3-2*u)};
 function approach(id,pointer,reading=false){
  const node=items.find(i=>i.t===id)?.root||room.userData.extras[id]?.node;
  if(!node||departure||dialog.open)return;
  if(!interior())return reading?slide(room.userData.extras[id],1):lift(id,pointer);
  if(sitting)stand();
  if(!interior())go('inside');
  exitTrail.interrupt();cancel();hide();
  const p=new T.Box3().setFromObject(node,true).getCenter(V());
  const book=id===1||id===9, desk=p.x< -4, shelf=!desk&&p.z< -4.5;
  const range=book?1.94:desk?1.95:1.54;
  const dir=Math.atan2(walk.x-p.x,walk.z-p.z);
  const options=[];
  const distance=flat(walk,p);
  if(distance>=range*.73&&distance<=range+.12&&(!shelf||Math.cos(dir)>.78))
   options.push({goal:{x:walk.x,z:walk.z},score:-1});
  for(let i=0;i<48;i++){
   const angle=i*Math.PI/24,dx=Math.sin(angle),dz=Math.cos(angle);
   if(shelf&&dz<.9||desk&&dx<.05)continue;
   const goal={x:p.x+range*dx,z:p.z+range*dz};
   if(!onFloor(goal.x,goal.z))continue;
   const penalty=shelf?5*(1-dz):1-Math.cos(angle-dir);
   options.push({goal,score:flat(walk,goal)+penalty})
  }
  options.sort((a,b)=>a.score-b.score);
  for(const {goal} of options){
   const steps=path(goal);
   if(steps.length&&flat(steps.at(-1),p)<=range+.16){route=steps;break}
  }
  if(!route.length)return;
  last=performance.now();
  pickup={id,p,reading,held:pointer?drag:null,drop:bound(3.93-p.y-1.06,0,1.38),ready:false};
  refresh()
 }
 function aim(dt){
  if(!pickup)return;
  const a=pickup,p=a.p,d=flat(walk,p);
  const dx=walk.x-p.x,dz=walk.z-p.z;
  const delta=Math.atan2(Math.sin(Math.atan2(dx,dz)-yaw),Math.cos(Math.atan2(dx,dz)-yaw));
  const blend=1-Math.exp(-dt*10);
  const target=a.drop*smooth((3.05-d)/1.05);
  lean+=(target-lean)*blend;
  const tilt=Math.atan2(walk.y-lean-p.y,d)-.065;
  yaw+=bound(delta*blend,-dt*3,dt*3);
  pitch+=(tilt-pitch)*blend;zoom+=(.82-zoom)*blend;
  a.ready=!route.length&&Math.abs(lean-target)<.035&&Math.abs(delta)<.045&&Math.abs(pitch-tilt)<.04;
  refresh()
 }
 function collect(){
  if(!pickup?.ready||grip||dialog.open||departure)return;
  const {id,held,reading,p}=pickup;
  pickup=null;bob=0;arrival=0;
  if(flat(walk,p)>2.12)return;
  if(reading){slide(room.userData.extras[id],1);return}
  lift(id,held&&held===drag?held:null)
 }
 function releasePose(){returnPose=null;lean=0}
 function straighten(now){
  if(pickup||grip||opening||dialog.open)return;
  if(!returnPose&&lean>.001)returnPose={time:now,height:lean,angle:pitch};
  if(!returnPose)return;
  const u=smooth((now-returnPose.time)/440);
  lean=returnPose.height*(1-u);
  if(drag||held.size||route.length)returnPose.manual=true;
  if(!returnPose.manual)pitch=returnPose.angle*(1-u)+.18*u;
  if(u===1)returnPose=null;
  refresh()
 }

 function stopPath(){
  pickup=null;returnPose=null;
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
  if(down)exitTrail.interrupt();
  if(!down){if(held.delete(k))refresh();return}
  if(grip||dialog.open||!interior()||sitting)return;
  if(held.has(k))return;
  if(!held.size)last=performance.now();
  {
   stopPath();hide();
   const d=keys[k];move(d==='a'?-.11:d==='d'?.11:0,d==='w'?.11:d==='s'?-.11:0);
   held.add(k)
  }
  refresh()
 }
 function tick(){
  if(!interior()||sitting||grip||dialog.open)return;
  straighten(performance.now());
  if(!held.size&&!route.length&&!arrival&&!bob&&!pickup)return;
  const now=performance.now(),dt=bound((now-last)*.001,0,pickup?.29:.165);last=now;
  const x=walk.x,z=walk.z;
  if(held.size){
   const active=new Set([...held].map(k=>keys[k]));
   const r=Number(active.has('d'))-Number(active.has('a')),f=Number(active.has('w'))-Number(active.has('s'));
   const speed=2.38*dt/Math.max(1,Math.hypot(r,f));move(r*speed,f*speed)
  }else if(route.length){
   const dest=route[0],dx=dest.x-x,dz=dest.z-z,dist=Math.hypot(dx,dz);
   const velocity=pickup?(reduced?7:3.85)*(.37+.63*smooth((flat(walk,pickup.p)-1.65)/1.1)):2.85;
   const k=Math.min(1,velocity*dt/Math.max(.0001,dist));
   walk.x+=dx*k;walk.z+=dz*k;
   if(k>=1||dist<.001){walk.x=dest.x;walk.z=dest.z;route.shift();if(!route.length&&!pickup)arrival=now}
  }
  aim(dt);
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
 function updateChair(){
  const v=room.userData.extras[16].node.position;
  if(circles[2][0]!==v.x||circles[2][1]!==v.z){circles[2][0]=v.x;circles[2][1]=v.z;network=null}
 }
 return {approach,collect,releasePose,get picking(){return !!pickup},get lean(){return lean},exitPath,updateChair,key,keys,click,stopPath,cancel,move,tick,onFloor,path,get bob(){return bob},get walking(){return !!pickup||held.size>0||route.length>0}}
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
  const size=bound(Math.max(span.x,span.y,span.z)/186,.84,1.26)*Math.min(1,w/350,h/420)*Math.max(1,h/830);
  const cup=g.prop==='cup';
  const baseX=obj.position.x+Math.min((cup?14:38)*size,span.x*.15);
  const baseY=obj.position.y-span.y*.45+size*(cup?7:g.prop==='fruit'?8:6);
  const extra=1-reach;
  hand.position.set(baseX+extra*(w*.28-baseX),baseY-extra*(h*.5+baseY+148),Math.min(span.z*.33,(cup?31:22)*size)+extra*58);
  hand.scale.setScalar(size*(1+.06*extra));
  pose(curl,bound((hand.position.y+h*.5)/size+38,142,420))
 }
 return {render,hide(){hand.visible=false}}
}
const reach56=createReach();

function grabItem(id,e){stride.approach(id,e)}
function lift(id,e){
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
 const spanMax=Math.max(s.x,s.y,s.z);
 const minSize=extra?.type==='fruit'?145:210;
 const end=Math.max(Math.min(actual*1.7,px/spanMax),Math.min(minSize,px)/spanMax);
 const start=interior()?actual:Math.min(actual,end*1.1);
 const to=new T.Quaternion().setFromEuler(new T.Euler(.18,-.24,-.06,'YXZ'));
 holder.position.set(x,y,0);holder.quaternion.copy(orientation);holder.scale.setScalar(start);
 const g=grip={id,size:s,reach:0,prop:extra?.type,home,node,position,rot,scale,holder,center,x,y,start,end,to,orientation,time:performance.now(),tx:x,ty:y,twist:0,previousHand:0,shadow:item?.foot};
 if(g.shadow)g.shadow.visible=false;
 if(g.prop==='cup')g.to.setFromEuler(new T.Euler(.44,-.25,.015,'YXZ'));
 if(!e){g.tx=0;g.ty=0;g.auto=true}
 renderer.shadowMap.needsUpdate=true;
 canvas.style.cursor='grabbing';refresh()
}
function moveHeld(e,dx,dy){
 const g=grip;if(!g)return;
 const r=canvas.getBoundingClientRect();
 g.tx=bound(e.clientX-r.left-r.width*.5,-r.width*.44,r.width*.44);
 g.ty=bound(r.height*.5-e.clientY+r.top+21,-r.height*.36,r.height*(interior()?.115:.4));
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
 if(g.lastFrame)g.time+=Math.max(0,now-g.lastFrame-150);
 g.lastFrame=now;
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
   if(g.prop==='fruit')obj.rotateY(show*3.2);
   else if(g.prop==='cup'){obj.rotateZ(-show*.19);obj.rotateX(show*.13)}
   else obj.rotateY(show*.58);
   if(g.auto&&phase>=1.55){g.auto=false;letGo()}
   if(t<1||g.auto)refresh();
  }else if(t<1||g.auto)refresh();
  if(!g.prop&&g.auto&&t===1){g.auto=false;dialogFor(g.id)}
 }
 g.curl=curl;reach56.render(g,obj,g.reach,curl);
 renderer.autoClear=false;renderer.clearDepth();renderer.render(handScene,handCam);renderer.autoClear=true
}
function hide(){
 if(hover)exploration.focus(0);hover=0;tip.hidden=true;tip.classList.remove('touch90');canvas.style.cursor='grab';
}
function go(to){
 cancelReading();
 exploration.leave();
 stride.cancel();
 if(!renderer)to='shelf';
 putAway();hide();sitting=null;rise.hidden=true;
 if(to==='shelf'&&!record.paused)disc(false);
 mode=to;document.body.className=mode+(embedded?' embedded':'');
 tabs.forEach(b=>{const active=b.dataset.tab===mode;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)});
 $('#catalog').hidden=mode!=='shelf';stage.hidden=mode==='shelf';window.scrollTo(0,0);
 if(mode==='shelf')return;
 climate.enter();
 cam=interior()?perspective:ortho;
 renderer.shadowMap.needsUpdate=true;reset();size()
}
function reset(){
 exitTrail.interrupt();stride.cancel();stride.releasePose();
 if(grip)putAway();if(sitting){stand();return}
 zoom=!interior()&&innerWidth<=600?1.19:1;offset.set(0,0,0);walk.set(.022,3.93,7.565);
 [yaw,pitch]=interior()?[.023,.077]:[.078,.381];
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
 else location.href='index.html#experience'
}
function inspectPass(){
 cancelReading();
 if(departure||dialog.open)return;
 stride.cancel();putAway();hide();exploration.leave();refresh();
 if(!record.paused)disc(false);
 const host=$('article'),bar=$('.bar'),links=document.createElement('div');
 dialog.classList.remove('collectionModal');
 dialog.classList.add('cv89');
 dialog.setAttribute('aria-label','姜云曦的个人简历');
 $('.bar b').textContent='个人简历';
 links.className='cvLinks';
 links.innerHTML='<button type="button" aria-pressed="false">放大</button><a href="resume.pdf?v=72" target="_blank" rel="noopener">打开 PDF ↗</a><a download="姜云曦简历.pdf" href="resume.pdf?v=72">下载简历 ↓</a>';
 bar.insertBefore(links,$('#close'));
 host.innerHTML='<img alt="姜云曦个人简历，原件可通过上方按钮打开或下载" width="1860" height="2630" src="resume89.webp">';
 const image=host.querySelector('img'),zoomBtn=links.querySelector('button');
 image.onerror=()=>{image.replaceWith(links.children[1].cloneNode(true));zoomBtn.hidden=true};
 image.onclick=zoomBtn.onclick=()=>{
  const x=(host.scrollLeft+host.clientWidth/2)/host.scrollWidth,y=(host.scrollTop+host.clientHeight/2)/host.scrollHeight;
  const enlarged=host.classList.toggle('enlarged');
  zoomBtn.textContent=enlarged?'还原':'放大';zoomBtn.setAttribute('aria-pressed',String(enlarged));
  host.scrollLeft=x*host.scrollWidth-host.clientWidth/2;
  host.scrollTop=y*host.scrollHeight-host.clientHeight/2
 };
 dialog.addEventListener('close',()=>{
  links.remove();host.classList.remove('enlarged');dialog.classList.remove('cv89')
 },{once:true});
 dialog.showModal();exploration.visit(8);host.scrollTop=host.scrollLeft=0;$('#close').focus({preventScroll:true})
}
function startExit(){
 cancelReading();
 if(departure||dialog.open)return;
 if(!renderer)return parentPage('show');
 if(sitting)stand();
 if(!interior())go('inside');
 stride.cancel();stride.releasePose();putAway();hide();exploration.leave();touches.clear();drag=gesture=null;
 if(!record.paused)disc(false);
 const exit=room.userData.exit;
 let path=stride.exitPath();
 if(!path.length){reset();path=stride.exitPath()}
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
  touchHint.cancel();
  exitTrail.pause();
  cancelReading();
  cancelExit();stride.cancel();if(dialog.open)dialog.close();putAway();
  if(!record.paused)disc(false)
 }
 if(e.data==='victor:enter'){exitTrail.resume();cancelExit();go('inside')}
});
let spinTimer;
function draw(){
 if(departure)crossDoor();
 else{
  stride.tick();
  if(interior()&&!stride.picking&&stride.walking&&walk.x>6.57&&Math.abs(walk.z-room.userData.exit.z)<.95&&Math.sin(yaw)<-.52)startExit()
 }
 exitTrail.draw();
 room.userData.platter.rotation.y=-record.currentTime*3.49;
 const a=canvas.width/canvas.height;
 if(inRoom()){
  cutaway();
  for(const id of [16,17,18])room.userData.extras[id].node.visible=sitting?.id!==id;
  for(const item of room.userData.frontFurniture)item.visible=interior()||Math.cos(yaw)<.096||pitch>1.11;
 }
 if(interior()){
  cam.aspect=a;cam.fov=bound(bound(2*Math.atan(.867/a)*180/Math.PI,45,a<.49?114:110)/zoom,23,117);
  cam.position.copy(walk);cam.position.y+=stride.bob-stride.lean;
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
 cam.updateProjectionMatrix();cam.updateMatrixWorld();stride.collect();renderer.render(scene,cam);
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
// A tap still activates. A stationary touch previews without committing the action.
const touchHint=(()=>{
 let press=null,timeout=0,fade=0,skip=null;
 const floating=document.createElement('div');
 floating.className='touchLabel90';floating.hidden=true;floating.setAttribute('role','status');
 function dismiss(){
  clearTimeout(fade);floating.hidden=true;
  if(tip.classList.contains('touch90'))hide()
 }
 function cancel(){
  clearTimeout(timeout);press=null;dismiss()
 }
 function place(el,x,y,rect){
  const w=el.offsetWidth,h=el.offsetHeight;
  const above=y-rect.top-h-51;
  el.style.left=bound(x-rect.left-w/2,8,rect.width-w-8)+'px';
  el.style.top=bound(above>8?above:y-rect.top+59,8,rect.height-h-8)+'px'
 }
 function begin(e,id,button=null){
  if(!e.isPrimary||e.pointerType!=='touch'||(!id&&!button))return;
  const p=press={pointer:e.pointerId,x:e.clientX,y:e.clientY,button,shown:false};
  timeout=setTimeout(()=>{
   if(press!==p||gesture||departure||button?.hidden)return;
   if(id){
    if(!inRoom()||grip||stride.walking||dialog.open||drag?.moved||(!button&&drag?.id!==p.pointer))return;
    showInfo(e,id,true);
    if(tip.hidden)return;
    place(tip,p.x,p.y,stage.getBoundingClientRect())
   }else{
    if(!button.isConnected)return;
    floating.textContent=button.title;
    (dialog.open?dialog:document.body).append(floating);
    floating.hidden=false;
    place(floating,p.x,p.y,{left:0,top:0,width:innerWidth,height:innerHeight})
   }
   p.shown=true
  },300)
 }
 document.addEventListener('pointerdown',e=>{
  cancel();skip=null;
  if(e.pointerType!=='touch')return;
  const button=e.target.closest('button[title]:not([data-walk])');
  if(button&&button.title)begin(e,0,button)
 },true);
 document.addEventListener('pointermove',e=>{
  if(press&&e.pointerId===press.pointer&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>9)cancel()
 },true);
 document.addEventListener('pointerup',e=>{
  if(!press||press.pointer!==e.pointerId)return;
  const p=press;clearTimeout(timeout);press=null;
  if(!p.shown)return;
  if(p.button)skip=p.button;
  else if(drag?.id===p.pointer)drag.preview=true;
  fade=setTimeout(dismiss,2100)
 },true);
 document.addEventListener('click',e=>{
  if(skip&&skip.contains(e.target)&&e.detail!==0){
   skip=null;e.preventDefault();e.stopImmediatePropagation()
  }
 },true);
 document.addEventListener('contextmenu',e=>{
  if(press||e.target.closest('.triangles,button[title]'))e.preventDefault()
 });
 document.addEventListener('pointercancel',cancel,true);
 document.addEventListener('visibilitychange',cancel);
 window.addEventListener('blur',cancel);
 window.addEventListener('resize',cancel);
 dialog.addEventListener('close',cancel);
 dialog.addEventListener('beforetoggle',cancel);
 return {begin,cancel}
})();

function peek(e,marker=0){
 if(!renderer||departure||stride.walking||drag||grip||gesture||dialog.open||e.pointerType==='touch'||mode==='shelf')return;
 const id=marker||hit(e);if(!id){hide();return}
 showInfo(e,id,false)
}
function showInfo(e,id,isTouch){
 const p=labels.get(id)||room.userData.extras[id];
 if(!p){hide();return}
 const changed=tip.classList.contains('touch90')!==isTouch;
 tip.classList.toggle('touch90',isTouch);
 if(hover!==id||tip.hidden||changed){
  tip.querySelector('b').textContent=p.name;
  tip.querySelector('span').textContent=labels.has(id)?p.kind+(isTouch?' · 轻点打开':p.name===data[id][0]?'':' · '+data[id][0]):isTouch&&canCarry(id)?'轻点拿起 · 拖动把玩':p.kind;
  tip.hidden=false;hover=id;exploration.focus(id);canvas.style.cursor=canCarry(id)||isSlide(p)||id===12||id===13?'grab':'pointer'
 }
 if(isTouch)return;
 const r=stage.getBoundingClientRect(),h=tip.offsetHeight,w=tip.offsetWidth;
 const left=e.clientX-r.left,top=e.clientY-r.top;
 tip.style.left=bound(left-w/2,8,r.width-w-8)+'px';
 tip.style.top=bound(top>h+26?top-h-18:top+24,6,r.height-h-6)+'px'
}
function act(t){
 cancelReading();
 hide();
 if(departure)return;
 if(t===8)return inspectPass();
 if(t===10)return startExit();
 if(labels.has(t)){if([1,9].includes(t)&&inRoom())grabItem(t);else dialogFor(t);return}
 const e=room.userData.extras[t];
 if(e?.type==='reading'&&interior()){stride.approach(t,null,true);return}
 if(isSlide(e)){if(sitting?.id===16&&e.type==='drawer')stand();slide(e,e.type==='reading'||!e.on?1:0);return}
 if(effects[e?.type]){playProp(e);return}
 if(canCarry(t)){grabItem(t);return}
 if(t===19){
  if(!record.paused)disc(false);
  notesBoard.open(dialog);return
 }
 if(t>=16&&t<=18){sit(t);return}
 if(t===12){climate.next();return}
 if([11,13,46].includes(t)){climate.toggle(t);return}
 if(t===14||t===15){disc(record.paused);return}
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
 cancelReading();stride.stopPath();hide();canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size>1){if(drag?.hand&&room.userData.extras[drag.t]?.type==='reading')slide(room.userData.extras[drag.t],0);if(grip)putAway();drag=null;gesture=pair();return}
 const id=hit(e);
 drag={id:e.pointerId,button:e.button,x:e.clientX,y:e.clientY,t:id,pan:e.shiftKey||e.button===1,orbit:e.altKey||e.button===2};
 drag.free=e.ctrlKey||e.metaKey;
 if(e.pointerType==='touch')touchHint.begin(e,id);
 else if(canCarry(id)&&!drag.pan&&!drag.orbit){
  const held=drag;
  setTimeout(()=>{if(drag!==held||held.moved||grip||gesture||!inRoom())return;
   grabItem(id,e);held.moved=held.inspect=true;moveHeld(e,0,0)
  },160)
 }
 if(id===13){
  const n=room.userData.lighting.window;
  const center=V(0,0,.65).applyMatrix4(n.matrixWorld).project(cam);
  drag.curtainSign=pt.x<center.x?1:-1
 }
 if(id===12){drag.angle=clockAngle(e);const n=room.userData.extras[12].node;
 const v=ray.ray.clone().applyMatrix4(n.matrixWorld.clone().invert()).intersectPlane(new T.Plane(V(0,0,1),-.161),V());
 drag.knob=v&&Math.hypot(v.x,v.y)<1.16}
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
 if(!drag.moved&&Math.hypot(dx,dy)<(e.pointerType==='touch'?9:5))return;
 if(drag.pullBook||handleHand(e,dx,dy))return;
 if(!drag.moved&&inRoom()&&canCarry(drag.t)&&!drag.orbit&&!drag.pan){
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
 const d=drag;drag=null;
 if(d.preview){refresh();return}
 hide();refresh();
 if((d.inspect||d.pullBook)&&stride.picking&&e.type!=='pointerup')stride.cancel();
 if(d.inspect&&grip){
  if([1,9].includes(d.t)&&e.type==='pointerup'){
   if(interior()&&performance.now()-grip.time<425){grip.auto=true;grip.tx=0;grip.ty=0;refresh()}
   else dialogFor(d.t)
  }else letGo()
 }
 if(d.hand&&(d.t===12||d.t===13))climate.end(d.t);
 if(d.hand&&isSlide(room.userData.extras[d.t])){
  const b=room.userData.extras[d.t];
  if(e.type!=='pointerup')slide(b,d.startProgress>.5?1:0);
  else if(b.type==='reading')slide(b,b.progress>.24?1:0);
  else if(b.progress<.13||b.progress>.87)slide(b,b.progress>.5?1:0);
  else b.on=b.progress>.5
 }
 if(d.moved&&embedded&&!document.fullscreenElement)window.parent.postMessage('victor:align','*');
 if(e.type==='pointerup'&&!d.moved&&d.button===0){
  if(d.t&&d.t===hit(e))act(d.t);
  else if(!d.t&&!d.pan&&!d.orbit)stride.click(e)
 }
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=stop;
canvas.onpointerleave=e=>{if(e.pointerType!=='touch')hide()};
window.addEventListener('blur',()=>{if(drag?.hand&&room.userData.extras[drag.t]?.type==='reading')slide(room.userData.extras[drag.t],0);if(grip&&!dialog.open)putAway();drag=gesture=null;touches.clear();hide()});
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
 if(dialog.open||mode==='shelf'||e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='INPUT')return;
 const k=e.key.toLowerCase();
 if(k==='escape'&&climate.escape())return;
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

