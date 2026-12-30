(()=>{
 const audio=document.getElementById('soundtrack'),button=document.getElementById('music'),error=document.getElementById('musicError')
 let waiting=true,revision=0
 audio.volume=.48
 function sync(){
   const on=!audio.paused
   button.setAttribute('aria-pressed',String(on))
   button.title=on?'暂停背景音乐':'播放背景音乐'
   button.setAttribute('aria-label',button.title)
   if(on)button.removeAttribute('data-start')
 }
 function promptUser(failed=false){
   error.hidden=!failed
   button.setAttribute('data-start',failed?'点击重试':'点击播放')
   sync()
 }
 async function start(){
   const rev=++revision
   error.hidden=true
   try{
     if(audio.error)audio.load()
     await audio.play()
   }catch(e){
     if(rev!==revision || !audio.paused)return
     promptUser(e.name!=='NotAllowedError'&&e.name!=='AbortError')
   }
 }
 audio.onplaying=()=>{waiting=false;error.hidden=true;sync()}
 audio.onplay=audio.onpause=sync
 audio.onerror=()=>promptUser(true)
 button.onclick=()=>{
   waiting=false
   audio.autoplay=false
   if(audio.paused)start()
   else {revision++;audio.pause();sync()}
 }
 function activate(e){
   if(!waiting||button.contains(e.target)||!audio.paused)return
   if(e.type==='keydown'&&(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!['Enter',' '].includes(e.key)))return
   if(e.type==='touchend'&&e.touches.length)return
   start()
 }
 for(const type of ['click','touchend','keydown'])document.addEventListener(type,activate,{capture:true,passive:true})
 document.addEventListener('visibilitychange',()=>{
   if(!document.hidden&&waiting&&audio.paused&&!audio.error)start()
 })
 sync()
 start()
 setTimeout(()=>{if(waiting&&audio.paused&&!audio.error)promptUser()},1500)
})()
