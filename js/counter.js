(()=>{
  const msg=document.getElementById("viewStatus"),num=document.getElementById("busuanzi_value_site_pv"),unit=document.getElementById("viewUnit")
  if(!['https:','http:'].includes(location.protocol) || /^(localhost|127(?:\.\d+){3}|0\.0\.0\.0|\[::1\])$/.test(location.hostname)){msg.textContent="本地预览不计数";return}
  const counter=document.createElement('script')
  counter.async=true
  counter.src='https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js'
  function update(){
    if(!/^[0-9][0-9,]*$/.test(num.textContent.trim()))return
    msg.hidden=true
    num.hidden=unit.hidden=false
    observer.disconnect()
    clearTimeout(timer)
  }
  function failed(){if(num.hidden)msg.textContent="暂时不可用"}
  const observer=new MutationObserver(update)
  observer.observe(num,{childList:true,characterData:true,subtree:true})
  const timer=setTimeout(failed,8000)
  counter.onerror=failed
  document.head.appendChild(counter)
})()
