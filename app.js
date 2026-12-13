const $ = s => document.querySelector(s)
const products = [
 ['SMS','Мгновенный код удерживает клиента на этапе регистрации'],
 ['Push (RPNS)','Сообщайте о важном и возвращайте клиентов в приложение'],
 ['Telegram Gateway','Коды подтверждения в Telegram'],
 ['Flash call','Подтверждение номера звонком'],
 ['Уведомления VK','Статусы заказов и оплат во ВКонтакте'],
 ['Короткий номер','Приём СМС-сообщений на запоминающийся номер телефона'],
 ['HLR-сервис','Проверка актуальности мобильных номеров'],
 ['Аналитика<br>данных ОФД','Анализ покупок по данным кассовых чеков']
]
const card = ([title, description]) => `<button class="card"><span>${title}</span><p>${description}</p></button>`
const categories = [
 ['Коммуникация<br>с клиентами и авторизация','<strong>Сервисные и транзакционные<br>уведомления,</strong> маркетинговые<br>коммуникации и подтверждение<br>номеров телефонов'],
 ['Привлечение клиентов<br>и монетизация аудитории','Сервисные и транзакционные<br>уведомления, <strong>маркетинговые<br>коммуникации</strong> и подтверждение<br>номеров телефонов'],
 ['Усилить работу других<br>продуктов Рапорто','<strong>Двусторонняя СМС-коммуникация,<br>проверка номеров и аналитика<br>данных ОФД.</strong> Подключаются вместе<br>с основными продуктами']
]
$('#products').innerHTML = categories.map(([title,desc],i)=>`
<section class="product" id="p${i+1}">
 <div class="dots">${'<i></i>'.repeat(i+1)}</div>
 <h2><em>0${i+1}</em>${title}</h2>
 <div class="caption"><small>Прямой канал к клиенту</small><p>${desc}</p></div>
 <div class="cards">${(i===2?products.slice(5):products.slice(0,5).map(([t,d],j)=>[i&&!j?'СМС':t,d])).map(card).join('')}</div>
 <button class="action">Смотреть все</button>
</section>`).join('')
$('#security .cards').innerHTML = [
 ['Проверяем трафик','Определяем источник и сообщаем о подозрительном трафике.'],
 ['Обрабатываем<br>на своей платформе','Храним данные в защищённых дата-центрах по России.'],
 ['Передаём оператору<br>напрямую','Отправляем сообщения без посредников.'],
 ['Держим запасные каналы','Автоматически включаем резервный маршрут.'],
 ['Доводим до клиента','Подключаем СМС, мессенджер или push.']
].map(card).join('')
const posts = [
 ['Что происходит, если основной канал недоступен','Резервный маршрут позволяет доставить сообщение через другой канал. Например, если push недоступен, можно отправить СМС.'],
 ['Как подтвердить номер звонком','Flash call позволяет подтвердить номер телефона с помощью входящего звонка.'],
 ['Когда использовать push','Push подходит для уведомлений о событиях в приложении и для возвращения пользователей.'],
 ['Как отправить код в Telegram','Telegram Gateway позволяет передать код подтверждения в мессенджер.'],
 ['Как сообщать об оплате во ВКонтакте','Сервисные сообщения позволяют уведомить клиента об оплате или изменении статуса заказа.'],
 ['Для чего нужен короткий номер','На короткий номер клиенты могут отправлять ответные СМС.'],
 ['Как проверить актуальность номера','HLR-сервис помогает проверить мобильные номера перед отправкой сообщений.'],
 ['Что показывает отчёт о доставке','В личном кабинете можно проверить статус отправки и расходы на сообщения.']
]
$('#blog .track').innerHTML=posts.map(([title],i)=>`<button class="news" data-post="${i}"><small>${i===0?'12 НОЯБРЯ':'РАПОРТО'}</small>${title}<small>${i===0?'СОБЫТИЕ':'ОБЗОР'}</small></button>`).join('')
const stories = ["Интегрировали СМС-рассылки с SAS CRM, автоматизировали передачу данных и сбор статусов доставки. Теперь команда тратит меньше времени на подготовку кампаний и больше — на работу с аудиторией.","Объединили сервисные и информационные рассылки на одной платформе. Настроили автоматическую отправку уведомлений и контроль доставки сообщений абонентам.","Настроили отправку одноразовых кодов для подтверждения операций и входа в личный кабинет. Обеспечили стабильную доставку сообщений в периоды пиковых нагрузок."]
const stats = [['Лэтуаль','В 4 раза','Быстрее готовят рассылку —<br>30 минут вместо двух часов.'],['Ростелеком','99,8%','Уровень доставки сервисных<br>сообщений.'],['Уралсиб','До 3 секунд','Среднее время доставки кода<br>подтверждения.']]
$('#cases .track').innerHTML = stories.map((s,i)=>{
 const n=i, [name,metric,detail]=stats[n]
 return `<button class="story" data-case="${n}"><img src="assets/brand${n}.png" alt="${name}"><span>${s}</span><h3>${metric}</h3><p>${detail}</p></button>`
}).join('')
// Show the next slide at the right edge, without adding a duplicate tab stop.
function addPeek(track){
 const peek=track.firstElementChild.cloneNode(true)
 peek.inert=true
 peek.classList.add('peek')
 track.append(peek)
}
addPeek($('#cases .track'))
const caseDetails = [
 'Задача — сократить подготовку СМС-кампании.\n\nСвязали SAS CRM с платформой. Данные для отправки поступают автоматически, статусы доставки возвращаются в CRM.\n\nПодготовка занимает 30 минут вместо двух часов. Команда экономит 90 минут на каждой кампании.',
 'Задача — управлять сервисными и информационными рассылками в одном месте.\n\nОтправку уведомлений автоматизировали. По статусам доставки команда может проверять, какие сообщения дошли до абонентов.\n\nДоставка сервисных сообщений — 99,8%.',
 'Задача — быстро подтверждать вход в личный кабинет и операции в периоды пиковой нагрузки.\n\nНастроили отправку одноразовых кодов для обоих сценариев.\n\nСреднее время доставки кода — до 3 секунд.'
]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('.carousel').forEach(section=>{
 const track=section.querySelector('.track')
 section.insertAdjacentHTML('beforeend','<div class="controls"><button aria-label="Назад"></button><button aria-label="Вперёд"></button></div>')
 let moving=false
 section.querySelectorAll('.controls button').forEach((btn,forward)=>btn.onclick=async()=>{
  if(moving)return
  moving=true
  const gap=parseFloat(getComputedStyle(track).columnGap)
  const step=parseFloat(getComputedStyle(track.firstElementChild).width)+gap
  track.querySelector(".peek")?.remove()
  const preview=track.firstElementChild.cloneNode(true)
  preview.inert=true
  track.scrollLeft=0
  if(forward)track.append(preview)
  else track.prepend(track.lastElementChild)
  if(section.id==='cases'){
   const tail=track.children[forward?1:0].cloneNode(true)
   tail.inert=true
   tail.classList.add('peek')
   track.append(tail)
   if(!forward){const extra=track.children[1].cloneNode(true);extra.classList.add('tail-copy');extra.inert=true;track.append(extra)}
  }
  const items=[...track.children]
  const animations=reduced.matches?[]:items.map(el=>el.animate([
    {transform:'translateX('+(forward?0:-step)+'px)'},
    {transform:'translateX('+(forward?-step:0)+'px)'}
  ],{duration:380,easing:'cubic-bezier(.22,.7,.25,1)'}))
  await Promise.allSettled(animations.map(a=>a.finished))
  track.querySelector('.peek')?.remove()
  preview.remove()
  track.querySelector('.tail-copy')?.remove()
  if(forward)track.append(track.firstElementChild)
  if(section.id==='cases')addPeek(track)
  moving=false
 })
})
$('ol').innerHTML = [
 ['Заявка','Оставляете заявку на сайте'],
 ['Консультация','Менеджер связывается с вами<br>и обсуждает задачу'],
 ['Подключение','Настраиваем нужные каналы: по API<br>или через веб-интерфейс'],
 ['Запуск и сопровождение','Вы начинаете отправку, менеджер рядом']
].map(([title,d],i)=>`<li data-step="${i+1}"><h3>${title}</h3><p>${d}</p></li>`).join('')
const stepList=$('#steps ol')
const steps=[...stepList.children]
function highlight(){
 const top=stepList.getBoundingClientRect().top
 if(top>innerHeight+20||top<-1300)return
 const heights=steps.map(el=>el.offsetTop)
 const weights=heights.map((offset,i)=>{
  if(!i)return 1
  const p=Math.min(1,Math.max(0,(Math.min(innerHeight*.47,370)-top-offset)/190))
  return p*p*(3-2*p)
 })
 steps.forEach((el,i)=>{
  const strength=weights[i]-(weights[i+1]||0)
  el.style.setProperty('--visibility',(.31+.69*strength).toFixed(3))
  el.classList.toggle('active',strength>=.5)
 })
}
highlight()
window.addEventListener('scroll',highlight,{passive:true})
window.addEventListener('resize',highlight)
window.addEventListener('load',highlight)
$('.benefits').innerHTML = [
 ['Личный кабинет','Отчёты и дашборды: что отправлено, что нет, сколько потрачено'],
 ['Персональный<br>менеджер','Закреплён за вашей компанией'],
 ['Академия<br>Рапорто','Научим работать с продуктами']
].map(([t,d],i)=>`<button><img height="48" src="assets/icon${i}.png" alt=""><span>${t}</span><p>${d}</p></button>`).join('')
const dialog=$('dialog')
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.querySelectorAll('details[open]').forEach(d=>{
  if(d.contains(document.activeElement))d.querySelector('summary').focus()
  d.open=false
 })
})
function show(title,text,cta=false){
 $('dialog h3').innerText=title
 $('dialog p').innerText=text
 $('dialog a').hidden=!cta
 dialog.showModal()
}
document.addEventListener('click',e=>{
 document.querySelectorAll('details').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false})
 const b=e.target.closest('button')
 if(e.target.closest('dialog')){
  if(e.target.closest('a,button'))dialog.close()
  return
 }
 if(!b||b.closest('.controls')||b.matches('[type=submit]'))return
 if(b.matches('.card,.benefits button'))return show(b.querySelector('span').innerText,b.querySelector('p').innerText,true)
 if(b.matches('.story'))return show(stats[b.dataset.case][0],caseDetails[b.dataset.case],true)
 if(b.matches('.news'))return show(...posts[b.dataset.post],true)
 if(b.matches('.blogcard'))return show('Все статьи',posts.map(([t])=>t).join('\n'))
 if(b.matches('.product .action'))return show('Все продукты',products.map(p=>p[0].replace('<br>',' ')).join('\n'),true)
 if(b.matches('#cases .action'))return show('Все кейсы',stats.map(s=>s.slice(0,2).join(' — ')).join('\n'))
 if(b.matches('#security .action'))return show('Инфраструктура',[...document.querySelectorAll('#security .card p')].map(p=>p.innerText).join('\n'),true)
 show(b.innerText.replace('↗',''),'Для этого раздела пока нет отдельной страницы в демоверсии.')
})
$('form').onsubmit=e=>{
 e.preventDefault()
 show('Заявка не отправлена','Это демоверсия. Поля заполнены, но отправка на сервер пока не подключена.')
}

// The 17 strips share the original artwork's 1440 × 833 coordinate space.
function animateWave(){
 const home=$('#home')
 const canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d',{alpha:false})
 if(!ctx||!window.IntersectionObserver)return
 const source=new Image()

 const cycle=12000
 const tau=2*Math.PI
 let visible=false,frame=0,last=0,elapsed=0
 canvas.width=1440
 canvas.height=833
 canvas.hidden=true
 canvas.setAttribute('aria-hidden','true')
 canvas.style.cssText='position:absolute;left:0;width:100%;height:auto;pointer-events:none'
 function draw(ms){
  const phase=tau*ms/cycle
  ctx.fillStyle='#090909'
  ctx.fillRect(0,0,1440,833)
  for(let i=0;i<17;i++){
   const left=Math.max(0,i*88-5)
   const width=Math.min(1440,i*88+83)-left
   // Two harmonics share a period. Keep the edges quiet near the navigation.
   const envelope=.57+.43*Math.sin(Math.PI*i/16)
   const y=envelope*(30*Math.sin(phase-i*.43)+5*Math.sin(2*phase-i*.62))
   if(y>0)ctx.drawImage(source,left,0,width,1,left,0,width,Math.ceil(y)+1)
   ctx.drawImage(source,left,0,width,833,left,y,width,833)
   if(i===0){
    ctx.fillStyle='#745aff'
    ctx.beginPath()
    ctx.ellipse(39,357+y,44,8,0,0,tau)
    ctx.fill()
   }
  }
 }
 function tick(now){
  elapsed=(elapsed+Math.max(0,now-last))%cycle
  last=now
  draw(elapsed)
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame)
  canvas.hidden=reduced.matches
  if(!visible||document.hidden||reduced.matches)return
  last=performance.now()
  tick(last)
 }
 source.onload=()=>{
  draw(0)
  home.prepend(canvas)
  reduced.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   sync()
  }).observe(home)
 }
 source.src='assets/wave.png'
}
animateWave()


function pixelEdge(img){
 const wrap=document.createElement('div')
 wrap.className='pixel-edge'
 img.before(wrap)
 const canvas=document.createElement('canvas')
 canvas.width=1440
 canvas.height=Number(img.getAttribute('height'))
 canvas.setAttribute('aria-hidden','true')
 wrap.append(img,canvas)
 const ctx=canvas.getContext('2d')
 const reverse=img.src.endsWith('bottom.png')
 const h=canvas.height
 // Lowercase marks round tiles. The bottom seam mirrors the entrance.
 const grid=img.src.endsWith('foot.png')?[
  '...v......y..........y..','....Y.YY.V....v....y....','..VYv.....Y...........Y.',
  'vYy.Y.......YY....V..vyV','.Y.YV.YY.VY..VVYYYYV..Y.'
 ]:[
  '...v......y..........y..','....Y.YY.Y....v....Y....','..VYy.....Y...........Y.',
  'vYy.Y.......YY....Y..vyV','.Y.YY.YY.YY..YYYYYYY..Y.'
 ]
 if(reverse)grid.reverse()
 let previous=-1
 function render({progress:p}){
  if(!img.naturalWidth||!ctx)return
  const frame=Math.round(p*120)
  if(frame===previous)return
  previous=frame
  ctx.clearRect(0,0,1440,h)
  ctx.fillStyle='#ffb200'
  // Preserve the artwork's exact 61.44px grid and cropped outer columns.
  for(let i=0;i<24;i++){
   const x=Math.max(0,Math.round(719.5+(i-12)*61.44))
   const w=Math.min(1440,Math.round(719.5+(i-11)*61.44))-x
   const phase=(i*7%13)/13
   const local=gsap.utils.clamp(0,1,(frame/120-phase*.23)/.77)
   const shift=Math.round((1-2*local)*(1+i%2))
   for(let row=0;row<5;row++){
    const source=row-shift
    const tile=grid[source]?.[i]??((reverse?source<0:source>=5)?'Y':'.')
    if(tile==='.')continue
    const y=Math.round(row*h/5)
    const height=Math.round((row+1)*h/5)-y
    ctx.fillStyle=tile.toUpperCase()==='Y'?'#ffb200':'#7d66fe'
    if(tile===tile.toUpperCase())ctx.fillRect(x,y,w,height)
    else{
     ctx.beginPath()
     ctx.arc(719.5+(i-11.5)*61.44,y+height/2,30.72,0,Math.PI*2)
     ctx.fill()
    }
   }
  }
  wrap.classList.add('ready')
 }
 const trigger=ScrollTrigger.create({trigger:wrap,start:'top bottom',end:'bottom top',onUpdate:render,onRefresh:render})
 const ready=()=>render(trigger)
 img.addEventListener('load',ready)
 ready()
 return ()=>{img.removeEventListener('load',ready);wrap.replaceWith(img)}
}

function setupMotion(){
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  const lenis=new Lenis({lerp:.115,anchors:true,prevent:el=>el.tagName==='DIALOG'})
  const tick=t=>lenis.raf(t*1000)
  gsap.ticker.add(tick)
  const refresh=()=>{lenis.resize();ScrollTrigger.refresh();highlight()}
  document.fonts.addEventListener('loadingdone',refresh)
  lenis.on('scroll',ScrollTrigger.update)
  const edges=gsap.utils.toArray('main>img').map(pixelEdge)
  const layers=gsap.utils.toArray('.product').map(section=>{
   const layer=document.createElement('div')
   layer.className='motion-layer'
   const anchor=document.createElement('div')
   anchor.id=section.id
   section.classList.add('slide-'+section.id)
   section.removeAttribute('id')
   section.before(anchor,layer)
   layer.append(section)
   return layer
  })
  function measure(){
   for(const layer of layers)layer.style.setProperty('--pin',Math.min(0,innerHeight-layer.offsetHeight)+'px')
  }
  measure()
  ScrollTrigger.addEventListener('refreshInit',measure)
  layers.slice(0,-1).forEach((layer,i)=>{
   const next=layers[i+1].previousElementSibling
   gsap.to(layer.firstElementChild,{
    scale:.7,rotationX:40,rotationZ:i?2:-2,ease:'power1.in',
    scrollTrigger:{trigger:next,start:()=> 'top '+Math.min(innerHeight,layer.offsetHeight)+'px',
     end:'top top',scrub:true,invalidateOnRefresh:true}
   })
  })
  gsap.utils.toArray('.divider').forEach(line=>{
   const distance=()=>line.clientWidth*.4341
   gsap.timeline({scrollTrigger:{trigger:line,start:'center bottom',end:'center 30%',scrub:true,invalidateOnRefresh:true}})
    .to(line,{'--travel':()=>distance()+'px','--round':'0%',duration:1,ease:'power2.inOut'},0)
    .to(line,{'--size':1.55,duration:.5,repeat:1,yoyo:true,ease:'sine.inOut'},0)
    .to(line,{'--receive':0,duration:.3,ease:'sine.inOut'},.45)
    .set(line,{'--travel':'0px','--size':0,'--round':'50%','--receive':1},1)
    .to(line,{'--size':1,duration:.25,ease:'sine.out'},1)
  })
  const masks=gsap.utils.toArray('#security h2,#cases h2,#steps h2').map((title,i)=>{
   const id='signal-'+i
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.style.cssText='position:absolute;width:0;height:0'
   svg.setAttribute('aria-hidden','true')
   svg.innerHTML='<defs><clipPath id="'+id+'"><path/></clipPath></defs>'
   document.body.append(svg)
   const path=svg.querySelector('path')
   function paint({progress:p}){
    if(p>=.999){title.style.clipPath='';return}
    const step=12,w=title.clientWidth,h=title.clientHeight
    let d='M0 0'
    for(let x=0;x<w+step;x+=step){
     const t=gsap.utils.clamp(0,1,(p*1.28-x/w)/.28)
     if(!t)break
     const r=9*t*t*(3-2*t)
     if(t===1){d='M-10 -10H'+(x+6)+'V'+(h+10)+'H-10Z';continue}
     for(let y=0;y<h+step;y+=step)d+='M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 1 '+2*r+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0'
    }
    path.setAttribute('d',d)
    title.style.clipPath='url(#'+id+')'
   }
   ScrollTrigger.create({trigger:title.closest('.step-rail')||title,start:'top 100%',end:'top 82%',onUpdate:paint,onRefresh:paint})
   return ()=>{svg.remove();title.style.clipPath=''}
  })
  ScrollTrigger.refresh()
  highlight()
  return ()=>{
   document.fonts.removeEventListener('loadingdone',refresh)
   gsap.ticker.remove(tick)
   lenis.destroy()
   ScrollTrigger.removeEventListener('refreshInit',measure)
   layers.forEach(layer=>{
    const section=layer.firstElementChild
    const anchor=layer.previousElementSibling
    section.id=anchor.id
    section.classList.remove('slide-'+section.id)
    anchor.remove()
    layer.replaceWith(section)
   })
   edges.forEach(clear=>clear())
   masks.forEach(clear=>clear())
  }
 })
}
if(window.gsap&&window.ScrollTrigger&&window.Lenis)setupMotion()
