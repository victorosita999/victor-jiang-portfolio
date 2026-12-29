const notesBoard=(()=>{
 const palette=['#f7dd97','#f5be93','#d2d6aa','#f8ebcd'],names=['麦穗黄','杏子橙','鼠尾草绿','象牙白'];
 const key='victor.wall.notes.v1',shared=!!document.querySelector('meta[name="victor-board"]');
 let papers,draw,items=[],update,problem='',pending=false,sequence=0,draft={name:'',text:'',color:0};
 const el=(tag,cls,text)=>{const o=document.createElement(tag);o.className=cls;if(text!==undefined)o.textContent=text;return o};
 function paint(){
  if(!papers)return;
  papers.forEach(({sheet,label,surface,map,lines,original},i)=>{
   const note=items[i],c=surface.getContext('2d');
   label.visible=!!note;lines.forEach(l=>l.visible=!note);
   if(!note){if(sheet.material!==original)sheet.material.dispose();sheet.material=original;return}
   if(sheet.material===original)sheet.material=original.clone();
   sheet.material.color.set(palette[note.color]);
   c.clearRect(0,0,384,384);c.fillStyle='#47392b';c.font='bold 36px "Microsoft YaHei",sans-serif';
   let chars=Array.from(note.text.replace(/\s+/g,' ')),line='';
   for(let j=0;j<4&&chars.length;j++){
    while(chars.length&&c.measureText(line+chars[0]).width<320)line+=chars.shift();
    if(j===3&&chars.length)line=Array.from(line).slice(0,-1).join('')+'…';
    c.fillText(line,30,114+49*j);line=''
   }
   c.textAlign='right';c.fillStyle='#835641';c.font='28px "Microsoft YaHei",sans-serif';
   c.fillText('— '+note.name,350,342,310);c.textAlign='left';map.needsUpdate=true
  });
  draw()
 }
 function allLocal(){
  const all=JSON.parse(localStorage.getItem(key)||'[]');
  if(!Array.isArray(all)||all.some(n=>!n||typeof n.text!=='string'||typeof n.name!=='string'||!palette[n.color]))throw Error();
  return all
 }
 async function request(method='GET',body){
  const r=await fetch('/api/notes',{method,cache:'no-store',headers:{'Content-Type':'application/json'},body:body&&JSON.stringify(body),signal:AbortSignal.timeout(6500)});
  if(!r.ok)throw Error(r.status===429?'稍后再贴一张吧。':'留言板暂时无法连接，请重试。');
  return r.json()
 }
 async function sync(method='GET',body){
  const id=++sequence;
  try{
   let next;
   if(shared)next=await request(method,body);
   else{
    next=allLocal();
    if(method==='POST')next.unshift({...body,id:Date.now()+'-'+Math.random().toString(36).slice(2),at:Date.now(),mine:true});
    if(method==='DELETE')next=next.filter(n=>n.id!==body.id);
    if(method!=='GET')localStorage.setItem(key,JSON.stringify(next))
   }
   if(id!==sequence)return false;
   items=next;problem='';paint();return true
  }catch(e){problem=shared?'未能连接留言板，请稍后重试。':'当前浏览器无法读写留言，请检查本地存储权限。';
   if(e.message==='稍后再贴一张吧。')problem=e.message;
   return false
  }finally{if(id===sequence)update?.()}
 }
 function init(p,refresh){
  papers=p;draw=refresh;sync();
  if(!shared)window.addEventListener('storage',e=>{if(e.key===key&&!pending)sync()});
  window.addEventListener('focus',()=>{if(!pending)sync()})
 }
 function open(d){
  d.classList.remove('collectionModal');d.classList.add('guest54');d.setAttribute('aria-label','书房留言板');
  d.querySelector('.bar b').textContent='书房留言板';
  const root=d.querySelector('article');
  root.innerHTML='<div class="cork54"><form class="editor54"><div class="pad54"><strong>给 Victor 留张便签</strong><textarea aria-label="留言内容" placeholder="想说点什么？" maxlength="160" required></textarea><div class="signature54"><input aria-label="署名" placeholder="署名（选填）" maxlength="16"><span></span></div></div><div class="row54"><div class="colors54" role="group" aria-label="便签颜色"></div><button class="send54" type="submit">贴上留言</button></div><div class="status54" role="status"></div></form><div class="pages54"><div class="top54"><strong></strong><button type="button">刷新</button></div><div class="cards54" aria-live="polite"></div></div></div>';
  const q=s=>root.querySelector(s),form=q('form'),field=q('textarea'),who=q('input'),send=q('.send54'),cards=q('.cards54'),tip=q('.status54');
  const help=shared?'同一服务的访客都能看到，请勿填写隐私信息。':'留言仅保存在当前浏览器中。';
  field.value=draft.text;who.value=draft.name;
  function color(i){
   draft.color=i;
   q('.pad54').style.setProperty('--paper54',palette[i]);
   [...q('.colors54').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  }
  palette.forEach((c,i)=>{
   const b=el('button','');b.type='button';b.style.background=c;b.setAttribute('aria-label',names[i]);b.onclick=()=>color(i);q('.colors54').append(b)
  });
  color(draft.color);
  function writing(){
   draft.name=who.value;draft.text=field.value;
   q('.signature54 span').textContent=field.value.length+' / 160';
   send.disabled=pending||!field.value.trim()
  }
  form.oninput=writing;writing();
  function render(){
   if(!form.isConnected)return;
   send.disabled=pending||!field.value.trim();tip.textContent=problem||help;tip.classList.toggle('error54',!!problem);
   q('.top54 strong').textContent='墙上的便签　'+items.length;
   cards.replaceChildren();
   if(!items.length)cards.append(el('div','empty54',problem?'暂时无法读取留言。':'这里还没有留言。\n来贴第一张吧！'));
   items.forEach((note,i)=>{
    const card=el('div','slip54');card.style.setProperty('--paper54',palette[note.color]);
    const meta=el('div','meta54'),time=el('time','',new Date(note.at).toLocaleString('zh-CN',{month:'numeric',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'}));
    meta.append(time);
    if(note.mine){
     const remove=el('button','','取下');remove.type='button';remove.setAttribute('aria-label','取下第 '+(i+1)+' 张便签');
     remove.onclick=async()=>{
      if(pending)return;
      if(!remove.dataset.ready){remove.dataset.ready='1';remove.textContent='确认取下';setTimeout(()=>{remove.textContent='取下';delete remove.dataset.ready},3500);return}
      pending=true;writing();await sync('DELETE',{id:note.id});pending=false;writing()
     };meta.append(remove)
    }
    card.append(el('div','body54',note.text),el('div','by54','— '+note.name),meta);
    cards.append(card)
   })
  }
  update=render;render();
  q('.top54 button').onclick=()=>{if(!pending)sync()};
  form.onsubmit=async e=>{
   e.preventDefault();if(pending||!field.value.trim())return;
   pending=true;field.readOnly=who.readOnly=true;writing();send.textContent='正在贴上…';
   const ok=await sync('POST',{text:field.value.trim(),name:who.value.trim()||'匿名访客',color:draft.color});
   pending=false;field.readOnly=who.readOnly=false;send.textContent='贴上留言';
   if(!form.isConnected){if(ok)draft.text='';update?.();return}
   if(ok){
    field.value='';cards.scrollTop=0;
    tip.textContent='已贴到留言板。'+help;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)cards.firstElementChild?.animate([{opacity:.2,transform:'translateY(-10px) rotate(-3deg)'},{opacity:1,transform:'none'}],{duration:280})
   }
   writing()
  };
  d.oncancel=null;d.onkeydown=null;
  d.addEventListener('close',()=>{update=null;d.classList.remove('guest54')},{once:true});
  d.showModal();d.scrollTop=0;d.querySelector('#close').focus({preventScroll:true});
  if(!pending)sync()
 }
 return {init,open}
})();
