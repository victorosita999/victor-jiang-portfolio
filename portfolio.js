(()=>{
const find=t=>projects.find(p=>p.t===t);
Object.assign(find(5),{name:'见微新闻工作台',key:'见微核稿',year:'2026.12',kind:'多语种新闻核查',bg:'#1d3659',cover:'jianwei/poster.jpg',type:'portrait',text:'“增至三倍”和“增长三倍”，差了多少？见微把新闻稿拆成可核对的句子，让编辑对照多语种原文，查清数值、时间和承诺的含义。',more:
'<div class="caseLinks">'+external('jianwei/index.html','体验逐句核稿与资料检索')+'</div><h3>从一句稿子回到原文</h3><p>在气候融资案例中，试着选中「已拨付」那句话。编辑可以同时查看英文证据、来源位置与修订建议。缺少直接出处的句子会单独标出，留给编辑进一步核实。</p><h3>见微云库</h3><p>按标题、发布方和专题筛选文档，核对统计指标的地区、年份和单位。在收录原段的文档里，可查看上下文、定位证据编号，并把引文和出处一起复制。</p><p class="smallprint">离线演示收录 4 条核稿结果、90 条文档题录和 8 组统计指标。演示使用固定样本，不调用在线核查服务。</p><h3>核界 G20 · 项目视觉</h3><div class="jwPrints"><a href="projects/jianwei/poster.jpg" target="_blank" rel="noopener"><b>展示海报　↗</b><img src="projects/jianwei/poster.jpg" alt="展示海报"></a><a href="projects/jianwei/rollup.jpg" target="_blank" rel="noopener"><b>易拉宝　↗</b><img src="projects/jianwei/rollup.jpg" alt="易拉宝"></a></div>'});
Object.assign(find(1),{name:'RED Bridge · 小红书 AI 沉浸式英语学习',kind:'产品需求文档',year:'2026.12',text:'在小红书刷到喜欢的英文笔记，怎样读懂一句俚语，又能自然地加入评论？RED Bridge 把语境释义、社交表达与原声学习放进同一条浏览路径。',more:
'<div class="caseLinks">'+external('bridge/index.html','在线阅读产品需求文档')+'<a download="RED_Bridge_小红书AI沉浸式英语学习_终稿.docx" href="projects/bridge/RED-Bridge.docx">下载 Word 原稿 ↓</a></div><h3>从兴趣出发，回到交流</h3><p>团队分析了小红书和 B 站的 6,279 条研究记录。V2.0 方案包含七项功能，从 English 频道推荐和沉浸式阅读，到语境解码、跨语言表达、语言库、练后反馈和英文原声学习。</p><div class="bridgeShots">'+[[21,'English 频道'],[27,'语境解码'],[39,'原声学习']].map(([i,n])=>'<a target="_blank" rel="noopener" href="projects/bridge/fig'+i+'.webp"><img src="projects/bridge/fig'+i+'.webp" alt="'+n+'">'+n+'</a>').join('')+'</div><div class="caseLinks">'+external('bridge/index.html#ch10','详细功能设计')+external('bridge/index.html#ch13','查看 50 张原型图')+'<a rel="noopener" target="_blank" href="https://red-bridge-english-edit.netlify.app/">访问在线原型 ↗</a></div>'});
const photos=[[1,'中国大学生计算机设计大赛','中南地区一等奖'],[2,'全国大学生英语竞赛','C 类特等奖'],[4,'中国大学生广告艺术节学院奖','入围奖'],[0,'外教社杯跨文化能力大赛','校级二等奖'],[9,'外教社杯跨文化能力大赛','校级三等奖'],[8,'外研社·国才杯','英语赛项获奖名单'],[3,'新闻与传播学院','社会实践先进个人'],[11,'武汉大学','社会活动积极分子'],[10,'武汉大学校园体育竞赛','阳光体育先进个人'],[5,'全国大学生赛艇锦标赛','男子四人双桨 500 米 · 第一名'],[6,'全国大学生赛艇锦标赛','男子四人双桨 1000 米 · 第二名'],[7,'全国大学生赛艇锦标赛','荣誉证书']];
Object.assign(find(9),{name:'荣誉相册',key:'荣誉相册',text:'翻开这本相册，看看我的大学生活。从微课制作、跨文化交流到赛艇比赛，12 张照片记录了这些经历。',more:'<div class="folioBook"><div class="bookpage"></div><div class="bookbar"><button type="button" aria-label="上一张">←</button><span aria-live="polite"></span><button type="button" aria-label="下一张">→</button></div><div class="miniatures"></div></div>'});
function bind(el){
 let pos=0;
 const [left,right]=el.querySelectorAll('.bookbar button'),mini=el.querySelector('.miniatures'),page=el.querySelector('.bookpage');
 function turn(i){
  pos=(i+photos.length)%photos.length;
  const [id,name,c]=photos[pos];
  page.innerHTML='<a target="_blank" rel="noopener" href="projects/honors/'+id+'.webp"><img alt="'+name+' · '+c+'" src="projects/honors/'+id+'.webp"></a><div><b>'+name+'</b><p>'+c+'</p><a href="projects/honors/'+id+'.webp" target="_blank" rel="noopener">放大查看 ↗</a></div>';
  el.querySelector('span').textContent=String(pos+1).padStart(2,'0')+'  /  '+photos.length;
  [...mini.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===pos));
  mini.scrollLeft=mini.children[pos].offsetLeft-mini.offsetLeft-mini.clientWidth*.45;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)page.firstChild.animate([{transform:'perspective(900px) rotateY(-24deg)',opacity:.4},{transform:'none',opacity:1}],{duration:320})
 }
 photos.forEach(([id,n,c],i)=>{let b=document.createElement('button');b.innerHTML='<img alt="'+n+' '+c+'" loading="lazy" src="projects/honors/'+id+'.webp">';b.onclick=()=>turn(i);mini.append(b)});
 left.onclick=()=>turn(pos-1);right.onclick=()=>turn(pos+1);
 let start=0;page.ontouchstart=e=>start=e.touches[0].clientX;page.ontouchend=e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>42)turn(pos-Math.sign(d))};
 el.closest('dialog').onkeydown=e=>{if(el.isConnected&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn(pos+(e.key==='ArrowRight'?1:-1))}};turn(0)
}
new MutationObserver(()=>{for(const el of document.querySelectorAll('.folioBook:not([data-bound])')){el.dataset.bound='1';bind(el)}}).observe(document.body,{subtree:true,childList:true})
})();
