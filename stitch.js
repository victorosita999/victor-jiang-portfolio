(()=>{
const tool='<div class="stitch"><div class="match"><img alt="书房左半幅" src="projects/left.jpg"><img alt="可拖动的右半幅" src="projects/right.jpg" draggable="false"></div><div class="matchbar"><span aria-live="polite"></span><button type="button" class="align">自动对齐</button><button type="button" class="again">重来</button></div></div>';
projects.push({t:15,name:'计算机影像拼接方法',key:'影像拼接',kind:'交互演示',year:'微课延伸',cover:'study-pair.jpg',bg:'#f7e6cc',text:'把两张局部照片拼成一张全景。拖动右图，让两幅图中的电视天线和挂钟重合，看看重叠区域怎样合成一幅画面。',more:tool+'<h3>从重叠到融合</h3><p>这次练习用同一张书房渲染图的两块裁片，专门演示平移对齐与边缘融合。实际拍摄时，视角也会变化。计算机需要先在照片间找到对应的特征点，估计几何变换，把两幅图映射到同一平面，再融合接缝。</p>'});
function wire(el){
 const area=el.querySelector('.match'),photo=area.lastElementChild,label=el.querySelector('span'),button=el.querySelector('.align');
 let x,y,down;
 function paint(snap=false){
  const done=snap&&Math.hypot(x-40,y)<2;
  if(done){x=40;y=0}
  photo.style.left=x+'%';photo.style.top=(y*2020/828)+'%';
  area.classList.toggle('joined',done);
  label.textContent=done?'已拼成全景':'拖动右图，重合两处天线';
  button.disabled=done;button.textContent=done?'已对齐':'自动对齐'
 }
 function start(){x=50;y=6;paint()}
 photo.onpointerdown=e=>{photo.setPointerCapture(e.pointerId);down={sx:e.clientX,sy:e.clientY,x,y};e.preventDefault()};
 photo.onpointermove=e=>{if(!down)return;let k=100/area.clientWidth;x=Math.max(21,Math.min(54,down.x+(e.clientX-down.sx)*k));y=Math.max(-9,Math.min(9,down.y+(e.clientY-down.sy)*k));paint()};
 photo.onpointerup=photo.onpointercancel=()=>{down=null;paint(true)};
 button.onclick=()=>{x=40;y=0;paint(true)};
 el.querySelector('.again').onclick=start;start()
}
new MutationObserver(entries=>{for(const entry of entries)for(const node of entry.addedNodes)if(node.nodeType===1){if(node.matches('.stitch'))wire(node);else node.querySelectorAll('.stitch').forEach(wire)}}).observe(document.body,{subtree:true,childList:true})
})();
