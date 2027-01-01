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
  btn.addEventListener('click',()=>{
   document.getElementById('help').textContent='Allow your browser to open Pravix. Keep this tab open until the app responds. If nothing happens, check the app prompt beside the address bar and try again. Never share this link.'
   btn.textContent='Try opening Pravix again'
  })
 })
})()
