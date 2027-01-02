(()=>{
 if(window.top!==window.self)return
 const params=new URLSearchParams(location.search)
 history.replaceState(null,'','/google.html')
 const state=params.get('state'),code=params.get('code')
 if(params.getAll('state').length!==1||!/^[A-Za-z0-9_-]{43}$/.test(state||''))return
 const denied=params.has('error')
 if(!denied&&(params.getAll('code').length!==1||!/^[-A-Za-z0-9._~\/]{1,1024}$/.test(code||'')))return
 const callback=new URL('pravix://oauth/callback')
 callback.searchParams.set('state',state)
 callback.searchParams.set(denied?'error':'code',denied?'access_denied':code)
 addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('open')
  document.getElementById('status').textContent=denied?'Google access was declined. Return to the app to retry.':'Finish signing in on the device where you started. If your browser asks, choose Open Pravix.'
  document.getElementById('help').textContent='Only continue if you started this request in the app. Never share your login link.'
  btn.href=callback.href
  btn.hidden=false
  btn.className='btn'
  if(state.startsWith('pv27') && window.pravixReturn){
   btn.addEventListener('click',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey)return
    event.preventDefault()
    if(btn.getAttribute('aria-busy')==='true')return
    btn.setAttribute('aria-busy','true')
    btn.textContent='Connecting…'
    window.pravixReturn(state,callback.href).then(()=>{
     btn.removeAttribute('href')
     btn.hidden=true
     btn.style.display='none'
     document.getElementById('status').textContent='Pravix received your response.'
     document.getElementById('help').textContent='Check the app to confirm the result. You can close this tab.'
    }).catch(()=>{
     btn.removeAttribute('aria-busy')
     btn.textContent='Open Pravix directly'
     document.getElementById('help').textContent='No confirmation yet. Check Pravix or try the direct link.'
    })
   },{once:true})
   return
  }
  btn.addEventListener('click',()=>{
   document.getElementById('help').textContent='Allow your browser to open Pravix. Keep this tab open until the app responds. If nothing happens, check the app prompt beside the address bar and try again. Never share this link.'
   btn.textContent='Try opening Pravix again'
  })
 })
})()
