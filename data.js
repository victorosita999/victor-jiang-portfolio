const resumeInfo=`
<div class="resume"><div class="eyebrow">WUHAN UNIVERSITY　 /　COMMUNICATION</div><h2>姜云曦　Victor</h2>
<p>武汉大学 · 新闻与传播学院 · 传播学本科在读<br>2024.09 — 至今　　GPA 3.77 / 4.0　　综测 10 / 42<br>1278114566@qq.com</p>
<p>主修计算传播学、传播数据分析、融合新闻报道、交互设计、数字媒介产品策划与运营、数字产品开发技术等课程。</p>
<h3>编辑与内容创作</h3>
<p><b>2026.07 — 08　南京《现代家庭报》传媒集团 · 《少年新闻报》</b><br>参与选题、撰稿与校对，累计见刊 6 篇。独立搭建新闻聚合检索网站，完成全球 AI 培训平台调研报告及课程搭建参考各 1 份。</p>
<p><b>2026.03 — 05　武汉大学「狐说」公众号编辑</b><br>独立撰写并排版哈贝马斯纪念文章，对接 2 篇稿件的全流程编辑，制作 11 条导读视频。运营期间新增粉丝 744 人，推文阅读总人次达 2.2 万。</p>
<h3>产品与项目</h3>
<p><b>2026.12　RED Bridge · 小红书 AI 沉浸式英语学习 PRD</b><br>课程作业。结合主题建模与评论近读，分析小红书和 B 站的 6,279 条记录，识别英文阅读与社交表达难点。与团队撰写 PRD，设计语境释义、评论试写等 7 项功能，完成高保真原型及 16 组交互验收。</p>
<p><b>2026.08　小小新闻官 · 项目负责人</b><br>针对少儿报纸编辑的选题需求，完成新闻聚合检索网站的前后端开发，打通采集、清洗、分类入库、关键词搜索及信源筛选流程。</p>
<p><b>2026.09 — 11　安心长伴 · 项目负责人</b><br>面向老年人的慢性病管理小程序。完成适老化交互原型，支持健康数据录入、档案记录和信息检索。外部健康与药物信息库仍在搭建。</p>
<p><b>2025.07 — 09　乡村电商暑期社会实践 · 队长</b><br>对接五里界、木兰山村等实践地，组织实地调研和团队分工，产出实践报告、推文和宣传视频。</p>
<p><b>2026.05　计算机视觉影像全景拼接方法</b><br>负责微课展示视频剪辑和路演视频拍摄，团队获中国大学生计算机设计大赛中南地区一等奖。</p>
<h3>校园与赛艇</h3><p>曾任新闻与传播学院 2024 级大类一班班长，负责师生沟通和班级活动。作为武大赛艇阳光队队员，在第九届全国大学生赛艇锦标赛获男子四人双桨 500 米冠军、1000 米亚军。第十届获男子双人双桨 500 米亚军、1000 米季军和男子单人 500 米季军。为「武大体育」撰写的 3 篇赛事推文累计阅读超 2,000 次。</p>
<h3>技能与荣誉</h3><p>英语四级 672、六级 631、雅思 7.5，普通话二级甲等。熟悉 Python、R、墨刀、秀米、可画、剪映、可灵、即梦，使用 Codex 等工具开发网站和小程序。</p>
<p>全国大学生英语竞赛省级特等奖、“外教社”杯跨文化能力大赛校级二等奖、武汉大学社会活动积极分子、阳光体育先进个人、新闻与传播学院社会实践先进个人。</p></div>`;
const videos=['数据何以成为生产要素','跨越数字鸿沟','从亚文化到数字新经济','赛事带动城市','换头像接好运','贴身的智能终端','免费底色与多元收费','AI 走进文旅','智能体登场','虚实交织的机器人'];
const external=(u,t)=>'<a class="pill black" target="_blank" rel="noopener noreferrer" href="projects/'+u+'">'+t+' ↗</a>';
const photo=(s,t)=>'<a href="projects/'+s+'.webp" target="_blank" rel="noopener"><img src="projects/'+s+'.webp" alt="'+t+'"><b>'+t+' ↗</b></a>';
const gallery=(rows)=>'<div class="gallery">'+rows.map(x=>photo(...x)).join('')+'</div>';
const redBridge={
 name:'RED Bridge', key:'小红书 PRD', kind:'产品需求文档 PRD', year:'2026.12', bg:'#f4d9d3', action:'查看项目介绍',
 title:'小红书 AI 沉浸式英语学习',
 text:'朋友在评论区回了一句 “Bet!”，是在打赌，还是在说“没问题”？我们为小红书设计了一套英语学习功能，让读者在原帖里读懂语气、试写回复，再把想用的表达带走。',
 more:`<article class="bridgeCase"><div class="eyebrow">RED BRIDGE　 /　课程团队项目　 2026.12</div>
 <h2>小红书 AI 沉浸式英语学习</h2>
 <p>原型里有这样一段对话。朋友约你六点在木门旁见，你回了句 “Bet, see you there!” 这里的 Bet 表示爽快地答应，整句可以译成“行，到时见！”只查单词，很容易错过这层语气。</p>
 <div class="caseActions"><a class="pill black" href="projects/bridge/index.html" target="_blank" rel="noopener">阅读完整 PRD ↗</a><a download="RED_Bridge_小红书AI沉浸式英语学习_终稿.docx" href="projects/bridge/RED-Bridge.docx">下载 Word 原稿 ↓</a></div>
 <h3>先解决找不到合适材料的问题</h3>
 <p>我们分析了小红书和 B 站的 6,279 条记录，并细读了 20 条典型评论。在抽取的 710 篇小红书笔记中，按严格标准只能确认 5 篇含纯英文文本，其中 2 篇达到我们设定的质量门槛。因此，我们建议先按语种、质量和难度筛选内容，再根据兴趣推荐。</p>
 <p>在方案里，用户主动进入 English 频道，挑选自己感兴趣的笔记。阅读时，点选不懂的词句就能查看解释，收起词卡后仍停留在刚才读到的位置。</p>
 <h3>从读懂一句话，到自己写一句</h3>
 <div class="caseShots">`+[[24,'阅读英文原帖'],[27,'结合上下文理解 Bet'],[31,'逐条选择修改建议']].map(([i,t])=>photo('bridge/fig'+i,t)).join('')+`</div>
 <p>想回复时，用户可以先写自己的英文草稿，再逐条查看 AI 的修改理由，决定采纳或保留原句。私下练习和公开评论分开保存，发布前必须由本人确认。收藏表达时，语言库还会记下它出自哪条笔记。</p>
 <h3>原型做到了哪一步</h3>
 <p>根据用户希望关掉字幕练听力的反馈，我们在第二版加入了原声学习，支持无字幕伴听、单句重播和片段循环。团队完成了七项功能设计、离线高保真原型和 16 组交互验收。下一步计划用独立阅读、表达和延迟回忆任务验证学习效果。</p>
 <div class="caseActions"><a href="projects/bridge/index.html#ch10" target="_blank" rel="noopener">详细功能设计 ↗</a><a href="projects/bridge/index.html#ch13" target="_blank" rel="noopener">50 张原型图 ↗</a><a href="https://red-bridge-english-edit.netlify.app/" target="_blank" rel="noopener">体验在线原型 ↗</a></div></article>`
};
const projects=[
{t:2,name:'小小新闻官',key:'自动选题',kind:'网站开发',year:'2026.08',bg:'#b6d8b8',cover:'news1',type:'screen',text:'在《少年新闻报》实习时，找一个适合小读者的选题，往往要打开十几个网站。我把分散的新闻栏目、热搜和搜索入口放到了同一张工作台上。',more:`<h3>从信源到候选选题</h3><p>我独立设计并开发了前后端。采集时按栏目区分信源，清洗数据后分类入库。编辑可以在实时选题里按类别缩小范围，再用关键词检索补充线索。遇到暂时用不上的新闻，也能先存进收藏。</p><h3>页面实录</h3>`+['实时选题','热搜选题','信源导航'].map((n,i)=>'<a target="_blank" href="projects/news'+[1,2,4][i]+'.webp"><img class="shot" alt="'+n+'" src="projects/news'+[1,2,4][i]+'.webp"></a>').join('')},
{...redBridge,t:1},
{t:3,name:'登船雪龙',key:'科考船视频',kind:'交互视频',year:'南极科考',bg:'#c7e1ee',cover:'snow/assets/cover.jpg',text:'跟着雪龙号抵达南极卸货现场。你可以在第一视角的航程中暂停、观察，跟着画面中的交互提示认识船上的设备和作业流程。',more:`<p>《登船雪龙：我在南极卸货现场》有两种看法。进入互动版参与探索，或直接观看下面的连续影像。</p>`+external('snow/index.html','进入交互短视频')+`<video aria-label="雪龙号视频" playsinline controls preload="none" poster="projects/snow/assets/cover.jpg" src="projects/snow/assets/video.mp4"></video>`},
{t:5,name:'G20 新闻核稿台',key:'国际新闻',kind:'产品策划',year:'Media Buddy',bg:'#cfddec',text:'同一个经济指标，英文原文、中文稿件和配图里的单位一致吗？我把国际报道里容易出错的细节，放在编辑核稿的操作流程中。',more:`<h3>围绕重大议题的核稿流程</h3><p>这是 Media Buddy for G20 平台策划中的核稿场景。面对多语种来源，先定位稿件中的具体主张，再对照材料核实数字、时间、机构名称和术语，最后由编辑决定保留或退回。</p><h3>项目视觉</h3>`+gallery([['g20','蓝色方案'],['g20b','暖色方案']])},
{t:4,name:'安心长伴',key:'慢病护理',kind:'微信小程序',year:'2026.09 — 11',bg:'#cfe5d6',cover:'care04',type:'double',text:'为老年人设计的慢性病管理小程序。把记录血糖、回看趋势和设置提醒变成每天都容易找到的操作。',more:`<h3>从今天的记录开始</h3><p>作为项目负责人，我完成了适老化交互设计和可操作的原型，打通本地与云端的存储和查询。外部健康信息库和药物可靠性查询库仍在建设中。体验原型时请使用示例数据。</p>`+external('care/index.html','体验离线原型')+gallery([['care03','今日记录'],['care04','血糖录入'],['care06','血糖趋势'],['care07','血压趋势'],['care09','提醒列表']])},
{t:6,name:'知音·江城长歌',key:'知音文旅',kind:'数字文旅',year:'交互网站',bg:'#ead6b5',cover:'zhiyin',text:'以高山流水的知音故事为起点，沿着武汉的山水与街巷，听一听这座城市。实景影像、声音与地方文化在同一段旅程中交汇。',more:`<h3>循声游江城</h3><p>从琴声进入地图，循着路线探索龟山、晴川阁与江滩。建议打开声音，留意场景里的城市实录。</p>`+external('zhiyin.html','打开数字文旅网站')+`<img class="shot" src="projects/zhiyin.webp" alt="知音江城长歌封面">`},
{t:7,name:'「狐说」导读视频',key:'导读视频',kind:'视频剪辑',year:'2026.03 — 05',bg:'#d4e8b8',cover:'read30',text:'为武汉大学「狐说」公众号制作 11 条稿件导读视频。这里选出 10 条，从数字鸿沟到社交头像，用短视频把读者带到长文章的第一个问题。',more:`<label for="videoPick">选择一期导读</label><select id="videoPick">`+videos.map((v,i)=>'<option value="'+i+'">'+('0'+(i+1)).slice(-2)+'　'+v+'</option>').join('')+`</select><video aria-label="狐说视频" poster="projects/read30.webp" playsinline controls preload="metadata" src="projects/read30.mp4"></video>`},
{t:8,name:'微信推文合集',key:'推文合集',kind:'图文编辑',year:'2026',bg:'#faebc7',cover:'post6',text:'一边写传播学里的公共议题，一边做校园生活里的实用信息。不同的读者和阅读场景，让我重新安排文章开头、信息顺序与视觉节奏。',more:`<h3>武汉大学「狐说」</h3><p>独立撰写并排版《纪念哈贝马斯：在数智传播的当下，再读〈公共领域的新结构转型〉》，获得 453 次阅读、38 次点赞。</p>`+external('article.html','阅读文章')+`<h3>美团 × 武汉大学</h3><p>独立完成四篇校园推文的内容和排版，点击封面可阅读完整图文。</p><div class="gallery">`+['外联请客','武大新生福利','武大福利','转发抽奖'].map((v,i)=>'<a target="_blank" href="projects/post'+(5+i)+'.pdf"><img src="projects/post'+(5+i)+'.webp" alt="'+v+'"><b>'+v+' ↗</b></a>').join('')+'</div>'},
{t:9,name:'荣誉与奖项',key:'荣誉展示',kind:'个人荣誉',year:'在校期间',bg:'#ffe6ab',text:'从计算机设计大赛的微课制作，到英语竞赛、社会实践和体育活动，这些奖项记录了我在课堂之外投入时间的地方。',more:`<div class="honors"><h3>学科与创意</h3><p>中国大学生计算机设计大赛 · <b>中南地区一等奖</b><br>负责《计算机视觉影像全景拼接方法》微课展示视频剪辑与路演视频拍摄。<br>“创意星球”学院奖 · 入围奖（前 10%）</p><h3>英语与跨文化交流</h3><p>全国大学生英语竞赛 · <b>省级特等奖</b><br>“外教社”杯跨文化能力大赛 · 校级二等奖<br>“外研社·国才杯”全国大学生外语能力大赛 · 校级三等奖</p><h3>校园与社会实践</h3><p>武汉大学社会活动积极分子（2024—2025）<br>武汉大学阳光体育先进个人（2024—2025、2025—2026）<br>武汉大学新闻与传播学院社会实践先进个人（2025—2026）</p></div>`}
];

projects.push({t:15,year:'微课赛道',cover:'panorama.jpg',bg:'#cce5df',key:'全景微课',name:'计算机视觉影像全景拼接方法',kind:'中国大学生计算机设计大赛 · 微课',text:'几张视角不同的照片，怎样合成一幅连续的全景图？这部微课从影像拼接讲起。我负责微课展示视频剪辑与路演视频拍摄，作品获中南地区一等奖。',more:'<video controls playsinline preload="metadata" poster="projects/panorama.jpg" src="projects/panorama.mp4"></video>'});

// Use the original work samples before four.js groups the study into collections.
const experiences=(()=>{
 const sample=id=>projects.find(p=>p.t===id);
 const papers=['C 形圆环，居然是条龙','45 亿岁的月球，有了“成长手册”','蓬莱仙境，真的存在吗？','中国数学家，摘下“数学皇冠”','《八仙！》刷屏，凭什么','一条明太鱼，火遍“东北超”'];
 return [
  {key:redBridge.key,name:redBridge.name,title:redBridge.title,role:redBridge.kind,date:redBridge.year,
   bg:'radial-gradient(ellipse at 45% 10%,#ffede3,#f0c3b9 90%)',layout:'bridgePhone',images:['bridge/fig21.webp','bridge/fig24.webp','bridge/fig27.webp'],
   text:'刷到一条英文评论，读懂了却不知道怎么回。我们分析了小红书和 B 站的 6,279 条记录，把语境释义、评论试写等 7 项功能写进产品需求文档，并用高保真原型完成了 16 组交互验收。',
   link:['阅读完整 PRD','bridge/index.html'],project:redBridge},
  {key:'核界·见微',name:'核界·见微',title:'新闻审稿台',role:'多语种新闻核查',date:'2026.12',
   bg:'linear-gradient(132deg,#d5e2eb,#a2bbd2)',layout:'pressPrint',images:['jianwei/poster.jpg','jianwei/rollup.jpg'],
   text:'原文说“承诺提供”的资金，能写成“已拨付”吗？核界·见微把稿件拆成单句，让编辑对照英文原文，核实年份、金额和承诺状态，再决定怎样改稿。',
   link:['体验逐句核稿','jianwei/index.html'],
   body:external('jianwei/index.html','打开审稿台')+
    '<h3>一条气候融资新闻，四次核对</h3><p>在 COP29 样稿里，试着点选“已拨付”那一句。右侧会显示英文证据、发布机构和原文位置，并建议改成“承诺提供”。另三句分别展示了年份不一致、数值与单位相符，以及缺少直接出处的情况。</p>'+
    '<h3>查证一条数据的来历</h3><p>打开见微云库，按发布方或专题筛选文档，再按地区和年份核对统计指标。离线演示使用 4 条核稿结果、90 条文档题录和 8 组统计指标，供体验编辑复核流程。</p>'+
    '<h3>核界 G20 项目视觉</h3><div class="pressGallery">'+[['poster','展示海报'],['rollup','易拉宝']].map(([id,label])=>'<a href="projects/jianwei/'+id+'.jpg" target="_blank" rel="noopener"><img alt="'+label+'" src="projects/jianwei/'+id+'.jpg"><b>'+label+' ↗</b></a>').join('')+'</div>'},
  {key:'登船雪龙',name:'登船雪龙',title:'我在南极卸货现场',role:'交互短视频',date:'南极科考',
   bg:'#c7e1ee',layout:'movie',images:['snow/assets/cover.jpg'],
   text:'一船物资到了南极，怎么从船舱运到岸上？我把卸货流程做成一段第一视角的互动航程。跟着镜头登上雪龙号，停下来观察甲板上的设备，再继续看它们怎样配合完成卸货。',
   link:['登船体验','snow/index.html'],body:sample(3).more},
  {key:'安心长伴',name:'安心长伴',title:'老年人慢性病护理小程序',role:'项目负责人',date:'2026.09 — 11',
   bg:'radial-gradient(ellipse at top,#eef6db,#b7d9c8)',layout:'bridgePhone',images:['care04.webp','care03.webp','care07.webp'],
   text:'今天的药吃过了吗？上周的血压还记得吗？我把日常提醒、数据录入和趋势查询放在老人打开小程序就能找到的地方，让每次记录都方便回看。',
   link:['体验交互原型','care/index.html'],body:sample(4).more},
  {key:'少年新闻报',name:'《少年新闻报》',title:'少儿新闻采编与选题工具开发',role:'内容实习',date:'2026.07 — 08',
   bg:'#cbdce8',layout:'screen',images:['news1.webp'],
   text:'从月球地质图到红山文化，我为小读者写了 6 篇见报稿件。为了更快找到合适的选题，我还独立开发了「小小新闻官」，把不同媒体的栏目、热搜和检索放进同一页。',
   link:['体验选题工具','edition/news.html'],body:'<h3>六篇见报稿件</h3><div class="paperLinks">'+papers.map((t,i)=>'<a target="_blank" rel="noopener" href="projects/edition/paper'+(i+9)+'.html">'+t+'</a>').join('')+'</div>'+external('edition/news.html','打开小小新闻官')+sample(2).more+'<h3>实习期间的 AI 课程调研</h3><p>我还调研了全球 AI 培训平台，整理了课程设置和培训形式，写成一份课程搭建建议。</p>'+external('edition/ai0.html','调研报告')+external('edition/ai1.html','课程搭建参考')},
  {key:'全景拼接微课',name:'全景拼接微课',title:'计算机视觉影像全景拼接方法',role:'视频拍摄与剪辑',date:'2026.05',
   bg:'#cce5ee',layout:'movie',images:['panorama.jpg'],
   text:'几张视角不同的照片，怎样拼成一张连续的全景图？我负责微课展示视频的剪辑和路演视频的拍摄。团队凭这部作品获得中国大学生计算机设计大赛中南地区一等奖。',
   link:['观看微课','panorama.mp4'],body:sample(15).more+external('honors/1.webp','查看获奖证书')},
  {key:'武大狐说',name:'武大「狐说」',title:'公众号编辑与导读视频制作',role:'公众号编辑',date:'2026.03 — 05',
   bg:'linear-gradient(145deg,#d4e6df,#90acce)',layout:'reel',images:['read34.webp','read30.webp','read31.webp'],
   text:'读者会因为什么点开一篇长文？我为「狐说」制作了 11 条导读视频，跟进 2 篇稿件的编辑流程，还独立撰写、排版了一篇纪念哈贝马斯的文章。',
   link:['阅读原创推文','article.html'],body:'<h3>从一条导读进入长文</h3><p>这里选了 10 期导读，话题从数字鸿沟到社交头像。运营期间，账号新增粉丝 744 人，推文阅读总人次达 2.2 万。</p>'+sample(7).more+external('article.html','阅读哈贝马斯纪念文章')}
 ];
})();
