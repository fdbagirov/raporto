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
 <div class="caption"><small>■　 Прямой канал к клиенту</small><p>${desc}</p></div>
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
 return `<button class="story" data-case="${n}"><img src="assets/brand${n}.png" alt="${name}">${s}<h3>${metric}</h3><p>${detail}</p></button>`
}).join('')
const caseDetails = [
 'Задача — сократить подготовку СМС-кампании.\n\nСвязали SAS CRM с платформой. Данные для отправки поступают автоматически, статусы доставки возвращаются в CRM.\n\nПодготовка занимает 30 минут вместо двух часов. Команда экономит 90 минут на каждой кампании.',
 'Задача — управлять сервисными и информационными рассылками в одном месте.\n\nОтправку уведомлений автоматизировали. По статусам доставки команда может проверять, какие сообщения дошли до абонентов.\n\nДоставка сервисных сообщений — 99,8%.',
 'Задача — быстро подтверждать вход в личный кабинет и операции в периоды пиковой нагрузки.\n\nНастроили отправку одноразовых кодов для обоих сценариев.\n\nСреднее время доставки кода — до 3 секунд.'
]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('.carousel').forEach(section=>{
 const track=section.querySelector('.track')
 section.insertAdjacentHTML('beforeend','<div class="controls"><button aria-label="Назад">◀</button><button aria-label="Вперёд">▶</button></div>')
 let moving=false
 section.querySelectorAll('.controls button').forEach((btn,forward)=>btn.onclick=async()=>{
  if(moving)return
  moving=true
  const gap=parseFloat(getComputedStyle(track).columnGap)
  const step=track.firstElementChild.getBoundingClientRect().width+gap
  const preview=track.firstElementChild.cloneNode(true)
  preview.inert=true
  track.scrollLeft=0
  if(forward)track.append(preview)
  else track.prepend(track.lastElementChild)
  const items=[...track.children]
  const animations=reduced.matches?[]:items.map(el=>el.animate([
    {transform:'translateX('+(forward?0:-step)+'px)'},
    {transform:'translateX('+(forward?-step:0)+'px)'}
  ],{duration:380,easing:'cubic-bezier(.22,.7,.25,1)'}))
  await Promise.allSettled(animations.map(a=>a.finished))
  preview.remove()
  if(forward)track.append(track.firstElementChild)
  moving=false
 })
})
$('ol').innerHTML = [
 ['Заявка','Оставляете заявку на сайте'],
 ['Консультация','Менеджер связывается с вами<br>и обсуждает задачу'],
 ['Подключение','Настраиваем нужные каналы: по API<br>или через веб-интерфейс'],
 ['Запуск и сопровождение','Вы начинаете отправку, менеджер рядом']
].map(([title,d],i)=>`<li data-step="${i+1}"><h3>${title}</h3><p>${d}</p></li>`).join('')
function highlight(){
 const steps=[...document.querySelectorAll('li')]
 const index=steps.findLastIndex(el=>el.getBoundingClientRect().top<innerHeight*.45)
 steps.forEach((el,i)=>el.classList.toggle('active',i===Math.max(0,index)))
}
highlight()
window.addEventListener('scroll',highlight,{passive:true})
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
function animateDelivery(){
 const home=$('#home')
 const canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d',{alpha:false})
 if(!ctx||!ctx.roundRect||!window.IntersectionObserver)return
 const source=new Image()
 const centers=[357,389,409,417,409,389,357,317,273,229,189,157,137,129,137,157,189]
 const offsets=new Float32Array(17)
 const narrow=matchMedia('(max-width:1100px)')
 const clamp=x=>Math.min(1,Math.max(0,x))
 const bell=x=>Math.exp(-x*x)
 const smooth=x=>clamp(x)**2*(3-2*clamp(x))
 let active=false,frame=0,last=0,elapsed=0,hover=-10,strength=0,pointer=0,replay=false
 canvas.width=1440
 canvas.height=833
 canvas.setAttribute('aria-hidden','true')
 canvas.style.cssText='position:absolute;left:0;width:100%;height:auto;pointer-events:none'
 function position(){canvas.style.top=narrow.matches?'20px':'0'}
 function render(now){
  frame=0
  if(reduced.matches){canvas.hidden=true;return}
  const dt=Math.min(48,now-last)
  last=now
  elapsed+=dt
  const t=elapsed/1000
  // Slow down briefly at the handoff, then accelerate out.
  const phase=clamp((t-.18)/3.45)
  const head=-1+18*phase+0.93*Math.sin(2*Math.PI*phase)
  const ease=1-Math.exp(-dt/105)
  if(hover>=-1)pointer+=(hover-pointer)*ease
  strength+=((hover>=-1?1:0)-strength)*ease
  ctx.fillStyle='#090909'
  ctx.fillRect(0,0,1440,833)
  for(let i=0;i<17;i++){
   const x=i*88-5, left=Math.max(0,x), width=Math.min(1440,x+88)-left
   const d=head-i
   const side=Math.tanh((8-i)*1.3)
   const kick=(bell(d/1.26)-.38*bell((d-2)/1.15))*(1-smooth((t-3.61)/.44))
   const lift=strength*bell((pointer-i)/1.35)
   const enter=replay?0:(1-smooth((t-.026*i)/.76))*52
   const y=offsets[i]=Math.round(side*(kick*32+lift*24-enter))
   if(y>0)ctx.drawImage(source,left,0,width,1,left,0,width,y)
   ctx.drawImage(source,left,0,width,833,left,y,width,833)
   if(i===0){
    ctx.fillStyle='#745aff'
    ctx.beginPath()
    ctx.ellipse(39,357+y,44,8,0,0,Math.PI*2)
    ctx.fill()
   }
   const intensity=bell(d/1.14)*.23*(1-smooth((t-3.61)/.44))+lift*.13
   if(intensity>.002){
    ctx.fillStyle='rgba(255,255,255,'+intensity+')'
    const h=[16,32,48,56,64,80,80,88,88,80,80,80,64,56,48,32,18][i]
    ctx.beginPath()
    ctx.roundRect(x,centers[i]+y-h/2,88,h,i<7?44:i===7?24:16)
    ctx.fill()
   }
  }
  if(head>-.5&&head<16.5){
   const f=Math.max(0,Math.min(15,Math.floor(head)))
   const q=clamp(head-f)
   const height=i=>centers[i]+offsets[i]
   const cy=height(f)+(height(f+1)-height(f))*smooth(q)
   const morph=smooth((head-7.3)/1.4)
   const size=16+12*bell((head-8)/.54)
   ctx.fillStyle='white'
   ctx.beginPath()
   ctx.roundRect(39+88*head-size/2,cy-size/2,size,size,size*(.5-.43*morph))
   ctx.fill()
  }
  if(elapsed<4100||(hover>=-1&&Math.abs(pointer-hover)>.002)||Math.abs(strength-(hover>=-1?1:0))>.002)wake()
 }
 function wake(){
  if(!frame&&active&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(render)
 }
 function sync(){
  cancelAnimationFrame(frame)
  frame=0
  canvas.hidden=true
  if(!active||document.hidden||reduced.matches)return
  last=performance.now()
  elapsed=0
  replay=false
  render(last)
  canvas.hidden=false
 }
 function leave(){hover=-10;wake()}
 source.onload=()=>{
  const styles=document.createElement('style')
  styles.textContent='@media(prefers-reduced-motion:reduce){#home>canvas{display:none}}'
  document.head.append(styles)
  position()
  canvas.hidden=true
  home.prepend(canvas)
  narrow.addEventListener('change',position)
  reduced.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  home.addEventListener('pointermove',e=>{
   const rect=canvas.getBoundingClientRect()
   const x=(e.clientX-rect.left)*1440/rect.width
   const y=(e.clientY-rect.top)*1440/rect.width
   if(e.pointerType==='touch'||y<84||y>490||e.target.closest('header,.hero'))return leave()
   hover=(x-39)/88
   if(strength<.01)pointer=hover
   wake()
  })
  home.addEventListener('pointerleave',leave)
  home.addEventListener('click',e=>{
   if(e.target!==home||elapsed<4100||reduced.matches)return
   const rect=canvas.getBoundingClientRect()
   if((e.clientY-rect.top)*1440/rect.width>490)return
   replay=true
   last=performance.now()
   // Start at the left edge without repeating the initial entrance.
   elapsed=180
   wake()
  })
  new IntersectionObserver(([entry])=>{
   const visible=entry.intersectionRatio>=.3
   if(visible===active)return
   active=visible
   sync()
  },{threshold:[0,.3]}).observe(home)
 }
 source.src='assets/wave.png'
}
animateDelivery()

