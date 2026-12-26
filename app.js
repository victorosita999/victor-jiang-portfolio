const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], small=()=>innerWidth<=700, reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(n,a,b)=>Math.min(Math.max(n,a),b), rnd=(l,h)=>l+Math.random()*(h-l);
let audioContext,sound=false,toastTimer;
function ping(freq=440,duration=.19){
 if(!sound||!audioContext)return;
 if(audioContext.state==='suspended')audioContext.resume();
 const t=audioContext.currentTime,osc=audioContext.createOscillator(),vol=audioContext.createGain();
 osc.frequency.value=freq;osc.frequency.exponentialRampToValueAtTime(freq*1.17,t+duration);
 vol.gain.setValueAtTime(.001,t);vol.gain.exponentialRampToValueAtTime(.06,t+.012);vol.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(vol);vol.connect(audioContext.destination);osc.start();osc.stop(t+duration+.02)
}
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').classList.add('on');toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2100)}
$('#sound').onclick=e=>{if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();sound=!sound;const b=e.currentTarget;b.setAttribute('aria-pressed',sound);b.setAttribute('aria-label',b.title=sound?'关闭互动音效':'开启互动音效');ping(580);toast(sound?'互动音效已开启':'互动音效已关闭')};
$('#menu').onclick=()=>{$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))};
all('nav a').forEach(el=>el.onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)});
function pop(el,spin=0){
 if(reduce)return;
 el.animate([{scale:'1'},{scale:'1.12 .85',rotate:-spin+'deg',offset:.21},{scale:'.93 1.11',rotate:spin+'deg',offset:.46},{scale:'1.04 .96',rotate:'0deg',offset:.7},{scale:'1'}],{duration:520,easing:'ease-out'})}
function burst(el,n=14){
 if(reduce)return;
 const r=el.getBoundingClientRect();for(let i=0;i<n;i++){
 const dot=document.createElement('i'),a=i*2.4,v=rnd(70,175);
 dot.style.cssText='pointer-events:none;position:fixed;z-index:20;left:'+(r.x+r.width/2)+'px;top:'+(r.y+r.height*.4)+'px;width:10px;height:15px;border-radius:5px;background:'+['#fe712e','#ffcf49','#fffce9','#96b9d5'][i%4];
 document.body.append(dot);dot.animate([{transform:'scale(.1)'},{transform:'translate('+Math.cos(a)*v+'px,'+(Math.sin(a)*v-65)+'px) rotate('+i*65+'deg)',opacity:1,offset:.58},{transform:'translate('+Math.cos(a)*v*1.34+'px,'+(Math.sin(a)*v+85)+'px) rotate('+i*95+'deg)',opacity:0}],{duration:rnd(600,1000),easing:'ease-out'}).onfinish=()=>dot.remove()
 }}
const glyphs=[
[110,'M2 21Q-3 3 15 3H32Q44 3 46 18L56 68 67 17Q69 3 81 3H96Q113 3 108 21L79 107Q76 118 63 118H46Q34 118 30 106Z'],
[43,'M1 21Q1 3 18 3H25Q42 3 42 21V100Q42 118 25 118H18Q1 118 1 100Z'],
[110,'M109 36C111 47 105 52 92 52H80Q71 52 67 44C59 29 40 33 40 60C40 88 60 92 68 75Q72 67 82 67H96Q112 67 109 83C104 107 84 120 56 120C19 120 1 94 1 60C1 24 23 0 56 0C86 0 104 14 109 36Z'],
[107,'M1 19Q1 3 17 3H90Q106 3 106 19V24Q106 39 91 39H74V102Q74 118 57 118H50Q33 118 33 102V39H16Q1 39 1 24Z'],
[115,'M57 0C94 0 114 25 114 60S94 120 57 120S1 95 1 60S21 0 57 0ZM57 34C44 34 41 46 41 60S44 86 57 86S74 74 74 60S70 34 57 34Z'],
[109,'M1 19Q1 3 17 3H59C92 3 105 18 105 41Q105 62 86 73L105 98Q116 118 95 118H78Q69 118 63 108L47 82H41V102Q41 118 25 118H17Q1 118 1 102ZM41 34V55H54C70 55 70 34 54 34Z']];
const hero=$('#hero'),letters=[],props=[],cards=[];
let gravity=false,active=null;
function body(el,area,click){
 const b={el,area,click,x:0,y:0,vx:0,vy:0,a:0,va:0,home:true,drag:false,ox:0,oy:0,rot:0,w:0,h:0};
 el.addEventListener('dragstart',e=>e.preventDefault());el.addEventListener('pointerdown',e=>{
 if(e.button!==0||active)return;
 e.preventDefault();el.setPointerCapture(e.pointerId);
 active=b;b.drag=true;b.pid=e.pointerId;b.start=[e.clientX,e.clientY];b.last=[...b.start,performance.now()];b.base=[b.x,b.y];b.moved=false;b.vx=b.vy=0;b.el.style.zIndex='8';b.downAt=performance.now();b.maxPress=0;
 if(b.kind===undefined)pop(el,3);
 else{
   b.push=[-.31,0,-.49,.75][b.kind];b.vel=0;b.stretch=0;
   b.el.classList.add('playing');
   if(b.kind===1)b.rpm=0;
   if(b.kind===3)b.flower=performance.now()
 }
 });
 el.addEventListener('pointermove',e=>{
 if(active!==b||e.pointerId!==b.pid)return;
 const dx=e.clientX-b.start[0],dy=e.clientY-b.start[1],dt=Math.max(9,performance.now()-b.last[2]);
 if(Math.hypot(dx,dy)>5)b.moved=true;
 if(b.moved){
 const coil=b.kind===0,ring=b.kind===2;
 const lift=coil?clamp(-dy/b.h,-.56,.94):0;
 if(coil){b.push=lift;b.maxPress=Math.max(b.maxPress,Math.abs(lift))}
 if(ring)b.push=clamp(-.36-Math.abs(dy)/b.h*.48,-.72,-.36);
 if(b.kind===1){b.spin+=(e.clientX-b.last[0])*2;b.rpm=clamp((e.clientX-b.last[0])*36/dt,-41,41)}
 b.x=clamp(b.base[0]+dx,b.w/2,area.clientWidth-b.w/2);
 b.y=clamp(b.base[1]+dy+lift*b.h,b.h/2,area.clientHeight-b.h/2);
 b.vx=clamp((e.clientX-b.last[0])*16/dt,-33,33);b.vy=clamp((e.clientY-b.last[1])*16/dt,-33,33);b.a=b.kind===0?b.rot*.48:b.vx*.75;b.home=false;paint(b)
 }
 b.last=[e.clientX,e.clientY,performance.now()]
 });
 function release(e){if(active!==b||e.pointerId!==b.pid)return;active=null;b.drag=false;el.style.zIndex='';
 if(b.kind!==undefined){
  b.el.classList.remove('playing');
  if(e.type==='pointerup')activateProp(b);
  else b.push=0;
  if(b.moved){
   if(performance.now()-b.last[2]>95||b.kind===0)b.vx=b.vy=0;
   b.va=b.vx*.145
  }
 }else if(b.moved){if(performance.now()-b.last[2]>95)b.vx=b.vy=0;b.va=b.vx*.21;ping(270)}
 else if(e.type==='pointerup'){b.click();ping(520)}}
 el.addEventListener('pointerup',release);el.addEventListener('pointercancel',release);el.addEventListener('lostpointercapture',release);
 el.onclick=e=>{if(e.detail===0){b.click();ping(580)}};return b
}
function pos(b,x,y,w,h,rot=0){
 Object.assign(b,{w,h,ox:x,oy:y,x,y,rot,a:rot,vx:0,vy:0,va:0,home:true});Object.assign(b.el.style,{width:w+'px',height:h+'px'});paint(b)
}
function paint(b){b.el.style.transform='translate3d('+(b.x-b.w/2).toFixed(2)+'px,'+(b.y-b.h/2).toFixed(2)+'px,0) rotate('+b.a.toFixed(2)+'deg)'}
glyphs.forEach(([w,path],i)=>{
 const el=document.createElement('button');el.className='letter';el.setAttribute('aria-label','拖动字母 '+ 'VICTOR'[i]);
 el.innerHTML='<svg viewBox="0 0 '+w+' 120" preserveAspectRatio="none"><path fill-rule="evenodd" d="'+path+'"/></svg>';$('#word').append(el);
 const b=body(el,hero,()=>{pop(el,9);b.vy=-8;b.y-=7});letters.push(b)
});
const propTips=['上下拖动弹簧，松开弹起附近的玩具或字母','左右拨动星星，松开旋转','按住捏扁圆环，松开回弹','点一下小花，花瓣绽开'];
function launch(b,power){
 const near=playItems.filter(o=>o!==b&&!o.drag).sort((a,c)=>{
  const dist=o=>Math.hypot(o.x-b.x,o.y-(b.y-b.h*.55))+(o.y>b.y?b.h*.43:0);return dist(a)-dist(c)
 })[0];
 if(!near)return;
 near.home=false;near.air=gravity?0:1.52;near.va=(near.x>b.x?-1:1)*7;
 near.vx=clamp((hero.clientWidth*.5-near.x)*.019,-5,5);
 near.vy=-(11+power*12)*(small()?.68:1);
 near.el.dataset.launched='yes';
 if(near.kind===1)near.rpm=25;else if(near.kind===2)near.vel=.09;
 if(!reduce)player.act('surprise');ping(240+power*275)
}
function activateProp(b){
 const p=performance.now();b.push=0;
 if(b.kind===0){
  const energy=Math.max(.52,b.maxPress||0,Math.abs(b.stretch));
  b.stretch=b.stretch||-.34;b.vel=b.stretch>0?-.18:.23;
  launch(b,energy);
 }else if(b.kind===1){
  b.rpm=(Math.sign(b.rpm)||1)*Math.max(Math.abs(b.rpm),23);ping(820);
  if(!reduce)player.act('think')
 }else if(b.kind===2){
  b.vel=.111;if(!b.moved)b.stretch=Math.min(-.49,b.stretch);ping(315)
 }else{
  b.flower=p;b.vel=.1;ping(643);if(!reduce)player.act('hello')
 }
}
function coilArt(b){
 const canvas=b.art,ctx=canvas.getContext('2d'),a=Math.max(.43,1+b.stretch);
 const key=Math.round(a*100);if(b.painted===key)return;b.painted=key;
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.lineCap='round';
 const length=286*a,turns=3.35,pts=[];
 for(let i=0;i<=240;i++){
  const t=i/240,angle=t*turns*Math.PI*2+.46;
  pts.push([120+89*Math.cos(angle),h-45-length*t+27*Math.sin(angle),Math.sin(angle)])
 }
 // Draw the far and near sides of each coil in depth order.
 for(let pass=0;pass<=1;pass++){
  for(let i=1;i<pts.length;i++){
   const [x,y,z]=pts[i-1],[u,v]=pts[i];
   if((z>0?1:0)!==pass)continue;
   const light=pass?1:.77;
   const g=ctx.createLinearGradient(x-8,y-19,x+9,y+17);
   const colors=pass?['#ffc185','#ff8b3e','#ff701c','#d74908']:['#ef7833','#ee6018','#ce4207','#a83609'];
   colors.forEach((c,j)=>g.addColorStop([0,.34,.75,1][j],c));
   ctx.strokeStyle=g;ctx.lineWidth=38;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
  }
 }
}
function motion(b,dt,now){
 if(b.kind===undefined)return;
 const k=Math.min(1.5,dt);
 b.vel+=((b.push-b.stretch)*.16-b.vel*.212)*k;
 b.stretch=clamp(b.stretch+b.vel*k,-.74,1.06);
 if(b.kind===0)coilArt(b);
 if(b.kind===1){
  b.spin=(b.spin+b.rpm*k)%360;b.rpm*=Math.pow(.973,k);
  b.art.style.transform='rotate('+b.spin+'deg) rotateY('+Math.sin(b.spin*.025)*Math.min(47,Math.abs(b.rpm)*3)+'deg)'
 }
 if(b.kind===2){
  const f=b.stretch;b.art.style.transform='scale('+(1-f*.44)+','+(1+f)+')'
 }
 if(b.kind===3){
  const u=clamp((now-b.flower)/1300,0,1);
  const bloom=Math.sin(Math.PI*u);
  b.art.style.transform='scale('+(1+.19*bloom)+') rotate('+(bloom*45)+'deg)';
  b.petals.forEach((petal,j)=>{
   const a=j*Math.PI*.4;
   const k=clamp((u-j*.036)*1.28,0,1),radius=Math.sin(k*Math.PI)*77;
   petal.style.transform='translate('+Math.sin(a)*radius+'%,'+(-Math.cos(a)*radius)+'%) scale('+Math.sin(k*Math.PI)*1.12+')';
   petal.style.opacity=Math.min(1,Math.sin(k*Math.PI)*4)
  })
 }
}
[3,4,5,6].forEach((k,i)=>{
 const el=document.createElement('button');el.className='prop prop-'+i;el.title=propTips[i];el.setAttribute('aria-label',propTips[i]);
 el.innerHTML=i===0?'<canvas width="240" height="724" aria-hidden="true"></canvas>':'<img draggable="false" alt="" src="art/H'+k+'.webp">';
 if(i===3)for(let j=0;j<5;j++)el.insertAdjacentHTML('afterbegin','<i></i>');
 hero.append(el);
 const b=body(el,hero,()=>activateProp(b));
 Object.assign(b,{kind:i,push:0,stretch:0,vel:0,rpm:0,spin:0,flower:-2000,art:el.querySelector('img,canvas'),petals:el.querySelectorAll('i')});
 props.push(b)
});
function setHero(){
 const w=hero.clientWidth,h=hero.clientHeight,phone=small(),gap=w*(phone?.007:.006);
 const total=phone?w*.91:Math.min(.914*w,h*2.03),unit=(total-gap*5)/594;
 let left=(w-total)/2,lh=phone?Math.min(h*.145,unit*134):Math.min(h*.365,unit*128);
 const top=phone?Math.max(11,h*.025):h*.067;
 letters.forEach((b,i)=>{let wid=glyphs[i][0]*unit;pos(b,left+wid/2,top+lh/2,wid,lh);left+=wid+gap});
 const spec=phone?[[.84,.48,.123,24],[.111,.218,.116,-13],[.11,.606,.162,-31],[.895,.623,.117,15]]:[[.868,.535,.095,16],[.21,.37,.094,-12],[.787,.737,.106,-31],[.08,.021,.064,-16]];
 props.forEach((b,i)=>{let [x,y,s,r]=spec[i];if(!phone&&w<1000&&i===2){x=.798;y=.785}let pw=Math.min(w*s,h*[.17,.16,.219,.115][i]);pos(b,w*x,Math.max(y*h,pw*.5+3),pw,pw*[1.515,1,.814,.963][i],r)});
 if(gravity)drop()
}
function restore(items){items.forEach(b=>{b.home=true;b.vx=b.vy=b.va=b.air=0;b.el.removeAttribute('data-launched');
 if(b.kind!==undefined)Object.assign(b,{push:0,stretch:0,vel:0,rpm:0,spin:0,flower:-2000})
})}
function drop(){[...letters,...props].forEach(b=>{b.home=false;b.vx=rnd(-4,4);b.vy=rnd(-5,1);b.va=rnd(-3,3)})}
function toggleGravity(next){gravity=next;$('#gravity').setAttribute('aria-pressed',next);$('#gravity').title=$('#gravity span').textContent=next?'关闭重力':'开启重力';if(next)drop();else restore([...letters,...props]);ping(next?260:490)}
$('#gravity').onclick=()=>toggleGravity(!gravity);$('#gravity').setAttribute('aria-label','切换重力');
$('#reset').onclick=()=>{toggleGravity(false);player.reset();pop($('#reset'),20)};
const playItems=[...letters,...props];
function animateSet(items,area,g,dt,now){
 const w=area.clientWidth,h=area.clientHeight;
 for(let i=0;i<items.length;i++){
 const b=items[i];motion(b,dt,now);if(b.drag)continue;
 if(b.air>0){b.air-=dt/60;if(b.air<=0){b.home=true;b.vx=b.vy=0;b.el.removeAttribute('data-launched')}}
 if(b.home){
 let offset=(!reduce&&!letters.includes(b))?Math.sin(now*.00155+i*1.7)*5:0;
 b.vx=(b.vx+(b.ox-b.x)*.092*dt)*(.73**dt);b.vy=(b.vy+(b.oy+offset-b.y)*.092*dt)*(.73**dt);
 b.a+=(b.rot-b.a)*.15*dt;
 }else{
 b.vx*=.978**dt;b.vy=(g||b.air>0)?b.vy+.57*dt:b.vy*(.978**dt);b.va*=.94**dt;b.a+=b.va*dt;
 if(!g)b.a+=(b.rot-b.a)*.027*dt;else b.a=clamp(b.a,-34,34);
 }
 b.x+=b.vx*dt;b.y+=b.vy*dt;
 }
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
 const a=items[i],b=items[j];if(a.home&&b.home)continue;
 let x=b.x-a.x,y=b.y-a.y,d=Math.hypot(x,y)||.1;
 const rad=k=>Math.min(k.w,k.h)*(cards.includes(k)?.42:.455),overlap=rad(a)+rad(b)-d;
 if(overlap<=0)continue;
 const spring=a.kind===0?a:b.kind===0?b:null;
 if(spring){
  const target=a===spring?b:a;
  if(!target.drag&&!target.home&&target.y<spring.y&&target.vy>1&&now>(spring.rebound||0)){
   spring.rebound=now+380;spring.stretch=-.48;spring.vel=.21;
   target.vy=-Math.min(23,Math.abs(target.vy)*1.12+8);target.y-=8;ping(414);continue
  }
 }
 x/=d;y/=d;const speed=(a.vx-b.vx)*x+(a.vy-b.vy)*y;
 const f=a.drag||a.home?0:b.drag||b.home?1:.5,k=b.drag||b.home?0:a.drag||a.home?1:.5;
 a.x-=x*f*overlap;a.y-=y*f*overlap;b.x+=x*k*overlap;b.y+=y*k*overlap;
 if(speed>0){let force=Math.min(32,speed*1.62);a.vx-=x*force*f;a.vy-=y*force*f;b.vx+=x*force*k;b.vy+=y*force*k;
 if(speed>6){if(!a.drag)pop(a.el,4);if(!b.drag)pop(b.el,4)}}
 }
 items.forEach(b=>{
 if(!b.drag&&!b.home){
 const theta=b.a*Math.PI/180,s=Math.abs(Math.sin(theta)),c=Math.abs(Math.cos(theta)),rx=Math.min(w/2,(c*b.w+s*b.h)*.5),ry=Math.min(h/2,(c*b.h+s*b.w)*.5);
 if(b.x<rx||b.x>w-rx){b.x=clamp(b.x,rx,w-rx);b.vx*=-.65}
 if(b.y<ry||b.y>h-ry){b.y=clamp(b.y,ry,h-ry);if(Math.abs(b.vy)>5)pop(b.el,4);b.vy=Math.abs(b.vy)<1?0:b.vy*-.61;if(g)b.vx*=.88}
 }paint(b)})
}
let homeVisible=true;
const io=new IntersectionObserver(entries=>entries.forEach(e=>{homeVisible=e.isIntersecting}));
io.observe(hero);
let last=0;
function loop(ts){const dt=clamp((ts-last)/16.67,.1,1.8);last=ts;
 if(!modal.open){if(homeVisible)animateSet(playItems,hero,gravity,dt,ts);}
 requestAnimationFrame(loop)}

const player=mountVictor({button:$('#face'),canvas:$('#gaze'),poster:$('#portrait'),stage:hero,reduce,ping});
const signOff=mountVictor({button:$('#wave'),canvas:$('#farewell'),poster:$('#wave img'),stage:$('#contact'),reduce,ping});
const toolkit=[['墨刀','从用户需求梳理到低保真原型，先在页面之间走一遍真实的操作路径。'],['秀米','用秀米和可画为推文编排图文，区分标题层级、阅读节奏和行动入口。'],['剪映','用剪映剪辑视频，配合可灵、即梦制作素材，完成从导读脚本到成片的工作。'],['Py / R','用 Python 和 R 处理数据，借助 Codex 等工具开发网站和小程序。']];
toolkit.forEach(([k,info],i)=>{let el=document.createElement('button');el.textContent=k;el.onclick=()=>{all('#skills button').forEach(e=>e.classList.toggle('on',e===el));$('#skillText').textContent=info;ping(390+i*86);pop(el)};$('#skills').append(el)});$('#skills button').click();
// Feature the PRD here, leaving the study's four physical collections intact.
projects.unshift(redBridge);
let selected=0;
projects.forEach((p,i)=>{
 let index=document.createElement('button');index.textContent=p.key;index.onclick=()=>{select(i);$('#feature').scrollIntoView({block:'center',behavior:reduce?'instant':'smooth'});ping(400+i*40)};$('#index').append(index)
});
const modal=$('#modal'),html=$('#inside');
function select(i){
 selected=(i+projects.length)%projects.length;const p=projects[selected];$('#count').textContent=String(selected+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');all('#index button').forEach((el,k)=>el.classList.toggle('on',k===selected));
 const cover=p.cover?'projects/'+p.cover+(p.cover.endsWith('jpg')?'':'.webp'):'renders/'+p.t+'.png';
 const img=p===redBridge?[21,24,27].map(i=>'<img class="bridgePhone" alt="" src="projects/bridge/fig'+i+'.webp">').join(''):p.type==='double'?'<img class="two" src="projects/care04.webp" alt="血糖录入"><img class="two" src="projects/care07.webp" alt="血压趋势">':'<img src="'+cover+'" class="'+(!p.cover?'isolated':p.type||'')+'" alt="'+p.name+'">';
 $('#feature').classList.toggle('bridgeFeature',p===redBridge);
 $('#feature').innerHTML='<button class="visual" style="--c:'+p.bg+'" aria-label="打开'+p.name+'">'+img+'</button><div class="featureCopy"><small>'+p.kind+'　 /　'+p.year+'</small><h3>'+p.name+(p.title?'<span>'+p.title+'</span>':'')+'</h3><p>'+p.text+'</p><button class="pill black">'+(p.action)+' <svg><use href="#diag"/></svg></button></div>';
 if(p===redBridge)$('#feature .featureCopy').insertAdjacentHTML('beforeend','<a class="readPrd" href="projects/bridge/index.html" target="_blank" rel="noopener">阅读完整 PRD ↗</a>');
 all('#feature button').forEach(el=>el.onclick=openProject);if(!reduce)$('#feature .visual img').animate([{opacity:.3},{opacity:1}],{duration:380})
}
function showDialog(tag,content){$('#modalTag').textContent=tag;html.innerHTML=content;modal.setAttribute('aria-label',tag);if(!modal.open)modal.showModal();modal.scrollTop=0;$('#close').focus({preventScroll:true})}
function openProject(){
 const p=projects[selected];
 if(p===redBridge)return showBridge();
 showDialog(p.name,'');openCollection(p.t,html);
}
function showBridge(){
 showDialog('RED Bridge　 /　小红书英语学习 PRD',redBridge.more);
}
$('#about').addEventListener('click',e=>{if(e.target.closest('[data-bridge]'))showBridge()});
html.addEventListener('click',e=>{if(e.target.closest('[data-bridge]'))showBridge()});
$('#prev').onclick=()=>select(selected-1);$('#next').onclick=()=>select(selected+1);
$('#close').onclick=()=>modal.close();modal.onclose=()=>{if(!modal.open){modal.classList.remove('collectionModal');html.replaceChildren()}};
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
$('#resume').onclick=()=>showDialog('VICTOR　 /　个人履历',resumeInfo+'<a class="pill black" download="姜云曦简历.pdf" href="resume.pdf?v=72">下载简历 ↓</a>');
$('#wave').onclick=e=>{burst(e.currentTarget);ping(660);toast('击掌成功！期待与你合作。')};
$('#copy').onclick=async e=>{const text=$('#email').textContent;let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{let input=document.createElement('textarea');input.value=text;input.style.cssText='position:fixed;top:0;opacity:0';document.body.append(input);input.select();try{ok=document.execCommand('copy')}catch{}input.remove()}
 if(ok){toast('邮箱已复制');burst($('#copy'));ping(710)}else{const range=document.createRange();range.selectNodeContents($('#email'));const s=getSelection();s.removeAllRanges();s.addRange(range);toast('邮箱已选中，请复制') }};
let tw=0;$('#feature').addEventListener('touchstart',e=>tw=e.touches[0].clientX,{passive:true});$('#feature').addEventListener('touchend',e=>{const diff=tw-e.changedTouches[0].clientX;if(Math.abs(diff)>65)select(selected+Math.sign(diff))},{passive:true});
new ResizeObserver(setHero).observe(hero);
setHero();select(0);requestAnimationFrame(loop);

window.addEventListener('message',e=>{
 if(e.source!==document.getElementById('studyFrame').contentWindow)return;
 if(e.data==='victor:align'){
  const works=document.getElementById('works');
  if(Math.abs(works.getBoundingClientRect().top)>2)works.scrollIntoView({behavior:'instant',block:'start'});
  return
 }
 if(e.data==='victor:show'||e.data==='victor:home'){
  const id=e.data==='victor:show'?'show':'home';
  document.getElementById(id).scrollIntoView({behavior:reduce?'instant':'smooth'})
 }
});
const studyFrame=document.getElementById('studyFrame');
window.addEventListener('scroll',()=>{
 if(studyFrame.matches(':hover'))studyFrame.contentWindow.postMessage('victor:scroll','*')
},{passive:true});

// Forward movement when the portfolio is scrolled to the embedded room.
{
 const moves=new Set(['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright']);
 const sendMove=(data)=>studyFrame.contentWindow.postMessage({kind:'victor:walk',...data},'*');
 const visible=()=>{const r=studyFrame.getBoundingClientRect();return r.top<innerHeight*.2&&r.bottom>innerHeight*.8};
 const moving=new Set();
 window.addEventListener('keydown',e=>{
  const key=e.key.toLowerCase();
  if(!visible()||!moves.has(key)||modal.open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select,[contenteditable]'))return;
  e.preventDefault();if(!e.repeat){moving.add(key);sendMove({key,down:true})}
 });
 window.addEventListener('keyup',e=>{const key=e.key.toLowerCase();if(moving.delete(key))sendMove({key,down:false})});
 function stopWalk(){if(moving.size){moving.clear();sendMove({stop:true})}}
 window.addEventListener('blur',stopWalk);
 window.addEventListener('scroll',()=>{if(!visible())stopWalk()},{passive:true})
}

{
 const area=$('#experience'), panel=area.querySelector('.featurePanel'), nav=area.querySelector('.projectTabs');
 const [prev,next]=area.querySelectorAll('.move button');
 let current=0, start=null;
 const tabs=experiences.map((p,i)=>{
  const tab=document.createElement('button');
  tab.textContent=p.key;
  tab.onclick=()=>{render(i);ping(385+i*38)};
  nav.append(tab);
  return tab;
 });
 function detail(p){
  if(p.project===redBridge)return showBridge();
  showDialog(p.role+'　 /　'+p.date,'<article class="expDetail"><h2>'+p.name+'<span>'+p.title+'</span></h2><p>'+p.text+'</p>'+p.body+'</article>');
  const pick=html.querySelector('#videoPick');
  if(pick)pick.onchange=()=>{
   const v=html.querySelector('video'),file='projects/read'+(30+pick.selectedIndex);
   v.pause();v.poster=file+'.webp';v.src=file+'.mp4';v.load()
  };
 }
 function render(i){
  const n=tabs.length;
  current=(i+n)%n;
  const p=experiences[current];
  area.querySelector('.move b').textContent=String(current+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
  tabs.forEach((tab,k)=>{tab.classList.toggle('on',k===current);tab.setAttribute('aria-pressed',String(k===current))});
  const images=p.images.map(src=>'<img alt="" class="'+p.layout+'" src="projects/'+src+'">').join('');
  panel.innerHTML='<button class="visual" style="--c:'+p.bg+'" aria-label="查看'+p.name+'项目介绍">'+images+'</button>'+
   '<div class="featureCopy"><small>'+p.role+'　 /　'+p.date+'</small><h3>'+p.name+'<span>'+p.title+'</span></h3><p>'+p.text+'</p>'+
   '<div class="expActions"><button class="pill black">查看项目介绍 <svg aria-hidden="true"><use href="#diag"/></svg></button>'+
   '<a class="readPrd" target="_blank" rel="noopener" href="projects/'+p.link[1]+'">'+p.link[0]+' ↗</a></div></div>';
  panel.querySelectorAll('button').forEach(button=>button.onclick=()=>detail(p));
  if(!reduce)panel.animate([{opacity:.38,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})
 }
 prev.onclick=()=>render(current-1);next.onclick=()=>render(current+1);
 area.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
  e.preventDefault();e.stopPropagation();
  render(current+(e.key==='ArrowRight'?1:-1));
  if(!area.contains(e.target)||nav.contains(e.target))tabs[current].focus({preventScroll:true})
 });
 panel.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 panel.addEventListener('touchcancel',()=>start=null);
 panel.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY;start=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){if(e.cancelable)e.preventDefault();render(current+Math.sign(dx))}
 },{passive:false});
 render(0);
}
