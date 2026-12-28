'use strict'
const form=document.querySelector('form'),go=form.querySelector('button'),msg=document.getElementById('msg'),wave=document.getElementById('wave')
for(let i=0;i<56;i++){
 const d='M-50 '+(580+8*i)+' C238 '+(838+6*i)+' 460 '+(340+12*i)+' 761 '+(640+6*i)+' S1230 '+(460+6*i)+' 1490 '+(489+12*i)
 wave.insertAdjacentHTML('beforeend','<path d="'+d+'" fill="none" stroke="#7be2d1" opacity="'+(.31-.0048*i)+'"/>')
}
let saved
form.onsubmit=async e=>{
 e.preventDefault();if(go.disabled)return
 go.disabled=true;msg.textContent='Đang tải bản trình chiếu…'
 let stage=0
 try{
  if(!crypto.subtle||!window.DecompressionStream)throw Error('browser')
  if(!saved){
   const res=await fetch('./report.bin',{cache:'no-cache'})
   if(!res.ok)throw Error()
   saved=new Uint8Array(await res.arrayBuffer())
  }
  stage=1;msg.textContent='Đang mở báo cáo…'
  const enc=new TextEncoder(),raw=enc.encode(document.getElementById('uid').value.trim()+'\0'+document.getElementById('key').value)
  const secret=await crypto.subtle.importKey('raw',raw,'PBKDF2',false,['deriveKey']);raw.fill(0)
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:saved.slice(0,16),iterations:650000},secret,{name:'AES-GCM',length:256},false,['decrypt'])
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:saved.slice(16,28)},key,saved.slice(28))
  stage=2
  const txt=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
  form.reset();saved=null
  const frame=document.createElement('iframe');frame.title='Bản sao số Vân Đồn';frame.allow='fullscreen';const page=URL.createObjectURL(new Blob([txt],{type:"text/html;charset=UTF-8"}));frame.src=page;frame.addEventListener("load",()=>URL.revokeObjectURL(page),{once:true});document.body.replaceChildren(frame);frame.focus()
 }catch(err){msg.textContent=stage===1?'Tài khoản hoặc mật khẩu chưa đúng.':err.message==='browser'?'Mở đường dẫn HTTPS bằng trình duyệt mới.':'Chưa mở được nội dung. Kiểm tra mạng và tải lại trang.';go.disabled=false}
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
