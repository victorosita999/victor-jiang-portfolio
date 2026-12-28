// Portrait rig. Texture coordinates use the 640-unit reference drawings.
// Each solid is lofted through anatomical cross sections. Front faces carry the
// original artwork and the head rotates rigidly about the upper cervical joint.
function mountVictor({button,canvas,poster,stage,reduce,ping}){
 const moods=['B1','B5','B3','B4','B2','A1'],atlas=window.victorAtlas, T=window.THREE;
 const clamp=(a,l,h)=>Math.max(l,Math.min(a,h)),mix=(a,b,u)=>a+(b-a)*u;
 let expression=0,renderer=null,ready=false,renderPose=()=>{},queued=false,visible=true,drag=null,discard=false;
 let yaw=0,pitch=0,roll=0,ty=0,tp=0,tr=0,last=0,gesture=0,rest=0,lookTime=0;
 const other=button.id==='wave';
 expression=other?1:5;
 let start=0,action='idle',nextAction=0,nextAuto=0,cycle=0,first=true;
 const easing=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const beats={hello:2640,think:2890,scared:2140,surprise:1780,idle:0};
 const index={hello:1,think:2,scared:0,surprise:3,idle:other?1:5};
 function act(kind,delay=0){
  if(!beats[kind])kind='idle';
  action=kind;button.dataset.action=kind;
  start=performance.now()+delay;
  nextAuto=start+beats[kind]+(other?5400:3650);
  faceId(index[kind]);wake()
 }
 function respond(){
  if(other)act('hello');
  else{
   const order=['hello','think','scared','surprise'];
   if(order[nextAction%4]===action)nextAction++;
   act(order[nextAction++%4]);ping(450+expression*58)
  }
 }
 const arms=[];
 const len=moods.length;
 function faceId(n,reset=false){
  expression=(n+len)%len;button.dataset.expression=moods[expression];
  if(reset&&!drag&&!rest){ty=tp=tr=0}
  
  gesture=performance.now();wake()
 }
 function wake(){if(visible&&!queued&&!document.hidden){queued=true;requestAnimationFrame(step)}}
 function step(now){
  queued=false;if(!visible||document.hidden)return;
  if(first&&ready){first=false;nextAuto=now+(other?410:950)}
  if(!drag&&!rest&&!reduce&&ready&&now>=nextAuto&&action==='idle'){
   const routine=other?['hello']:['hello','think','surprise','hello','scared','think'];
   act(routine[cycle++%routine.length])
  }
  if(action!=='idle'&&now>start+beats[action]){action='idle';button.dataset.action='idle';faceId(index.idle,true)}
  const dt=clamp((now-last)*.001,.001,.055);last=now;
  if(rest&&rest<now){rest=0;ty=tp=tr=0}
  if(lookTime&&now-lookTime>1950&&!drag){ty=tp=tr=0;lookTime=0}
  const u=1-Math.exp(-dt*(drag?21:9));
  yaw=mix(yaw,ty,u);pitch=mix(pitch,tp,u);roll=mix(roll,tr,u);
  let age=(now-gesture)/1000;
  if(!gesture||age>1.3){age=2;gesture=0}
  
  const idle=reduce?0:Math.sin(now*.00187)*.008;
  renderPose(yaw,pitch+idle,roll,age,now);
  const moving=Math.abs(ty-yaw)+Math.abs(tp-pitch)+Math.abs(tr-roll)>.001;
  if((ready&&!reduce)||moving||gesture||rest||action!=="idle")wake()
 }
 function follow(e){
  if(drag||reduce||e.pointerType==='touch'||!visible||rest)return;
  const r=button.getBoundingClientRect();if(!r.width)return;
  const x=(e.clientX-r.left-r.width*.5)/r.width,y=(e.clientY-r.top-r.height*.415)/r.height;
  ty=Math.tanh(x*1.7)*.335;tp=Math.tanh(y*2.1)*.145;tr=-ty*.096;lookTime=performance.now();wake()
 }
 function relax(){if(drag)return;ty=tp=tr=rest=lookTime=0;wake()}
 stage.addEventListener('pointermove',follow);
 stage.addEventListener('pointerleave',relax);
 button.addEventListener('pointerdown',e=>{
  if(e.button!==0||drag)return;
  discard=false;rest=0;lookTime=0;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false,w:Math.max(145,button.clientWidth)};
  button.setPointerCapture(e.pointerId);button.classList.add('held');wake()
 });
 button.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<4)return;
  drag.moved=true;ty=clamp(drag.yaw+dx*3.32/drag.w,-1.53,1.53);
  tp=clamp(drag.pitch+dy*1.68/drag.w,-.175,.192);tr=-ty*.038;wake()
 });
 function release(e){
  if(!drag||e.pointerId!==drag.id)return;
  discard=drag.moved||e.type!=='pointerup';drag=null;button.classList.remove('held');
  if(discard)rest=performance.now()+460;
  wake()
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(name,release);
 button.addEventListener('click',e=>{
  if(discard&&e.detail){discard=false;e.stopImmediatePropagation();return}
  respond()
 });
 button.addEventListener('keydown',e=>{
  if(e.key==='Escape'){relax();return}
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  ty=clamp(ty+({ArrowLeft:-.16,ArrowRight:.16}[e.key]||0),-1.53,1.53);
  tp=clamp(tp+({ArrowDown:.08,ArrowUp:-.08}[e.key]||0),-.175,.192);
  tr=-ty*.038;rest=performance.now()+1300;wake()
 });
 function prepare(){
  if(!T||!atlas)return;
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',premultipliedAlpha:true});
  renderer.setClearColor(0x000000,0);
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-340,340,404,-158,1,3300);
  camera.position.z=1520;camera.lookAt(0,0,0);
  const root=new T.Group();scene.add(root);
  const head=new T.Group();head.position.set(0,367-204,0);root.add(head);
  const light=new T.DirectionalLight(0xfff5ee,.46);light.position.set(-3,4,5);
  const back=new T.DirectionalLight(0xf1faf8,.55);back.position.set(2,4,-2);
  scene.add(new T.AmbientLight(0xffffff,2.79),light,back);
  const loader=new T.TextureLoader(),textures={};
  const tex=(key)=>textures[key]||(textures[key]=loader.load(atlas[key],map=>{map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;map.needsUpdate=true;wake()}));
  const paint=(key,color=0xffffff)=>new T.MeshLambertMaterial({color,map:key?tex(key):null,side:T.DoubleSide});
  const suit=paint('suit');suit.vertexColors=true;
  // Monotone cubic interpolation. Limit the tangents at extrema.
  function interpolate(points,spacing){
   const rows=[];
   const slope=(i,k)=>(points[i+1][k]-points[i][k])/(points[i+1][0]-points[i][0]);
   const deriv=points.map((pt,i)=>pt.map((v,k)=>{
    if(!i)return slope(i,k);
    if(i===points.length-1)return slope(i-1,k);
    const a=slope(i-1,k),b=slope(i,k);
    return a*b<=0?0:2*a*b/(a+b)
   }));
   for(let i=0;i<points.length-1;i++){
    const a=points[i],b=points[i+1],d=b[0]-a[0],n=Math.ceil(d/spacing);
    for(let j=0;j<n;j++){
     const t=j/n;
     rows.push(a.map((value,k)=>mix(value,b[k],easing(t))+
      d*t*(1-t)*((1-t)*deriv[i][k]-t*deriv[i+1][k])))
    }
   }
   rows.push(points[points.length-1]);return rows
  }
  const bell=(x,k)=>Math.exp(-x*x/(k*k));
  function loft(parent,cross,front,rear,uv,options={}){
   const {cols=44,spacing=4,detail=null,side=1,ofs=[0,0,0],backUV=uv}=options;
   const bands=interpolate(cross,spacing);
   for(let half=0;half<2;half++){
    const pos=[],uvs=[],index=[];
    bands.forEach(([y,x0,rx,cz,rz],i)=>{
     for(let j=0;j<=cols;j++){
      const a=(j/cols-.5)*Math.PI,x=x0+Math.sin(a)*rx,c=Math.cos(a);
      let z=cz+(half?-1:1)*rz*c;
      if(detail&&!half)z+=detail(x,y,c);
      const xx=x*side;
      pos.push(xx-ofs[0],ofs[1]-y,z-ofs[2]);uvs.push(...(half?backUV:uv)(xx,y,z));
      if(i&&j){
       const k=i*(cols+1)+j,l=k-cols-1;
       if(side===(half?-1:1))index.push(l-1,k-1,k,l-1,k,l);
       else index.push(l-1,k,k-1,l-1,l,k)
      }
     }
    });
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(index);g.computeVertexNormals();
    bindNeck(g,cols,bands);
    parent.add(new T.Mesh(g,half?rear:front))
   }
  }
  // A single angular chart goes from the nape all the way around the skull.
  // One material, one neutral frame, with local coordinates in reference units.
  const skull=[[52,0,-18,-18],[55,25,-45,13],[67,55,-79,56],[88,80,-104,88],[112,97,-119,108],[141,107,-130,121],[163,110,-133,127],[182,110,-134,130],[198,108,-134,129],[212,105,-131,124],[224,103,-127,121],[235,102,-122,121],[250,100,-113,123],[264,98,-103,124],[278,95,-92,124],[292,91,-80,123],[306,86,-68,123],[318,80,-55,122],[329,73,-39,119],[338,66,-20,116],[345,59,0,115],[352,51,25,115],[359,44,47,115],[365,36,65,113],[371,25,78,109],[374,16,85,104],[375,9,89,100],[375.5,0,94,94]];
  const shell=paint('wrap');
  const control={
   pose63:{value:new T.Vector4()}, lid63:{value:0},
   neutral63:{value:tex('localA1')},smile63:{value:tex('localB5')},
   side63:{value:tex('localB3')},fear63:{value:tex('localB1')},round63:{value:tex('localB4')}
  };
  const lids=`
   vec2 lidBounds(vec2 p){
    float u=clamp((abs(p.x)-45.5)/21.7,-1.,1.);
    float arc=pow(max(0.,1.-u*u),.72);
    float join=228.2-4.8*u;
    vec2 base=vec2(join)+vec2(-13.4+1.7*u,5.8+1.2*u)*arc;
    vec2 expression=vec2(dot(pose63,vec4(.55,-.65,-4.3,-4.8)),dot(pose63,vec4(-3.1,.2,1.6,1.3)));
    return mix(base+arc*(vec2(-2.75,1.15)+expression),vec2(join+(.9-5.6*pose63.x)*arc),lid63);
   }
  `;
  shell.side=T.DoubleSide;
  shell.customProgramCacheKey=()=> 'victor-anatomy64';
  shell.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,control);
   shader.vertexShader='attribute vec3 anatomy; varying vec3 refPt; uniform vec4 pose63;uniform float lid63;\n'+lids+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    refPt=anatomy;
    if(anatomy.z>.5 && abs(abs(anatomy.x)-45.5)<24. && anatomy.y>201. && anatomy.y<249.){
     vec2 bounds=lidBounds(anatomy.xy);
     vec2 gap=(anatomy.y-bounds)/vec2(2.75,3.25);
     vec2 margin=exp(-gap*gap);
     transformed.z+=dot(margin,vec2(.95,.56))*(1.-smoothstep(17.,23.,abs(abs(anatomy.x)-45.5)));
    }
    float jaw=smoothstep(300.,354.,refPt.y)*mix(smoothstep(.05,.75,refPt.z),1.,smoothstep(359.,374.,refPt.y));
    transformed.y -= jaw*dot(pose63,vec4(1.8,0.,1.2,3.));
    transformed.z -= jaw*pose63.w*1.4;
   `);
   shader.fragmentShader=`
    varying vec3 refPt;
    uniform vec4 pose63;
    uniform float lid63;
    uniform sampler2D neutral63,smile63,side63,fear63,round63;
    ${lids}
    vec2 localUV(float x,float y){return vec2(.5+x*.005,(360.-y)*.005);}
    // In each expression measure both lip edges against the same moving seam.
    // The same lip-space point is sampled in every source, even mid-interruption.
    vec3 lips63(sampler2D img,vec4 shape,vec4 dest,vec2 p){
      float u=p.x/dest.x;
      float r=min(1.,u*u);
      float arc=pow(max(0.,1.-r),.72);
      float d=p.y-mix(dest.y,dest.z,r);
      float src=arc*shape.w, gap=arc*dest.w;
      // Add fullness to lip tissue only. Preserve the opening and the teeth.
      float tissue=max(0.,abs(d)-gap);
      float fullness=.073*(1.-smoothstep(.58,1.,abs(u)))*(1.-smoothstep(13.,23.,tissue));
      float dy=sign(d)*(tissue/(1.+fullness)+src*min(1.,abs(d)/max(.08,gap)));
      float sx=clamp(u,-1.,1.)*shape.x+sign(u)*max(0.,abs(p.x)-dest.x);
      return texture2D(img,localUV(sx,mix(shape.y,shape.z,r)+dy)).rgb;
    }
    vec3 face63(vec3 base,vec2 p){
     float x=p.x,y=p.y,a=abs(x),s=sign(x);
     float w=pose63.x,h=pose63.y,f=pose63.z,o=pose63.w;
     if(y>285. && y<352. && a<61.){
      vec4 rest=vec4(33.5,318.,315.,0.);
      vec4 dest=rest+vec4(6.,.5,-8.,8.6)*w+vec4(2.,-4.,-5.,0.)*h
                   +vec4(5.,-5.,-5.,7.4)*f+vec4(-8.,1.,1.,9.5)*o;

      dest.x*=1.058;
      // Inside the moving aperture use the exposed teeth or mouth cavity.
      float inner=clamp(p.x/dest.x,-1.,1.);
      float lipEdge=dest.w*pow(max(0.,1.-inner*inner),.72)-abs(p.y-mix(dest.y,dest.z,inner*inner));
      vec3 openM=lips63(smile63,vec4(38.5,316.8,309.,6.9),dest,p)*w
        +lips63(fear63,vec4(44.5,312.5,310.,7.4),dest,p)*f
        +lips63(round63,vec4(24.,318.5,315.5,7.9),dest,p)*o;
      vec3 mouth=openM+lips63(neutral63,rest,dest,p)*max(0.,1.-w-h-f-o)+lips63(side63,vec4(37.5,314.,309.,0.),dest,p)*h;
      mouth=mix(mouth,openM/max(.0001,w+f+o),smoothstep(0.,1.5,lipEdge));
      return mix(base,mouth,smoothstep(287.,297.,y)*(1.-smoothstep(337.,351.,y))*(1.-smoothstep(45.,59.,a)));
     }
     if(y>164. && y<254. && a<83. && a>9.){
      float zone=smoothstep(9.,20.,a)*(1.-smoothstep(67.,82.,a))*smoothstep(165.,181.,y);
      float rise=(2.9-2.*smoothstep(5.,30.,abs(a-44.)))*w+mix(.6,3.8,step(0.,s))*h+mix(8.,1.5,smoothstep(22.,67.,a))*f+7.4*o;
      float brow=smoothstep(167.,181.,y)*(1.-smoothstep(199.,211.,y));
      vec3 col=texture2D(neutral63,localUV(x,y+brow*rise)).rgb;
      // Fixed canthi. Slide the lids over constant-radius irises. The upper
      // cheek follows the lower lid, the brow follows the upper lid.
      float u=clamp((a-45.5)/21.7,-1.,1.);
      float arc=pow(max(0.,1.-u*u),.72);
      float joinY=228.2-4.8*u;
      float t0=joinY-(13.4-1.7*u)*arc, b0=joinY+(5.8+1.2*u)*arc;
      vec2 edges=lidBounds(p);
      float top=edges.x,bot=edges.y;
      if(y>195. && a<75. && a>16.){
       float middle=(top+bot)*.5;
       float follow=y<middle?(top-t0)*smoothstep(195.,top,y):(bot-b0)*(1.-smoothstep(bot,253.,y));
       vec3 skin=texture2D(neutral63,localUV(x,y-follow)).rgb;
       float border=min(y-top,bot-y);
       float within=1.-smoothstep(20.5,22.6,abs(a-45.5));
       if(border>.14 && abs(a-45.5)<21.6)discard;
       float lash=(1.-smoothstep(.26,2.15,abs(y-top)))*within;
       float lower=(1.-smoothstep(.1,1.5,abs(y-bot)))*within;
       float fold=(1.-smoothstep(.05,1.75,abs(y-top+4.1)))*within*(1.-lid63);
       skin*=1.-.145*fold-.135*lower;
       skin=mix(skin,vec3(.066,.019,.014),lash*(.75+.16*lid63));
       col=mix(col,skin,smoothstep(195.,207.,y)*(1.-smoothstep(242.,253.,y)));
      }
      float socket=length(vec2((a-44.)/30.,(y-219.)/20.));
      col*=1.-.122*(1.-smoothstep(.61,1.39,socket));
      return mix(base,col,zone);
     }
     return base;
    }
   `+shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 pigment=texture2D(map,vMapUv).rgb;
     if(refPt.z>.46) {
      pigment=face63(pigment,refPt.xy);
      vec2 blush=(vec2(abs(refPt.x),refPt.y)-vec2(66.,264.-pose63.x*4.))/vec2(20.,12.);
      pigment=mix(pigment,vec3(1.,.165,.122),(.19+dot(pose63,vec4(.24,.09,.13,.18)))*exp(-dot(blush,blush)));
     }
     float jawShade=smoothstep(305.,370.,refPt.y)*(1.-smoothstep(.34,.98,refPt.z));
     pigment*=1.-.13*jawShade;
     float softJaw=smoothstep(308.,347.,refPt.y)*(1.-smoothstep(.47,.965,refPt.z))*smoothstep(-.30,.12,refPt.z);
     pigment=mix(pigment,vec3(.74,.333,.222),.46*softJaw);
     diffuseColor*=vec4(pigment,1.);
   `)
  };
  {
   const cols=280,positions=[],uvs=[],coords=[],indices=[],rows=interpolate(skull,1.35);
   // Fair the cheek and jaw sections over equal distances in height.
   const source=rows.map(row=>row.slice());
   rows.forEach((row,i)=>{
    const y=row[0],weight=easing((y-179)/36)*easing((374-y)/19);
    if(!weight)return;
    let sum=0,width=0,nape=0,face=0;
    for(let j=Math.max(0,i-29);j<=Math.min(i+29,rows.length-2);j++){
     const [h,r,b,f]=source[j],w=bell(h-y,15)*(source[j+1][0]-source[j-1][0]);
     sum+=w;width+=r*w;nape+=b*w;face+=f*w
    }
    row[1]=mix(row[1],width/sum+3.2*bell(y-296,49),weight);
    row[2]=mix(row[2],nape/sum,weight);
    row[3]=mix(row[3],face/sum,weight*.65)
   });
   rows.forEach(([y,rx,back,front],i)=>{
    for(let j=0;j<=cols;j++){
     const u=j/cols,a=(u-.5)*2*Math.PI,k=Math.cos(a),x=rx*Math.sin(a),d=Math.abs(x);
     let z=mix(back,front,.5+.5*k);
     // Sculpt a continuous face from the glabella down to the chin.
     // Recess the radix between the brows, tapering out before the tip.
     const noseRoot=3.3*bell(x,18)*bell(y-230,23)-3.15*bell(x,19)*bell(y-221,19.5);
     const bridge=15.3*bell(x,14.5)*bell(y-255,25);
     const tip=15.5*bell(x,16.2)*bell(y-272,16.2)+6.3*bell(x,10)*bell(y-281,11.6);
     const alae=9.2*bell(d-15,8.4)*bell(y-277,9.3);
     // Broaden both lobes about the existing seam and keep the chin groove.
     const lip=7.14*bell(x,27.5)*bell(y-309.4,9.6)+7.12*bell(x,26.5)*bell(y-324.65,8.55)
              -1.78*bell(x,25.4)*bell(y-317,3.9)+.58*bell(x,32)*bell(y-316,12.6);
     const chin=2.4*bell(x,31)*bell(y-355,16)-0.71*bell(x,29)*bell(y-339,9);
     // A shallow S curve runs from the cheekbone into the lower cheek.
     const cheek=6.85*bell(d-56,42)*bell(y-266,42)+5.25*bell(d-46,47)*bell(y-295,46);
     const brow=4.1*bell(d-45,32)*bell(y-194,16);
     const socket=-7*bell(d-42,28)*bell(y-222,19);
     z+=Math.max(0,k)**1.55*(noseRoot+bridge+tip+alae+lip+chin+cheek+brow+socket);
     // Project the mental prominence forward below the lower lip. Blend
     // through the underside by depth so the pole stays closed at every yaw.
     const chinPad=easing((y-325)/30)*easing((z-36)/72);
     z+=7.7*chinPad*bell(x,53);
     // Orbital rim and soft tissues wrap around a separate convex eye surface.
     if(k>0){
      const r=Math.hypot((d-45.5)/23,(y-224.3)/16.3);
      const fit=(1-easing((r-.88)/1.20))*easing((d-3)/21);
      z=mix(z,cornea(d,y)+.94+1.0*bell(y-213,6),fit);
     }
     // Round the underside from the jaw angle into the top of the neck.
     const jawAngle=3.1*bell(y-334,42)*bell(z-12,71)*easing((375.5-y)/23);
     positions.push(x,246-y+jawAngle,z);
     uvs.push(u,1-y/400);coords.push(x,y,k);
     if(i&&j){const v=i*(cols+1)+j,t=v-cols-1;indices.push(t-1,v-1,v,t-1,v,t)}
    }
   });
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
   geo.setAttribute('anatomy',new T.Float32BufferAttribute(coords,3));
   geo.setIndex(indices);geo.computeVertexNormals();
   const normals=geo.attributes.normal;
   for(let v=0;v<normals.count;v+=cols+1){
    const n=new T.Vector3().fromBufferAttribute(normals,v).add(new T.Vector3().fromBufferAttribute(normals,v+cols)).normalize();
    for(const i of [v,v+cols])normals.setXYZ(i,n.x,n.y,n.z)
   }
   const skullMesh=new T.Mesh(geo,shell);skullMesh.name='Victor';head.add(skullMesh)
  }
  // Hair floats over a closed scalp. The outer surface has its own
  // crown, part, temples and nape. A tucked inner layer closes the hairline.
  const hair=new T.Group();hair.name='Hair';head.add(hair);
  const hairMat=paint('hair65');
  hairMat.alphaTest=.48;hairMat.alphaToCoverage=true;
  const edge=[328.2, 327.8, 327.8, 328.0, 328.0, 328.0, 328.0, 328.0, 328.0, 328.0, 328.0, 328.0, 328.0, 327.8, 327.5, 327.5, 327.5, 327.5, 327.4, 327.1, 327.0, 327.0, 327.0, 326.8, 326.5, 326.5, 326.5, 326.4, 326.1, 326.1, 325.8, 325.8, 325.9, 325.8, 325.5, 325.2, 325.0, 324.8, 324.6, 324.5, 324.2, 324.0, 323.4, 323.0, 322.8, 322.6, 322.2, 321.8, 321.7, 321.7, 321.6, 321.3, 321.1, 321.2, 320.9, 320.4, 319.9, 319.4, 319.1, 318.5, 317.9, 317.5, 316.8, 315.9, 315.0, 314.3, 313.5, 312.3, 311.7, 310.6, 309.7, 309.1, 306.8, 305.2, 304.2, 302.0, 301.3, 300.3, 299.2, 298.2, 296.2, 292.9, 291.7, 291.1, 289.2, 286.9, 285.4, 281.4, 278.5, 276.5, 274.9, 273.4, 271.6, 270.0, 268.6, 267.4, 266.2, 265.2, 264.0, 262.5, 261.0, 259.5, 257.7, 256.0, 254.4, 252.6, 250.9, 249.3, 248.0, 246.5, 245.0, 243.5, 242.0, 240.6, 239.4, 238.1, 237.9, 237.8, 236.8, 235.5, 234.1, 233.0, 231.8, 230.0, 228.1, 226.6, 226.0, 225.4, 224.1, 223.2, 222.3, 220.0, 217.3, 215.6, 214.4, 212.7, 212.4, 213.9, 213.1, 212.7, 212.3, 211.4, 212.8, 213.8, 213.9, 214.1, 212.9, 213.5, 215.1, 216.6, 218.9, 218.7, 218.6, 219.4, 220.2, 223.8, 225.9, 227.8, 228.5, 231.9, 236.7, 239.5, 240.3, 243.1, 245.4, 245.6, 244.9, 244.0, 243.1, 242.0, 240.2, 237.7, 235.0, 232.7, 230.2, 227.1, 222.7, 217.9, 212.5, 208.2, 207.6, 207.1, 206.8, 206.7, 204.4, 202.6, 201.2, 200.4, 201.1, 200.1, 198.6, 197.3, 194.9, 194.5, 194.7, 194.1, 194.1, 192.9, 190.2, 189.3, 188.8, 187.9, 188.2, 187.9, 185.9, 184.7, 182.7, 181.3, 182.0, 182.3, 181.0, 180.3, 178.7, 176.2, 175.7, 175.9, 175.5, 175.6, 175.8, 174.3, 173.4, 173.9, 175.0, 176.1, 177.4, 179.2, 180.5, 181.7, 181.0, 181.1, 181.6, 181.7, 180.0, 179.5, 180.5, 180.9, 179.6, 177.4, 174.2, 173.5, 173.6, 174.4, 175.0, 174.9, 166.0, 146.5, 141.3, 139.0, 137.2, 135.7, 134.3, 133.0, 131.8, 130.9, 130.2, 129.7, 129.1, 128.4, 127.9, 127.6, 127.2, 126.7, 126.5, 126.2, 125.8, 125.3, 125.0, 124.9, 124.5, 124.0, 123.6, 123.2, 123.0, 122.0, 122.1, 122.5, 122.8, 123.4, 123.7, 123.9, 124.0, 124.3, 124.5, 124.6, 124.9, 125.4, 126.3, 130.0, 138.4, 145.9, 146.5, 156.0, 169.2, 175.1, 175.8, 171.4, 165.9, 164.1, 165.2, 164.1, 166.3, 169.9, 172.3, 172.1, 167.0, 160.2, 161.8, 164.0, 166.5, 168.3, 170.3, 171.6, 172.3, 173.0, 173.7, 174.3, 175.0, 175.6, 176.2, 176.3, 176.9, 177.6, 178.0, 178.4, 178.8, 179.2, 179.6, 180.0, 180.3, 180.7, 181.1, 181.5, 181.7, 180.6, 178.3, 175.9, 173.5, 166.2, 158.2, 159.8, 162.1, 163.8, 165.1, 167.2, 169.4, 170.8, 172.0, 173.7, 175.4, 177.0, 178.5, 180.0, 181.5, 182.8, 184.0, 185.3, 186.4, 187.4, 188.3, 189.3, 190.3, 191.2, 192.2, 193.1, 191.8, 190.9, 191.4, 191.8, 192.7, 193.2, 190.4, 189.1, 189.8, 190.3, 188.7, 180.7, 177.1, 176.5, 175.4, 174.0, 173.3, 174.5, 175.1, 174.7, 175.1, 175.5, 175.6, 176.8, 178.9, 179.6, 180.5, 181.4, 181.2, 181.5, 183.4, 184.7, 186.6, 188.8, 188.4, 187.8, 189.2, 189.2, 190.9, 193.7, 194.3, 194.6, 195.1, 194.0, 195.4, 198.2, 199.5, 201.1, 201.1, 200.5, 201.8, 202.9, 205.4, 207.1, 206.7, 207.3, 207.5, 209.2, 214.5, 219.7, 224.3, 227.8, 230.8, 233.1, 235.6, 238.4, 241.0, 243.7, 246.2, 248.3, 249.8, 250.0, 247.7, 242.3, 240.0, 239.4, 235.6, 230.5, 228.5, 227.7, 225.8, 223.0, 219.8, 219.2, 218.4, 218.8, 218.5, 216.0, 214.5, 212.7, 213.3, 214.2, 213.7, 213.6, 212.1, 211.6, 212.6, 212.9, 213.8, 214.0, 212.4, 213.5, 215.1, 216.3, 218.3, 220.7, 222.2, 223.1, 224.5, 225.9, 226.3, 227.0, 228.8, 230.7, 232.5, 233.7, 234.7, 236.0, 237.4, 238.2, 238.1, 238.6, 239.8, 241.0, 242.5, 244.0, 245.5, 247.0, 248.5, 250.0, 251.5, 253.2, 255.0, 256.5, 258.3, 260.0, 261.5, 263.0, 264.5, 265.8, 267.0, 268.3, 270.0, 273.3, 276.8, 279.3, 280.2, 282.1, 284.3, 285.6, 287.4, 290.0, 291.8, 292.9, 294.3, 295.6, 296.9, 298.3, 299.1, 300.2, 301.5, 302.8, 305.8, 308.3, 308.2, 308.0, 309.5, 311.8, 312.3, 312.6, 313.4, 314.4, 315.3, 316.0, 317.3, 318.0, 318.5, 319.6, 319.8, 319.8, 320.5, 321.3, 321.5, 321.9, 322.5, 323.0, 323.3, 323.6, 323.4, 323.8, 324.5, 324.3, 324.0, 324.0, 324.1, 324.1, 324.4, 325.1, 325.5, 325.7, 325.7, 325.4, 325.1, 325.1, 325.4, 325.6, 325.7, 325.7, 325.9, 326.1, 326.2, 326.8, 327.2, 327.3, 327.0, 327.1, 327.4, 327.5, 327.5, 327.6, 327.9, 328.0, 327.9, 327.9, 328.0, 328.1, 328.3, 328.5, 328.5, 328.5, 328.5, 328.6, 328.9, 329.0, 328.6, 328.2];
  const cutAt=u=>{
   const f=u*edge.length,i=Math.floor(f);
   return mix(edge[i%edge.length],edge[(i+1)%edge.length],f-i)
  };
  const style=interpolate([
   [23,0,-15,-15],[26,30,-48,25],[34,54,-77,63],[48,81,-111,100],[69,105,-136,129],
   [94,123,-151,149],[120,134,-161,157],[142,138,-164,158],[162,136,-162,154],[184,130,-157,148],
   [198,121,-151,141],[214,113,-143,132],[235,106,-130,122],[254,103,-117,117],
   [272,99,-107,112],[291,94,-95,106],[305,88,-85,100],[319,79,-74,95],[333,70,-59,86],[348,61,-53,78],[355,55,-35,73]
  ],1);
  function strandPoint(u,y,depth=0){
   const a=2*Math.PI*(u-.5),k=Math.cos(a),s=Math.sin(a);
   const m=clamp(y-23,0,style.length-1.001),i=Math.floor(m);
   const q=style[i],r=style[i+1],f=m-i;
   const rx=mix(q[1],r[1],f),back=mix(q[2],r[2],f),front=mix(q[3],r[3],f);
   const edgeY=cutAt(u),dy=edgeY-y;
   const fringe=easing((k-.55)/.32);
   const vol=easing((y-23)/36)*easing((221-y)/68);
   const part=a+.28-.0017*(y-107);
   const lift=vol*(3*bell(a-.24, .39)+4*bell(a+.55,.26)-7*bell(part,.108));
   const wave=vol*(2.1*Math.sin(8*a+.044*y)+1.42*Math.sin(14*a-.037*y)+.88*Math.cos(25*a+.046*y));
   const taper=1-easing(dy/33);
   const tuck=taper*(mix(-.3,11,fringe)*easing((y-143)/46)+5*easing((-k-.3)/.6));
   const swish=(1-.69*easing((-k-.17)/.6))*easing((y-23)/32)*(3.5*Math.sin(16*a-.025*y)+1.6*Math.cos(31*a+.043*y));
   const offset=lift+wave-tuck+swish*taper*.5+depth+4*bell(Math.abs(a)-1.39,.115)*bell(y-223,32);
   const nape=easing((-k-.2)/.53)*easing((y-243)/88);
   const curl=easing((k-.65)/.28)*bell(y-159,35);
   const crown=easing((y-23)/28)*bell(y-59,53);
   return [s*(rx+offset),246-y+crown*wave*.95+taper*swish*.36+fringe*easing((y-142)/38)*6-3*bell(a+.28,.172)*taper+6*bell(a+.43,.13)*taper,mix(back,front,.5+.5*k)+k*offset+8.8*nape-6*curl];
  }
  // Keep the original locks and part. Shape all three hair meshes with
  // one continuous envelope, fading out at the sideburns and neckline.
  function shapeHair(x,py,z){
   const y=246-py,side=easing((Math.abs(x)-42)/75);
   const high=1-easing((y-101)/105);
   const temple=1-easing((y-158)/72);
   const front=easing((z-38)/94);
   const top=1-easing((y-24)/121);
   const dx=.096*temple*(.27+.73*side)*(1-.21*easing((y-183)/35));
   const dz=(.078*(1-front)+.048*front)*high;
   return [x*(1-dx),py-10.5*top,z*(1-dz)]
  }

  function hairSurface(name,material,cols,rows,sample){
   const points=[],uv=[],index=[];
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    const [xyz,u,v]=sample(j/cols,i/rows);
    points.push(...shapeHair(...xyz));uv.push(u,1-v/400);
    if(i&&j){const b=i*(cols+1)+j,a=b-cols-1;index.push(a-1,b-1,b,a-1,b,a)}
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(points,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setIndex(index);g.computeVertexNormals();
   const mesh=new T.Mesh(g,material);mesh.name=name;hair.add(mesh)
  }
  hairSurface('Hair • crown',hairMat,360,110,(u,t)=>{
   const y=mix(23,cutAt(u)+7,t);
   return [strandPoint(u,y),u,y]
  });
  const inner=paint('hair65',0xb8b1ac);
  hairSurface('Hair • roots',inner,360,12,(u,t)=>{
   const edgeY=cutAt(u),k=Math.cos(2*Math.PI*(u-.5));
   const f=easing((k-.31)/.54);
   const rootArc=127+22*Math.sin((u-.45)*Math.PI*4)**2+4*Math.cos(u*51);
   const y=mix(edgeY-4,mix(edgeY-23,rootArc,f),easing(t*1.32))-8*Math.sin(Math.PI*t)*f;
   u+=.012*Math.sin(2*Math.PI*u*7)*t;
   const depth=-.1-t*mix(18,48,easing((k-.32)/.5));
   return [strandPoint(u,y,depth),u,edgeY-26-t*25]
  });
  // Sweep flattened, tapered locks along arched paths over the fringe and side part.
  const tuftMat=paint('lock65');
  function tuft(points,width,thickness,side=0){
   const path=new T.CatmullRomCurve3(points.map(([x,y,z],i)=>new T.Vector3(x,246-y,z-(side?0:(points.length===3?[22,7,2]:[18,15,10,3,1])[i]))),false,'centripetal');
   const outward=new T.Vector3(side,0,1).normalize();
   const frame=Array.from({length:33},(_,i)=>{
    const t=i/32,c=path.getPoint(t),dir=path.getTangent(t);
    const across=new T.Vector3().crossVectors(dir,outward).normalize();
    const normal=new T.Vector3().crossVectors(across,dir).normalize();
    const fade=Math.pow(1-t,1.01)*(.04+1.60*Math.sin(Math.PI*t*.97));
    return {c,across,normal,fade}
   });
   hairSurface('Hair • lock',tuftMat,14,32,(u,t)=>{
    const {c,across,normal,fade}=frame[Math.round(t*32)],theta=u*2*Math.PI;
    const x=Math.cos(theta),z=Math.sin(theta);
    const v=c.clone().addScaledVector(across,x*width*fade).addScaledVector(normal,z*thickness*fade);
    return [v.toArray(),.5+.49*x,399*t]
   })
  }
  tuft([[-50,92,130],[-28,103,141],[-16,114,149],[-14,139,142],[-27,159,131]],3,2);
  tuft([[-35,96,122],[-12,101,152],[-4,125,162],[-7,148,150],[-25,170,136]],3,2);
  tuft([[-33,74,112],[-4,91,150],[5,117,168],[5,149,163],[12,179,139]],12,7);
  tuft([[-15,68,115],[7,86,145],[16,123,165],[27,158,151],[48,182,128]],17,8);
  tuft([[-4,73,123],[23,97,154],[37,130,163],[50,159,148],[72,182,113]],19,8);
  tuft([[16,65,109],[38,92,139],[57,122,145],[69,154,129],[77,184,110]],8,4);
  tuft([[-18,91,134],[-46,94,145],[-65,115,143],[-69,149,131],[-55,175,113]],10,5);
  tuft([[-32,79,120],[-63,101,135],[-82,137,125],[-80,161,111],[-71,181,100]],11,6);
  tuft([[-41,80,119],[-75,100,121],[-93,125,118],[-98,159,99],[-90,182,86]],18,7);
  for(const side of [-1,1]){
   const sweep=(p,w,h)=>tuft(p.map(([x,y,z])=>[side*x,y,z]),w,h,side*2);
   sweep([[96,117,54],[120,147,42],[118,182,33],[104,214,24],[99,246,21]],11,4);
   sweep([[95,108,76],[119,143,75],[115,180,59],[105,209,39],[98,235,25]],12,4);
  }
  // Smaller groups follow the silhouette and break the straight edges of the part.
  const tips=[
   [[-40,94,132],[-26,119,146],[-33,132,135]],
   [[-69,111,133],[-73,150,133],[-58,175,115]],
   [[-69,128,130],[-79,157,122],[-63,178,103]],
   [[-89,128,114],[-95,153,105],[-82,179,84]],
   [[-9,91,145],[-2,141,162],[-18,166,139]],
   [[-2,105,147],[6,151,158],[9,177,135]],
   [[8,97,150],[16,149,155],[35,179,135]],
   [[10,100,145],[37,153,154],[54,179,121]],
   [[41,103,138],[67,148,141],[81,188,96]]
  ];
  tips.forEach(([a,b,c],i)=>{
   for(let j=0;j<4;j++){
    const off=j-1.5;
    tuft([a,[b[0]+off*3,b[1]+off*3,b[2]+Math.sin(i+j)*2],
     [c[0]+off*3.3,c[1]+Math.sin(j*4+i)*4,c[2]+off]],j===1?4.2:1.35,1.4);
   }
  });
  // All loose locks share one draw call.
  const locks=hair.children.filter(o=>o.material===tuftMat);
  const xyz=[],uvs=[],tri=[];
  for(const part of locks){
   const geo=part.geometry,base=xyz.length/3;
   for(const n of geo.index.array)tri.push(base+n);
   xyz.push(...geo.attributes.position.array);
   uvs.push(...geo.attributes.uv.array);
   hair.remove(part);geo.dispose()
  }
  const loose=new T.BufferGeometry();
  loose.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  loose.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  loose.setIndex(tri);loose.computeVertexNormals();
  const fringeMesh=new T.Mesh(loose,tuftMat);fringeMesh.name='Fringe';hair.add(fringeMesh);
  // Two convex ocular surfaces, tucked behind the moving lid margins.
  function cornea(d,y){
   const dx=d-44,dy=y-224;
   // Round the nasal side of the eye back under the inner lid.
   const medial=Math.min(0,dx);
   return 106-.45*dx-dx*dx/96-dy*dy/80-.0075*medial*medial;
  }
  const eyeMat=new T.ShaderMaterial({
   uniforms:control,side:T.FrontSide,
   vertexShader:`
    varying vec2 eyePt;
    varying float sideView;
    void main(){
     eyePt=vec2(position.x,246.-position.y);
     sideView=smoothstep(.65,.955,-sign(position.x)*modelViewMatrix[2].x);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    varying vec2 eyePt;
    varying float sideView;
    uniform vec4 pose63;
    uniform float lid63;
    uniform sampler2D neutral63;
    ${lids}
    void main(){
     float x=eyePt.x,y=eyePt.y,a=abs(x),s=sign(x);
     vec2 aperture=lidBounds(eyePt);
     float h=pose63.y,o=pose63.w;
     // Fade the sideways glance as the head approaches profile. The iris
     // translates on the curved surface, keeping the same physical radius.
     float gaze=mix(4.25*h,-3.15*s,sideView);
     vec2 q=vec2(x-43.8*s-gaze,y-223.6+1.35*h+.6*o+1.45*pose63.x);
     // Keep the texture filter inside the dark limbus on the covered side.
     float inner=sideView*smoothstep(0.,4.,-q.x*s);
     vec2 sampleQ=q*.79*mix(1.,min(1.,9.25/max(.01,length(q))),inner);
     vec2 at=vec2(.5+(43.8*s+sampleQ.x)*.005,(135.6-clamp(sampleQ.y,-9.,9.))*.005);
     vec3 iris=texture2D(neutral63,at).rgb;
     float b=length(q);
     float roundness=length(vec2((a-44.)/23.,(y-224.)/19.));
     float edge=smoothstep(.35,1.05,roundness);
     vec3 white=mix(vec3(.86,.80,.76),vec3(.48,.318,.274),edge);
     // At grazing angles the medial lid overlaps the nasal crescent.
     // Use the warm inner eyelid along this edge, including while blinking.
     float nasal=-q.x*s;
     float overlap=smoothstep(.53,.975,sideView)*smoothstep(.0,4.5,nasal);
     vec3 canthus=mix(vec3(.064,.022,.014),vec3(.175,.059,.033),smoothstep(8.,16.,nasal));
     vec3 ball=mix(iris,mix(white,canthus,overlap),smoothstep(12.15,13.25,b));
     float topShade=smoothstep(-.4,5.9,y-aperture.x);
     float lowerShade=smoothstep(-.4,3.2,aperture.y-y);
     float shine=1.-smoothstep(1.1,1.9,length(q-vec2(-4.8,4.1)));
     ball=mix(ball,vec3(1.,.96,.91),shine*.85);
     ball*=(.41+.59*topShade)*(.77+.23*lowerShade);
     gl_FragColor=vec4(ball,1.);
     #include <colorspace_fragment>
    }`
  });
  for(const side of [-1,1]){
   const g=new T.PlaneGeometry(52,37,48,32);
   const p=g.attributes.position;
   for(let i=0;i<p.count;i++){
    const x=side*45.5+p.getX(i),y=224-p.getY(i);
    p.setXYZ(i,x,246-y,cornea(Math.abs(x),y))
   }
   // Recessed inner socket behind the two eyelid corners, covering subpixel
   // gaps where the separate lid surfaces meet the corneal silhouette.
   const bed=new T.Mesh(new T.SphereGeometry(1,36,24),paint(null,0x8e5044));
   bed.scale.set(24,17.5,12);
   bed.position.set(side*43.8,22,91.2);bed.rotation.y=side*.38;
   head.add(bed);
   const eyeball=new T.Mesh(g,eyeMat);eyeball.name='eye'+side;head.add(eyeball)
  }
    // Actual lid thickness. The inner wall extends behind the visible cornea,
  // following the same opening function as the skin and the ocular surface.
  const rimMaterial=new T.ShaderMaterial({
   uniforms:control,side:T.DoubleSide,
   vertexShader:`
    uniform vec4 pose63;
    uniform float lid63;
    varying vec2 marginUV;
    ${lids}
    void main(){
     float dx=abs(position.x)-44.;
     vec2 bounds=lidBounds(position.xy);
     float y=mix(bounds.x,bounds.y,position.z);
     float dy=y-224.;
     float medial=min(0.,dx);
     float depth=106.-.45*dx-dx*dx/96.-dy*dy/80.-.011*medial*medial;
     marginUV=vec2(uv.y,position.z);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,246.-y,depth+mix(-2.5,2.5,uv.y),1.);
    }`,
   fragmentShader:`
    varying vec2 marginUV;
    void main(){
     gl_FragColor=vec4(mix(vec3(.158,.05,.032),vec3(.56,.215,.138),marginUV.y*marginUV.x),1.);
     #include <colorspace_fragment>
    }`
  });
  for(const side of [-1,1])for(const lower of [0,1]){
   const g=new T.PlaneGeometry(43.4,1,112,1);
   const p=g.attributes.position;
   for(let i=0;i<p.count;i++)p.setXYZ(i,side*45.5+p.getX(i),0,lower);
   head.add(new T.Mesh(g,rimMaterial))
  }
  const cartilage=paint('cartilage');
  for(const side of [-1,1]){
   // One folded pinna per side. The medial edge sinks into the temple.
   const ear=new T.SphereGeometry(1,88,60);
   const p=ear.attributes.position,uv=ear.attributes.uv;
   for(let i=0;i<p.count;i++){
    const lat=p.getX(i),v=-p.getY(i),out=p.getZ(i);
    const radius=Math.hypot(lat,v),ridge=bell(radius-.76,.185)*2.65;
    const shell=out*(10.5+(ridge-3.7*bell(radius,.47))*easing((out+.15)/.65));
    const x=side*(103.5+lat*(16.5-1.8*v)-v*7+shell*.84-2.5*v*v);
    const z=-18-22*lat+v*5+shell*.94;
    p.setXYZ(i,x,246-(245+v*36),z);
    uv.setXY(i,(side<0?.25:.75)-lat*.247,.5-v*.49);
   }
   ear.computeVertexNormals();head.add(new T.Mesh(ear,cartilage))
  }

  const uv=(x,y)=>[(x+320)/640,1-(y-280)/520];
  // The neck shares its base rings with the shirt. Twist each section
  // about the cervical axis, preserving its radius even at full profile.
  const neckBands=[];
  function bindNeck(g,cols,bands){
   const p=g.attributes.position;
   const rest=p.array.slice();
   const rgb=new T.BufferAttribute(new Float32Array(p.count*3).fill(1),3);
   g.setAttribute('color',rgb);
   const rows=[];
   for(let i=0;i<bands.length;i++){
    const [level,,,cz]=bands[i];
    if(level>369)break;
    const turn=easing((320-level)/56);
    const bend=easing((319-level)/63);
    rows.push({level,cz,turn,bend,first:i*(cols+1)});
   }
   neckBands.push({g,p,rest,rgb,rows,cols});
  }
  const cervical=new T.Quaternion(),axis=new T.Euler(0,0,0,'YXZ');
  const center=new T.Vector3(),point=new T.Vector3();
  function poseNeck(){
   const {x:pitch,y:yaw,z:roll}=head.rotation;
   const swing=Math.sin(yaw),turn=Math.abs(swing);
   const dx=head.position.x,dy=head.position.y-163;
   // Follow the skull at the top. Let pitch and roll bend the centerline
   // progressively, while the throat turns within the opening of the collar.
   for(const {g,p,rest,rgb,rows,cols} of neckBands){
    for(const {level,cz,turn:w,bend,first} of rows){
     const angle=w*yaw;
     cervical.setFromEuler(axis.set(pitch*bend,angle,roll*bend));
     center.set(0,204-level,cz).applyQuaternion(head.quaternion);
     const cx=bend*(dx+center.x)+swing*8.5*bend;
     const cy=367-level+bend*(dy+center.y-(204-level));
     const zc=mix(cz,center.z,bend);
     const throat=easing((level-254)/34)*(1-easing((level-329)/39));
     const shading=easing((level-255)/34)*(1-easing((level-310)/49));
     for(let i=first;i<=first+cols;i++){
      const j=i*3,x=rest[j],z=rest[j+2]-cz;
      const inner=1-easing((Math.abs(x)-Math.max(0,40-.84*Math.max(0,level-323)))/6);
      const bare=mix(1,inner,easing((level-300)/15));
      const front=easing(z/35);
      const shift=front*throat*bare;
      const lateral=x-8*swing*(1-w);
      const muscle=bell(Math.abs(lateral)-25,12);
      point.set(x,0,z).applyQuaternion(cervical);
      const ridge=shift*turn*(2.7*muscle+1.6*bell(lateral,13));
      const xx=point.x+cx+shift*swing*(1-w)*3;
      // The taut side runs diagonally from the mastoid towards the sternum.
      const path=clamp((354-level)*.64,0,45);
      const band=bell(xx+swing*path,10);
      const relief=bell(xx+swing*(path-11),11);
      const flex=turn*throat*bare*easing((point.z+4)/20);
      const yy=point.y+cy;
      const zz=point.z+zc+ridge+flex*2.8*band;
      p.setXYZ(i,xx,yy,zz);
      // The moving jaw shades the turned side. Leave the collar and tie white-balanced.
      const jaw=bell(xx-42*swing,41)*bell(level-298+pitch*64,31);
      const shade=bare*shading*(turn*(.32*jaw+.08-.07*muscle*front)+pitch*.41)
                 +flex*(.083*relief-.09*band);
      rgb.setXYZ(i,1-.81*shade,1-1.05*shade,1-1.18*shade);
     }
    }
    p.needsUpdate=rgb.needsUpdate=true;
    g.computeVertexNormals()
   }
  }


  const torso=[[225,0,46,-6,46],[258,0,59,-5,57],[290,0,54,-3,55],[307,0,48,-1,49],[316,0,46,0,46],[321,0,48,0,48],[326,0,55,0,54],[345,0,74,0,61],[356,0,97,0,66],[369,0,129,0,73],[377,0,145,0,76],[384,0,149,0,77],[393,0,149,0,78],[417,0,137,0,80],[458,0,127,0,79],[497,0,117,0,79],[533,0,111,0,76],[567,0,108,0,74],[589,0,109,0,73],[613,0,114,0,74],[638,0,116,0,74],[644,0,114,0,73],[714,0,124,0,72],[723,0,118,0,71],[728,0,114,0,69],[805,0,111,0,67]];
  const collarUV=(x,y)=>uv(x*mix(.66,1,easing((y-299)/20)),Math.max(280,y));
  loft(root,torso,suit,suit,collarUV,{ofs:[0,367,0],cols:60,spacing:2.25,detail:(x,y,c)=>c*6*bell(x,30)*bell(y-419,65)});
  // Articulated arms in camera space. Shoulder, elbow, wrist and fingertips are
  // independently posed so the hand can come forward without moving the camera.
  const vec=(...xyz)=>new T.Vector3(...xyz);
  const unit=vec(0,1,0),softSphere=new T.SphereGeometry(1,22,16);
  function satin(shade,skin=false){
   const material=new T.MeshStandardMaterial({color:shade,roughness:skin?.62:.87});
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 n=normalize(normal);
     float faceLight=max(0.,dot(n,normalize(vec3(-.56,.77,.78))));
     float spec=pow(max(0.,dot(n,normalize(vec3(-.38,.55,1.)))),18.);
     float edge=pow(1.-abs(n.z),1.6);
     outgoingLight*=vec3(.40,.34,.34)+.70*faceLight+.11*abs(n.z);
     outgoingLight+=vec3(${skin?'.086':'.007'})*spec+vec3(${skin?'.09,.044,.032':'.008,.009,.011'})*edge;
     #include <opaque_fragment>
    `)
   };
   material.customProgramCacheKey=()=>skin?'hand2':'cloth2';return material
  }
  const cloth=satin(0x302b30);
  const palmPaint=satin(0xffb399,true);

  const linen=satin(0xfff8f5,true);
  function oval(parent,material,x,y,z,w,h,d){
   const b=new T.Mesh(softSphere,material);parent.add(b);
   b.position.set(x,y,z);b.scale.set(w,h,d);return b
  }
  function bone(parent,material,r,R){
   const b=new T.Mesh(new T.CylinderGeometry(R,r,1,32),material);
   parent.add(b);
   return (a,c)=>{
    const delta=c.clone().sub(a);
    b.position.copy(a).lerp(c,.5);b.scale.y=Math.max(.02,delta.length());
    b.quaternion.setFromUnitVectors(unit,delta.normalize())
   }
  }
  // Surface nets on a smooth union produce a continuous wrist, webbing and digits.
  // All dimensions are in the same camera-space units as the sleeve.
  function sculptHand(){
   const step=1.56,nx=74,ny=92,nz=32,stride=nx*ny;
   const coords=new Float32Array(stride*nz),ids=new Int32Array(coords.length);
   const smooth=(a,b,r)=>{const h=Math.max(0,1-Math.abs(a-b)/r);return Math.min(a,b)-h*h*r*.25};
   const roots=[-18.8,-6,6.5,18.9],levels=[55,58,55,49],lengths=[47,52,48,37];
   const spread=[-.205,-.05,.116,.31],radii=[5.78,6.08,5.75,5.02];
   function field(x,y,z){
    function ovalD(a,b,c,w,h,d){return (Math.hypot((x-a)/w,(y-b)/h,(z-c)/d)-1)*Math.min(w,h,d)}
    function link(ax,ay,az,bx,by,bz,r,R,flat=1){
     const dx=bx-ax,dy=by-ay,dz=bz-az;
     const t=clamp(((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/(dx*dx+dy*dy+dz*dz),0,1);
     return Math.hypot(x-ax-dx*t,y-ay-dy*t,(z-az-dz*t)/flat)-mix(r,R,t)
    }
    let d=link(0,-3,0,0,25,0,16.2,17,.64);
    d=smooth(d,ovalD(.5,36,0,25.6,26.6,9.5),5);
    d=smooth(d,link(-17,48,0,17,45,0,10.1,9,.86),6);
    d=smooth(d,ovalD(-12,30,5,12,18,6.9),5);
    d=smooth(d,link(-11,22,4,-29,36,7,9.8,7.6),5);
    d=smooth(d,link(-29,36,7,-41,46,10,7.4,6.45),3.8);
    d=smooth(d,link(-41,46,10,-47,58,11,6.55,5.68),2.7);
    if(y<36)return d;
    let fingers=100;
    for(let j=0;j<4;j++){
     const a=roots[j],b=levels[j],len=lengths[j],r=radii[j],dx=spread[j]*len;
     const offset=clamp((y-b)/len,0,1);
     const knuckle=.32*bell(offset-.47,.088)+.22*bell(offset-.76,.071);
     fingers=smooth(fingers,link(a-spread[j]*10,b-10,0,a+dx,b+len,1.2,r+.42,r*.808,.92)-knuckle,clamp((57-y)*.52,1.3,7));
    }
    return smooth(d,fingers,5.5)
   }
   const grid=(x,y,z)=>[x*step-61,y*step-23,z*step-24];
   let idx=0;
   for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)coords[idx++]=field(...grid(x,y,z));
   const offsets=[0,1,nx,nx+1,stride,stride+1,stride+nx,stride+nx+1];
   const cell=[],tris=[],verts=[],order=[1,nx,stride];
   for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
    const i=x+y*nx+z*stride;
    let mask=0;
    for(let j=0;j<8;j++){cell[j]=coords[i+offsets[j]];if(cell[j]<0)mask|=1<<j}
    if(mask===0||mask===255)continue;
    let px=0,py=0,pz=0,count=0;
    for(let j=0;j<8;j++)for(let bit=1;bit<8;bit*=2){
     if(j&bit||cell[j]*cell[j+bit]>0)continue;
     const t=cell[j]/(cell[j]-cell[j+bit]);
     px+=(j&1)+(bit===1?t:0);py+=((j>>1)&1)+(bit===2?t:0);pz+=((j>>2)&1)+(bit===4?t:0);count++
    }
    const a=ids[i]=verts.length/3;
    verts.push(...grid(x+px/count,y+py/count,z+pz/count));
    for(let k=0;k<3;k++){
     if((cell[0]<0)===(cell[1<<k]<0))continue;
     const u=order[(k+1)%3],v=order[(k+2)%3];
     const b=ids[i-u],c=ids[i-u-v],d=ids[i-v];
     if(cell[0]<0)tris.push(a,b,c,a,c,d);else tris.push(a,d,c,a,c,b)
    }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(tris);g.computeVertexNormals();
   return {g,roots,levels,lengths,spread}
  }
  let template;
  function fingersFor(hand,side){
   template??=sculptHand();
   const {g,roots,levels,lengths,spread}=template;
   const shape=g.clone(),surface=new T.Mesh(shape,palmPaint);
   surface.scale.x=side;hand.add(surface);
   const rest=g.attributes.position,pos=shape.attributes.position;
   const joints=roots.map((a,j)=>[0,.46,.77].map(f=>[a+spread[j]*f*lengths[j],levels[j]+f*lengths[j],f*1.2]));
   const skinning=[];
   for(let i=0;i<pos.count;i++){
    let x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i);
    if(x<-24&&y<65&&z>-.5&&x< -24-.25*(y-38)){skinning.push([i,-1,easing((-x-24)/20)]);continue}
    if(y<41)continue;
    let j=0,d=100;
    roots.forEach((a,k)=>{const u=Math.abs(x-a-spread[k]*(y-levels[k]));if(u<d){j=k;d=u}});
    if(y>levels[j]-6)skinning.push([i,j,...joints[j].map(([a,b])=>easing((y-b+6)/12))])
   }
   let last=-1;
   return (w,h,f,now,bend)=>{
    const tick=h+f*.1+w*.01;
    if(Math.abs(last-tick)<.0004&&h<.005&&!bend)return;
    last=tick;
    const angles=roots.map((_,j)=>[
     (j===0?-.06:.88+j*.046)*h+.11*w+.05*Math.sin(now*.004+j)*bend,
     (j===0?.13:1.28)*h+.085*w+.04*f,
     (j===0?.10:.62)*h+.06*w]);
    for(const [i,j,m,n,l] of skinning){
     let x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i);
     if(j<0){
      x+=h*m*30;y+=h*m*1.8;z+=h*m*16
     }else{
      for(let q=2;q>=0;q--){
       const amount=q===2?l:q===1?n:m;
       if(!amount)continue;
       const [cx,cy,cz]=joints[j][q],angle=angles[j][q]*amount;
       const s=Math.sin(angle),c=Math.cos(angle),dy=y-cy,dz=z-cz;
       y=cy+c*dy-s*dz;z=cz+s*dy+c*dz
      }
      x+=m*(rest.getY(i)-levels[j])*((1.5-j)*.039*w+(j-1.5)*.06*f+(j===0?-.045:-spread[j]*.65)*h)
     }
     pos.setXYZ(i,x,y,z)
    }
    pos.needsUpdate=true;shape.computeVertexNormals()
   }
  }

  for(const side of [-1,1]){
   const shoulder=vec(126*side,-48,1);
   const upper=bone(root,cloth,37,39),fore=bone(root,cloth,39,32),cuff=bone(root,linen,28.8,27.4);
   const cap=oval(root,cloth,...shoulder.toArray(),37,37,37),joint=oval(root,cloth,0,0,0,39,39,39);
   const hand=new T.Group();root.add(hand);
   const poseHand=fingersFor(hand,side);
   arms.push((wave,think,fear,now,breathe)=>{
    const w=side<0?wave:0,h=side>0?think:0,f=fear;
    const waveAngle=Math.sin(now*.0125);
    const elbow=vec(156*side,-175+breathe,12),wrist=vec(210*side,-298+breathe,53);
    const point=(x,y,z)=>vec(side*x,y,z);
    const set=(a,b,c,d)=>a.multiplyScalar(1-w-h-f).addScaledVector(b,w).addScaledVector(c,h).addScaledVector(d,f);
    set(elbow,point(214,-96,68),point(129,-108,98),point(181,-96,85));
    set(wrist,point(226+waveAngle*16,40,134),point(103,-18,170),point(173,6+3*Math.sin(now*.033),153));
    const bend=clamp((w+h+f)*1.8,0,1);
    // Keep the wrist in front during both the approach and the return.
    wrist.z+=74*Math.sin(Math.PI*clamp(w+h+f,0,1));
    wrist.x+=side*18*Math.sin(Math.PI*clamp(w+h+f,0,1));
    joint.position.copy(elbow);upper(shoulder,elbow);
    const u=wrist.clone().sub(elbow).normalize();
    fore(elbow,wrist.clone().addScaledVector(u,-8));cuff(wrist.clone().addScaledVector(u,-11),wrist.clone().addScaledVector(u,5));
    hand.position.copy(wrist);hand.rotation.order='ZXY';
    const raise=clamp(w+h+f,0,1);
    hand.rotation.z=side*(2.8*(1-raise)+w*(.12+waveAngle*.28)+h*.68+f*(-.095));
    hand.rotation.y=side*(.44*(1-raise)-.18*w-1.97*h-.16*f);
    hand.rotation.x=.05+.33*Math.sin(raise*Math.PI)-.22*f;
    poseHand(w,h,f,now,bend)
   })
  }

  function resize(){
   const w=canvas.clientWidth;
   if(w>0){const pix=clamp(Math.ceil(w*Math.max(1.6,devicePixelRatio)),220,1024);renderer.setSize(pix,Math.round(pix*562/680),false);wake()}
  }
  new ResizeObserver(resize).observe(canvas);resize();
  let drawn=0,attention=1,clock=0;
  const weights=[0,0,0,0],drive=weights.slice();
  renderPose=(y,p,r,age,now)=>{
   if(!ready)return;
   const dt=clamp(now-drawn,1,36);drawn=now;
   clock+=dt;
   const t=Math.max(0,now-start),dur=beats[action]||1;
   const k=action==='idle'||now<start?0:easing((dur-t)/325);
   const gain=1-Math.exp(-dt*(action==='scared'?.014:.011));
   ['hello','think','scared','surprise'].forEach((name,i)=>{
    drive[i]+=gain*((action===name?k:0)-drive[i]);
    weights[i]+=gain*(drive[i]-weights[i])
   });
   const [w,h,f,o]=weights;
   attention=mix(attention,drag||rest?0:1,gain);
   const breath=reduce?0:Math.sin(now*.00216)*1.25;
   const bob=reduce?0:Math.sin(clock*.009)*.038*w;
   const tremble=reduce?0:f*.018*Math.sin(clock*.039);
   head.position.y=163+breath+Math.min(p,0)*36+o*2-h*3+f*2;
   head.position.x=attention*(h*6+w*2+tremble*62);
   head.rotation.order='YXZ';
   head.rotation.set(clamp(p+attention*(bob-.074*f-.062*o-.05*h),-.18,.194),
    clamp(y+attention*(.152*h+.052*w+tremble),-1.53,1.53),
    r+attention*(-.10*h+.045*w+tremble));
   poseNeck();
   const blink=(clock+645)%3660;
   control.lid63.value=reduce?0:easing((blink-3350)/125)*easing((3650-blink)/150)*(1-f-o);
   control.pose63.value.set(other?1:w,h,f,o);
   arms.forEach(move=>move(w,h,f,reduce?0:clock,breath));
   renderer.render(scene,camera);
   canvas.style.opacity=1;poster.style.opacity=0
  };
  Promise.all(Object.values(textures).map(t=>new Promise((ok,fail)=>{
   let n=0;function poll(){if(t.image)return ok();if(n++>240)return fail();setTimeout(poll,30)}poll()
  }))).then(()=>{ready=true;wake()},()=>{renderer.dispose()});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;poster.style.opacity=1;canvas.style.opacity=0});
  canvas.addEventListener('webglcontextrestored',()=>{ready=true;resize();wake()})
 }
 function showPosterHint(){
  button.setAttribute('aria-label','Victor · 静态预览');
  const hint=stage.querySelector('.doodle span');
  if(hint)hint.hidden=true
 }
 const io=new IntersectionObserver(([e])=>{
  visible=e.isIntersecting;
  if(visible){first=true;if(!renderer&&T&&atlas){try{prepare()}catch(err){console.warn('使用人物静态预览',err)}}if(!renderer)showPosterHint();wake()}
 });io.observe(button);
 document.addEventListener('visibilitychange',wake);
 button.dataset.expression=moods[expression];return {act,reset:()=>{action="idle";nextAuto=performance.now()+3500;nextAction=0;button.dataset.action='idle';faceId(index.idle,true)}}
}
