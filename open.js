'use strict'
const $=id=>document.getElementById(id),form=document.querySelector('form'),go=$('unlock'),msg=$('msg')
$('reveal').onclick=()=>{const k=$('key');k.type=k.type==='password'?'text':'password';$('reveal').textContent=k.type==='password'?'Hiện':'Ẩn'}
let saved
async function fetchBytes48(name,notify){
 const response=await fetch('./'+name+'?v=2f8ed204d2f9',{cache:'no-cache'})
 if(!response.ok)throw Error('load')
 const total=Number(response.headers.get('content-length')),reader=response.body.getReader(),chunks=[]
 let len=0
 for(;;){
  const {done,value}=await reader.read()
  if(done)break
  chunks.push(value);len+=value.length;if(notify&&total)msg.textContent='Đang tải báo cáo · '+Math.round(100*len/total)+'%'
 }
 return new Uint8Array(await new Blob(chunks).arrayBuffer())
}
async function unpack48(key,arr){
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:arr.slice(16,28)},key,arr.subarray(28))
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
}
form.onsubmit=async e=>{
 e.preventDefault();if(go.disabled)return
 go.disabled=true;msg.textContent='Đang tải bản trình chiếu…'
 let stage=0
 try{
  if(!crypto.subtle||!window.DecompressionStream)throw Error('browser')
  saved??=await fetchBytes48('report.bin',true)
  stage=1;msg.textContent='Đang mở báo cáo…'
  const raw=new TextEncoder().encode($('uid').value.trim()+'\0'+$('key').value)
  const secret=await crypto.subtle.importKey('raw',raw,'PBKDF2',false,['deriveKey']);raw.fill(0)
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:saved.slice(0,16),iterations:650000},secret,{name:'AES-GCM',length:256},false,['decrypt'])
  const content=await unpack48(key,saved);stage=2;form.reset();saved=null
  window.chunk48=async()=>{const payload=await fetchBytes48('twin.bin',false);return (await unpack48(key,payload)).arrayBuffer()}
  const frame=document.createElement('iframe');frame.title='Bản sao số Vân Đồn';frame.allow='fullscreen'
  const page=URL.createObjectURL(new Blob([await content.blob()],{type:'text/html;charset=UTF-8'}));frame.src=page;frame.addEventListener('load',()=>URL.revokeObjectURL(page),{once:true});document.body.replaceChildren(frame);frame.focus()
 }catch(err){msg.textContent=stage===1?'Tài khoản hoặc mật khẩu chưa đúng.':err.message==='browser'?'Cần mở trang HTTPS trong trình duyệt mới.':'Chưa tải được dữ liệu. Kiểm tra mạng và tải lại trang.';go.disabled=false}
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
