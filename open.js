'use strict'
const $=id=>document.getElementById(id),form=document.querySelector('form'),go=$('unlock'),msg=$('msg')
$('reveal').onclick=()=>{const k=$('key');k.type=k.type==='password'?'text':'password';$('reveal').textContent=k.type==='password'?'Hiện':'Ẩn'}
let saved
async function fetchBytes48(name,notify){
 const response=await fetch('./'+name+'?v='+(name.endsWith('79.bin')?'fb7e4c18f3444f':name==='assets50/vd78.bin'?'2ec4702a1fba67':name.startsWith('assets50/')&&!['assets50/people.bin','assets50/scene.bin','assets50/vision.bin'].includes(name)?'251ec34fa18442':'b272df52dc680a'),{cache:'force-cache',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(75000):undefined})
 if(!response.ok)throw Error('load')
 const total=Number(response.headers.get('content-length')),reader=response.body.getReader(),chunks=[]
 let len=0
 for(;;){
  const {done,value}=await reader.read()
  if(done)break
  chunks.push(value);len+=value.length;if(notify&&total)msg.textContent='Đang tải Vân Đồn · '+Math.round(100*len/total)+'%'
 }
 const arr=new Uint8Array(len);let at=0;for(const part of chunks){arr.set(part,at);at+=part.length}return arr
}
async function unpack48(key,arr){
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:arr.slice(16,28)},key,arr.subarray(28))
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
}
form.onsubmit=async e=>{
 e.preventDefault();if(go.disabled)return
 go.disabled=true;msg.textContent='Đang tải bản đồ…'
 let stage=0
 try{
  if(!crypto.subtle||!window.DecompressionStream)throw Error('browser')
  saved??=await fetchBytes48('report.bin',true)
  stage=1;msg.textContent='Đang mở bản đồ…'
  const raw=new TextEncoder().encode($('uid').value.trim()+'\0'+$('key').value)
  const secret=await crypto.subtle.importKey('raw',raw,'PBKDF2',false,['deriveKey']);raw.fill(0)
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:saved.slice(0,16),iterations:650000},secret,{name:'AES-GCM',length:256},false,['decrypt'])
  const content=await unpack48(key,saved);stage=2;form.reset();saved=null
  const requests=new Map(),names=new Set(["scene","vision","arrive","base","csv0","csv1","data","event","f0","f102","f108","f114","f12","f120","f126","f132","f138","f18","f24","f30","f36","f42","f48","f54","f6","f60","f66","f72","f78","f84","f90","f96","fleet","grid","isle","mask","materials","people","track","viewer","yagi"])
  function load(name){
   if(!requests.has(name)){
    const task=async()=>{const bytes=await fetchBytes48(name,false);return (await unpack48(key,bytes)).arrayBuffer()}
    requests.set(name,task().catch(()=>task()).finally(()=>requests.delete(name)))
   }
   return requests.get(name)
  }
  window.chunk48=()=>load('twin.bin')
  window.part50=k=>names.has(k)?load('assets50/'+k+'.bin'):Promise.reject(Error('asset'))
  const frame=document.createElement('iframe');frame.title='Bản sao số Vân Đồn';frame.allow='fullscreen'
  const page=URL.createObjectURL(new Blob([await content.blob(),'<script>'+simple49.toString()+';simple49()</script>'],{type:'text/html;charset=UTF-8'}));frame.src=page+(['#yagi','#5'].includes(location.hash.toLowerCase())?'#5':location.hash==='#report'?'#1':'');frame.addEventListener('load',()=>URL.revokeObjectURL(page),{once:true});document.body.replaceChildren(frame);frame.focus();attach78(frame,load)
 }catch(err){msg.textContent=stage===1?'Tài khoản hoặc mật khẩu chưa đúng.':err.message==='browser'?'Cần mở trang HTTPS trong trình duyệt mới.':'Chưa tải được dữ liệu. Kiểm tra mạng và tải lại trang.';go.disabled=false}
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

function simple49(){
 if(document.getElementById('simple49'))return
 const get=id=>document.getElementById(id),one=k=>document.querySelector(k),nav=one('#deck nav')
 const css=document.createElement('style');css.id='simple49';css.textContent=`
 #deck nav{display:grid;grid-template-columns:1fr 40px 76px 40px 1fr;gap:6px;align-items:center;padding:0 36px}
 #deck nav>*{display:none!important}
 #deck nav #menu,#deck nav #workspace,#deck nav #prev,#deck nav #page,#deck nav #next{display:inline-flex!important;align-items:center;justify-content:center}
 #deck nav #page{width:auto;font-size:14px;color:#c8d7ec;font-variant-numeric:tabular-nums}
 #deck nav #menu{grid-column:1;grid-row:1;justify-self:start}
 #deck nav #workspace{grid-column:5;grid-row:1;justify-self:end}
 #deck nav #prev{grid-column:2;grid-row:1}#deck nav #page{grid-column:3;grid-row:1}#deck nav #next{grid-column:4;grid-row:1}
 #deck nav button:is(#menu,#prev,#next):not(#meter button){border-color:transparent;background:none;color:#eef4ff}
 #deck nav button:is(#menu,#prev,#next):not(#meter button):hover{background:#203553}
 #deck nav #menu:before{content:'☰';font-size:16px;padding-right:10px}
 #deck nav #workspace{font-weight:500!important;background:none!important;color:#93dbd9!important;border:1px solid #365969!important}
 #deck nav:before{content:'';position:absolute;top:-1px;left:0;height:2px;background:#efc868;width:var(--progress);transition:width .18s}
 #deck button.more49{display:none!important}#stage .cue{display:flex;flex-wrap:wrap}
 #sheet:has(#list49),#sheet:has(#list49) article{background:#0b1b30!important;color:#f8fbff}#sheet #list49 h3{color:#b1d4de} #sheet #list49{display:grid;grid-template-columns:1.7fr 1fr;gap:0 4%;align-items:start}
 #list49 h3{margin:0 0 12px;font-size:22px}
 #sheet #list49 button{background:none;color:#eff5ff;border:0;border-bottom:1px solid #ffffff19;display:flex;text-align:left;width:100%;padding:10px 8px;gap:14px;font-size:17px;line-height:1.3;align-items:baseline;border-radius:0}
 #sheet #list49 button:hover,#sheet #list49 button[aria-current=true]{color:#ffdc82;background:#15304d}
 #list49 .number{font-size:13px;color:#8eabc6;min-width:22px;pointer-events:none}
 #sheet #list49 aside{display:block;position:static;padding:0;margin:0}
 #sheet #list49 aside h3:not(:first-child){margin-top:24px}
 #sheet #list49 aside button{color:#aee0dc}
 @media(max-width:789px) and (orientation:portrait){
 #deck nav{grid-template-columns:1fr 28px 60px 28px 1fr;padding:4px 6px 5px;gap:0;height:50px}
 #deck nav #page{font-size:12px} #deck nav #menu:before{display:none}
 #deck nav button:not(#meter button){font-size:12px;white-space:nowrap;padding:8px 5px}
 #sheet #list49{display:flex;flex-direction:column;gap:24px}#sheet #list49>*{width:100%}
 #sheet #list49 button{font-size:15px}#stage .cue{gap:8px}
 #deck #stage{padding-bottom:60px}
 }
 `
 document.head.appendChild(css)
 const list=Array.from(document.querySelectorAll('#stage>section'))
 const cover=one('#stage .cue')
 const start=document.createElement('button'); start.dataset.go='2';start.textContent='Bắt đầu trình bày';start.className='primary'
 const yagi=document.createElement('button');yagi.id='toStorm49';yagi.dataset.go='5';yagi.textContent='Thủy lực bão Yagi'
 const vd=document.createElement('button');vd.id='yagi78';vd.textContent='VD79 · Thuyết minh';vd.onclick=()=>parent.openDocs79();cover.replaceChildren(start,yagi,vd)
 cover.style.flexWrap='wrap'
 list[4].querySelector('h2').textContent='Bão Yagi 2024 và thủy lực hai cửa cảng'
 get('workspace').textContent='Digital Twin'
 const showKeys=[[],[],['[data-open=world]'],['[data-twin=whole]','[data-open=local]'],['[data-twin=yagi]','[data-action=plot]'],['[data-app=all]'],['[data-twin=ride]','[data-open=delay]'],['[data-open=cases]','[data-stage=anchor]'],['[data-twin=walk]'],['[data-twin=raftQL]'],['[data-open=tests]'],['[data-rows]'],['[data-open=outputs]']]
 const secondary=list.map((s,i)=>{
  if(i===0)return []
  const buttons=[...s.querySelectorAll('button[data-twin],button[data-large],button[data-app],button[data-open],button[data-go],button[data-save],button[data-expand],button[data-seek],button[data-stage],button[data-action]')]
  const more=buttons.filter(b=>!showKeys[i].some(k=>b.matches(k)))
  more.forEach(b=>b.classList.add('more49'));return more
 })
 const titles=['Trang đầu','Tình hình tại Vân Đồn','Kinh nghiệm quốc tế','Mục tiêu nghiên cứu','Thủy lực bão Yagi','Điều phối 1.348 tàu','Theo tàu T0631 về Ao Tiên','Bố trí khu neo','Đổi đường khi ngập','Đón người từ bè','So sánh hai ca trực','Số hóa 14 nhóm dữ liệu','Thử nghiệm và chuyển giao']
 const current=()=>list.findIndex(q=>q.classList.contains('active'))
 const progress=()=>nav.style.setProperty('--progress',((current()+1)*100/13)+'%')
 new MutationObserver(progress).observe(get('page'),{subtree:true,characterData:true,childList:true});progress()
 function openMenu(){
   const i=current()
   modal('Mục lục','<div id="list49"><div id="pages49"></div><aside id="tools49"></aside></div>')
   const left=get('pages49'),side=get('tools49')
   function head(s){const h=document.createElement('h3');h.textContent=s;side.appendChild(h)}
   function item(parent,s,fn){const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=e=>{e.stopPropagation();get('sheet').close();fn()};parent.appendChild(b);return b}
   titles.forEach((s,j)=>{const b=item(left,s,()=>show(j+1));const n=document.createElement('span');n.className='number';n.textContent=String(j+1).padStart(2,'0');b.prepend(n);if(i===j)b.setAttribute('aria-current','true')})
   if(secondary[i]?.length){head('Xem thêm ở trang này');secondary[i].forEach(q=>item(side,q.textContent,()=>q.click()))}
   head('Tài liệu và công cụ');item(side,'VD79 · Thuyết minh',()=>parent.openDocs79());item(side,'VD78 · Từ biển lên bờ',()=>parent.open78())
   for(const [el,name]of [[nav.querySelector('[data-open=bm]'),'Đề xuất BM-01'],[get('matrix'),'Ma trận số hóa'],[get('library'),'Thư viện tàu 3D'],[get('notes'),'Lời dẫn và nguồn'],[get('help'),'Trợ giúp và phương pháp'],[get('full'),'Toàn màn hình'],[get('exitLogin'),'Đăng xuất']]){
    if(el&&!el.hidden)item(side,name,()=>el.click())
   }
 }
 get('menu').onclick=openMenu
 document.addEventListener('keydown',e=>{
   if(e.key.toLowerCase()==='m'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!get('sheet').open&&!get('deck').inert){e.stopImmediatePropagation();e.preventDefault();openMenu()}
 },true)
}

function attach78(frame,load){
 let panel
 window.open78=async function(){
  if(panel)return
  const d=panel=document.createElement('dialog'),f=document.createElement('iframe')
  d.id='desk78';d.style.cssText='color:white;border:0;padding:0;margin:0;max-width:none;max-height:none;width:100vw;height:100dvh;background:#0c273b'
  f.title='VD78 · Từ biển lên bờ';f.style.cssText='width:100%;height:100%;border:none;display:block'
  let url
  function close(e){if(e.source===f.contentWindow&&e.data?.kind==='close77')d.close()}
  d.onclose=()=>{if(url)URL.revokeObjectURL(url);removeEventListener('message',close);panel=null;d.remove();frame.focus()}
  addEventListener('message',close);document.body.append(d)
  d.innerHTML='<p style="padding:28px">Đang mở VD78… <button>Trở về</button></p>';d.querySelector('button').onclick=()=>d.close();d.showModal()
  try{const bytes=await load('assets50/vd78.bin');if(!d.open)return;url=URL.createObjectURL(new Blob([bytes],{type:'text/html;charset=UTF-8'}));f.src=url;d.replaceChildren(f);f.focus()}
  catch{if(d.open)d.querySelector('p').firstChild.textContent='Chưa tải được VD78. Kiểm tra kết nối và mở lại. '}
 }
 let report79
 const fetch79=()=>report79??=load('assets50/ops79.bin').then(buf=>JSON.parse(new TextDecoder().decode(buf))).catch(e=>{report79=null;throw e})
 window.openDocs79=async()=>{
  if(document.getElementById('docsWeb79'))return
  const d=document.createElement('dialog'),f=document.createElement('iframe')
  d.id='docsWeb79';d.style.cssText='border:0;padding:0;margin:0;max-width:none;max-height:none;width:100vw;height:100dvh;background:#edf3f6'
  f.title='VD79 · Thuyết minh';f.style.cssText='width:100%;height:100%;border:none;display:block'
  function close(e){if(e.source===f.contentWindow&&e.data?.kind==='close79')d.close()}
  d.onclose=()=>{removeEventListener('message',close);d.remove();frame.focus()}
  addEventListener('message',close);document.body.append(d)
  d.innerHTML='<p style="padding:22px">Đang mở thuyết minh… <button>Trở về</button></p>';d.querySelector('button').onclick=()=>d.close();d.showModal()
  try{const o=await fetch79();if(!d.open)return;f.srcdoc=o.docs;d.replaceChildren(f);f.focus()}
  catch{if(d.open)d.querySelector('p').firstChild.textContent='Không tải được thuyết minh. Kiểm tra kết nối và mở lại. '}
 }
 function init79(inner,doc,b){
  const w=inner.contentWindow
  w.loadField79=async()=>new TextDecoder().decode(await load('assets50/vd79.bin'))
  w.showDocs79=window.openDocs79
  const retry=doc.createElement('button');retry.textContent='Đang mở VD79…';b.after(retry)
  const run=async()=>{
   try{
    const lib=await fetch79();if(!inner.isConnected||!doc.body)return
    const script=doc.createElement('script');script.textContent=lib.code;doc.body.append(script)
    if(!w.vd79)throw Error('Scene')
    retry.remove()
    if(location.hash.toLowerCase()==='#vd79')w.vd79.open(0)
   }catch{retry.textContent='Tải lại VD79';retry.onclick=run}
  }
  run()
 }

 function linkTwin(){
  const root=frame.contentDocument
  if(!root)return
  const inspect=()=>{
   const inner=root.querySelector('#view48 iframe')
   if(!inner)return
   function hook(){
    const doc=inner.contentDocument
    if(!doc||doc.__vd78)return
    doc.__vd78=true
    const add=()=>{
     const report=doc.querySelector('[data-d57="report"]')
     if(!report||doc.getElementById('direct78'))return
     const b=doc.createElement('button')
     b.id='direct78';b.type='button';b.title='Bão Yagi · Từ biển đến điểm nhận';b.textContent='VD78'
     b.style.cssText='flex-shrink:0;white-space:nowrap;color:#9bf8df;background:#153f47;padding:5px 8px;border:1px solid #4f938c;border-radius:7px;font-weight:600'
     b.onclick=e=>{e.stopPropagation();window.open78()};report.before(b);init79(inner,doc,b)
    }
    new MutationObserver(add).observe(doc,{subtree:true,childList:true});add()
   }
   if(!inner.__vd78){inner.__vd78=true;inner.addEventListener('load',hook)}
   hook()
  }
  new MutationObserver(inspect).observe(root,{subtree:true,childList:true});inspect()
 }
 frame.addEventListener('load',linkTwin);linkTwin()
 if(location.hash.toLowerCase()==='#vd78')window.open78()
}
