function study(T,K,scene,place){
 const {group:G,box:B,cyl:C,path:P,lathe:L,ball:E,ring:R,mesh:M}=K;
 const ivory=0xfff2da,plaster=0xffefd9,moss=0x60816a,sage=0x9ebaa1,paper=0xfff8e8,leaf=0x47765a,green=0x739b68,orange=0xe67a43,gold=0xe2a253,slate=0x587174,coffee=0x75462c;
 function grain(body,light){
  const a=document.createElement('canvas');a.width=512;a.height=256;const c=a.getContext('2d');c.fillStyle=body;c.fillRect(0,0,512,256);
  for(let j=0;j<128;j++){
   c.strokeStyle=j%3?'rgba(90,39,11,.062)':light;c.lineWidth=j%5===0?2:1;
   c.beginPath();let y=j*2;for(let x=0;x<=512;x+=5)c.lineTo(x,y+3*Math.sin(x*.012+j*.062)+1.3*Math.sin(x*.025+j*.38)+.83*Math.cos(x*.07));c.stroke()
  }
  const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;
  return new T.MeshStandardMaterial({map:t,roughness:.62})
 }
 const wood=grain('#d99d64','rgba(255,235,189,.24)'),blond=grain('#efc48e','rgba(255,250,229,.28)'),dark=grain('#a7643c','rgba(255,205,153,.19)');
 const room=G(scene),props=[];
 function prop(node,name,type){
  props.push([node,100+props.length,name,'拖动拿起 · 滚轮旋转',()=>{},type]);
  return node
 }
 const x0=-8.2;
 B(room,wood,0,-.318,0,16.6,.55,8.87,.141);
 for(let i=0;i<13;i++){
  const z=-4.08+i*.68;
  const seam=-5.5+(i*7%11);
  for(let [l,r] of [[-8.21,seam],[seam,8.21]])B(room,i%4===0?0xe9b77f:blond,(l+r)/2,-.041,z,r-l-.008,.092,.676,.016)
 }
 B(room,plaster,0,3.405,-4.379,16.53,6.8,.247,.063);
 for(const s of [-1,1]){
  B(room,s===1?0xf6e4c8:0xe4e7d1,8.21*s,3.405,0,.22,6.8,8.8,.073);
  B(room,blond,s*8.21,6.82,0,.28,.132,8.83,.061);
  B(room,wood,s*8.21,3.42,4.319,.275,6.86,.146,.05);
  B(room,wood,8.05*s,.147,0,.122,.289,8.657,.036)
 }
 B(room,blond,0,6.82,-4.375,16.62,.139,.304,.054);
 B(room,wood,0,.15,-4.194,16.16,.301,.122,.035);
 function plant(x,y,z,s){
  const g=prop(G(room,x,y,z),'绿植','plant');g.scale.setScalar(s);
  L(g,ivory,[[0,0],[.29,0],[.356,.07],[.42,.611],[.44,.69],[.42,.731],[.362,.731],[.362,.619],[0,.608]],0,0,0);
  C(g,coffee,0,.685,0,.357,.04);
  for(let j=0;j<9;j++){
   const a=j*2.41,d=.28+.18*Math.sin(j*7.72),h=1.282+j*.101;
   const v=[Math.sin(a)*d,h,Math.cos(a)*d];
   P(g,leaf,.017,[[0,.647,0],[v[0]*.32,.941,v[2]*.32],v]);
   const k=G(g,...v);k.rotation.y=a;
   const l=E(k,[leaf,moss,green][j%3],0,.091,.174,.194,.066,.433);l.rotation.x=-.38
  }
 }
 const volumes=[];
 function books(x,y,z,n,s=1){
  const g=G(room,x,y,z);g.scale.setScalar(s);
  for(let i=0;i<n;i++){
   const h=[.896,1.046,.93,1.191,1.077][i%5],k=G(g,i*.247,0,0);
   volumes.push(k);
   if(i===n-1&&n>3){k.position.x+=.2;k.rotation.z=.19}
   B(k,[slate,paper,orange,moss,0x99564a,gold][i%6],0,h/2,0,.216,h,.59,.04);
   for(let yy of [.103,.181,h-.15])B(k,ivory,0,yy,.297,.186,.027,.014)
  }
 }
 function legs(x,z,y,w,d,r,c=wood){
  for(let a of [-1,1])for(let b of [-1,1])C(room,c,x+a*w,y/2,z+b*d,r,y,r*.832)
 }
 function dresser(x,z,w,d,h,num){
  legs(x,z,.283,w*.42,d*.365,.116);
  B(room,wood,x,h/2+.123,z,w,h-.23,d,.088);
  const u=(w-.138)/num;
  for(let j=0;j<num;j++){
   const xx=x-(num-1)*u/2+j*u;
   B(room,blond,xx,h/2+.132,z+d/2,u-.032,h-.366,.107,.047);
   E(room,coffee,xx,h*.69,z+d/2+.096,.074,.074,.065)
  }
  B(room,blond,x,h,z,w+.128,.144,d+.126,.069)
 }
 const win=G(room,-4.769,4.273,-4.138);
 B(win,wood,0,0,0,5.485,3.807,.169,.064);
 B(win,new T.MeshBasicMaterial({color:0xd8eeec}),0,0,.089,5.163,3.51,.108);
 for(let i=-3;i<=3;i++){
  E(win,[0xb9d7aa,0xccdfbd,0xa8c990][(i+3)%3],i*.637,-1.231+.244*Math.sin(i*6.9),.151,.656,.511+.117*Math.cos(i*5),.051)
 }
 for(let i=-1;i<=1;i+=2)B(win,ivory,i*.856,0,.208,.092,3.539,.089);
 B(win,ivory,0,.36,.221,5.296,.092,.09);
 B(win,blond,0,-1.877,.13,5.751,.182,.555);
 B(win,ivory,0,1.658,.189,5.651,.609,.329,.118);
 for(let i=-7;i<=7;i++)B(win,i%2?0xf4e8c9:0xc0cda7,i*.368,1.552,.353,.367,.541,.089,.041);
 for(let s of [-1,1])for(let i=0;i<4;i++){
  const b=B(win,i%2?0x9db894:0xb7caa6,s*(2.057+i*.225),-.125,.34+Math.sin(i*3.97)*.054,.317,3.53,.339,.152);
  b.rotation.z=.026*s
 }
 // Writing area
 legs(-4.82,-2.882,1.91,2.518,.762,.118);
 B(room,wood,-4.82,1.63,-3.47,5.23,.49,.267);
 B(room,blond,-4.82,1.962,-2.832,5.485,.201,2.199,.081);
 B(room,wood,-4.76,1.735,-1.935,4.832,.266,.22);
 place(5,-5.07,2.063,-2.97,2.16,.075);
 function stack(x,y,z,s){
  const g=prop(G(room,x,y,z),'一摞书','stack');g.scale.setScalar(s);
  for(let i=0;i<3;i++){
   let l=G(g,0,i*.161,0),color=[slate,orange,sage][i];l.rotation.y=[.06,-.083,.16][i];
   B(l,ivory,0,.078,0,1.087,.13,.72,.028);
   for(let h of [.017,.14])B(l,color,0,h,0,1.145,.033,.769,.015);
   B(l,color,-.54,.08,0,.092,.143,.76,.039)
  }
 }
 function mug(x,y,z,s){
  const plate=G(room,x,y,z);plate.scale.setScalar(s);
  C(plate,ivory,0,.035,0,.473,.068);R(plate,ivory,0,.067,0,.448,.022,true);
  const g=prop(G(room,x,y,z),'咖啡杯','cup');g.scale.setScalar(s);
  L(g,orange,[[0,.06],[.21,.06],[.276,.15],[.29,.55],[.26,.57],[.24,.54],[.24,.46],[0,.46]],0,0,0);
  C(g,0x603421,0,.481,0,.249,.026);R(g,orange,.317,.32,0,.156,.039);
  R(g,0xbc875a,0,.495,0,.229,.006,true);
  for(let j=0;j<8;j++){const r=.17-j*.016;const foam=R(g,0xe5c39c,.018*j-.06,.496,0,r,.005,true);foam.scale.y=.76}
 }
 stack(-3.11,2.064,-3.11,1.02);
 B(room,sage,-5.097,2.091,-1.997,1.377,.064,.374,.031);
 for(let i=-4;i<=4;i++)for(let j=-1;j<=1;j++)B(room,ivory,-5.097+i*.131,2.137,-1.999+j*.102,.109,.036,.079,.012);
 E(room,ivory,-4.126,2.112,-2.018,.137,.069,.196);
 const lamp=G(room,-6.933,2.065,-2.782);
 C(lamp,orange,0,.066,0,.37,.123);C(lamp,coffee,0,.629,0,.039,1.221);
 L(lamp,orange,[[0,.867],[.496,.867],[.53,.919],[.511,1.056],[.445,1.223],[.297,1.348],[.143,1.407],[0,1.422]],0,0,0);
 E(lamp,new T.MeshBasicMaterial({color:0xfff2bc}),0,.86,0,.408,.089,.408);
 const chair=G(room,-5.03,0,-.879);chair.rotation.y=-.23;
 for(let i of [-1,1])for(let j of [-1,1])C(chair,wood,i*.535,.536,j*.422,.076,1.07);
 B(chair,wood,0,1.016,0,1.517,.239,1.322,.117);
 B(chair,sage,0,1.164,0,1.525,.287,1.333,.141);
 for(let j of [-1,1])C(chair,wood,.609*j,1.483,.545,.068,.921);
 B(chair,wood,0,2.051,.58,1.499,.565,.177,.088);
 // Living area
 dresser(.113,-3.026,3.98,1.38,1.038,3);
 place(7,.526,1.11,-3.014,2.395,.03);
 plant(-1.257,1.11,-3.05,.702);
 
 const clock=G(room,.987,4.757,-4.04);
 C(clock,wood,0,0,0,.76,.192).rotation.x=1.57;C(clock,paper,0,0,.101,.662,.064).rotation.x=1.57;
 for(let j=0;j<12;j++){let r=j*Math.PI/6;E(clock,coffee,.566*Math.sin(r),.566*Math.cos(r),.149,.032)}
 P(clock,coffee,.034,[[-.236,.225,.166],[0,0,.166],[.321,.253,.166]]);
 E(clock,orange,0,0,.181,.056);
 // Open cabinet with a display shelf, a reading shelf and a media shelf.
 const xc=4.844;
 dresser(xc,-3.08,4.582,1.682,1.027,4);
 B(room,wood,xc,2.55,-3.857,4.435,3.019,.127);
 for(let s of [-1,1])B(room,blond,xc+s*2.208,2.532,-3.081,.153,2.919,1.635,.044);
 for(let y of [2.49,3.972])B(room,blond,xc,y,-3.079,4.566,.158,1.696,.051);
 place(9,5.061,4.051,-2.855,1.224,-.155);
 place(1,3.355,4.051,-2.818,1.185,.174);
 books(2.99,2.57,-3.044,7,.951);
 stack(5.96,2.57,-3.013,1.35);
 books(3.043,1.099,-3.091,4,1);
 books(4.829,1.103,-3.003,8,.857);
 plant(6.44,4.051,-3.173,.627);
 // Woven rug and low qin table
 const rug=C(room,0x93ac8b,-1.21,.021,1.853,1,.044);rug.scale.set(4.45,1,1.994);
 for(let s of [.915,.945]){
  const edge=R(room,ivory,-1.21,.051,1.853,s,.008,true);edge.scale.set(4.45,1.994,1)
 }
 legs(-1.396,1.312,.677,2.133,.58,.142,dark);
 B(room,dark,-1.396,.624,1.312,4.56,.331,1.28,.112);
 B(room,wood,-1.396,.838,1.312,5.031,.182,1.638,.073);
 B(room,ivory,-1.396,.941,1.312,4.358,.038,1.198,.016);
 stack(-2.61,.96,1.31,1.09);
 const bowl=prop(G(room,-.454,.961,1.305),'水果碗','bowl');
 L(bowl,ivory,[[0,0],[.285,0],[.453,.078],[.555,.2],[.589,.31],[.552,.318],[.5,.224],[0,.115]],0,0,0);
 for(let i=0;i<4;i++){
  const k=i*2.094,x=i===3?0:.238*Math.cos(k),z=i===3?0:.238*Math.sin(k),y=i===3?.605:.343;
  const fruit=prop(G(bowl,x,y,z),'橙子','fruit');
  E(fruit,i===1?0xf3b13a:0xf17e30,0,0,0,.222,.204,.222);
  C(fruit,coffee,0,.195,0,.018,.049);
  E(fruit,leaf,.044,.197,0,.107,.025,.054).rotation.z=.26
 }
 plant(-6.716,0,2.259,1.515);
 // Reading nook
 const seat=G(room,5.93,0,1.567);seat.rotation.y=-.36;
 for(let s of [-1,1])for(let j of [-1,1])C(seat,dark,s*.974,.29,j*.858,.138,.58);
 B(seat,moss,0,.603,0,2.75,.522,2.261,.23);
 B(seat,sage,0,1.533,-.945,2.785,2.403,.709,.348).rotation.x=-.163;
 B(seat,0xa3bd98,0,.996,.069,2.302,.571,2.126,.282);
 for(let s of [-1,1])B(seat,0x8bac83,s*1.217,1.093,.044,.534,1.33,2.32,.265);
 const pillow=B(seat,0xf2ac65,.443,1.781,-.29,1.135,1.082,.469,.231);pillow.rotation.set(-.155,.148,.248);
 C(room,wood,3.157,.547,1.578,.135,1.09,.289);
 C(room,wood,3.157,.086,1.578,.692,.164,.753);
 C(room,blond,3.157,1.16,1.578,1.107,.172);
 mug(3.145,1.249,1.609,1.214);
 // Shelves and trim face inwards. Cut away only the walls nearest the outside camera.
 const farWall=G(room);farWall.rotation.y=Math.PI;farWall.position.z=4.37;
 // Keep the path between the coffee table and the side table clear.
 const doorX=1.95,halfDoor=1.37;
 for(const [l,r] of [[-8.245,-doorX-halfDoor],[-doorX+halfDoor,8.245]]){
  const center=(l+r)/2;
  B(farWall,0xf5e6cc,center,3.4,0,r-l,6.81,.25);
  B(farWall,wood,center,.15,.18,r-l,.3,.11);
  const n=Math.ceil((r-l)/.4),w=(r-l)/n;
  for(let i=0;i<n;i++)B(farWall,i%3?blond:wood,l+(i+.5)*w,.711,.168,w-.01,1.41,.119,.028);
  B(farWall,wood,center,1.453,.19,r-l,.113,.218)
 }
 B(farWall,blond,0,6.82,0,16.61,.149,.31);
 B(farWall,plaster,-doorX,6.08,0,2.74,1.46,.25);
 for(const sign of [-1,1])B(farWall,wood,-doorX+sign*1.46,2.725,.136,.205,5.45,.415,.045);
 B(farWall,wood,-doorX,5.45,.136,3.13,.22,.42,.045);
 const hinge=G(farWall,-doorX-1.36,.019,.054),door=G(hinge,1.36,0,0);
 room.userData.exit={hinge,x:doorX};
 const hallway=G(farWall,-doorX,0,0);
 room.userData.exit.hallway=hallway;hallway.visible=false;
 const sunlight=new T.MeshBasicMaterial({color:0xfff4d9});
 B(hallway,sunlight,0,3,-5,7,7,.12);
 B(hallway,blond,0,-.04,-2.6,5,.08,5.2);
 B(hallway,ivory,0,5.55,-2.6,5,.1,5.2);
 B(hallway,ivory,0,5.405,-.16,3.95,.15,.55);
 for(const k of [-1,1]){
  B(hallway,ivory,2*k,2.8,-2.6,.1,5.6,5);
  for(let i=0;i<3;i++)B(hallway,blond,k*(1.96-i*.19),2.8,-1.3-i*1.4,.14,5.6,.16,.04)
 }
 B(door,coffee,0,2.67,.119,2.742,5.367,.052);
 B(door,0x799278,0,2.66,.156,2.666,5.307,.077);
 for(let i of [-1,1]){
  B(door,0x96ae90,i*.604,3.895,.212,1.099,2.202,.125,.058);
  B(door,0x96ae90,i*.604,1.353,.212,1.099,2.243,.125,.058)
 }
 E(door,coffee,1.031,2.565,.31,.199,.231,.083);E(door,gold,1.031,2.565,.436,.136);
 const landscape=(p,x,y,z,s)=>{
  const art=G(p,x,y,z);art.scale.setScalar(s);
  B(art,dark,0,0,0,3.38,2.242,.13,.061);B(art,ivory,0,0,.071,3.246,2.12,.065);
  B(art,0xecc69b,0,0,.112,2.978,1.84,.042);
  E(art,orange,.66,.416,.142,.299,.299,.033);
  for(let [u,h,w,c] of [[-.618,.54,.836,0x8ea696],[.53,.37,.88,0x749282],[-.72,.27,.74,0x406d63]]){
   const hill=M(art,new T.SphereGeometry(1,32,14,0,Math.PI*2,0,Math.PI/2),c,u,-.88,.175+(1-h)*.1);
   hill.scale.set(w,h*2,.069)
  }
  B(art,ivory,0,-.92,.24,3.09,.09,.075);
 };
 landscape(farWall,1.61,4.34,.201,.945);
 landscape(farWall,-5.86,4.34,.201,1.02);
 landscape(hallway,0,3.5,-4.86,.85);
 const bench=G(farWall,1.60,0,.968);bench.scale.x=.635;
 for(let s of [-1,1])for(let j of [-1,1])C(bench,dark,2.589*s,.29,.395*j,.107,.58);
 B(bench,wood,0,.611,0,5.871,.359,1.213,.105);
 B(bench,0xabbda0,0,.881,0,5.79,.329,1.194,.159);
 for(let i=0;i<5;i++)B(bench,sage,(i-2)*1.144,1.53,-.402,1.116,1.294,.356,.159);
 for(let i of [-1,1]){const k=B(bench,i<0?0xe08b4d:ivory,i*2.013,1.483,.029,1.031,.921,.388,.186);k.rotation.z=i*-.209;k.rotation.x=-.14}
 const record=G(farWall,5.519,0,.926);
 B(record,wood,0,.739,0,3.325,1.442,1.37,.112);
 B(record,blond,0,1.476,0,3.55,.159,1.546,.072);
 for(let i of [-1,1]){
  B(record,blond,i*.817,.779,.694,1.584,1.147,.112,.044);
  E(record,dark,i*.203,.923,.773,.071)
 }
 const deck=G(record,0,1.571,0);
 B(deck,coffee,0,.149,0,2.16,.31,1.139,.089);
 B(deck,wood,0,.304,0,2.174,.111,1.128);
 C(deck,0x313635,-.291,.409,0,.519,.087);
 for(let r of [.398,.32,.465])R(deck,0x47504e,-.291,.454,0,r,.01,true);
 C(deck,orange,-.291,.463,0,.181,.024);C(deck,ivory,-.291,.491,0,.037,.059);
 C(deck,gold,.776,.458,-.294,.111,.19);
 P(deck,ivory,.034,[[.775,.565,-.289],[.573,.565,.237],[.147,.52,.18]]);
 B(deck,0x34433c,.159,.51,.184,.171,.102,.12);
 const vinyl=G(deck,-.291,1.094,-.543);
 B(vinyl,slate,0,0,0,1.47,1.477,.06);E(vinyl,ivory,0,0,.041,.57,.57,.031);
 E(vinyl,orange,0,0,.078,.261,.261,.018);
 landscape(room,-.984,4.687,-4.119,.526);
 const east=G(room,8.039,0,0),west=G(room,-8.039,0,0);east.rotation.y=-Math.PI/2;west.rotation.y=Math.PI/2;
 landscape(east,1.219,4.462,.046,.925);
 const papers=room.userData.papers=[];
 const peg=G(west,-.45,3.957,.081);
 B(peg,wood,0,0,0,3.205,2.457,.116);
 B(peg,0xe9c99c,0,0,.074,3.037,2.27,.059);
 for(let i=0;i<12;i++)for(let j=0;j<9;j++)E(peg,0xb79169,-1.323+i*.24,-.951+j*.236,.106,.025,.025,.01);
 for(const [x,y,a,color] of [[-.71,.235,.12,paper],[.652,.229,-.141,0xfaf6d9],[.282,-.364,.13,0xf8ba66]]){
  const note=G(peg,x,y,.161-y*.073);note.rotation.z=a;
  const sheet=B(note,color,0,0,0,.794,.772,.026);
  const surface=document.createElement('canvas');surface.width=384;surface.height=384;
  const map=new T.CanvasTexture(surface);map.colorSpace=T.SRGBColorSpace;
  const label=M(note,new T.PlaneGeometry(.765,.745),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),0,0,.016);
  const lines=[];papers.push({sheet,label,surface,map,lines,original:sheet.material});
  label.visible=false;
  for(let k=0;k<3;k++)lines.push(B(note,0xab8e67,-k*.044,.128-k*.111,.021,.489-k*.08,.033,.013));
  E(note,orange,0,.305,.052,.058)
 }
 const roof=G(room);
 B(roof,ivory,0,6.983,0,16.61,.21,9.02);
 for(let j of [-1,0,1])B(roof,blond,j*5.89,6.781,0,.221,.238,8.613);
 for(let x of [-3.79,3.79]){
  const shade=G(roof,x,6.87,-.031);
  C(shade,coffee,0,-.364,0,.034,.724);
  L(shade,ivory,[[0,-.656],[.343,-.732],[.586,-.952],[.664,-1.16],[.646,-1.205],[0,-1.211]],0,0,0);
  E(shade,new T.MeshBasicMaterial({color:0xffefbd}),0,-1.18,0,.449,.153,.449)
 }
 // Mark work areas and independent accessories for occlusion-aware picking.
 const clockHands=clock.children.slice(-2);
 const light=new T.PointLight(0xffae47,0,3.824,1.75);light.position.set(0,.819,0);lamp.add(light);
 const drapes=win.children.slice(-8);drapes.forEach(n=>n.userData.home=n.position.x);
 const platter=G(deck,-.291,.463,0);
 E(platter,ivory,.113,.024,0,.042,.009,.02);
 B(platter,0x545a57,.323,.007,0,.238,.006,.028,.002);
 const button=G(lamp,.132,.139,.168);
 C(button,ivory,0,.014,0,.068,.054);
 function setTime(minutes){
  clockHands[0].visible=false;hour.visible=minute.visible=true;
  hour.rotation.z=-Math.PI*minutes/360;minute.rotation.z=-Math.PI*minutes/30
 }
 room.userData.setTime=setTime;
 room.userData.platter=platter;
 prop(pillow,'靠枕','pillow');
 // Printed desk pass and matching door plaque.
 function printCard(parent,w,h,z,paint){
  const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*h/w);
  const ctx=c.getContext('2d');paint(ctx,c.height);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return M(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),0,0,z)
 }
 const pass=G(room,-3.026,2.482,-2.175);pass.rotation.set(-.29,.493,.04);
 B(pass,green,0,0,0,1.25,.8,.093,.045);
 B(pass,blond,0,-.385,.025,1.035,.08,.27,.039);
 printCard(pass,1.155,.704,.05,(c,h)=>{
  c.fillStyle='#fff5d8';c.fillRect(0,0,640,h);
  c.fillStyle='#365944';c.font='bold 101px Arial';c.fillText('Victor',277,187);
  c.font='bold 58px sans-serif';c.fillText('学生证',305,284);
  c.fillStyle='#ff9951';c.beginPath();c.arc(144,192,107,0,Math.PI*2);c.fill();
  c.strokeStyle='#3e3227';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.arc(144,186,60,.39,2.74);c.stroke();
  for(const x of [117,171]){c.beginPath();c.moveTo(x,155);c.lineTo(x,174);c.stroke()}
 });
 B(pass,orange,0,.384,.03,.284,.138,.14,.044);
 const plaque=G(door,0,3.89,.314);
 B(plaque,wood,0,0,0,1.84,.633,.112,.052);
 printCard(plaque,1.748,.53,.059,(c,h)=>{
  c.fillStyle='#fff5d8';c.fillRect(0,0,640,h);c.fillStyle='#345141';c.font='bold 110px sans-serif';
  c.textAlign='center';c.fillText('项目经历',320,132)
 });
 const accents=[
  [pass,8,'Victor 的学生证','拿起翻看 · 认识我',()=>{}],
  [door,10,'走出书房','前往项目经历',()=>{}],
  [peg,19,'留言板','点击查看或写下留言',()=>{}],
  [lamp,11,'橙子台灯','开关灯光',on=>{button.position.y=on?.113:.139;light.intensity=on?5.75:0;lamp.children[3].material.color.set(on?0xfffdcb:0xfff2bc)}],
  [clock,12,'挂钟','点击校准时间 · 拖动拨针',()=>{const d=new Date();setTime(d.getHours()%12*60+d.getMinutes())}],
  [win,13,'窗帘','开合窗帘',on=>drapes.forEach((n,i)=>{n.scale.x=on?2.24:1;n.position.x=on?Math.sign(n.userData.home)*(.32+.629*(i%4)):n.userData.home})],
  [deck,14,'唱片机','播放唱片',on=>{tone.rotation.y=on?0:-.77;tone.rotation.x=on?0:-.118}],
  [chair,16,'书桌椅','坐到书桌前',()=>{}],
  [seat,17,'阅读椅','坐下看电视',()=>{}],
  [bench,18,'窗对面的沙发','坐下休息',()=>{}],
  ...props,
  ...volumes.map((book,i)=>[book,20+i,'书架上的书','点击或向下拖动抽出',()=>{}])
 ];
 const hour=G(clock),minute=G(clock);
 B(hour,coffee,0,.145,.163,.059,.29,.041);B(minute,coffee,0,.204,.163,.048,.417,.041);hour.visible=minute.visible=false;
 const tone=G(deck,.775,.565,-.289);tone.rotation.y=-.77;tone.rotation.x=-.118;
 for(let n of [deck.children[9],deck.children[10]])if(n&&n!==tone&&n!==vinyl){n.position.sub(tone.position);tone.add(n)}
 for(const [o,t,name,kind,act,type] of accents){
  o.traverse(n=>{if(n.isMesh)n.userData.t=t});
  room.userData.extras??={};room.userData.extras[t]={name,kind,act,node:o,on:false,type}
 }
 room.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=true}});
 for(let p of [farWall,west,east,roof,win,clock])p.traverse(n=>n.castShadow=false);
 const walls={back:[],front:[farWall],west:[west],east:[east],ceiling:[roof]};
 for(const n of room.children){
  const {x,z}=n.position;
  if(Math.abs(x)>8.04){walls[x<0?'west':'east'].push(n);n.castShadow=false}
  if(z< -4.01&&n.position.y>0&&n!==win&&n!==clock){walls.back.push(n);n.castShadow=false}
 }
 walls.back.push(win,clock);
 const furniture=G(room,0,0,4.37);furniture.rotation.y=Math.PI;furniture.add(record,bench);
 room.userData.frontFurniture=[record,bench];
 room.userData.walls=walls;
 return room
}
