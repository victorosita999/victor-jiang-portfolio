(()=>{
const apps=[
 ['核界新闻核稿台','新闻核查','核界 1.0 交互回放。点选原稿中的主张，对照证据并查看采纳与撤销修改后的结果。案例库提供 7 篇样稿和两种核查记录。','jianwei/index.html?v=86','#075c49','<circle cx="21" cy="21" r="13"/><path d="m31 31 10 10M14 21l5 5 9-10"/>',[['展示海报','jianwei/poster.jpg'],['易拉宝','jianwei/rollup.jpg']]],
 ['小小新闻官','新闻选题','面向少儿报纸编辑的新闻发现工具。用历史样本试试关键词检索、栏目筛选和收藏，再对照原版页面看一次选题流程。','edition/news.html','#ed7940','<rect x="7" y="8" width="33" height="32" rx="5"/><path d="M14 16h19M14 23h7v9h-7zM27 23h6m-6 8h6"/>',[['实时选题','news1.webp'],['热搜选题','news2.webp'],['信源导航','news4.webp']]],
 ['安心长伴','微信小程序','面向老年人的慢性病管理原型，记录血糖和血压，查看趋势并设置提醒。体验时请使用示例数据。','care/index.html','#409784','<path d="M24 40C3 26 3 17 10 11q7-6 14 2 7-8 14-2c7 6 7 15-14 29ZM8 24h10l4-6 4 12 4-6h10"/>',[['血糖录入','care04.webp'],['血压趋势','care07.webp']]],
 ['知音·江城长歌','数字文旅','从一段琴声进入武汉，循着知音故事探索龟山、晴川阁与江滩。打开声音，听沿途的城市实录。','zhiyin.html','#38798c','<path d="M21 33V12l17-4v21M21 19l17-4"/><ellipse cx="15" cy="34" rx="6" ry="5"/><ellipse cx="32" cy="30" rx="6" ry="5"/>',[['网站封面','zhiyin.webp']]],
 ['阳光小屋','无障碍交互','为残障儿童设计的宿舍交互方案。从信息录入、登录到使用界面，尝试不同需求下的操作路径。','edition/sun.html','#df9c32','<path d="M5 22 24 7l19 15M11 18v21h26V18"/><circle cx="24" cy="25" r="5"/>',[['设计说明','edition/sun0.html'],['流程说明','edition/sun1.html'],['登录流程','edition/sun-登入系统流.webp'],['系统线框','edition/sun-全系统线框.webp']]]
];
const shows=[
 ['登船雪龙：我在南极卸货现场','交互短视频','edition/xue.mp4','edition/xue.jpg'],
 ['计算机视觉影像全景拼接方法','计算机设计大赛 · 微课','panorama.mp4','panorama.jpg'],
 ...videos.map((n,i)=>[i===6?'免费底色与多元收费 · B 站平台经济模式解析':n,'「狐说」导读','read'+(30+i)+'.mp4','read'+(30+i)+'.webp']),
 ['阿道夫，给你的头发来点魔法','学院奖广告','edition/ad1.mp4','edition/ad1.jpg'],
 ['全国大学生广告竞赛参赛作品','广告短片','edition/ad2.mp4','edition/ad2.jpg']
];
const articles=[
 ['RED Bridge · 小红书 AI 沉浸式英语学习','产品需求文档 PRD','读懂英文笔记，却不知道如何回复？我们分析了 6,279 条跨平台记录，设计了语境释义、评论试写和原声学习等七项功能，并完成 16 组原型交互验收。','bridge/fig21.webp',[['阅读 PRD','bridge/index.html'],['原型图集','bridge/index.html#ch13'],['Word 原稿','bridge/RED-Bridge.docx'],['在线原型','https://red-bridge-english-edit.netlify.app/']]],
 ['纪念哈贝马斯：再读《公共领域的新结构转型》','「狐说」公众号','算法改变了我们看见的内容，也改变了我们参与讨论的方式。在数智传播的当下，重新读一遍哈贝马斯的公共领域理论。','post28.webp',[['阅读推文','article.html']]],
 ...[
 ['C 形圆环，居然是条龙','从红山文化大会上的一件玉器，追溯 C 形玉龙的发现，看看古人如何用一道弧线刻出龙的样子。','龙'],
 ['45 亿岁的月球，有了“成长手册”','一幅月球地质图里，藏着月球从诞生至今的故事。跟着地图的颜色和符号，读一读它的年龄。','月'],
 ['蓬莱仙境，真的存在吗？','神话里的蓬莱究竟在哪里？从八仙过海的目的地出发，在现实的海岸寻找仙境的线索。','海'],
 ['中国数学家，摘下“数学皇冠”','从菲尔兹奖讲起，为小读者介绍数学界的这项荣誉和获奖者探索的问题。','数'],
 ['《八仙！》刷屏，凭什么','暑期动画电影把八个凡人的故事带上银幕。回到熟悉的民间传说，看看人物和故事如何被重新讲述。','仙'],
 ['一条明太鱼，火遍“东北超”','从延边人家的屋檐到绿茵场的看台，一条明太鱼怎样变成球迷手里的应援神器？','鱼']
 ].map(([n,d,mark],i)=>[n,'《少年新闻报》',d,null,[['阅读稿件','edition/paper'+(9+i)+'.html']],mark]),
 ...[
 ['外联请客 · 美团请你免费喝棒打鲜橙','从社团外联的邀请切入，用一杯饮品串起活动信息和领取步骤。'],
 ['武大新生福利 · 0.01 元抢学期神券','面向刚到校的新生，用开学场景解释学期神券的领取和使用。'],
 ['武大福利 · 美团请你免费喝棒打鲜橙','同样是免费饮品，这一版从校园生活出发，把活动亮点和参加方式放在前面。'],
 ['转发抽奖 · 0.01 元学期卡','把转发抽奖和学期卡福利排在同一篇推文里，帮助读者分清两种参与方式。']
 ].map(([n,d],i)=>[n,'美团 × 武汉大学',d,'post'+(i+5)+'.webp',[['查看完整推文','post'+(i+5)+'.pdf']]]),
 ['每时每刻，电量满格','平面广告','把表盘嵌进一天的运动场景。蓝白色块围绕指针展开，把补充能量画成看得见的时间刻度。','edition/3.webp'],
 ['请链接 WiFi · 宝矿力水特','平面广告','把包装上的白色波浪化成无线信号。大面积蓝色留白里，信号满格也意味着身体重新连上能量。','edition/4.webp'],
 ['做一个香甜松软的好梦','平面广告','把层层叠起的松软食物想象成床铺，借睡眠与甜梦的联想，表现入口时的柔软。','edition/23.webp'],
 ['禾小仙 · 武陵稻作文化','IP 形象设计','从武陵稻作文化提取稻穗、服饰和田野的颜色，展开角色造型、表情与衍生应用。','edition/24.webp'],
 ['大学生社交“弱连接”现象调查','数据新闻','游戏开黑、搭子和任务群让人随时在线。屏幕背后的大学生怎样理解这些连接，又从中得到了什么？','edition/social.webp',[['阅读数据新闻','edition/social.pdf']]],
 ['《洛克王国：世界》玩家的数字怀旧话语分析','传播数据分析','玩家重返熟悉的游戏世界时，如何谈起童年？这份课程论文从玩家表达入手，分析数字怀旧中的共同记忆。','edition/report.webp',[['阅读论文','edition/report.pdf']]],
 ['校园饮水机再设计','用户研究与产品设计','以校园教学楼和图书馆为使用场景，从问卷与问题调研出发，提出校园饮用水系统的智能服务方案。','edition/water-0.webp',[['设计方案','edition/water.html'],['问题调研','edition/study.html'],['问卷','edition/survey.html']]],
 ['全球 AI 培训平台调研与课程建议','行业研究','对照国内外平台的课程、定价、培训形式与证书服务，把调研结果转化为线下课程的卖点和交付方案。',null,[['综合调研','edition/ai0.html'],['搭建参考','edition/ai1.html']],'AI']
];
const awards=[
 [1,'中国大学生计算机设计大赛','中南地区一等奖'],[2,'全国大学生英语竞赛','C 类特等奖'],[4,'中国大学生广告艺术节学院奖','入围奖'],
 [0,'外教社杯跨文化能力大赛','校级二等奖'],[9,'外教社杯跨文化能力大赛','校级三等奖'],[8,'外研社·国才杯「理解当代中国」','校级三等奖 · 获奖名单第 471 行'],
 [3,'武汉大学新闻与传播学院','社会实践先进个人'],[11,'武汉大学','社会活动积极分子 · 拟推荐名单'],[10,'武汉大学校园体育竞赛','阳光体育运动 · 先进个人'],
 [5,'第九届全国大学生赛艇锦标赛','甲组男子四人双桨 500 米第一名'],[6,'第九届全国大学生赛艇锦标赛','丙组男子四人双桨 1000 米第二名'],[7,'第九届全国大学生赛艇锦标赛','优秀运动员'],[null,'《少年新闻报》','实习证明']
].map(([i,n,d])=>[n,i===null?'实习记录':'荣誉与奖项',d,i===null?'edition/7.webp':'honors/'+i+'.webp']);
projects.splice(0,projects.length,
 {t:5,name:'vibe coding作品集',key:'编程作品',kind:'5 个应用',year:'编程与交互',text:'在电脑桌面打开核界新闻核稿台、选题工具、健康管理小程序、数字文旅网站和无障碍宿舍原型。',bg:'#c6e0d4',action:'打开电脑'},
 {t:7,name:'影像作品集',key:'视频作品',kind:'14 个节目',year:'剪辑与影像',text:'跟着雪龙号去南极，看看全景影像如何拼接，或从十期「狐说」导读和两支广告短片中选一部。',bg:'#f5d3ad',action:'打开电视'},
 {t:1,name:'图文作品集',key:'图文作品',kind:'20 篇图文',year:'写作与设计',text:'从产品需求文档、报纸稿件和校园推文，到平面广告与研究报告，一页读一件作品。',bg:'#f4e4bd',action:'翻开图文书'},
 {t:9,name:'荣誉相册',key:'荣誉相册',kind:'13 页证明',year:'荣誉与经历',text:'十三页记录学科竞赛、校园活动、赛艇比赛与实习。赛艇的三个奖项各有一页证书。',bg:'#dce7c9',action:'翻开相册'}
);
const pad=n=>String(n).padStart(2,'0'),src=f=>/^https:/.test(f)?f:'projects/'+f;
const link=([label,file])=>'<a href="'+src(file)+'" '+(file.endsWith('docx')?'download':'target="_blank" rel="noopener"')+'>'+label+(file.endsWith('docx')?' ↓':' ↗')+'</a>';
const svg=(p)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const power=svg('<path d="M12 2v10M7 5a9 9 0 1 0 10 0"/>');
const xIcon=svg('<path d="M6 6l12 12M18 6 6 18"/>');
const icons=['jianwei','news','care','zhiyin','sun'];
const appGlyph=app=>'<span class="glyph"><img src="icons/'+icons[apps.indexOf(app)]+'.svg" alt="" draggable="false"></span>';
function desktop(host){
 const dialog=host.closest('dialog');
 const q=s=>host.querySelector(s);
 const iconList=apps.map((a,i)=>'<button class="app50" data-app="'+i+'">'+appGlyph(a)+'<span>'+a[0]+'</span></button>').join('');
 const dock=apps.map((a,i)=>'<button title="'+a[0]+'" aria-label="'+a[0]+'" data-pin="'+i+'">'+appGlyph(a)+'</button>').join('');
 host.innerHTML='<div class="pc51"><div class="glass51"><div class="os51"><strong><span class="badge51">✿</span> Victor OS</strong><span class="activeTitle">桌面</span><time></time></div><div class="apps51">'+iconList+'</div><div class="surface51"></div><div class="launcher51" hidden><input type="search" aria-label="搜索应用" placeholder="搜索应用"><div>'+iconList+'</div><span hidden>没有匹配的应用</span></div><div class="dock51"><button class="start51" aria-label="应用菜单" aria-expanded="false">'+svg('<g fill="currentColor" stroke="none"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></g>')+'</button>'+dock+'<button class="home51" aria-label="显示桌面" title="显示桌面">'+svg('<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3M8 21h8"/>')+'</button></div></div><div class="chin51"><span>V I C T O R</span><i></i></div></div>';
 const surface=q('.surface51'),menu=q('.launcher51'),start=q('.start51'),input=q('input'),pins=[...host.querySelectorAll('[data-pin]')],wins=new Map();
 const clock=q('time');const tick=()=>clock.textContent=new Date().toLocaleString('zh-CN',{month:'long',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false});
 tick();const timer=setInterval(tick,10000);dialog.addEventListener('close',()=>clearInterval(timer),{once:true});
 function launcher(on){
  menu.hidden=!on;start.setAttribute('aria-expanded',on);
  if(on){input.value='';input.oninput();input.focus()}
 }
 input.oninput=()=>{
  const list=[...menu.querySelectorAll('button')];
  list.forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));
  menu.lastElementChild.hidden=list.some(b=>!b.hidden)
 };
 input.onkeydown=e=>{if(e.key==='Enter')menu.querySelector('button:not([hidden])')?.click()};
 start.onclick=()=>launcher(menu.hidden);
 host.addEventListener('pointerdown',e=>{if(!menu.hidden&&!e.target.closest('.launcher51,.start51'))launcher(false)});
 function sync(){
  const top=[...surface.children].filter(el=>!el.hidden).at(-1);
  q('.activeTitle').textContent=top?apps[top.dataset.id][0]:'桌面';
  pins.forEach((btn,i)=>{btn.classList.toggle('running',wins.has(i));btn.classList.toggle('now',top===wins.get(i)&&!!top)})
 }
 function focus(win){
  if(!win)return;
  win.hidden=false;
  for(const el of surface.children)el.style.zIndex=el===win?'3':'1';
  if(win!==surface.lastElementChild){
   for(const [i,w] of wins)if(w!==win&&!w.hidden)w.hidden=true
  }
  sync()
 }
 function minimize(){
  launcher(false);wins.forEach(win=>win.hidden=true);sync()
 }
 function launch(i){
  minimize();
  if(wins.has(i)){focus(wins.get(i));return}
  const a=apps[i],[n,k,d,file,color,icon,more]=a;
  const win=document.createElement('div');win.className='work51';win.dataset.id=i;wins.set(i,win);
  win.innerHTML='<div class="title51">'+appGlyph(a)+'<strong>'+n+'</strong><button class="min51" aria-label="最小化">'+svg('<path d="M5 16h14"/>')+'</button><button class="max51" aria-label="最大化">'+svg('<rect x="5" y="5" width="14" height="14" rx="1"/>')+'</button><button class="back50" aria-label="关闭应用">'+xIcon+'</button></div><div class="refs51">'+[...more,['新窗口',file]].map(link).join('')+'<button title="项目简介" aria-label="项目简介">ⓘ</button></div><div hidden class="desc51">'+d+'</div><iframe title="'+n+'" src="'+src(file)+'"></iframe>';
  surface.append(win);focus(win);
  const bar=win.firstChild,mode=win.querySelector('.max51'),desc=win.querySelector('.desc51');
  win.querySelector('.refs51 button').onclick=()=>desc.hidden=!desc.hidden;
  win.querySelector('.min51').onclick=()=>{minimize();pins[i].focus()};
  win.querySelector('.back50').onclick=()=>{wins.delete(i);win.remove();sync();pins[i].focus()};
  mode.onclick=()=>{const full=win.classList.toggle('full51');mode.setAttribute('aria-label',full?'还原':'最大化');mode.title=mode.getAttribute('aria-label')};
  if(i===0 && innerWidth>680)mode.click();
  bar.ondblclick=e=>{if(!e.target.closest('button'))mode.click()};
  let grab;
  bar.onpointerdown=e=>{
   if(e.target.closest('button')||win.classList.contains('full51')||innerWidth<681)return;
   bar.setPointerCapture(e.pointerId);grab=[e.clientX-win.offsetLeft,e.clientY-win.offsetTop];win.classList.add('moving51')
  };
  bar.onpointermove=e=>{
   if(!grab)return;
   win.style.left=100*Math.max(0,Math.min(surface.clientWidth-win.offsetWidth,e.clientX-grab[0]))/surface.clientWidth+'%';
   win.style.top=Math.max(0,Math.min(surface.clientHeight-win.offsetHeight,e.clientY-grab[1]))+'px'
  };
  bar.onlostpointercapture=()=>{grab=null;win.classList.remove('moving51')};
 }
 host.querySelectorAll('[data-app]').forEach(btn=>btn.onclick=()=>launch(+btn.dataset.app));
 pins.forEach((btn,i)=>btn.onclick=()=>wins.has(i)&&!wins.get(i).hidden?minimize():launch(i));
 q('.home51').onclick=minimize;
 dialog.oncancel=e=>{if(!menu.hidden){e.preventDefault();launcher(false)}else if([...wins.values()].some(w=>!w.hidden)){e.preventDefault();minimize()}}
}
function television(host){
 const dialog=host.closest('dialog'),q=s=>host.querySelector(s);
 const dial=(id,label)=>'<div class="dial51"><button class="down51" aria-label="'+(id==='ch'?'上一个频道':'降低音量')+'">−</button><button class="knob51 '+id+'51" aria-label="'+(id==='ch'?'切换频道':'静音')+'" title="'+(id==='ch'?'点击换台，拖动调台':'点击静音，拖动调整音量')+'"></button><button class="up51" aria-label="'+(id==='ch'?'下一个频道':'提高音量')+'">+</button><span>'+label+' <b></b></span></div>';
 const guide=shows.map(([n,k,f,poster],i)=>'<button><span>'+pad(i+1)+'</span><img src="'+src(poster)+'" alt=""><span><em>'+k+'</em>'+n+'</span></button>').join('');
 host.innerHTML='<div class="tv51"><div class="housing51"><div class="crt51"><div class="picture51"><video playsinline tabindex="0" preload="none"></video><div class="signal51"></div><div class="seek52"><time></time><input aria-label="节目进度" type="range" min="0" max="1" step="0.05" value="0"><button aria-label="切换全屏">'+svg('<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>')+'</button></div><div class="osd51"></div></div><div class="tuneInfo51"><strong></strong><span></span><button class="guideBtn51" aria-expanded="false">'+svg('<path d="M4 6h1M4 12h1M4 18h1M9 6h11M9 12h11M9 18h11"/>')+' 节目单</button></div><div class="panel51" hidden><div><strong>节目单</strong><span>14 个频道</span><button aria-label="收起节目单">'+xIcon+'</button></div><div class="tunes">'+guide+'</div></div></div><div class="console51"><div class="brand51">Victor</div>'+dial('ch','CH')+dial('vol','VOL')+'<div class="speaker51"></div><button class="power51" aria-label="关闭电视" aria-pressed="true">'+power+'</button></div></div></div>';
 const tv=q('.tv51'),player=q('video'),knob=q('.ch51'),volume=q('.vol51'),buttons=[...host.querySelectorAll('.tunes button')],panel=q('.panel51'),guideBtn=q('.guideBtn51'),signal=q('.signal51'),powerBtn=q('.power51');
 let channel=-1,on=true,osdTimer;
 function openSchedule(){
  tv.classList.add('schedule53');
  knob.parentElement.querySelector('b').textContent='– –';
  knob.style.setProperty('--angle','-132deg');
  guideOpen(true)
 }
 function guideOpen(visible){
  panel.hidden=!visible;guideBtn.setAttribute('aria-expanded',visible);
  q('.picture51').inert=visible;
  q('.tuneInfo51').inert=visible;
  if(visible&&channel<0){panel.querySelector('.tunes').scrollTop=0;return}
  if(visible){const b=buttons[channel];b.parentElement.scrollTop=b.offsetTop-b.parentElement.clientHeight*.32;b.focus({preventScroll:true})}
 }
 function osd(label){
  q('.osd51').textContent=label;q('.osd51').hidden=false;
  clearTimeout(osdTimer);osdTimer=setTimeout(()=>q('.osd51').hidden=true,1200)
 }
 function volumeDisplay(){
  const amount=player.muted?0:Math.round(player.volume*100);
  volume.style.setProperty('--angle',(amount*2.6-130)+'deg');
  volume.parentElement.querySelector('b').textContent=amount;
  volume.setAttribute('aria-label',player.muted?'取消静音':'静音')
 }
 function adjustVolume(delta){
  if(!on)return;
  player.volume=Math.min(1,Math.max(0,(player.muted?0:player.volume)+delta/100));player.muted=player.volume===0;volumeDisplay();osd('音量　'+Math.round(player.volume*100))
 }
 function tune(i){
  if(!on)return;
  tv.classList.remove('schedule53');
  channel=(i+shows.length)%shows.length;
  const [n,k,file,poster]=shows[channel];player.pause();player.poster=src(poster);player.preload='auto';player.src=src(file);player.setAttribute('aria-label',n);
  seek.value=0;update();guideOpen(false);
  player.play().catch(()=>{});osd('CH '+pad(channel+1))
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)signal.animate([{opacity:.9,transform:'scaleY(.04)'},{opacity:.28,transform:'scaleY(1)'},{opacity:0}],{duration:310});
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',channel===j));
  knob.style.setProperty('--angle',(channel*360/shows.length-132)+'deg');
  knob.parentElement.querySelector('b').textContent=pad(channel+1);
  q('.tuneInfo51 strong').innerHTML='<em>CH '+pad(channel+1)+'</em> '+n;
  q('.tuneInfo51 span').innerHTML=channel===0?link(['互动版','snow/index.html']):''
 }
 function bindDial(button,step,click){
  const box=button.parentElement;let drag;
  box.querySelector('.down51').onclick=()=>step(-1);box.querySelector('.up51').onclick=()=>step(1);
  button.onpointerdown=e=>{if(!on)return;button.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,moved:false}};
  button.onpointermove=e=>{
   if(!drag)return;
   const delta=e.clientX-drag.x+drag.y-e.clientY;
   if(Math.abs(delta)<(button===knob?22:7))return;
   drag={x:e.clientX,y:e.clientY,moved:true};step(Math.sign(delta))
  };
  button.onclick=e=>{if(!drag?.moved||!e.detail)click();drag=null};
  button.onpointercancel=()=>drag=null;
  button.onwheel=e=>{e.preventDefault();step(-Math.sign(e.deltaY))};
 }
 bindDial(knob,d=>tune(channel<0&&d<0?shows.length-1:channel+d),()=>tune(channel+1));
 bindDial(volume,d=>adjustVolume(d*5),()=>{player.muted=!player.muted;if(!player.muted&&!player.volume)player.volume=.5;osd(player.muted?'静音':'已恢复声音')});
 powerBtn.onclick=()=>{
  on=!on;tv.classList.toggle('off51',!on);guideOpen(false);
  powerBtn.setAttribute('aria-label',on?'关闭电视':'打开电视');powerBtn.setAttribute('aria-pressed',on);
  tv.querySelectorAll('.dial51 button').forEach(el=>el.disabled=!on);
  if(on&&channel<0)openSchedule();else if(on){player.play().catch(()=>{});osd('CH '+pad(channel+1))}else player.pause()
 };
 guideBtn.onclick=()=>guideOpen(panel.hidden);q('.panel51 button').onclick=()=>guideOpen(false);
 buttons.forEach((btn,i)=>btn.onclick=()=>tune(i));
 const screen=q('.picture51'),seek=q('.seek52 input'),time=q('.seek52 time');
 const fmt=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60));
 let hideTimer;
 function update(){
  const length=Number.isFinite(player.duration)?player.duration:0;
  seek.max=length||1;seek.value=player.currentTime;
  time.textContent=fmt(player.currentTime)+' / '+fmt(length);
  seek.style.setProperty('--pct',100*player.currentTime/(length||1)+'%');
  screen.classList.toggle('loaded52',!!length);
 }
 function toggle(){
  if(!on)return;
  if(player.paused)player.play().catch(()=>{});else player.pause()
 }
 function reveal(){
  screen.classList.add('show52');clearTimeout(hideTimer);
  hideTimer=setTimeout(()=>screen.classList.remove('show52'),2200)
 }
 player.onclick=toggle;
 player.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle()}};
 player.ontimeupdate=player.onloadedmetadata=player.onemptied=update;
 player.onpause=player.onplay=reveal;
 screen.onpointermove=reveal;
 seek.oninput=()=>{player.currentTime=+seek.value;reveal()};
 q('.seek52 button').onclick=async()=>{
  try{if(document.fullscreenElement===screen)await document.exitFullscreen();else if(screen.requestFullscreen)await screen.requestFullscreen();else player.webkitEnterFullscreen?.()}catch{}
 };
 dialog.addEventListener('close',()=>clearTimeout(hideTimer),{once:true});
 player.onvolumechange=volumeDisplay;player.volume=.65;volumeDisplay();
 dialog.onkeydown=e=>{
  if(!on||e.target===seek||!panel.hidden)return;
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();
   if(e.key==='ArrowUp'||e.key==='ArrowDown')adjustVolume(e.key==='ArrowUp'?5:-5);
   else tune(channel+(e.key==='ArrowRight'?1:-1))
  }
 };
 dialog.oncancel=e=>{if(channel>=0&&!panel.hidden){e.preventDefault();guideOpen(false)}};
 dialog.addEventListener('close',()=>{clearTimeout(osdTimer);player.pause();player.removeAttribute('src');player.load()},{once:true});
 openSchedule()
}

function book(host,album){
 const pages=album?awards:articles, mid=Math.ceil(pages.length/2);
 const title=album?'荣誉相册':'图文作品集',label=i=>pages[i][0]+(album?' · '+pages[i][2]:'');
 host.innerHTML='<div class="binding50 '+(album?'album50':'')+'"><div class="spread50"></div><div class="turn50"><button aria-label="上一页">←</button><button class="index87" aria-label="返回目录">目录</button><select aria-label="选择篇目"><option value="-1">目　录</option>'+pages.map((_,i)=>'<option value="'+i+'">'+pad(i+1)+'　'+label(i)+'</option>').join('')+'</select><b aria-live="polite"></b><button aria-label="下一页">→</button></div></div>';
 const sheet=host.querySelector('.spread50'),pick=host.querySelector('select'),[prev,index,next]=host.querySelectorAll('.turn50 button');
 let pos=-1,start;
 function contents(side){
  const lo=side?mid:0,hi=side?pages.length:mid;
  const rows=pages.slice(lo,hi).map(([n,k,d],j)=>{
   const i=lo+j;
   return '<button class="entry87" data-page="'+i+'" aria-label="第 '+(i+1)+' 页，'+label(i)+'"><span>'+n+(album?'<small>'+d+'</small>':'')+'</span><i></i><em>'+pad(i+1)+'</em></button>'
  }).join('');
  return '<section class="toc87 '+(side?'plate50':'leaf50')+'"><div class="heading87"><h2>'+(side?title:'目　录')+'</h2><span>'+(side?'':'CONTENTS　')+pad(lo+1)+' – '+pad(hi)+'</span></div><div class="rows87">'+rows+'</div></section>'
 }
 function turn(i){
  const old=pos;
  pos=i>=pages.length?-1:i< -1?pages.length-1:i;
  pick.value=pos;
  const toc=pos===-1;
  sheet.classList.toggle('contents87',toc);
  index.hidden=toc;
  host.querySelector('.turn50 b').textContent=toc?pages.length+(album?' 页':' 篇'):pad(pos+1)+' / '+pages.length;
  if(toc)sheet.innerHTML=contents(0)+contents(1);
  else{
   const [n,k,d,pic,refs,mark]=pages[pos],links=refs||[[album?'放大证明':'查看原图',pic]];
   const photo=pic?'<a class="paperArt" href="'+src(pic)+'" target="_blank" rel="noopener" aria-label="放大图片"><img alt="'+n+'" src="'+src(pic)+'"></a>':'<div aria-hidden="true" class="print50" style="--ink:'+['#b54d2e','#34567a','#34746c','#c18a38'][pos%4]+'"><span>'+mark+'</span></div>';
   sheet.innerHTML='<div class="leaf50"><div class="folio50"><span>'+k+'</span><span>№ '+pad(pos+1)+'</span></div><div class="prose50"><strong>'+(n.startsWith('RED Bridge')?'RED Bridge<br>小红书 AI 沉浸式英语学习':n)+'</strong><div>'+d+'</div><div class="references">'+links.map(link).join('')+'</div></div></div><div class="plate50">'+photo+'</div>';
  }
  sheet.scrollTop=0;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&old!==pos){
   const forward=i>old;
   sheet.children[forward?1:0].animate([{transform:'perspective(1200px) rotateY('+(forward?-63:63)+'deg)',filter:'brightness(.78)'},{transform:'none',filter:'brightness(1)'}],{duration:385,easing:'ease-out'})
  }
 }
 sheet.onclick=e=>{
  const btn=e.target.closest('[data-page]');
  if(btn){turn(+btn.dataset.page);index.focus({preventScroll:true})}
  else if(pos!==-1&&!e.target.closest('a'))turn(pos+1)
 };
 index.onclick=()=>{const old=pos;turn(-1);sheet.querySelector('[data-page="'+old+'"]')?.focus()};
 prev.onclick=()=>turn(pos-1);next.onclick=()=>turn(pos+1);pick.onchange=()=>turn(+pick.value);
 sheet.ontouchstart=e=>start=e.touches[0];
 sheet.ontouchend=e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
  if(Math.abs(dx)>Math.max(48,Math.abs(dy)*1.4)){if(e.cancelable)e.preventDefault();turn(pos-Math.sign(dx))}
 };
 host.closest('dialog').onkeydown=e=>{if(e.target!==pick&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(pos+(e.key==='ArrowRight'?1:-1))}};
 turn(-1)
}
window.openCollection=(id,root)=>{
 const dialog=root.closest('dialog');dialog.classList.add('collectionModal');dialog.onkeydown=null;
 dialog.oncancel=null;
 if(id===5||id===7)dialog.dataset.device=id;
 dialog.addEventListener('close',()=>{dialog.onkeydown=dialog.oncancel=null;delete dialog.dataset.device},{once:true});
 root.innerHTML='<div class="collection"></div>';const host=root.firstChild;
 if(id===5)desktop(host);else if(id===7)television(host);else book(host,id===9)
}
})();
