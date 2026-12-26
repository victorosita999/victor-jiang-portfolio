const iso18={"ABW":"AW","AFG":"AF","AGO":"AO","AIA":"AI","ALA":"AX","ALB":"AL","AND":"AD","ARE":"AE","ARG":"AR","ARM":"AM","ASM":"AS","ATG":"AG","AUS":"AU","AUT":"AT","AZE":"AZ","BDI":"BI","BEL":"BE","BEN":"BJ","BES":"BQ","BFA":"BF","BGD":"BD","BGR":"BG","BHR":"BH","BHS":"BS","BIH":"BA","BLM":"BL","BLR":"BY","BLZ":"BZ","BMU":"BM","BOL":"BO","BRA":"BR","BRB":"BB","BRN":"BN","BTN":"BT","BWA":"BW","CAF":"CF","CAN":"CA","CCK":"CC","CHE":"CH","CHL":"CL","CHN":"CN","CIV":"CI","CMR":"CM","COD":"CD","COG":"CG","COK":"CK","COL":"CO","COM":"KM","CPV":"CV","CRI":"CR","CUB":"CU","CUW":"CW","CXR":"CX","CYM":"KY","CYP":"CY","CZE":"CZ","DEU":"DE","DJI":"DJ","DMA":"DM","DNK":"DK","DOM":"DO","DZA":"DZ","ECU":"EC","EGY":"EG","ERI":"ER","ESP":"ES","EST":"EE","ETH":"ET","FIN":"FI","FJI":"FJ","FLK":"FK","FRA":"FR","FRO":"FO","FSM":"FM","GAB":"GA","GBR":"GB","GEO":"GE","GGY":"GG","GHA":"GH","GIB":"GI","GIN":"GN","GLP":"GP","GMB":"GM","GNB":"GW","GNQ":"GQ","GRC":"GR","GRD":"GD","GRL":"GL","GTM":"GT","GUF":"GF","GUM":"GU","GUY":"GY","HKG":"HK","HND":"HN","HRV":"HR","HTI":"HT","HUN":"HU","IDN":"ID","IMN":"IM","IND":"IN","IOT":"IO","IRL":"IE","IRN":"IR","IRQ":"IQ","ISL":"IS","ISR":"IL","ITA":"IT","JAM":"JM","JEY":"JE","JOR":"JO","JPN":"JP","KAZ":"KZ","KEN":"KE","KGZ":"KG","KHM":"KH","KIR":"KI","KNA":"KN","KOR":"KR","KWT":"KW","LAO":"LA","LBN":"LB","LBR":"LR","LBY":"LY","LCA":"LC","LIE":"LI","LKA":"LK","LSO":"LS","LTU":"LT","LUX":"LU","LVA":"LV","MAC":"MO","MAF":"MF","MAR":"MA","MCO":"MC","MDA":"MD","MDG":"MG","MDV":"MV","MEX":"MX","MHL":"MH","MKD":"MK","MLI":"ML","MLT":"MT","MMR":"MM","MNE":"ME","MNG":"MN","MNP":"MP","MOZ":"MZ","MRT":"MR","MSR":"MS","MTQ":"MQ","MUS":"MU","MWI":"MW","MYS":"MY","MYT":"YT","NAM":"NA","NCL":"NC","NER":"NE","NFK":"NF","NGA":"NG","NIC":"NI","NIU":"NU","NLD":"NL","NOR":"NO","NPL":"NP","NRU":"NR","NZL":"NZ","OMN":"OM","PAK":"PK","PAN":"PA","PCN":"PN","PER":"PE","PHL":"PH","PLW":"PW","PNG":"PG","POL":"PL","PRI":"PR","PRK":"KP","PRT":"PT","PRY":"PY","PSE":"PS","PYF":"PF","QAT":"QA","REU":"RE","ROU":"RO","RUS":"RU","RWA":"RW","SAU":"SA","SDN":"SD","SEN":"SN","SGP":"SG","SHN":"SH","SJM":"SJ","SLB":"SB","SLE":"SL","SLV":"SV","SMR":"SM","SOM":"SO","SPM":"PM","SRB":"RS","SSD":"SS","STP":"ST","SUR":"SR","SVK":"SK","SVN":"SI","SWE":"SE","SWZ":"SZ","SXM":"SX","SYC":"SC","SYR":"SY","TCA":"TC","TCD":"TD","TGO":"TG","THA":"TH","TJK":"TJ","TKL":"TK","TKM":"TM","TLS":"TL","TON":"TO","TTO":"TT","TUN":"TN","TUR":"TR","TUV":"TV","TWN":"TW","TZA":"TZ","UGA":"UG","UKR":"UA","UMI":"UM","URY":"UY","USA":"US","UZB":"UZ","VAT":"VA","VCT":"VC","VEN":"VE","VGB":"VG","VIR":"VI","VNM":"VN","VUT":"VU","WLF":"WF","WSM":"WS","XKK":"XK","YEM":"YE","ZAF":"ZA","ZMB":"ZM","ZWE":"ZW"}
const area18=x=>{if(!x)return ''
const m={AFE:'非洲东部和南部',AFW:'非洲西部和中部',WLD:'全球',EUU:'欧盟',EMU:'欧元区',EAS:'东亚和太平洋地区',SAS:'南亚',SSA:'撒哈拉以南非洲',NAC:'北美',LAC:'拉丁美洲和加勒比地区（不含高收入经济体）',HIC:'高收入经济体',LIC:'低收入经济体',MIC:'中等收入经济体',UMC:'中高收入经济体',LMC:'中低收入经济体',EU27_2020:'欧盟27国',EA20:'欧元区20国',UK:'英国',EL:'希腊',WORLD:'全球'}
if(m[x])return m[x]
let k=iso18[x]||x
if(/^([A-Z]{2}|[0-9]{3})$/.test(k)){try{return new Intl.DisplayNames(['zh'],{type:'region'}).of(k)||x}catch{}}
return /^[A-Z]{3}$/.test(x)?'地区代码 '+x:x}
const metric18=x=>x.definition.replace(/^(USA|CHN|BRA|IND|ZAF|GBR) /,(_,k)=>area18(k)+' · ').replace(' 使用 M49 地区码','').replace('双性别合计 YGE15','男女合计 15岁及以上').replace(/双性别合计 Y([0-9-]+)/,'男女合计 $1岁').replace('SEX_MLE','男性').replace('SEX_FMLE','女性').replace('SEX_BTSX','男女合计')
const $=id=>document.getElementById(id)
const msg=text=>$('msg').textContent=text
async function request(input){
 const [name,qs]=input.split('?'),q=Object.fromEntries(new URLSearchParams(qs)),docs=sample.documents;
 if(name==='catalog')return {complete:true,by:Object.fromEntries(sample.categories.map(c=>[c.code,docs.filter(x=>x.category===c.code).length])),total:docs.length,sources:new Set(docs.map(x=>x.publisher)).size,series:sample.indicators.length,time:'2026-12-15'};
 if(name==='regions')return [...new Set(docs.map(x=>x.publisher+'|'+x.category))].map((u,i)=>{const [p,c]=u.split('|');return [i,p,c,docs.filter(x=>x.publisher===p&&x.category===c).length]});
 if(name==='internal20')return {};
 if(name==='body19'&&q.ids)return {ids:Object.keys(sample.body).map(Number)};
 if(name==='body19'&&q.doc)return sample.body[q.doc];
 let list=name==='body19'?docs.filter(x=>sample.body[x.document_id]):(sample[name]||[]);
 const has=(a,b)=>String(a).toLowerCase().includes(String(b).trim().toLowerCase());
 for(const k of ['publisher','topic_id','category','indicator_id','country_code','year','id'])if(q[k])list=list.filter(x=>k==='publisher'?has(x[k],q[k]):String(x[k]).toLowerCase()===q[k].toLowerCase());
 if(q.q)list=list.filter(x=>has([x.title,x.code,x.definition].join(' '),q.q));
 const begin=q.after?list.findIndex(x=>String(x.id)===q.after)+1:Number(q.offset||0),end=begin+Number(q.limit||20);
 return {items:list.slice(begin,end).map(x=>({...x,ready:!!sample.body[x.document_id]})),hasMore:end<list.length}
}
const line=(el,tag,...parts)=>{
 const n=document.createElement(tag)
 n.textContent=parts.filter(v=>v!=null&&v!=='').join(' · ')
 el.append(n)
 return n
}
const action=(el,label,fn)=>line(el,'button',label).onclick=fn
const values=id=>Object.fromEntries(new FormData($(id)))
let type='documents',params={},offset=0,historyIds=[],seq=0,last
const label={documents:'文档',sources:'信源目录',events:'关联事件',indicators:'指标目录',observations:'统计数据',evidence:'证据位置'}
function render(el,x){
 if(type==='documents'){
  card21(el,x)
 }else if(type==='indicators'){
  line(el,'h3',metric18(x))
  line(el,'p',x.publisher,x.unit&&'单位 '+x.unit,x.n&&x.n.toLocaleString()+' 条数据')
  if(!x.unit){line(el,'p','该系列包含多种单位，请按原表核对');return}
  action(el,'分地区和年份查看',()=>{$('stats').reset();$('stats').elements.indicator_id.value=x.id;start('observations',values('stats'),metric18(x))})
  const d=line(el,'details');line(d,'summary','查看指标代码');line(d,'p',x.code,'编号 '+x.id)
 }else if(type==='observations'){
  const raw=String(x.value)
  const pretty=typeof x.value==='number'?x.value.toLocaleString('zh-CN',{maximumFractionDigits:6}):raw
  const val=x.value==null?'原表缺失':(Number(pretty.replaceAll(',',''))!==Number(raw)&&typeof x.value==='number'?(Number(pretty)===0?raw:'约 '+pretty):pretty)+(x.unit?' '+x.unit:'')
  line(el,'h3',metric18(x),val)
  let geo=area18(x.region_name||x.country_code)
  if(geo&&/^[A-Z]{2}$/.test(geo))geo=new Intl.DisplayNames(['zh'],{type:'region'}).of(geo)||geo
  line(el,'p',x.publisher,geo,x.period||x.year,x.status&&x.status!=='未标注'?x.status:'',!x.unit?'单位请回原表核对':'')
  let det=line(el,'details');line(det,'summary','查看出处与编号')
  line(det,'p',x.value!=null?'原始值 '+raw:'',x.country_code,x.code,'记录编号 '+x.id,x.version&&'版本 '+String(x.version).slice(0,12))
  if(/^https?:\/\//.test(x.origin))Object.assign(line(det,'a','原始数据 ↗'),{href:x.origin,target:'_blank',rel:'noopener noreferrer'})
 }else if(type==='sources'){
  line(el,'h3',x.name,x.country_code)
  action(el,'查看文档',()=>start('documents',{source_id:x.id},x.name))
 }else if(type==='events')line(el,'h3',x.event_name,x.event_type,x.start_date,x.end_date)

}
let chosen20=null;let title=''
async function load(){
 const id=++seq
 $('rows').replaceChildren();$('pages').hidden=true;msg('正在读取…')
 $('docs').hidden=type!=='documents';$('stats').hidden=!['indicators','observations'].includes(type)
 $('stats').elements.indicator_id.hidden=type==='observations';$('stats').elements.indicator_id.required=type==='observations';$('find18').hidden=type!=='indicators';$('stats').hidden=type!=='observations';$('scope').textContent=[label[type],title].filter(Boolean).join(' / ')
 for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',b.dataset.tab===type||(type==='observations'&&b.dataset.tab==='indicators'))
 $('manager').hidden=type!=='manage';if(type==='manage'){$('scope').textContent='';msg('');draw();refresh().catch(e=>msg(e.message));return}
 try{
 if(type==='evidence'){if(chosen20)card21(line($('rows'),'article'),chosen20);msg('');return}
 if(type==='sources'){
  const all=await request('regions');if(id!==seq)return
  for(const [prefix,name] of [['CN','中国权威信源'],['IN','国际官方信源'],['GM','全球媒体信源']]){
   line($('rows'),'h2',name)
   for(const cat of categories.filter(c=>c.code.startsWith(prefix))){
    const box=line($('rows'),'details'),rows=all.filter(x=>x[2]===cat.code)
    line(box,'summary',cat.name,rows.length+' 家')
    for(const x of rows){
     const r=line(box,'div')
     action(r,x[1]+'　'+x[3].toLocaleString()+' 份',()=>enter({publisher:x[1],category:cat.code},x[1]))
    }
   }
  }
  msg('');return
 }
 const cursor=type==='observations'
 const query=new URLSearchParams({...params,limit:20,offset:cursor?0:offset})
 if(cursor&&historyIds.length)query.set('after',historyIds.at(-1))
 for(const k of [...query.keys()])if(!query.get(k))query.delete(k)
 const data=await list19(query)
 if(seq!==id)return
 for(const x of data.items)render(line($('rows'),'article'),x)
 last=data.items.at(-1)?.id
 $('pages').hidden=false;$('prev').disabled=!offset;$('next').disabled=!data.hasMore||(!cursor&&offset>=1000000)
 $('page').textContent='第 '+(1+offset/20)+' 页'
 if(data.total!=null)$('scope').textContent=(params.body19==='1'?'可选正文':params.body19)+' · '+data.total+' 份'
 else if(type==='documents'&&counts&&params.category&&!params.q&&!params.publisher&&!params.topic_id&&!params.source_id)$('scope').textContent+=' · '+(counts.complete?'':'至少 ')+(counts.by[params.category]||0)+' 份'
 msg(data.items.length?'本页 '+data.items.length+' 条':'没有符合条件的记录')
 }catch(e){if(id===seq)msg(e.message)}
}
function start(t,p={},head=''){type=t;params=p;title=head;offset=0;historyIds=[];load()}
$('next').onclick=()=>{if(type==='observations')historyIds.push(last);offset+=20;load()}
$('prev').onclick=()=>{historyIds.pop();offset-=20;load()}
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>start(b.dataset.tab,b.dataset.tab==='documents'?values('docs'):{})
$('docs').onsubmit=e=>{e.preventDefault();start('documents',values('docs'))}
$('stats').onsubmit=async e=>{e.preventDefault();const p=values('stats');try{const x=(await request('indicators?id='+encodeURIComponent(p.indicator_id))).items[0];if(!x)return msg('没有该指标');start('observations',p,x.definition)}catch(err){msg(err.message)}}
const storageKey='victor-offline-shelves'
let categories=[], shelves=[], counts=null, busy=false

try{shelves=JSON.parse(localStorage.getItem(storageKey)||'[]');if(!Array.isArray(shelves))shelves=[]}catch{}
function persist(next){
 try{localStorage.setItem(storageKey,JSON.stringify(next));shelves=next;return true}
 catch{alert('浏览器未允许保存，请检查站点存储设置');return false}
}
function enter(filters,name=''){
 $('docs').reset()
 for(const [k,v] of Object.entries(filters))if(['category','publisher','q','topic_id','body19'].includes(k))$('docs').elements[k].value=v
 start('documents',values('docs'),name)
}
function saveShelf(filters,existing){
 const c=categories.find(x=>x.code===filters.category)
 if(!c)return alert('请先选定稿件分类')
 const name=prompt('子库名称',existing?.name||[c.name,filters.publisher,filters.q].filter(Boolean).join(' · '))?.trim()
 if(!name)return
 if(shelves.some(x=>x!==existing&&x.name===name))return alert('已有同名子库，请换个名称')
 const entry={name,filters}
 if(persist(existing?shelves.map(x=>x===existing?entry:x):[...shelves,entry]))start('manage')
}
function draw(){
 const convert=n=>n.toLocaleString('zh-CN')
 $('sum').textContent=counts?(counts.complete?'':'至少 ')+convert(counts.total):'—'
 $('asof').textContent=counts?(counts.complete?'按文档编号去重':'仅统计已取得的分页')+' · '+counts.time:'统计范围为云端可见文档'
 $('groups').replaceChildren()
 for(const [prefix,name] of [['CN','中国权威信源'],['IN','国际官方信源'],['GM','全球媒体信源']]){
  const group=line($('groups'),'section')
  const sub=categories.filter(x=>x.code.startsWith(prefix))
  line(group,'h3',name,counts?convert(sub.reduce((s,x)=>s+(counts.by[x.code]||0),0))+' 份':'')
  for(const x of sub){
   const row=line(group,'div')
   action(row,x.name,()=>enter({category:x.code}))
   line(row,'b',counts?convert(counts.by[x.code]||0):'—')
   action(row,'保存筛选',()=>saveShelf({category:x.code}))
  }
 }
 const box=$('saved');box.replaceChildren()
 if(!shelves.length)line(box,'p','点击分类旁的「保存筛选」，或在文档搜索中按分类、专题、标题和发布方筛选后保存为子库。')
 for(const item of shelves){
  const row=line(box,'article'),f=item.filters
  line(row,'h3',item.name)
  line(row,'p',categories.find(x=>x.code===f.category)?.name,
   f.topic_id&&[...$('docs').elements.topic_id.options].find(x=>x.value===f.topic_id)?.text,f.q,f.publisher)
  action(row,'打开子库',()=>enter(f,item.name))
  action(row,'改名',()=>saveShelf(f,item))
  action(row,'移除',()=>{if(confirm('只移除本机子库规则，云端稿件不变。')&&persist(shelves.filter(x=>x!==item)))draw()})
 }
}
async function refresh(){
 counts=await request('catalog')
 counts.time=new Date(counts.time).toLocaleString('zh-CN')
 draw()
 $('progress').textContent='离线样本 · '+counts.sources+' 家机构和媒体 · '+counts.series+' 项可查询指标'
}
$('create').onclick=()=>saveShelf(values('docs'))
$('allDocs').onclick=()=>enter({})

async function init(){
 for(const [resource,k,key] of [['categories','category','code'],['topics','topic_id','topic_id']]){
 const list=await request(resource+'?limit=100')
 if(resource==='categories')categories=list.items;const select=$('docs').elements[k];select.length=1
 for(const x of list.items)select.add(new Option(x.name,x[key]))
 }
 
 $('panel').hidden=false;start('manage')
}
$('find18').onsubmit=e=>{e.preventDefault();start('indicators',values('find18'))}
const style21=line(document.head,'style')
style21.textContent='.read21{padding:20px 0;border-top:1px solid #dce6df}.read21 blockquote{font:18px/1.85 Georgia,"Songti SC",serif;white-space:pre-wrap;user-select:text;margin:12px 0 18px;color:#183434;max-width:82ch}.read21 blockquote::selection{background:#b9ead8}.read21 button,.read21 a{font-size:14px}.read21 button:first-child{background:#16534c;color:white}.read21 a{display:inline-block;padding:8px}.read21 summary{color:#526d67;font-size:14px}.read21 aside{background:#f2f7f5;padding:14px;margin:12px 0}.read21 aside p{user-select:text;color:#25433c}.read21 small{color:#34705f}.read21 details{overflow-wrap:anywhere}'
function original21(el,x){
 try{const u=new URL(x.canonical_url);if(['http:','https:'].includes(u.protocol)&&!u.username&&!u.password)Object.assign(line(el,'a','打开原报道'),{href:u.href,target:'_blank',rel:'noopener noreferrer'})}catch{}
}
function card21(el,x){
 line(el,'h3',[x.publisher,x.title].filter(Boolean).join('｜'))
 if(x.ready)show19(el,x)
 else{
  line(el,'p',x.published_at?.slice(0,10),x.reason||'暂未收录可展示的正文，请查看原报道。')
  original21(el,x)
 }
 
}
let pending21=0
const queue21=[]
function schedule21(fn){
 return new Promise((resolve,reject)=>{
  function go(){pending21++;fn().then(resolve,reject).finally(()=>{pending21--;queue21.shift()?.()})}
  if(pending21<4)go();else queue21.push(go)
 })
}
function show19(el,x){
 const wrap=line(el,'section'),box=line(wrap,'div'),nav=line(wrap,'div')
 const cache=new Map(),id=x.document_id
 let index=0,version,turn=0
 async function batch(n){
  const page=Math.floor(n/10)*10
  if(!cache.has(page))cache.set(page,schedule21(async()=>{
   if(!wrap.isConnected)throw Error()
   const d=await request((x.internal?'internal20':'body19')+'?doc='+id+'&offset='+page)
   if(!d.rows?.length||!d.ver||version&&d.ver!==version||d.link!==x.canonical_url)throw Error()
   version=d.ver
   return d
  }).catch(e=>{cache.delete(page);throw e}))
  return cache.get(page)
 }
 const locate=(r,d)=>{
  const path=r.locator||'',page=path.match(/PDF\s*第\s*(\d+)\s*页/i)?.[1]||(/\.pdf(?:$|[?#])/i.test(d.origin||x.canonical_url)?path.match(/页\s*(\d+)/)?.[1]:null)
  const n=path.match(/原文第\s*(\d+)\s*段|段\s*(\d+)\s*$/)?.slice(1).find(Boolean)
  if(x.internal==='官方摘要')return '官方摘要 · 片段 '+r.n
  if(page)return 'PDF 第 '+page+' 页'+(n?' · 第 '+n+' 段':'')
  return n||/\/\/p\[|nth-of-type/.test(path)?'正文第 '+(n||r.n)+' 段':'原文片段 '+r.n
 }
 async function draw(n){
  const ticket=++turn
  nav.replaceChildren();box.replaceChildren();line(box,'p','正在读取原文…')
  try{
   const d=await batch(n),r=d.rows[n%10]
   if(ticket!==turn||!wrap.isConnected)return
   if(!r?.body)throw Error()
   index=n;box.replaceChildren();box.className='read21'
   const pos=locate(r,d),date=x.published_at?.slice(0,10)
   line(box,'p',date,pos,x.internal,x.internal?'仅本机核对，引用前请核实':'')
   const t=line(box,'blockquote',r.body),buttons=line(box,'div'),notice=line(box,'small')
   notice.setAttribute('role','status')
   const context=line(box,'aside');context.hidden=true
   const meta=line(box,'details');line(meta,'summary','详细溯源信息')
   line(meta,'p','文档编号 '+id,'版本 '+d.ver)
   line(meta,'p','原始位置',r.locator)
   line(meta,'p',d.origin,d.license)
   meta.ontoggle=async()=>{
    if(!meta.open||meta.dataset.loaded)return
    meta.dataset.loaded='1'
    const status=line(meta,'p','正在核对证据编号…')
    try{
     const path=r.locator||'',num=path.match(/证据\s*(\d+)/)?.[1]
     if(num){status.textContent='证据编号 '+num;return}
     const key=path.match(/\/\/p\[\d+\]|p:nth-of-type\(\d+\)/)?.[0]
     if(key){
      for(let off=0;off<1000;off+=50){
       const data=await request('evidence?document_id='+id+'&limit=50&offset='+off)
       const match=data.items.find(a=>a.evidence_type?.includes(key)&&Number(a.paragraph_no)===Number(r.n))
       if(match){status.textContent='证据编号 '+match.evidence_id;return}
       if(!data.hasMore||!meta.open)break
      }
     }
     status.textContent='片段定位键 '+id+' / '+d.ver+' / '+r.n
    }catch{status.textContent='未能核对证据编号，请按文档、版本及原始位置回查'}
   }
   for(const cite of [false,true]){
    const b=line(buttons,'button',cite?'复制原文及出处':'复制原文')
    let pick=''
    function selected(){const s=getSelection();return s&&!s.isCollapsed&&t.contains(s.anchorNode)&&t.contains(s.focusNode)?s.toString():''}
    b.onpointerdown=()=>{pick=selected()}
    b.onclick=async()=>{
     const value=pick||selected()||r.body;pick=''
     const text=cite?[value,[x.publisher,x.title,date,pos,x.internal,x.internal?'使用范围待核':''].filter(Boolean).join(' · '),x.canonical_url,d.origin!==x.canonical_url?d.origin:'',d.license,'文档 '+id+' · 版本 '+d.ver+' · '+r.locator].filter(Boolean).join('\n'):value
     try{await navigator.clipboard.writeText(text);notice.textContent='已复制'+(value===r.body?'原文':'选文')+(cite?'及出处':'')}catch{notice.textContent='请手动选取原文复制'}
    }
   }
   const btn=line(buttons,'button','查看上下文')
   btn.onclick=async()=>{
    context.hidden=!context.hidden;btn.textContent=context.hidden?'查看上下文':'收起上下文'
    if(context.hidden)return
    context.replaceChildren()
    line(context,'strong','相邻收录片段 · 原文可能有省略')
    if(d.n===1)line(context,'p','本库只收录了这一段，请打开原报道查看上下文。')
    else for(const i of [n-1,n,n+1]){
     if(i<0||i>=d.n)continue
     try{const row=(await batch(i)).rows[i%10];line(context,'strong',i===n?'当前':i<n?'前一片段':'后一片段',locate(row,d));line(context,'p',row.body)}
     catch{line(context,'p','未能读取相邻片段，请打开原报道。')}
    }
   }
   original21(buttons,x)
   if(d.n>1){
    const prev=line(nav,'button','上一段');prev.disabled=!n;prev.onclick=()=>draw(n-1)
    const input=line(nav,'input');input.type='number';input.min=1;input.max=d.n;input.value=n+1;input.style.width='86px';input.setAttribute('aria-label','跳到第几个收录片段')
    line(nav,'span',' / '+d.n+' 段　')
    function jump(){if(input.reportValidity()&&input.value)draw(Number(input.value)-1)}
    input.onkeydown=e=>{if(e.key==='Enter')jump()}
    action(nav,'跳转',jump)
    const next=line(nav,'button','下一段');next.disabled=n+1>=d.n;next.onclick=()=>draw(n+1)
   }
  }catch{if(ticket===turn){box.replaceChildren();line(box,'p','原文暂时无法加载');action(box,'重试',()=>draw(n));original21(box,x)}}
 }
 draw(0)
}
const mode19=line($('docs'),'select');mode19.name='body19';mode19.setAttribute('aria-label','正文状态')
line(mode19,'option','全部文档').value=''
line(mode19,'option','仅可选正文').value='1'
const tab19=line(document.querySelector('nav'),'button','可选正文')
tab19.onclick=()=>{$('docs').reset();mode19.value='1';start('documents',values('docs'))}
async function list19(query){
 if(type!=='documents')return request(type+'?'+query)
 if(query.get('body19')&&query.get('body19')!=='1'){if(query.get('topic_id'))throw Error('本机摘录暂不支持专题筛选，请选择全部专题');return request('internal20?'+query)}
 if(query.get('body19'))return request('body19?'+query)
 const result=await request('documents?'+query)
 if(result.items.length)try{
 const {ids,reasons={}}=await request('body19?ids='+result.items.map(x=>x.document_id).join(','))
 for(const x of result.items){x.ready=ids.includes(x.document_id);x.reason=reasons[x.document_id]||(/题录/.test(x.content_type)?'只有题录，尚无可展示原段':'暂无可公开原段，请查看原报道')}
 }catch{for(const x of result.items)x.reason='正文服务暂不可用，请刷新重试'}
 if(result.items.length)try{
 const map=await request('internal20?ids='+result.items.map(x=>x.document_id).join(','))
 for(const x of result.items)if(!x.ready&&map[x.document_id]){x.ready=true;x.internal=map[x.document_id]}
 }catch{}
 return result
}


$('refresh').onclick=async()=>{
 if(busy)return
 $('refresh').disabled=true; $('progress').textContent='加载离线样本…'
 try{await refresh()}
 catch(e){$('progress').textContent=e.message+' · 保留上次目录'}
 finally{$('refresh').disabled=false}
}

const demo=document.getElementById('case'),choices=document.getElementById('choices'),proof=document.getElementById('proof');
function selectCase(i){
 const d=sample.checks[i],s=d.source;
 for(const [n,btn] of [...choices.children].entries())btn.setAttribute('aria-pressed',n===i);
 proof.replaceChildren();
 line(proof,'small','核查结果',String(i+1).padStart(2,'0')+' / 04');
 line(proof,'h2',d.label);line(proof,'p',d.reason);
 if(s.text){
  line(proof,'blockquote',s.text);
  line(proof,'p',s.publisher,s.title,s.location);
  if(s.url&&s.url.startsWith('https://'))Object.assign(line(proof,'a','回到原文 ↗'),{href:s.url,target:'_blank',rel:'noopener'});
 }
 if(d.replacement)line(proof,'div','建议替换为「'+d.replacement+'」').className='suggest'
}
sample.checks.forEach((c,i)=>action(choices,c.claim,()=>selectCase(i)));
selectCase(0);
const toggle=document.getElementById('toggle');
function toggleCase(show){
 demo.hidden=!show;document.getElementById('panel').hidden=show;
 toggle.textContent=show?'查阅见微云库样本 ↗':'← 回到逐句核稿';
 document.querySelector('h1').textContent=show?'COP29 敲定气候融资新目标':'见微云库';
 document.getElementById('msg').hidden=show;
}
toggle.onclick=()=>toggleCase(demo.hidden);
init().then(()=>toggleCase(true)).catch(e=>msg(e.message));