function mountPark({toys,projects,choose,show,mode,changeMode,ping,reduce}){
 const byId=id=>document.getElementById(id),zone=byId('works'),world=byId('world'),view=byId('scene'),labels=byId('markers'),mini=byId('radar'),deck=byId('picked');
 const T=window.THREE,v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const renderer=new T.WebGLRenderer({canvas:view,antialias:true,powerPreference:'high-performance'});
 const studio=makeStudio(T),{group,box,mesh,cyl}=studio;
 const spheres=[new T.SphereGeometry(1,10,7),new T.SphereGeometry(1,18,12),new T.SphereGeometry(1,26,16)];
 const landscapePaint=new Map();
 function ball(p,c,x,y,z,w,h=w,d=w){
  if(!landscapePaint.has(c))landscapePaint.set(c,new T.MeshLambertMaterial({color:c}));
  const o=mesh(p,spheres[w<.45?0:w<2?1:2],landscapePaint.get(c),x,y,z);o.scale.set(w,h,d);return o
 }
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.2,190),ground=group(scene),sky=group(scene),projectsRoot=group(scene);
 scene.background=new T.Color(0xffd6ec);scene.fog=new T.FogExp2(0xffebfa,.012);
 const sun=new T.DirectionalLight(0xfff7ea,1.88);sun.position.set(-14,24,15);scene.add(sun);
 const rim=new T.DirectionalLight(0xfff7ce,1.05);rim.position.set(4,7,-14);scene.add(rim,new T.HemisphereLight(0xfffaff,0xffdfef,1.54));
 let seed=54;const between=(a,b)=>a+(b-a)*((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),limit=(x,a,b)=>Math.max(a,Math.min(b,x));
 const tex=document.createElement('canvas');tex.width=tex.height=128;
 const sc=tex.getContext('2d'),grad=sc.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,'rgba(58,24,91,.94)');grad.addColorStop(.48,'rgba(86,44,81,.66)');grad.addColorStop(1,'rgba(74,24,81,0)');sc.fillStyle=grad;sc.fillRect(0,0,128,128);
 const tex3=new T.CanvasTexture(tex);tex3.colorSpace=T.SRGBColorSpace;
 const matshade=new T.MeshBasicMaterial({map:tex3,transparent:true,opacity:.3,depthWrite:false}),pg=new T.PlaneGeometry();
 function shadow(p,x,z,w,d,material=matshade){const s=mesh(p,pg,material,x,.045,z);s.rotation.x=-Math.PI/2;s.scale.set(w,d,1);return s}
 // A soft, open kinetic sculpture garden. No horizon assets or external textures.
 const palette=[0xff825c,0xffbf43,0x8372e5,0x65cce0,0xff8eb0,0x57d4b1,0xfff5df];
 const map=byId('map'),mapArt=byId('mapArt');
 mapArt.innerHTML='<ellipse cx="50" cy="50" rx="43" ry="33" stroke="#fffdf9" stroke-width="3" transform="rotate(-23 50 50)"/><ellipse cx="50" cy="50" rx="29" ry="27" stroke="#e9b7fa" stroke-width="3"/>';
 const closeMap=()=>map.classList.remove('larger');
 map.addEventListener('click',e=>{if(e.target===mini)map.classList.toggle('larger')});
 document.addEventListener('pointerdown',e=>{if(!map.contains(e.target))closeMap()});
 const rug=document.createElement('canvas');rug.width=rug.height=1536;
 const brush=rug.getContext('2d');
 const baseTone=brush.createLinearGradient(220,350,1200,1170);
 baseTone.addColorStop(0,'#acb7ff');baseTone.addColorStop(.52,'#d2c6fa');baseTone.addColorStop(1,'#ffaebe');
 brush.fillStyle=baseTone;brush.fillRect(0,0,1536,1536);
 brush.translate(768,768);brush.scale(32,32);
 function pool(x,z,w,h,a,color){
  brush.fillStyle=color;brush.beginPath();brush.ellipse(x,z,w,h,a,0,Math.PI*2);brush.fill()
 }
 pool(-11,-5,10,15,.33,'#9ad9f4');pool(11,-5,12,11,.15,'#fecacc');
 pool(9,6,11,8,.27,'#ffcf75');pool(-7,11,12,10,.43,'#8fdaca');
 pool(-.4,-.45,12.4,9.6,-.13,'#fff4df');pool(-.4,-.45,12,9.2,-.13,'#eee6ff');
 const centerTone=brush.createLinearGradient(-8,-6,9,6);
 centerTone.addColorStop(0,'#f3dfff');centerTone.addColorStop(.46,'#fff7ee');centerTone.addColorStop(1,'#ffe4cf');
 pool(-.35,-.45,11.65,8.9,-.13,centerTone);
 for(const [x,z,rx,rz,angle,c] of [[-.45,0,9.8,4.88,-.37,'#ff965d'],[.3,.24,7.15,6.26,.54,'#b09bf2']]){
  brush.beginPath();brush.ellipse(x,z,rx,rz,angle,0,Math.PI*2);brush.lineWidth=.055;brush.strokeStyle=c;brush.setLineDash([.11,.23]);brush.lineCap='round';brush.stroke()
 }
 brush.setLineDash([]);
 for(let i=0;i<76;i++){
  const a=between(0,6.29),rad=between(2.8,15);
  pool(rad*Math.cos(a),rad*.82*Math.sin(a),between(.04,.155),.052,between(0,3),['#ffc84f','#ff9178','#b6a7fe','#83d6da','#fff9e4'][i%5])
 }
 const floorMap=new T.CanvasTexture(rug);floorMap.colorSpace=T.SRGBColorSpace;floorMap.anisotropy=4;
 mesh(ground,new T.PlaneGeometry(48,48),new T.MeshLambertMaterial({map:floorMap}),0,0,0).rotation.x=-Math.PI/2;
 mesh(ground,new T.PlaneGeometry(210,210),new T.MeshLambertMaterial({color:0xc4b6ff}),0,-.15,0).rotation.x=-Math.PI/2;
 // Inflatable tracks and offset portals in the distance, with beads gliding along their curves.
 const sculptures=[],runners=[];
 function sculpture(x,z,r){
  const g=group(ground,x,0,z);sculptures.push({g,x,z,r});return g
 }
 function tube(p,color,r,curve,n=88){
  const o=mesh(p,new T.TubeGeometry(curve,n,r,14,false),color,0,0,0);return o
 }
 function tunnel(x,z,angle,r,colors){
  const g=sculpture(x,z,r+1);g.rotation.y=angle;
  colors.forEach((color,i)=>{
   const size=r-i*.77,curve=new T.CatmullRomCurve3(Array.from({length:33},(_,j)=>v(Math.cos(j*Math.PI/32)*size,Math.sin(j*Math.PI/32)*size*1.22-.06,0)));
   tube(g,color,.383,curve,58)
  });
  shadow(g,0,.04,r*2.9,2.6)
 }
 tunnel(-9.9,-14.3,.22,4.6,[0xff7754,0xffbd4b,0xfff7db,0xc19bff]);
 tunnel(14,-9.6,-.78,3.4,[0x9263ee,0xe492e6,0xfff7ed]);
 tunnel(-16,7,1.23,4.3,[0xffcb52,0xff89aa,0xfff4e5]);
 tunnel(6,17,2.75,5.7,[0x7e69e0,0x5cccdd,0xff9872]);
 function track(x,z,angle,points,color,ballColor,r=.24){
  const g=sculpture(x,z,5);g.rotation.y=angle;
  const curve=new T.CatmullRomCurve3(points.map(p=>v(...p)));
  tube(g,color,r,curve,130);
  const bead=studio.ball(g,ballColor,0,0,0,r*2.75);runners.push({bead,curve,offset:between(0,6)});
  for(const u of [0,1])studio.ball(g,color,...curve.getPoint(u).toArray(),r)
 }
 track(2,-15,0,[[-10,1,0],[-7,1.5,0],[-4,5,.1],[-1,5.6,.2],[1,2.2,.3],[4,.7,.6],[7,2.1,0],[9,7,1]],0xff85ad,0xffd650,.28);
 track(11.1,-9,-.25,[[-4,.61,0],[-2,1,.2],[0,2.6,0],[.7,5.2,-1],[-1.5,6,-1.2],[-3,4.2,0],[-1,2,1.5],[4,1.2,.1]],0x5cabea,0xff793f,.33);
 track(-14,-2,1.3,[[-6,2.5,0],[-4,.7,1],[-2,3,1],[0,5,0],[2,3,0],[4,.5,0],[6,1,0]],0x8968ee,0xffcf39,.31);
 track(15,6,1.5,[[-7,.4,0],[-4,4,0],[0,2,1],[6,5,0]],0xff8976,0x88f7dd,.45);
 for(let i=0;i<21;i++){
  const a=(i+.27)*2.4,R=between(16,23),x=Math.sin(a)*R,z=Math.cos(a)*R;
  const base=sculpture(x,z,2.5);
  base.rotation.y=a;
  const h=between(1.6,5.6);
  if(i%3===0){
   box(base,palette[i%7],0,h*.5,0,2.9,h,2.6,.67);
   studio.ball(base,palette[(i+3)%7],0,h+.73,0,.92)
  }else if(i%3===1){
   for(let j=0;j<4;j++)box(base,palette[(j+i)%7],j*.91,(j+1)*.5,0,1.04,j+1,2.66,.2)
  }else{
   studio.ring(base,palette[i%7],0,1.5,0,1.75,.52).rotation.x=.31;
   studio.ball(base,palette[(i+2)%7],0,1.5,0,.63)
  }
  shadow(base,.4,.1,5,3)
 }
 const satellites=[];
 for(let i=0;i<48;i++){
  const a=i*2.33,d=between(13,24),y=between(3.6,10),k=group(sky,Math.cos(a)*d,y,Math.sin(a)*d);
  const c=palette[i%7],r=between(.29,.85);
  if(i%4===0)studio.ring(k,c,0,0,0,r,.24).rotation.x=.3;
  else if(i%4===1)box(k,c,0,0,0,1.65*r,1.65*r,1.65*r,.236);
  else studio.ball(k,c,0,0,0,r);
  k.rotation.z=a;satellites.push({k,y,a})
 }
 const balls=[];
 for(const [x,z,col,r] of [[-8.7,-8,0xff968b,.42],[8.2,-7.3,0xffb42f,.54],[2.96,-8.2,0xc99afa,.34],[-10.2,1.64,0xffcb33,.4],[9.9,3,0x9f81df,.36],[-2.2,7.4,0xff7964,.33],[3.6,6.4,0x70cbd8,.24],[-4.67,-1,0xffac51,.18],[4.79,-2.66,0xff7385,.19]]){
  balls.push({node:studio.ball(ground,col,x,r,z,r),shadow:shadow(ground,x+.12,z-.03,r*3.2,r*2.44),x,z,r,vx:0,vz:0,fly:0,cool:0})
 }
 function clearSight(dt){
  const eye=cam.position;
  for(const {g,x,z,r} of sculptures){
   const dx=eye.x-focus.x,dz=eye.z-focus.z;
   const t=((x-focus.x)*dx+(z-focus.z)*dz)/(dx*dx+dz*dz||1);
   const distance=Math.hypot(x-eye.x,z-eye.z);
   const scale=t>0?limit((distance-4.5-r)*.14,.001,1):1;
   g.scale.y+=(scale-g.scale.y)*(reduce?1:1-Math.exp(-dt*14));
   g.visible=g.scale.y>.053
  }
  for(const {curve,bead,offset} of runners)bead.position.copy(curve.getPointAt(.5+.49*Math.sin(sceneTime*.49+offset)));
  for(const {k,y,a} of satellites){
   k.rotation.y=sceneTime*.33+a;k.position.y=y+Math.sin(sceneTime*.75+a)*.4;
   k.visible=(k.position.x-focus.x)*(eye.x-focus.x)+(k.position.z-focus.z)*(eye.z-focus.z)<0
  }
 }
 // Each sculpture owns its visible pick surfaces. A trip returns to the same floor position.
 const scenery=[],marbles=[],rides=new Map(),targets=[];
 let highlight=null,frameSeconds=0;
 function register(g,type,rest={}){
  const env={g,type,...rest,baseY:g.position.y,rot:g.rotation.z,age:10};
  g.traverse(item=>{if(item.isMesh&&!item.material.transparent){
   item.userData.env=env;targets.push(item)
  }});
  scenery.push(env);return env
 }
 sculptures.forEach(({g},i)=>{
  const rail=runners.find(r=>r.bead.parent===g);
  register(g,rail?'rail':i<4?'gate':(i-8)%3===2?'vortex':'keys',{rail})
 });
 satellites.forEach(({k})=>register(k,'cloud'));
 for(const b of balls){
  const env=register(b.node,'ball',b);
  marbles.push(env)
 }
 function getEnv(e){
  pick(e);
  const offsets=e.pointerType==='touch'?[[0,0],[0,-10],[0,10],[10,0],[-10,0],[0,-17],[0,17]]:[[0,0]];
  for(const [x,y] of offsets){
  if(x||y)pick({clientX:e.clientX+x,clientY:e.clientY+y});
  for(const m of ray.intersectObjects(targets,false)){
   const item=m.object.userData.env;
   if(item.g.visible&&m.point.y>0)return item
  }}
  return null
 }
 function nearTo(env){
  const center=env.g.getWorldPosition(v());
  return props.filter(o=>o.i<9&&!rides.has(o)).sort((a,b)=>Math.hypot(a.x-center.x,a.z-center.z)-Math.hypot(b.x-center.x,b.z-center.z))[0]
 }
 function bump(o,x,z,power){
  if(!o||rides.has(o)||drag?.i===o.i)return;
  restToy(o);pulse(o,3);o.near=.85;
  if(!reduce){
   o.vx=limit(o.vx+x*power,-8,8);o.vz=limit(o.vz+z*power,-8,8);
   o.vy=4+power*.72;o.vturn+=3.8
  }else squeeze(o,.6)
 }
 function ride(env,o){
  if(!env||!o)return;
  view.dataset.effect=env.type;view.dataset.partner=actors[o.i].key;
  if(rides.has(o)){rides.delete(o);o.vy=0;o.lift=0}
  env.age=0;
  const type=env.type;
  const g=env.g,center=g.getWorldPosition(v());
  if(type==='ball'){
   const dx=o.x-center.x,dz=o.z-center.z,d=Math.hypot(dx,dz)||1;
   env.vx=dx/d*limit(7+d*1.34,8,24);env.vz=dz/d*limit(7+d*1.34,8,24);
   env.fly=reduce?0:3;env.cool=0;ping(470);update();return
  }
  ping(({keys:392,gate:520,vortex:640,rail:470,cloud:755})[type]);
  if(reduce){squeeze(o);update();return}
  if(type==='keys'){
   props.slice().sort((a,b)=>Math.hypot(a.x-o.x,a.z-o.z)-Math.hypot(b.x-o.x,b.z-o.z)).forEach((b,i)=>{b.beat=.018+i*.081});
   update();return
  }
  const origin=v(o.x,o.height*.5+.15,o.z);
  let path;
  const at=(x,y,z)=>g.localToWorld(v(x,y,z));
  if(type==='rail'){
   const points=Array.from({length:35},(_,j)=>g.localToWorld(env.rail.curve.getPointAt(j/34)).add(v(0,1.28,0)));
   if(origin.distanceTo(points[0])>origin.distanceTo(points[34]))points.reverse();
   path=[origin,origin.clone().lerp(points[0],.55).add(v(0,2,0)),...points,origin.clone().lerp(points[34],.51).add(v(0,2.2,0)),origin]
  }else if(type==='gate'){
   path=[origin,origin.clone().lerp(center,.6).add(v(0,2.9,0)),at(0,1.5,2),at(0,1.45,0),at(0,2,-2),at(0,6,-1),at(0,7.52,.65),at(0,5,3),origin]
  }else if(type==='vortex'){
   path=[origin,at(0,1.55,1.7),at(0,1.5,0),at(0,1.6,-1.5),at(1.87,3,-.6),at(0,4,1.6),at(-1.82,3.9,0),at(0,3.7,-1.5),origin]
  }else path=[origin,center.clone().lerp(origin,.4).add(v(-1,1,1)),center.clone().add(v(0,-.7,0)),center.clone().lerp(origin,.4).add(v(1,2,0)),origin];
  o.lift=o.vx=o.vz=o.vy=o.vturn=o.walkX=o.walkZ=o.hop=0;
  view.dataset.riding='true';
  rides.set(o,{age:0,duration:type==='rail'?3.6:2.45,env,curve:new T.CatmullRomCurve3(path),origin});
  update()
 }
 function animatePark(dt){
  let more=false;
  for(const env of scenery){
   const {g,type}=env;
   if(type==='ball')continue;
   env.age+=dt;
   const t=env.age,live=t<1.36&&!reduce;
   const pop=live?Math.sin(13*t)*Math.exp(-t*2.6):0;
   const mag=env===highlight?1.055:1;
   g.scale.x=mag+pop*.15;
   g.rotation.z=env.rot+(type==='vortex'&&live?Math.PI*2*(1-Math.pow(1-t/1.36,3)):pop*.046);
   if(type==='keys')g.children.forEach((obj,j)=>{if(obj.isMesh&&!obj.material.transparent)obj.scale.y=1+Math.max(0,Math.sin(9*t-j*.75))*Math.max(0,1-t)*.55});
   if(live)more=true
  }
  for(const o of props){
   if(o.beat>0){
    more=true;o.beat-=dt;
    if(o.beat<=0){bump(o,0,0,2.8);if(o.i%2===0)ping(330*Math.pow(2,o.i/12),.09)}
   }
   const a=rides.get(o);
   if(!a)continue;
   more=true;a.age+=Math.min(.16,Math.max(dt,frameSeconds));
   const u=Math.min(1,a.age/a.duration);
   a.point=a.curve.getPointAt(u*u*(3-2*u));a.spin=u*2*Math.PI;
   if(u>=1){rides.delete(o);land(o,7);pulse(o,3);o.near=.6}
  }
  for(const b of marbles){
   const {g,r,shadow}=b,p=g.position,held=drag?.ball===b;
   b.cool-=dt;
   if(!held){
    p.x+=dt*b.vx;p.z+=dt*b.vz;
    if(p.y>r||b.fly>0){b.fly-=dt*22;p.y+=dt*b.fly;if(p.y<=r){p.y=r;b.fly=b.fly< -1.9?-b.fly*.44:0}}
    const f=Math.exp(-dt*1.03);b.vx*=f;b.vz*=f;
    if(Math.abs(p.x)>13.4){p.x=limit(p.x,-13.4,13.4);b.vx*=-.78}
    if(Math.abs(p.z)>10){p.z=limit(p.z,-10,10);b.vz*=-.78}
   }
   const speed=Math.hypot(b.vx,b.vz);
   if(held||speed>.05||b.fly||p.y>r){
    more=true;
    for(const o of props){
     const x=o.x-p.x,z=o.z-p.z,d=Math.hypot(x,z)||.01;
     if(rides.has(o)||drag?.i===o.i||d>r+.84||o.lift>p.y+.15||b.cool>0)continue;
     view.dataset.impact=actors[o.i].key;
     bump(o,x/d,z/d,limit(speed*.47,2,6));b.cool=.23;
     b.vx=-x/d*5;b.vz=-z/d*5;b.fly=reduce?0:3;ping(540,.15);break
    }
   }else b.vx=b.vz=0;
   shadow.position.set(p.x+.12,.045,p.z-.03);g.scale.setScalar(r*(held?1.21:highlight===b?1.14:1))
  }
  if(!rides.size)delete view.dataset.riding;
  return more
 }
 function restorePark(){
  rides.clear();highlight=null;
  for(const b of marbles){b.g.position.set(b.x,b.r,b.z);b.vx=b.vz=b.fly=b.cool=0}
  for(const e of scenery)e.age=10;
  for(const o of props)o.beat=0;delete view.dataset.effect;delete view.dataset.partner;delete view.dataset.impact;delete view.dataset.riding
 }


 function surface(x,z){return 0}
 // Four playable props share the same ray casting and rigid-body simulation as the projects.
 const playthings=[
  {t:10,key:'弹簧',name:'橙子弹簧',action:'弹一下',pic:'H3'},
  {t:11,key:'星星',name:'黄油星星',action:'旋转',pic:'H4'},
  {t:12,key:'圆环',name:'蓝莓圆环',action:'捏扁',pic:'H5'},
  {t:13,key:'小花',name:'奶油小花',action:'绽放',pic:'H6'}
 ];
 const actors=projects.concat(playthings);
 function extra(id){
  const base=new T.Group(),anim=[];let height=1.47;
  if(id===10){
   const wire=new T.CatmullRomCurve3(Array.from({length:112},(_,i)=>{
    const a=i/111*Math.PI*6.8;
    return v(.54*Math.cos(a),(i/111-.5)*1.81,.54*Math.sin(a))
   }));
   tube(base,0xff6827,.123,wire,150);
   for(const t of [0,1])studio.ball(base,0xff6827,...wire.getPoint(t).toArray(),.123);
   height=2.06
  }else if(id===11){
   const vertices=Array.from({length:8},(_,i)=>{const a=i*Math.PI*.25,r=i%2?.34:1.03;return new T.Vector2(Math.sin(a)*r,Math.cos(a)*r)});
   const shape=new T.Shape(),m=vertices[7].clone().lerp(vertices[0],.5);
   shape.moveTo(m.x,m.y);
   vertices.forEach((u,i)=>{const end=u.clone().lerp(vertices[(i+1)%8],.5);shape.quadraticCurveTo(u.x,u.y,end.x,end.y)});
   const star=mesh(base,new T.ExtrudeGeometry(shape,{depth:.12,bevelEnabled:true,bevelSegments:9,bevelSize:.17,bevelThickness:.27}),0xffbe25,0,0,-.06);
   star.rotation.x=-.3;star.rotation.z=.25;height=1.9;
   anim.push((t,h,s,f)=>{star.rotation.z=.25+t*.34+f*5.6;star.rotation.x=-.3+h*.12})
  }else if(id===12){
   const hoop=mesh(base,new T.TorusGeometry(.69,.246,20,54),0x79bafa,0,0,0);
   hoop.rotation.x=-.94;height=1.49;
   anim.push((t,h,s,f)=>{hoop.rotation.z=t*.35;hoop.scale.y=1-.45*s;hoop.scale.x=1+.16*s})
  }else{
   const flower=group(base);flower.rotation.x=-.45;
   for(let i=0;i<5;i++){
    const a=2*Math.PI*i/5,petal=studio.ball(flower,0xfff5dc,Math.sin(a)*.48,Math.cos(a)*.48,0,.36,.417,.263);
    petal.rotation.z=-a;anim.push((t,h,s,f)=>{
     const r=.485+.1*h+.36*f-.08*s+.022*Math.sin(t*3+i);
     petal.position.set(Math.sin(a)*r,Math.cos(a)*r,.14*s);petal.scale.y=.41+.11*f;flower.rotation.z=.08*Math.sin(t)+f*1.36
    })
   }
   studio.ball(flower,0xffb524,0,0,.18,.318,.318,.264);
   height=1.81
  }
  return {base,height,anim}
 }
 function playExtra(o){
  const id=o.i;
  if(id===9){
   const near=props.slice(0,9).sort((a,b)=>Math.hypot(a.x-o.x,a.z-o.z)-Math.hypot(b.x-o.x,b.z-o.z))[0];
   if(!reduce){near.vy=8.8;near.vturn=2;near.flare=1;restToy(near)}
   o.springV=4;o.pressTime=.13;o.pressForce=1.7
  }else if(id===10){o.vturn=reduce?0:17;o.turn+=.25}
  else if(id===11){o.pressTime=.28;o.pressForce=1.8}
  else{o.vy=reduce?0:3.6}
  o.flare=1;ping([335,815,280,624][id-9]);update()
 }

 const rippleGeometry=new T.RingGeometry(.92,1,42);
 const impacts=Array.from({length:12},()=>{
  const ring=mesh(scene,rippleGeometry,new T.MeshBasicMaterial({color:0xf5fffc,transparent:true,depthWrite:false}),0,.07,0);
  ring.rotation.x=-Math.PI/2;ring.visible=false;
  const flecks=Array.from({length:7},()=>mesh(scene,spheres[0],'cream',0,0,0));
  flecks.forEach(o=>o.visible=false);
  return {ring,flecks,age:2}
 });
 let impactIndex=0;
 function land(o,speed){
  if(reduce||speed<3.6)return;
  const effect=impacts[impactIndex++%impacts.length],wet=true;
  Object.assign(effect,{age:0,x:o.x,y:o.surface===2?.32:.07,z:o.z,wet,force:limit(speed/7,.54,1.6)});
  effect.ring.position.set(o.x,effect.y,o.z);
  effect.flecks.forEach((bit,i)=>bit.material=studio.mat(palette[(i+o.i)%7]));
  ping(wet?640:235,.12)
 }
 function effects(dt){
  for(const a of impacts){
   if(a.age>=1)continue;
   a.age+=dt*(a.wet?1.32:2.05);
   const u=Math.min(a.age,1),r=.68+u*1.47*a.force;
   a.ring.visible=a.wet&&u<1;a.ring.scale.setScalar(r);a.ring.material.opacity=(1-u)*.92;
   a.flecks.forEach((b,i)=>{
    const angle=i*2.69,k=r*(.75+(i%3)*.13);
    b.visible=u<1;b.scale.setScalar((1-u)*(.054+.016*(i%4)));
    b.position.set(a.x+Math.cos(angle)*k,a.y+u*(1-u)*(2+i%4)*a.force,a.z+Math.sin(angle)*k)
   })
  }
 }
 const ray=new T.Raycaster(),pointer=new T.Vector2(),flat=new T.Plane(v(0,1,0),0);
 let width=0,height=0,phone=false,zoom=1,targetZoom=1,yaw=0,targetYaw=0,pitch=.54,targetPitch=.54,focus=v(0,1.77,0),aim=focus.clone(),running=false,visible=false,dirty=true;
 let current=-1,drag=null,gesture=null,hover=-1,clock=0,rotating=false;
 const fingers=new Map(),pins=[],props=[];
 let wander=!reduce,sceneTime=0,tagHover=-1;
 const roamButton=byId('roam'),squeezeButton=byId('squeeze');
 // Each toy travels between nearby points, then settles before its next step.
 // A placement changes the centre of its walk. No return to the initial grid.
 const walks=[
  [[-.86,-.42],[.44,.16],[.94,-.57],[.07,.3]],
  [[.33,.5],[-.56,-.6],[-.12,.56],[.38,-.1]],
  [[-.75,-1.24],[-1.67,-2.85],[-.96,-3.03],[.14,-1.22],[.52,.39]],
  [[.64,-.75],[.34,-.18],[-.36,.47],[-.44,-.32]],
  [[-.69,.04],[.57,-.38],[.18,.52],[-.26,-.66]],
  [[-.76,-.33],[-.19,-.7],[.37,.41],[-.12,.07]],
  [[.42,.36],[.57,-.43],[.13,-.47],[-.24,.27]],
  [[-.38,-.42],[.11,-.76],[.64,-.29],[.07,.17]],
  [[.4,-.1],[-.22,.44],[-.85,-.16],[-.42,-.5]]
 ];
 function place(o,delay=0){
  o.startX=o.x;o.startZ=o.z;o.fromX=o.x;o.fromZ=o.z;o.stepTime=0;o.pause=delay;
  o.step=0;o.walkX=o.walkZ=o.hop=0;o.placed=false;o.near=0
 }
 function restToy(o){
  o.placed=true;o.walkX=o.walkZ=0;o.hop=0
 }
 function updateRoam(){
  roamButton.setAttribute('aria-pressed',String(wander));
  roamButton.ariaLabel=wander?'暂停玩具自主移动':'开启玩具自主移动';
  roamButton.querySelector('span').textContent=wander?'暂停漫游':'自由漫游';
 }
 function squeeze(o,force=1){
  o.pressTime=.255;o.pressForce=force;
  o.swaySpeed+=1.18*(o.i%2?1:-1);
  ping(390+o.i*38,.12);update()
 }
 function pulse(o,force){
  o.springV=limit(o.springV+force,-3.7,4.5);
  o.flare=1
 }
 function travel(o,dt){
  const busy=drag?.i===o.i||current===o.i||hover===o.i||tagHover===o.i||o.tag===document.activeElement||pins[o.i]===document.activeElement;
  const moving=Math.abs(o.vx)+Math.abs(o.vz)+Math.abs(o.vturn)>.07||o.lift>.005||Math.abs(o.vy)>.08;
  if(rides.has(o))return;
  if(moving||drag?.i===o.i){
   if(o.lift>.01||Math.abs(o.vx)+Math.abs(o.vz)>.08)restToy(o);
   return
  }
  if(o.placed){place(o,.65+o.i*.045);o.manual=!o.resetting;o.resetting=false}
  if(busy||!wander||gesture||drag||o.pressTime>0||o.near>0){
   o.near=Math.max(0,o.near-dt);o.walkX*=Math.exp(-8*dt);o.walkZ*=Math.exp(-8*dt);o.hop*=Math.exp(-9*dt);return
  }
  if(o.pause>0){o.pause-=dt;return}
  const path=walks[o.i%9],delta=path[o.step%path.length];
  let sx=phone?.43:.87,sz=phone?.51:.77;if(o.i>=9){sx*=.36;sz*=.32}
  if(o.i===2&&o.manual){sx*=.6;sz*=.31}
  if(o.i===2&&phone&&!o.manual){sx=.37;sz=.66}
  const tx=limit(o.startX+delta[0]*sx,phone?-13.5:-13.9,13.9),tz=limit(o.startZ+delta[1]*sz,-10.8,10.9);
  const duration=(o.i===2?2.54:1.38+(o.i%4)*.275);
  const u=Math.min(1,(o.stepTime+=dt)/duration),f=u*u*(3-2*u);
  const x=o.fromX+(tx-o.fromX)*f,z=o.fromZ+(tz-o.fromZ)*f;
  const space=o.i>=9?1.88:phone?2.49:2.72;
  const blocked=props.some(b=>b!==o&&Math.hypot(b.x-x,b.z-z)<space&&Math.hypot(b.x-o.x,b.z-o.z)>Math.hypot(b.x-x,b.z-z));
  if(!blocked){
   o.walkX=limit((x-o.x)/dt,-2,2);o.walkZ=limit((z-o.z)/dt,-2,2);
   o.x=x;o.z=z;
   const travel=Math.sin(Math.PI*u),bounce=Math.sin(Math.PI*u*(2+o.i%2));
   o.hop=o.i===2?.025*travel:travel*bounce*bounce*(.09+.052*(o.i%3));
  }
  if(u>=1||blocked){
   o.step++;o.fromX=o.x;o.fromZ=o.z;o.stepTime=0;o.pause=.39+(o.i%3)*.29;
   o.walkX=o.walkZ=o.hop=0;
   if(!blocked&&o.i!==2&&!reduce)pulse(o,.83)
  }
 }
 function elastic(o,dt){
  const grabbing=drag?.i===o.i&&drag.kind==='lift';
  if(grabbing)drag.duration+=dt;
  if(o.pressTime>0)o.pressTime=Math.max(0,o.pressTime-dt);
  const press=grabbing&&!drag.moved?Math.min(1,drag.duration*3+.3):o.pressTime>0?o.pressForce:0;
  const speed=Math.hypot(o.vx,o.vz);
  const target=press*(o.i===9?.295:.214)-(grabbing&&drag.moved?.078+Math.min(.055,speed*.004):0)-Math.min(.062,Math.abs(o.vy)*.014);
  const lean=limit(-(o.vx*Math.cos(yaw)-o.vz*Math.sin(yaw))*.014-o.walkX*.032,-.16,.16);
  // A damped spring preserves volume on compression and rebounds through rest.
  for(let j=0;j<3;j++){
   const h=dt/3;
   o.springV+=((target-o.squash)*337-o.springV*12.4)*h;
   o.squash=limit(o.squash+o.springV*h,-.164,.26);
   o.swaySpeed+=((lean-o.sway)*181-o.swaySpeed*10.5)*h;
   o.sway=limit(o.sway+o.swaySpeed*h,-.17,.17)
  }
  if(reduce){o.squash=target*.47;o.sway=o.swaySpeed=o.springV=0}
  o.flare*=Math.exp(-dt*4);
  return Math.abs(o.squash)+Math.abs(o.springV)+Math.abs(o.sway)+Math.abs(o.swaySpeed)>.001||o.pressTime>0||o.flare>.001
 }
 updateRoam();
 roamButton.onclick=()=>{
  wander=!wander;updateRoam();
  for(const o of props){o.walkX=o.walkZ=o.hop=0}
  ping(wander?590:310);update()
 };
 squeezeButton.onclick=()=>{if(current>=9)playExtra(props[current]);else if(current>=0)squeeze(props[current])};
 const places=[[-6.68,-5.5],[-2.85,-6.57],[4.45,-5.75],[-7.86,.37],[.12,-1.21],[7.57,-1.09],[-4.48,4.41],[1.16,4.65],[6.09,4.58],[-3.86,-.07],[.89,-6.78],[3.84,.64],[-1.63,2.9]];
 const narrow=[[-3.55,-6.7],[0,-7.02],[3.6,-6.6],[-3.92,-1.18],[0,-1.58],[3.88,-1.12],[-3.23,4.41],[0,4.64],[3.27,4.47],[-1.78,-4.07],[1.75,-4.07],[1.83,1.88],[-1.61,1.64]];
 actors.forEach((p,i)=>{
  const shape=i<9?studio.model(p.t):extra(p.t),node=group(projectsRoot),spin=group(node);spin.add(shape.base);
  node.matrixAutoUpdate=false;
  node.traverse(obj=>{if(obj.isMesh)obj.userData.index=i});
  const sh=shadow(scene,0,0,3.7,2.32,matshade.clone());
  const tag=document.createElement('button');tag.textContent=p.key;tag.setAttribute('aria-label','查看'+p.name);tag.className='tag';
  tag.onclick=()=>{choose(i);show()};
  tag.onpointerenter=()=>{tagHover=i;update()};
  tag.onpointerleave=()=>{if(tagHover===i)tagHover=-1;update()};
  if(i<9)labels.append(tag);
  props.push({...shape,node,spin,sh,tag,phase:i*2.18,i,hot:0,squash:0});
  const pin=document.createElement('button');pin.setAttribute('aria-label','定位'+p.name);pin.onclick=e=>{
   if(e.pointerType==='touch'&&!map.classList.contains('larger')){map.classList.add('larger');return}
   closeMap();focusObject(i)
  };if(i<9)mini.append(pin);pins.push(pin)
 });
 function home(snap=true){
  restorePark();
  props.forEach((o,i)=>{[o.x,o.z]=(phone?narrow:places)[i];
   place(o,[.12,1.02,.15,1.5,.65,.85,.26,1.56,.41,.71,.27,1,1.4][i]);
   o.squash=o.springV=o.sway=o.swaySpeed=o.pressTime=o.pressForce=o.flare=0;o.manual=false;
   o.surface=surface(o.x,o.z);o.vx=o.vz=o.vturn=o.tilt=o.roll=o.vy=0;o.turn=[.18,-.23,.24,.19,-.22,.19,-.09,-.24,.14,-.1,.15,-.28,.14][i];o.lift=reduce||snap?0:1+i*.16;o.resetting=!snap&&!reduce;
  });clear();center(snap)
 }
 function center(snap=false){
  targetPitch=phone?.67:.52;targetYaw=0;targetZoom=1;aim.set(0,phone?1.16:1.13,0);
  if(snap||reduce){yaw=0;zoom=1;pitch=targetPitch;focus.copy(aim)}
  dirty=true
 }
 function frame(){
  const d=(phone?Math.max(19.8,15.7*height/width):Math.max(height<560?23:20.05,27.6*height/width))/zoom;
  let zoomOut=1,look=focus;
  
  for(const a of rides.values()){
   const u=a.age/a.duration;
   const k=Math.min(1,u*6,(1-u)*6);
   zoomOut=Math.max(zoomOut,1+k*((phone?.34:.22)*Math.max(1,zoom)+Math.max(0,zoom-1)));
   if(a.point)look=focus.clone().lerp(a.point,k*(phone?.68:.51))
  }
  const h=Math.cos(pitch)*d*zoomOut;
  cam.position.set(look.x+h*Math.sin(yaw),look.y+d*zoomOut*Math.sin(pitch),look.z+h*Math.cos(yaw));
  cam.lookAt(look);cam.updateMatrixWorld()
 }
 function resize(){
  const w=world.clientWidth,h=world.clientHeight;if(w<10||h<10)return;
  const was=phone;phone=w/h<1.12;const initial=!width;
  width=w;height=h;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(2000000/(w*h))));
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
  if(initial||was!==phone)home();frame();dirty=true;wake()
 }
 function pick(e){
  const r=view.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-2*(e.clientY-r.top)/r.height);ray.setFromCamera(pointer,cam)
 }
 function groundPoint(e,at=0){pick(e);flat.constant=-at;return ray.ray.intersectPlane(flat,v())||focus.clone()}
 function hit(e){
  pick(e);const used=ray.intersectObject(projectsRoot,true);if(used.length)return used[0].object.userData.index;
  // Keep the gaps in open shapes easy to grab on small touch screens.
  let nearest=-1,best=Infinity;
  for(const o of props){
   const mid=o.node.position.clone().project(cam),d=o.node.position.distanceTo(cam.position);
   if(mid.z>1)continue;
   const dist=Math.hypot((mid.x-pointer.x)*width*.5,(mid.y-pointer.y)*height*.5);
   if(dist<Math.max(e.pointerType==='touch'?21:9,height*.49/d)&&d<best){nearest=o.i;best=d}
  }
  return nearest
 }
 function constrain(){aim.x=limit(aim.x,-17,17);aim.z=limit(aim.z,-13,13);targetPitch=limit(targetPitch,.29,1.19);targetZoom=limit(targetZoom,.65,2.65)}
 function clear(){closeMap();current=-1;deck.hidden=true;rotateToggle(false);dirty=true}
 function selectObject(i,openControls=true){
  const o=props[i],p=actors[i];current=i;deck.hidden=!openControls;
  byId('goProject').hidden=i>=9;squeezeButton.textContent=i>=9?p.action:'捏一捏';
  byId('twist').hidden=i===10;
  byId('pickedName').textContent=p.name;
  byId('pickedArt').src='art/'+(p.pic||'T'+p.t)+'.webp';
  if(!o.lift&&!o.placed&&!reduce&&o.i<9){o.vy=2.4;pulse(o,1.65)}ping(310+i*42);update()
 }
 function focusObject(i){
  selectObject(i);const b=props[i];aim.set(b.x,1.1,b.z);targetZoom=phone?limit(height/width*1.22,1.72,2.65):1.92;targetPitch=.49;
  b.turn=targetYaw+.18;b.tilt=0;update()
 }
 function check(){
  byId('magnification').textContent=Math.round(zoom*100)+'%';
  byId('compass').style.transform='rotate('+(-yaw)+'rad)';
  const m=byId('mapbox').style;m.transform='translate(-50%,-50%) rotate('+yaw+'rad)';
  m.left=50+focus.x*2.25+'%';m.top=50+focus.z*2.75+'%';m.width=Math.min(99,52/zoom)+'%';m.height=Math.min(98,49/zoom)+'%';
 }

 function draw(t,dt){
  if(wander)sceneTime+=dt;
  const k=reduce?1:1-Math.exp(-dt*12);
  zoom+=(targetZoom-zoom)*k;yaw+=(targetYaw-yaw)*k;pitch+=(targetPitch-pitch)*k;focus.lerp(aim,k);frame();
  const settled=Math.abs(zoom-targetZoom)+Math.abs(yaw-targetYaw)+Math.abs(pitch-targetPitch)+focus.distanceTo(aim)<.00013;
  let moving=animatePark(dt)||impacts.some(a=>a.age<1);
  if(!reduce)sky.rotation.y=sceneTime*.003;
  for(const o of props)travel(o,dt);
  for(const o of props){
   let held=drag?.i===o.i&&drag.kind==='lift';
   if(rides.has(o))continue;
   if(!held){
    const dragRate=Math.exp(-dt*2.4);o.x+=o.vx*dt;o.z+=o.vz*dt;o.vx*=dragRate;o.vz*=dragRate;
    if(o.lift>0||o.vy>0){o.vy-=19*dt;o.lift+=o.vy*dt;
     if(o.lift<=0){o.surface=surface(o.x,o.z);land(o,-o.vy);o.lift=0;pulse(o,Math.min(4.25,-o.vy*.49));o.vy=o.vy<-1.65?-o.vy*.43:0;if(o.vy>2)ping(160+o.i*25,.085)}
    }
    o.turn+=o.vturn*dt;o.vturn*=Math.exp(-dt*4);o.roll*=Math.exp(-dt*7)
   }
   if(Math.abs(o.x)>14.8){o.x=limit(o.x,-14.8,14.8);o.vx*=-.56}
   if(Math.abs(o.z)>11.5){o.z=limit(o.z,-11.5,11.5);o.vz*=-.56}
   if(Math.abs(o.vx)+Math.abs(o.vz)+Math.abs(o.vturn)+o.lift+Math.abs(o.vy)>.004)moving=true;
  }
  for(let i=0;i<props.length;i++)for(let j=i+1;j<props.length;j++){
   let a=props[i],b=props[j],x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z)||.01;
   if(rides.has(a)||rides.has(b)||drag?.kind==="lift"&&(drag.i===i||drag.i===j))continue;
   const min=i>=9||j>=9?1.84:phone?2.53:2.77;if(d>=min||Math.abs(a.lift-b.lift)>1.8)continue;
   const A=drag?.i===i?0:drag?.i===j?1:.5,B=1-A;if(!x&&!z)x=d;x/=d;z/=d;
   a.x-=x*A*(min-d);a.z-=z*A*(min-d);b.x+=x*B*(min-d);b.z+=z*B*(min-d);
   const speed=(a.vx-b.vx)*x+(a.vz-b.vz)*z;
   if(speed>0){let f=1.64*speed;
    a.vx-=x*f*A;a.vz-=z*f*A;b.vx+=x*f*B;b.vz+=z*f*B;
    if(speed>2&&!reduce){pulse(a,2.8);pulse(b,2.8);a.swaySpeed-=x*1.3;b.swaySpeed+=x*1.3;restToy(a);restToy(b);b.vy=1.8*B;a.vy=1.8*A;a.vturn-=A;b.vturn+=B}
   }
  }
  clearSight(dt);effects(dt);
  const compact=height<560;
  const spots=[],silhouettes=[];
  for(const o of props){
   const {node,spin,tag,i,sh}=o,held=drag?.i===i&&drag.kind==='lift'&&drag.moved;
   const active=i===current||i===hover||i===tagHover?1:0;
   o.hot+=(active-o.hot)*k;
   if(Math.abs(active-o.hot)>.001)moving=true;
   o.surface=surface(o.x,o.z);
   const water=o.surface===1;
   const floor=o.surface===2?.305:0;
   if(elastic(o,dt))moving=true;
   const activeTime=sceneTime;
   const lift=o.lift+o.hop+floor+(water?.025:.15)+(reduce?0:Math.sin(activeTime*(water?2.5:1.7)+o.phase)*(water?.085:.056)+o.hot*.16);
   const s=(1+o.hot*.077)*(phone?.92:.985)*(i<9?1:phone?.64:i===12?.87:.96);
   const stretch=1-o.squash*(i===9?1.9:1),wide=1/Math.sqrt(stretch);
   node.position.set(o.x,o.height*.5*s*stretch+lift,o.z);
   spin.rotation.order='YXZ';
   spin.rotation.set(o.tilt+o.walkZ*.032,o.turn+o.walkX*.093,o.roll+(reduce?0:Math.sin(activeTime*1.24+o.phase)*.031-o.walkX*.043));
   const trip=rides.get(o);
   if(trip){
    node.position.copy(trip.point);
    spin.rotation.y+=trip.spin;
    if(trip.env.type==='cloud'||trip.env.type==='gate')spin.rotation.x+=trip.spin
   }
   node.scale.set(s*wide,s*stretch,s*wide);if(trip)node.scale.multiplyScalar(1+.34*Math.sin(trip.spin*.5));node.updateMatrix();
   node.matrix.elements[4]=o.sway*Math.cos(yaw);node.matrix.elements[6]=-o.sway*Math.sin(yaw);
   node.matrixWorldNeedsUpdate=true;
   const amount=limit(o.squash*4,-.65,1);
   for(let fn of o.anim)fn(activeTime,o.hot,amount,o.flare);
   sh.visible=!trip;
   sh.position.set(o.x+.28,.054+floor,o.z-.13);sh.scale.set((i<9?3.8:2.31)+lift*.44,(i<9?2.68:1.42)+lift*.34,1);sh.material.opacity=.42/(1+.86*lift);
   if(i>=9)continue;
   const pad=projects[i].t===8?1.21:projects[i].t===7?.66:.285;
   const q=v(o.x+Math.sin(yaw)*pad,.02+floor,o.z+Math.cos(yaw)*pad).project(cam),xx=(q.x+1)*width*.5,yy=(1-q.y)*height*.5;
   const hide=!!trip||held||q.z>1||xx<12||xx>width-12||yy>height-34||yy<55||zoom>1.45&&i!==current;
   tag.hidden=hide;tag.classList.toggle('marked',i===current||i===hover);
   if(!hide)spots.push({x:xx,y:yy,z:q.z,tag,i});
   const pt=node.position.clone().project(cam);
   const radius=height*.5*cam.projectionMatrix.elements[5]*s/node.position.distanceTo(cam.position);
   if(pt.z<1)silhouettes.push({x:(pt.x+1)*width*.5,y:(1-pt.y)*height*.5,rx:1.01*radius,ry:radius*o.height*.45,i,z:pt.z});
   pins[i].style.left=50+o.x*2.25+'%';pins[i].style.top=50+o.z*2.75+'%';pins[i].classList.toggle('hot',i===current||i===hover)
  }
  const obstacles=[byId('sceneTools'),deck,byId('map'),world.querySelector('.actions'),world.querySelector('.playNote'),zone.querySelector('.parkHead>div'),zone.querySelector('.modes')].filter(el=>el&&!el.hidden&&el.offsetWidth).map(el=>({x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight,el}));
  const offset=world.getBoundingClientRect();
  for(const b of obstacles){const rect=b.el.getBoundingClientRect();b.x=rect.left-offset.left;b.y=rect.top-offset.top}
  const used=[];
  for(const p of spots.sort((a,b)=>a.z-b.z)){
   const {x,y,tag}=p;
   if(obstacles.some(r=>x>r.x-36&&x<r.x+r.w+36&&y>r.y-(compact?20:31)&&y<r.y+r.h)){tag.hidden=true;continue}
   if(p.i!==current&&p.i!==hover&&silhouettes.some(b=>b.i!==p.i&&b.z<p.z&&Math.abs(b.x-x)<b.rx+(compact?6:phone?12:25)&&Math.abs(b.y-y-(compact?8:phone?12:16))<b.ry+(compact?3:8))){tag.hidden=true;continue}
   if(used.some(a=>Math.abs(x-a.x)<(compact?57:phone?68:105)&&Math.abs(y-a.y)<(compact?18:25))){tag.hidden=true;continue}
   used.push(p);tag.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-50%,3px)'
  }
  check();renderer.render(scene,cam);dirty=!settled||moving||!!drag
 }
 function wake(){if(!running&&visible&&mode()==='play'){running=true;requestAnimationFrame(tick)}}
 function tick(now){
  running=false;if(!visible||mode()!=='play'||document.hidden||byId('modal').open)return;
  const dt=limit((now-clock)*.001,.001,.071);
  if(!dirty&&now-clock<33){wake();return}
  frameSeconds=(now-clock)*.001;clock=now;draw(now*.001,dt);if(wander||dirty||hover!==-1||tagHover!==-1)wake()
 }
 function update(){dirty=true;wake()}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){resize();pageAccess();update()}}).observe(world);
 new ResizeObserver(resize).observe(world);
 function pageAccess(){
  const r=world.getBoundingClientRect();
  const passing=!zone.classList.contains('wide')&&(r.top>innerHeight*.10||r.bottom<innerHeight*.89);
  world.classList.toggle('passing',passing)
 }
 window.addEventListener('scroll',pageAccess,{passive:true});
 window.addEventListener('resize',pageAccess,{passive:true});pageAccess();
 world.addEventListener('click',e=>{
  if(e.target===view&&world.classList.contains('passing')&&e.pointerType==='touch')zone.scrollIntoView({block:'start'})
 });
 window.addEventListener('blur',()=>{if(drag||fingers.size){gesture=null;fingers.clear();releaseDrag(true)}});
 document.addEventListener('visibilitychange',update);byId('modal').addEventListener('close',update);
 function adjustZoom(k){targetZoom*=k;constrain();update()}
 function nudge(dir){
  targetYaw+=dir*Math.PI/6;update()
 }
 function rotateToggle(on){
  rotating=on;byId('spin').setAttribute('aria-pressed',rotating);world.classList.toggle('spinning',on)}
 function gestureInfo(){
  const [a,b]=[...fingers.values()];
  return {distance:Math.max(12,Math.hypot(a.x-b.x,a.y-b.y)),angle:Math.atan2(a.y-b.y,a.x-b.x),zoom:targetZoom,yaw:targetYaw}
 }
 function releaseDrag(cancel){
  if(drag&&drag.kind==='lift'){
   const o=props[drag.i],held=drag.duration>.32&&!drag.moved;
   o.vy=cancel||reduce?0:held?4.1:drag.moved?1.7:2.3;if(reduce)o.lift=0;
   if(!cancel&&!reduce){o.flare=1;o.springV=held?-2.05:-.8}
   if(drag.moved){restToy(o);if(o.i===9&&!cancel&&!drag.drop)playExtra(o)}
   if(cancel||!drag.moved||reduce||performance.now()-drag.last>110)o.vx=o.vz=0;
   else o.vturn=o.vx*.18
  }
  if(drag?.ball&&cancel){drag.ball.vx=drag.ball.vz=0}
  highlight=null;drag=null;rotateToggle(rotating);view.classList.remove('grabbing');update()
 }
 view.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&world.classList.contains('passing'))return;
  view.focus({preventScroll:true});
  if(e.button>2)return;
  e.preventDefault();view.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size>1){releaseDrag(true);gesture=gestureInfo();return}
  const i=hit(e),rotate=e.button===2||e.shiftKey||rotating;
  const env=i<0&&!rotate?getEnv(e):null;
  const k=env?.type==='ball'?'marble':i!==-1?(rotate?'turn':'lift'):(rotate?'orbit':'pan');
  const o=props[i],at=o?o.height/2+.18:0;
  drag={i,kind:k,duration:0,id:e.pointerId,x:e.clientX,y:e.clientY,last:performance.now(),moved:false,
   base:aim.clone(),start:groundPoint(e,at),at,bx:o?.x,bz:o?.z,angle:o?.turn,tilt:o?.tilt,rot:targetYaw,elev:targetPitch};
  drag.env=env;
  if(env){highlight=env;if(k==='marble'){
   drag.ball=env;env.vx=env.vz=env.fly=0
  }}
  if(o){rides.delete(o);o.vx=o.vz=o.vturn=0;o.near=.55;o.resetting=false}
  if(k==='lift'){
   drag.level=Math.max(o.lift,reduce?.05:.73);
  }
  view.classList.add('grabbing');update()
 });
 view.addEventListener('pointermove',e=>{
  if(fingers.has(e.pointerId))fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size>1&&gesture){
   const n=gestureInfo(),angle=n.angle-gesture.angle;targetZoom=gesture.zoom*n.distance/gesture.distance;
   targetYaw=gesture.yaw+Math.atan2(Math.sin(angle),Math.cos(angle));constrain();update();return
  }
  if(!drag){
   if(e.pointerType==='mouse'){let i=hit(e);
    const env=i<0&&!rotating?getEnv(e):null;
    if(env!==highlight){highlight=env;update()}
    view.classList.toggle('hovered',i>=0||!!env);
    const rect=view.getBoundingClientRect();
    for(const o of props){
     const m=o.node.position.clone().project(cam);
     if(Math.hypot(e.clientX-rect.left-(m.x+1)*width/2,e.clientY-rect.top-(1-m.y)*height/2)<Math.max(68,height*.14))o.near=.78
    }if(hover!==i){hover=i;update()}}
   return
  }
  const d=drag;if(e.pointerId!==d.id)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.moved&&Math.hypot(dx,dy)<5)return;
  d.moved=true;const o=props[d.i],dt=limit((performance.now()-d.last)*.001,.01,.065);d.last=performance.now();
  if(d.kind==='marble'){
   const b=d.ball,p=b.g.position,q=groundPoint(e,b.r+.2);
   b.vx=limit((q.x-p.x)/dt,-17,17);b.vz=limit((q.z-p.z)/dt,-17,17);
   p.set(limit(q.x,-13.4,13.4),b.r+.2,limit(q.z,-10,10));highlight=null
  }
  if(d.kind==='pan'&&d.env)highlight=null;
  if(d.kind==='orbit'){targetYaw=d.rot-dx*.007;targetPitch=d.elev+dy*.005}
  if(d.kind==='turn'){o.turn=d.angle+dx*.016;o.tilt=limit(d.tilt+dy*.011,-1.14,1.14)}
  if(d.kind==='pan'){
   const delta=groundPoint(e).sub(d.start);
   aim.copy(focus).sub(delta);
  }
  if(d.kind==='lift'){
   d.drop=getEnv(e);highlight=d.drop;
   const delta=groundPoint(e,d.at).sub(d.start),x=limit(d.bx+delta.x,-14.8,14.8),z=limit(d.bz+delta.z,-11.5,11.5);
   o.vx=limit(.32*o.vx+.68*(x-o.x)/dt,-14,14);o.vz=limit(.32*o.vz+.68*(z-o.z)/dt,-14,14);
   o.roll=-o.vx*.026;o.x=x;o.z=z;o.lift=drag.level;o.vy=0;
  }
  constrain();update()
 });
 function upEvent(e){
  if(!fingers.delete(e.pointerId))return;
  if(gesture){if(fingers.size<2)gesture=null;return}
  if(!drag||e.pointerId!==drag.id)return;
  const {moved,i,kind,duration}=drag,ok=e.type==='pointerup';
  const {env,drop,bx,bz,ball}=drag;
  if(ball&&moved&&performance.now()-drag.last>120)ball.vx=ball.vz=0;
  releaseDrag(!ok);
  if(ok&&moved&&kind==='lift'&&drop){
   const o=props[i];o.x=bx;o.z=bz;o.lift=o.vx=o.vz=o.vy=o.vturn=0;
   restToy(o);selectObject(i,false);ride(drop,o);return
  }
  if(ok&&!moved&&env){
   const target=current>=0?props[current]:nearTo(env);
   if(target)ride(env,target);
   return
  }
  if(ok&&!moved){
   if(i>=9){selectObject(i,false);playExtra(props[i])}else if(i!==-1){if(current===i&&!deck.hidden&&!rotating&&kind==='lift'&&duration<.32){choose(i);show()}else selectObject(i)}
   else{clear();rotateToggle(false)}
  }else if(ok&&moved&&i>=0){if(i!==current)selectObject(i,false);else deck.hidden=true;ping(245)}
  update()
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(event,upEvent);
 view.addEventListener('dblclick',e=>{if(hit(e)<0&&!getEnv(e))center();update()});
 view.addEventListener('pointerleave',()=>{hover=-1;highlight=null;view.classList.remove('hovered');update()});
 view.oncontextmenu=e=>e.preventDefault();
 view.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  if(drag?.kind==='lift'){
   e.preventDefault();drag.moved=true;
   const toy=props[drag.i],amount=e.deltaY*(e.deltaMode===1?32:1);
   drag.level=limit(drag.level-amount*.006,.06,Math.min(6,6/zoom));
   toy.lift=drag.level;toy.vy=0;
   update();return
  }
  if(!zone.classList.contains('wide')&&!e.shiftKey&&Math.abs(e.deltaY)>0){
   const rect=world.getBoundingClientRect();if(rect.top>innerHeight*.1||rect.bottom<innerHeight*.88)return;
   if((targetZoom<=.651&&e.deltaY>0)||(targetZoom>=2.649&&e.deltaY<0))return
  }
  e.preventDefault();adjustZoom(Math.exp(limit(-e.deltaY*.00145,-.3,.3)))
 },{passive:false});
 function reset(){home(false);update();ping(575)}
 function shake(){
  restorePark();
  clear();rotateToggle(false);center();props.forEach(o=>{o.resetting=false;restToy(o);o.vx=between(-8,8);o.vz=between(-8,8);o.vy=between(4.9,8.9);o.vturn=between(-7,7)});
  ping(255);update()
 }
 byId('enlarge').onclick=()=>adjustZoom(1.23);byId('shrink').onclick=()=>adjustZoom(1/1.23);
 byId('magnification').onclick=()=>{center();update()};byId('orbitL').onclick=()=>nudge(-1);byId('orbitR').onclick=()=>nudge(1);
 byId('spin').onclick=()=>{rotateToggle(!rotating);update()};
 byId('north').onclick=()=>{closeMap();center();update()};
 byId('goProject').onclick=()=>{if(current>=0&&current<9){choose(current);show()}};
 byId('detailZoom').onclick=()=>{if(current>=0)focusObject(current)};
 byId('deselect').onclick=()=>{clear();rotateToggle(false);update()};
 byId('twist').onclick=()=>{if(current<0)return;const p=props[current];p.vturn=reduce?0:21;p.turn+=reduce?1.57:.4;p.vy=reduce?0:4;ping(725);update()};
 let wasAt=0;function expand(on){
  if(on)wasAt=scrollY;
  zone.classList.toggle('wide',on);byId('expand').setAttribute('aria-pressed',on);
  byId('expand').setAttribute('aria-label',on?'退出全屏':'全屏探索');document.body.classList.toggle('exploring',on);
  if(on){view.focus({preventScroll:true})}
  else{byId('expand').focus({preventScroll:true});window.scrollTo({top:wasAt,behavior:'instant'})}
  resize();pageAccess();update()
 }
 byId('expand').onclick=()=>expand(!zone.classList.contains('wide'));
 byId('toAbout').onclick=()=>{if(zone.classList.contains('wide'))expand(false);byId('about').scrollIntoView()};
 byId('leave').onclick=()=>{if(zone.classList.contains('wide'))expand(false);byId('show').scrollIntoView()};
 window.addEventListener('keydown',e=>{
  if(!visible||mode()!=='play'||byId('modal').open||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'){if(map.classList.contains('larger'))closeMap();else if(zone.classList.contains('wide'))expand(false);else{clear();update()}return}
  if(!world.contains(document.activeElement)&&!zone.classList.contains('wide'))return;
  const s=Math.sin(targetYaw),c=Math.cos(targetYaw),keys={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]};
  const key=e.key.toLowerCase();
  if(key===' '&&document.activeElement===view&&current>=0){if(!e.repeat)(current>=9?playExtra:squeeze)(props[current])}
  else if(keys[key]){const [x,z]=keys[key];aim.x+=(x*c+z*s)*1.1/zoom;aim.z+=(z*c-x*s)*1.1/zoom}
  else if(key==='q'||key==='e')nudge(key==='q'?-1:1);
  else if(key==='+'||key==='=')adjustZoom(1.15);
  else if(key==='-')adjustZoom(1/1.15);
  else if(key==='0')reset();
  else if(key>='1'&&key<='9')focusObject(+key-1);
  else return;
  e.preventDefault();constrain();update()
 });
 view.addEventListener('webglcontextlost',e=>{e.preventDefault();changeMode('grid');toast('当前设备暂停了三维渲染，已切换到网格。')});
 view.addEventListener('webglcontextrestored',()=>{resize();update()});
 resize();return {reset,shake,resize,exit:()=>{if(zone.classList.contains('wide'))expand(false);clear();rotateToggle(false);gesture=null;fingers.clear();releaseDrag(true)}}
}

