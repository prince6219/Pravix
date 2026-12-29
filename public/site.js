const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paths={play:'M6 4L20 12L6 20Z',pause:'M8 5V19M16 5V19',next:'M4 5L15 12L4 19ZM19 5V19',prev:'M20 5L9 12L20 19ZM5 5V19',menu:'M3 7H21M3 17H21',arrow:'M5 12H19M13 6L19 12L13 18',right:'M9 6L15 12L9 18',devices:'M10 17H3V4H20V7M6 21H10M14 10H22V22H14Z',wave:'M2 10V14M7 5V19M12 2V22M17 7V17M22 10V14',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3',rank:'M4 20V12H9V20M9 20V4H15V20M15 20V9H20V20M2 20H22',library:'M4 3V21M9 3V21M14 4L20 20',heart:'M12 21L4 13C-3 4 7 0 12 7C17 0 27 4 20 13Z',cloud:'M6 19C0 19 0 10 6 10C8 1 20 4 19 12C24 13 23 19 19 19Z',disc:'M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0 M15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0'}
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['prev','next','play'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
all('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');obs.unobserve(e.target)}}),{rootMargin:'0px 0px 30px'})
all('.block').forEach(n=>{n.classList.add('reveal');obs.observe(n)})
const links=all('#links a')
function scrollUI(){
 const pct=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 document.body.style.setProperty('--scroll',pct*100+'%')
 $('.mock').style.setProperty('--tilt',Math.max(0,7-scrollY/48)+'deg')
 let match=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.48).pop()
 links.forEach(a=>a.classList.toggle('current',a===match))
}
addEventListener('scroll',scrollUI,{passive:true});scrollUI()
const waves=$('#waves'),ctx=waves.getContext('2d')
function resize(){waves.width=Math.min(innerWidth*1.5,2200);waves.height=waves.clientHeight*1.5;paint(performance.now())}
function paint(ms){
 const w=waves.width,h=waves.height,t=reduced.matches?0:ms/3400
 ctx.clearRect(0,0,w,h)
 for(let j=0;j<2;j++){
 ctx.save();if(j){ctx.translate(w,0);ctx.scale(-1,1)}
 const g=ctx.createLinearGradient(0,0,w*.46,0)
 const rgb=j?'69,197,255':'150,98,255'
 g.addColorStop(0,'rgba('+rgb+',.54)');g.addColorStop(.46,'rgba('+rgb+',.32)');g.addColorStop(1,'rgba('+rgb+',0)')
 ctx.strokeStyle=g;ctx.lineWidth=1.15
 for(let k=0;k<54;k++){
 const f=k/54,phase=Math.sin(t+j+.8*f)*.045
 ctx.beginPath();ctx.moveTo(-20,h*(.28+f*.28+phase))
 ctx.bezierCurveTo(w*.12,h*(.56+f*.13+phase),w*.16,h*(.24+f*.41-phase),w*.28,h*(.56+phase))
 ctx.bezierCurveTo(w*.39,h*(.88-f*.4),w*.43,h*(.4+f*.2),w*.5,h*.58);ctx.stroke()
 }
 ctx.restore()
 }
 for(let i=1;i<=125;i++){
 const f=(i*.6180339)%1
 if(f>.28&&f<.72)continue
 ctx.fillStyle='rgba(195,210,255,'+(.4+.28*Math.sin(t*3+i))+')'
 ctx.beginPath();ctx.arc(f*w,h*((i*.41421356)%1),i%4===0?1.7:.85,0,Math.PI*2);ctx.fill()
 }
}
resize();addEventListener('resize',resize)
let shown=true,last=0
new IntersectionObserver(es=>shown=es[0].isIntersecting).observe(waves)
function loop(ms){if(shown&&!reduced.matches&&ms-last>42){paint(ms);last=ms}requestAnimationFrame(loop)}
requestAnimationFrame(loop)
const songs=[['Afterglow','#211248','#b061ff','#ffaf91','3:18'],['Night Drive','#0b1b37','#237bb4','#80f4df','2:54'],['Slow Bloom','#361234','#ed5286','#ffcb80','4:06'],['Blue Hour','#101743','#6054ed','#8cceff','3:42']]
function draw(c,i){
 const a=c.getContext('2d'),s=c.width, [,dark,mid,light]=songs[i];a.save();a.scale(s/650,s/650)
 const g=a.createLinearGradient(0,0,0,500);g.addColorStop(0,dark);g.addColorStop(.6,mid);g.addColorStop(1,light);a.fillStyle=g;a.fillRect(0,0,650,650)
 for(let j=0;j<175;j++){a.fillStyle='#ffffff88';a.fillRect(j*79%650,j*173%310,j%3,1.5)}
 a.fillStyle=light;a.shadowBlur=s/10;a.shadowColor=light;a.beginPath();a.arc(325+i*45,260,117,0,Math.PI*2);a.fill();a.shadowBlur=0
 for(let k=0;k<9;k++){a.beginPath();a.moveTo(0,650)
 for(let x=0;x<655;x+=3){
 const y=293+k*32+Math.sin(x/86+k+i)*42+Math.sin(x/31+k*2)*12+Math.sin(x*.17+k)*4+Math.sin(x*3)*2
 a.lineTo(x,y)
 }a.lineTo(650,650);a.closePath();a.fillStyle=dark;a.globalAlpha=.24+k*.09;a.fill()}
 a.globalAlpha=1;a.restore()
}
let active=0,timer=null,elapsed=0
function choose(i){
 active=(i+songs.length)%songs.length;draw($('#cover'),active)
 $('#coverName').textContent=$('#now').textContent=songs[active][0]
 all('.row').forEach((r,j)=>{r.classList.toggle('on',active===j);r.setAttribute('aria-pressed',active===j)})
 elapsed=0;$('.timeline').style.setProperty('--play','0%')
}
songs.forEach(([name,,, ,time],i)=>{
 const r=document.createElement('button');r.className='row';r.innerHTML='<canvas width="100" height="100"></canvas>'+name+'<span>'+time+'</span>'
 draw(r.firstChild,i);r.onclick=()=>choose(i);$('#tracks').append(r)
})
choose(0)
$('#next').onclick=()=>choose(active+1);$('#prev').onclick=()=>choose(active-1)
$('#preview').onclick=()=>{
 if(timer){clearInterval(timer);timer=null}else timer=setInterval(()=>{elapsed++;if(elapsed>=120)choose(active+1);$('.timeline').style.setProperty('--play',elapsed/1.2+'%')},100)
 $('#preview').innerHTML=icon(timer?'pause':'play')
 $('#preview').setAttribute('aria-label',timer?'Pause visual preview':'Start visual preview')
 $('.mock').classList.toggle('playing',!!timer)
}
for(let j=0;j<36;j++){const n=document.createElement('span');n.style.height=(20+Math.abs(Math.sin(j*.37))*75)+'%';n.style.animationDelay=-j*.19+'s';$('#eq').append(n)}
;[['Weekly',30],['Monthly',99],['Yearly',199],['Lifetime',299]].forEach(([name,price])=>{
 $('.prices').insertAdjacentHTML('beforeend','<article>'+name+'<strong>₹'+price+'</strong></article>')
})
all('.toggle button').forEach((b,i)=>b.onclick=()=>{
 all('.toggle button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('#os').textContent='Pravix for '+b.textContent
 $('#desc').textContent=i?'Mobile library, headphone controls and home screen widgets.':'Desktop library, keyboard controls and a full-size lyrics view.'
})
