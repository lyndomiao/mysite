(()=>{
const pics=[...document.querySelectorAll('#gallery .photo img')],dlg=document.querySelector('dialog'),large=dlg.querySelector('img')
const demo=document.querySelector('#rotor img')
demo.parentElement.onclick=()=>{
 dlg.classList.add('rotor-view')
 large.style.filter='none'
 large.src=demo.src
 large.alt=demo.alt
 dlg.querySelector('span').textContent=demo.alt
 dlg.showModal()
}
dlg.addEventListener('close',()=>{dlg.classList.remove('rotor-view');large.removeAttribute('src');start=null})
let pos=0,start
function show(n){
if(dlg.classList.contains('rotor-view'))return
pos=(n+pics.length)%pics.length
large.style.filter=getComputedStyle(pics[pos]).filter;large.src=pics[pos].src
large.alt=pics[pos].alt
dlg.querySelector('span').textContent=(pos+1)+' / '+pics.length+'　'+large.alt
}
pics.forEach((pic,i)=>pic.parentElement.onclick=()=>{show(i);dlg.showModal()})
dlg.querySelector('#prevpic').onclick=()=>show(pos-1)
dlg.querySelector('#nextpic').onclick=()=>show(pos+1)
dlg.querySelector('#closepic').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onkeydown=e=>{if(e.key==='ArrowRight')show(pos+1);if(e.key==='ArrowLeft')show(pos-1)}
large.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
large.ontouchcancel=()=>start=null;large.ontouchend=e=>{if(!start||e.touches?.length||window.visualViewport?.scale>1.01)return;let t=e.changedTouches[0],x=t.clientX-start.clientX;if(Math.abs(x)>Math.max(46,Math.abs(t.clientY-start.clientY)))show(pos+(x<0?1:-1));start=null}
})()
