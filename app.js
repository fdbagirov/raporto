const $ = s => document.querySelector(s)
const products = [
 ['SMS','Рассылки и коды входа без приложения'],
 ['Push (RPNS)','Сервисные и рекламные push в приложении'],
 ['Telegram Gateway','Коды входа и регистрации в Telegram'],
 ['Flash call','Подтверждение номера по последним цифрам звонка'],
 ['Уведомления VK','Статусы заказов, платежи и записи во ВКонтакте'],
 ['MAds','Запуск и оплата кампаний в одном кабинете'],
 ['Мобильная реклама','SMS-реклама по данным мобильных операторов'],
 ['Telegram Ads','Реклама в Telegram по данным Telegram и МТС'],
 ['VK Реклама','Реклама в сервисах VK с сопровождением'],
 ['Яндекс Директ','Реклама в поиске и рекламной сети Яндекса'],
 ['Короткий номер','Двусторонние SMS: опросы и ответы клиентов'],
 ['HLR-сервис','Проверка номеров перед рассылкой'],
 ['Аналитика<br>данных ОФД','Анализ покупок по данным кассовых чеков']
]
const card = ([title, description]) => `<button class="card"><span>${title}</span><p>${description}</p></button>`
const categories = [
 ['Коммуникация<br>с клиентами и авторизация','<strong>Сервисные и транзакционные<br>уведомления,</strong> маркетинговые<br>коммуникации и подтверждение номеров'],
 ['Привлечение клиентов<br>и монетизация аудитории','Сервисные и транзакционные уведомления,<br><strong>маркетинговые коммуникации</strong><br>и подтверждение номеров телефонов'],
 ['Усилить работу других<br>продуктов Рапорто','<strong>Двусторонняя SMS-коммуникация,</strong><br>проверка номеров и аналитика<br>данных ОФД.']
]
$('#products').innerHTML = categories.map(([title,desc],i)=>`
<section class="product" id="p${i+1}">
 <div class="dots">${'<i></i>'.repeat(i+1)}</div>
 <h2><em>0${i+1}</em>${title}</h2>
 <div class="caption"><small>Прямой канал к клиенту</small><p>${desc}</p></div>
 <div class="cards">${products.slice(i*5,i*5+5).map(([name,d],k)=>`<button class="card"><img width="128" height="96" src="assets/product-${5*i+k}.svg" alt=""><span>${name}</span><p>${d}</p></button>`).join('')}</div>
 <button class="action">Смотреть все</button>
</section>`).join('')
$('#security .cards').innerHTML = [
 ['Проверяем трафик','Определяем источник и сообщаем о подозрительном трафике.'],
 ['Обрабатываем<br>на своей платформе','Храним данные в защищённых дата-центрах по России.'],
 ['Передаём оператору<br>напрямую','Отправляем сообщения без посредников.'],
 ['Держим запасные каналы','Автоматически включаем резервный маршрут.'],
 ['Доводим до клиента','Подключаем СМС, мессенджер или push.']
].map(card).join('')
// Sample dates for the desktop prototype.
const posts = [
 {date:'12 НОЯБРЯ',tag:'МАРШРУТИЗАЦИЯ',title:'Что происходит, если основной канал недоступен',text:'Резервный маршрут позволяет доставить сообщение через другой канал. Например, если push недоступен, можно отправить СМС.'},
 {date:'8 НОЯБРЯ',tag:'FLASH CALL',title:'Как подтвердить номер звонком',text:'Flash call позволяет подтвердить номер телефона с помощью входящего звонка.'},
 {date:'5 НОЯБРЯ',tag:'PUSH',title:'Когда использовать push',text:'Push подходит для уведомлений о событиях в приложении и для возвращения пользователей.'},
 {date:'30 ОКТЯБРЯ',tag:'TELEGRAM',title:'Как отправить код в Telegram',text:'Telegram Gateway позволяет передать код подтверждения в мессенджер.'},
 {date:'24 ОКТЯБРЯ',tag:'ВКОНТАКТЕ',title:'Как сообщать об оплате во ВКонтакте',text:'Сервисные сообщения позволяют уведомить клиента об оплате или изменении статуса заказа.'},
 {date:'21 ОКТЯБРЯ',tag:'СМС',title:'Для чего нужен короткий номер',text:'На короткий номер клиенты могут отправлять ответные СМС.'},
 {date:'16 ОКТЯБРЯ',tag:'HLR',title:'Как проверить актуальность номера',text:'HLR-сервис помогает проверить мобильные номера перед отправкой сообщений.'},
 {date:'10 ОКТЯБРЯ',tag:'АНАЛИТИКА',title:'Что показывает отчёт о доставке',text:'В личном кабинете можно проверить статус отправки и расходы на сообщения.'}
]
$('#blog .track').innerHTML=posts.map(({title,date,tag},i)=>
 `<button class="news" data-post="${i}"><small>${date}</small>${title}<small>${tag}</small></button>`
).join('')
const stories = ["Интегрировали СМС-рассылки с SAS CRM, автоматизировали передачу данных и сбор статусов доставки. Теперь команда тратит меньше времени на подготовку кампаний и больше — на работу с аудиторией.","Объединили сервисные и информационные рассылки на одной платформе. Настроили автоматическую отправку уведомлений и контроль доставки сообщений абонентам.","Настроили отправку одноразовых кодов для подтверждения операций и входа в личный кабинет. Обеспечили стабильную доставку сообщений в периоды пиковых нагрузок."]
const stats = [['Лэтуаль','В 4 раза','Быстрее готовят рассылку —<br>30 минут вместо двух часов.'],['Ростелеком','99,8%','Уровень доставки сервисных<br>сообщений.'],['Уралсиб','До 3 секунд','Среднее время доставки кода<br>подтверждения.']]
$('#cases .track').innerHTML = stories.map((s,i)=>{
 const n=i, [name,metric,detail]=stats[n]
 return `<button class="story" data-case="${n}"><img src="assets/brand${n}.svg" alt="${name}"><span>${s}</span><h3>${metric}</h3><p>${detail}</p></button>`
}).join('')
// Show the next slide at the right edge, without adding a duplicate tab stop.
function addPeek(track){
 const peek=track.firstElementChild.cloneNode(true)
 peek.querySelectorAll('.signal-text').forEach(group=>group.replaceWith(group.textContent))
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
// Stop the sticky group at the last divider, excluding the line beneath it.
// Layout offsets ignore the transient translation of the incoming text.
const stepRail=$('#steps .step-rail')
const lastStep=stepList.lastElementChild
const lastCopy=lastStep.querySelector('p')
function alignStepRail(){
 const end=lastStep.offsetTop+lastCopy.offsetTop+lastCopy.offsetHeight
 stepRail.style.height=end+'px'
}
alignStepRail()
const stepLayout=new ResizeObserver(alignStepRail)
for(const el of [stepList,lastStep.querySelector('h3'),lastCopy])stepLayout.observe(el)
// Keep the line, markers and copy on a single reversible scroll position.
const clampStep=value=>Math.max(0,Math.min(1,value))
const easeStep=value=>{
 const t=clampStep(value)
 return t*t*(3-2*t)
}
let lastStepFrame
function highlight(){
 const {top,height}=stepList.getBoundingClientRect()
 if(!height)return
 const unit=height/74
 const cursor=Math.min(innerHeight*.35,19*unit)-top
 const fill=clampStep(cursor/height)
 // Skip repeated writes while the section is outside the viewport.
 const frame=fill+':'+height+':'+innerHeight
 if(frame===lastStepFrame)return
 lastStepFrame=frame
 const centers=steps.map(step=>step.offsetTop+1.25*unit)
 const handoff=Math.min(12*unit,innerHeight*.24)
 const travel=Math.min(2.5*unit,innerHeight*.055)
 const transitions=centers.map((center,i)=>i?(cursor-center)/handoff+.68:2)
 stepList.style.setProperty('--progress',fill.toFixed(5))
 steps.forEach((step,i)=>{
  const enter=transitions[i],exit=transitions[i+1]??-1
  const titleIn=easeStep(enter/.84),titleOut=easeStep(exit/.84)
  const copyIn=easeStep((enter-.16)/.84),copyOut=easeStep((exit-.16)/.84)
  const set=(name,value)=>step.style.setProperty(name,value.toFixed(4))
  set('--title-opacity',.32+.68*(titleIn-titleOut))
  set('--copy-opacity',.32+.68*(copyIn-copyOut))
  set('--title-y',travel*(1-titleIn-titleOut))
  set('--copy-y',travel*(1-copyIn-copyOut))
  const focus=easeStep((enter-.28)/.44)-easeStep((exit-.28)/.44)
  set('--focus',focus)
  step.style.setProperty('--ink',focus>.39?'#101010':'#fff')
  step.classList.toggle('active',enter>=.5&&exit<.5)
 })
}
reduced.addEventListener('change',highlight)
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
 if(window.gsap&&window.ScrollTrigger&&!reduced.matches){
  const reset=dotTitle($('dialog h3'))
  dialog.addEventListener('close',reset,{once:true})
 }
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
 if(b.matches('.news')){
  const {title,text}=posts[b.dataset.post]
  return show(title,text,true)
 }
 if(b.matches('.blogcard'))return show('Все статьи',posts.map(post=>post.title).join('\n'))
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
 const canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d')
 if(!ctx)return ()=>{}
 const wrap=document.createElement('div')
 wrap.className='pixel-edge'
 canvas.setAttribute('aria-hidden','true')
 img.before(wrap)
 wrap.append(img,canvas)

 // Each occupied cell of the Figma artwork is one independent shape.
 // Lowercase symbols are circles. The exit mirrors the entrance vertically.
 const footer=img.src.endsWith('foot.png')
 const reverse=img.src.endsWith('bottom.png')
 const origin=footer?724.5:719.5
 const grid=footer?[
  '...v......y..........y..','....Y.YY.V....v....Y....','..VYv.....Y...........Y.',
  'vYy.Y.......YY....V..vyV','.Y.YV.YY.VY..VVYYYYV..Y.'
 ]:[
  '...v......y..........y..','....Y.YY.Y....v....Y....','..VYy.....Y...........Y.',
  'vYy.Y.......YY....Y..vyV','.Y.YY.YY.YY..YYYYYYY..Y.'
 ]
 if(reverse)grid.reverse()
 // Build outwards from the yellow edge. Below cases, play this list backwards.
 const tiles=[]
 for(let row=4;row>=0;row--){
  for(let col=0;col<grid[row].length;col++){
   const symbol=grid[row][col]
   if(symbol==='.')continue
   const phase=(col*13+row*7+col*row*3)%29
   tiles.push({col,row,order:(reverse?row:4-row)*20+phase,
    round:symbol===symbol.toLowerCase(),
    color:symbol.toUpperCase()==='Y'?'#ffb200':'#7d66fe'})
  }
 }
 tiles.sort((a,b)=>a.order-b.order)
 const state={progress:0}
 let visible=-1
 function render(){
  const progress=reverse?1-state.progress:state.progress
  const count=Math.min(tiles.length,Math.floor(progress*tiles.length/.92))
  if(visible===count)return
  visible=count
  ctx.clearRect(0,0,canvas.width,canvas.height)
  for(let i=0;i<count;i++){
   const {x,y,right,bottom,round,color}=tiles[i]
   ctx.fillStyle=color
   if(round){
    ctx.beginPath()
    ctx.arc((x+right)/2,(y+bottom)/2,Math.min(right-x,bottom-y)/2,0,Math.PI*2)
    ctx.fill()
   }else{
    ctx.fillRect(x,y,right-x,bottom-y)
   }
  }
 }
 function measure(){
  const box=wrap.getBoundingClientRect()
  const ratio=Math.min(devicePixelRatio,2,4096/Math.max(1,box.width))
  canvas.width=Math.round(box.width*ratio)
  canvas.height=Math.round(box.height*ratio)
  // Reuse the same rounded boundary on either side of every join.
  const x=col=>Math.round((origin+(col-12)*61.44)*canvas.width/1440)
  const y=row=>Math.round(row*canvas.height/5)
  for(const tile of tiles){
   tile.x=x(tile.col)
   tile.right=x(tile.col+1)
   tile.y=y(tile.row)
   tile.bottom=y(tile.row+1)
  }
  visible=-1
  render()
 }
 measure()
 const tween=gsap.to(state,{progress:1,ease:'none',onUpdate:render,
  scrollTrigger:{trigger:wrap,start:reverse?'bottom 95%':'top bottom',
   end:reverse?'top 4%':'center 28%',scrub:.6,onRefresh:measure}})
 wrap.classList.add('ready')
 return ()=>{tween.scrollTrigger?.kill();tween.kill();wrap.replaceWith(img)}
}

// Precompute a repeatable subdivision sequence for each glyph size.
function glyphFrames(cols,rows,depth,seed){
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function pack(limit){
  const cells=new Set(),out=[]
  for(let size=limit;size;size--)
   for(let y=0;y<=rows-size;y++)for(let x=0;x<=cols-size;x++){
    const ids=[]
    for(let b=0;b<size;b++)for(let a=0;a<size;a++)ids.push((y+b)*cols+x+a)
    if(ids.some(id=>cells.has(id)))continue
    ids.forEach(id=>cells.add(id))
    if(random()<.63||!out.length)out.push([x,y,size])
   }
  return out
 }
 const big=pack(4)
 let parts=pack(2)
 const frames=[big,big,parts]
 for(let frame=1;frame<3*depth;frame++){
  parts=parts.flatMap(([x,y,d])=>{
   if(d<=2**(2-depth)||random()>.32)return [[x,y,d]]
   const half=d/2
   return [[x,y,half],[x+half,y,half],[x,y+half,half],[x+half,y+half,half]].filter((_,i)=>!i||random()>.28)
  })
  frames.push(parts)
 }
 return frames
}
function dotTitle(title){
 const originals=[]
 const chars=[]
 const walker=document.createTreeWalker(title,NodeFilter.SHOW_TEXT)
 while(walker.nextNode())if(!walker.currentNode.parentElement.closest('em'))originals.push(walker.currentNode)
 for(const node of originals){
  const group=document.createElement('span')
  group.className='signal-text'
  group.setAttribute('aria-label',node.data)
  for(const char of node.data){
   if(/\s/.test(char)){group.append(char);continue}
   const el=document.createElement('span')
   el.className='signal-char'
   el.setAttribute('aria-hidden','true')
   el.textContent=char
   group.append(el)
   chars.push({el,char,frame:-2})
  }
  node.replaceWith(group)
 }
 if(!chars.length)return ()=>{}
 const timer={t:0}
 const pen=document.createElement('canvas').getContext('2d')
 const delay=Math.min(.03214,.929/Math.max(1,chars.length-1))
 let duration=0
 function measure(){
  const style=getComputedStyle(title)
  pen.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
  const cap=pen.measureText('H').actualBoundingBoxAscent||parseFloat(style.fontSize)*.72
  const unit=cap/4
  let depth=1
  while(depth<4&&unit*2/2**depth>=6)depth++
  duration=0
  chars.forEach((g,i)=>{
   const m=pen.measureText(g.char)
   const w=Math.max(1,Math.round((m.actualBoundingBoxLeft+m.actualBoundingBoxRight)/unit))
   const h=Math.max(1,Math.round((m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)/unit))
   g.canvas?.remove()
   g.canvas=null
   g.frames=glyphFrames(w,h,depth,(i+1)*7919+g.char.codePointAt(0))
   g.start=i*delay+((i*17)%23)*.00092
   g.step=.035714*(.62+((i*13+7)%31)/40)
   g.width=unit*w
   g.height=unit*h
   g.unit=unit
   g.color=style.color
   g.frame=-2
   duration=Math.max(duration,g.start+g.frames.length*g.step)
  })
  paint()
 }
 function paint(){
  for(const g of chars){
   const frame=timer.t<=0?-1:timer.t>=1?g.frames.length:Math.min(g.frames.length,Math.max(-1,Math.floor((timer.t*duration-g.start)/g.step)))
   if(frame===g.frame)continue
   g.frame=frame
   const complete=timer.t===1||frame===g.frames.length
   g.el.style.visibility=complete?'':'hidden'
   if(complete||frame<0){
    g.canvas?.remove()
    g.canvas=null
    continue
   }
   if(!g.canvas){
    const c=g.canvas=document.createElement('canvas')
    c.width=Math.ceil(2*g.width)
    c.height=Math.ceil(2*g.height)
    c.style.width=g.width+'px'
    c.style.height=g.height+'px'
    g.el.append(c)
   }
   const ctx=g.canvas.getContext('2d')
   ctx.clearRect(0,0,g.canvas.width,g.canvas.height)
   ctx.fillStyle=g.color
   ctx.beginPath()
   for(const [x,y,size] of g.frames[frame]){
    const r=size*g.unit,cx=x*2*g.unit+r,cy=y*2*g.unit+r
    ctx.moveTo(cx+r,cy)
    ctx.arc(cx,cy,r,0,Math.PI*2)
   }
   ctx.fill()
  }
 }
 measure()
 const tween=gsap.to(timer,{t:1,duration,ease:'none',paused:true,onUpdate:paint})
 if(title.closest('dialog'))tween.play()
 else{
  const hero=title.matches('h1')
  ScrollTrigger.create({trigger:title.closest('.step-rail')||title,start:hero?'top bottom':'clamp(top 75%)',end:'bottom top',
   onEnter:()=>tween.play(),onLeave:()=>tween.progress(1).pause(),
   onEnterBack:()=>tween.progress(1).pause(),onLeaveBack:()=>tween.reverse(),
   onRefresh:self=>{
    measure()
    if(self.progress===1)tween.progress(1).pause()
    else if(self.progress>0||hero||self.start>=ScrollTrigger.maxScroll(window)&&window.scrollY>=self.start)tween.play()
    else tween.progress(0).pause()
   }})
 }
 return ()=>{
  tween.kill()
  title.querySelectorAll('.signal-text').forEach(group=>group.replaceWith(group.textContent))
 }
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
   gsap.to(layer.firstElementChild,{opacity:0,ease:'power1.in',
    scrollTrigger:{trigger:next,start:'top 20%',end:'top -30%',scrub:true}})

  })
  gsap.utils.toArray('.divider').forEach(line=>{
   gsap.fromTo(line,{'--spread':0},{'--spread':1,ease:'sine.inOut',
    scrollTrigger:{trigger:line,start:'center 88%',end:'center 32%',scrub:true}})
  })
  const masks=gsap.utils.toArray('main h1,main h2,main h3').filter(t=>!t.closest('.peek,#about')).map(dotTitle)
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

// Scroll drives each illustration. Crossing a segment boundary cues the word masks.
function platformShowcase(){
 const root=$('#about')
 const titles=[...root.querySelectorAll('h3')]
 const views=[...root.querySelectorAll('.scenes svg')]
 const bars=[...root.querySelectorAll('.meter b')]
 const words=titles.map(title=>{
  title.setAttribute('aria-label',[...title.childNodes].map(n=>n.nodeName==='BR'?' ':n.textContent).join(''))
  for(const node of [...title.childNodes]){
   if(node.nodeType!==3)continue
   const parts=node.textContent.split(' ').map((word,i)=>{
    const mask=document.createElement('span')
    mask.className='mask'
    const inner=document.createElement('span')
    inner.className='word'
    inner.textContent=word
    mask.append(inner)
    return i?[' ',mask]:[mask]
   })
   node.replaceWith(...parts.flat())
  }
  return [...title.querySelectorAll('.word')]
 })
 const marker=root.querySelector('.traveller'),cells=root.querySelectorAll('[data-cell]')
 const orbit=root.querySelector('.orbit'),runners=root.querySelectorAll('.runner')
 const path=[4,3,8,7,12,11,16,15,20]
 const clamp=x=>Math.max(0,Math.min(1,x))
 const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
 function draw(i,p){
  if(i===0){
   const step=p*8
   const a=path[Math.floor(step)],b=path[Math.ceil(step)],u=ease(step%1)
   const x=62.265*((a%5)*(1-u)+(b%5)*u)
   const y=62.265*(Math.floor(a/5)*(1-u)+Math.floor(b/5)*u)
   marker.setAttribute('transform',`translate(${x} ${y})`)
   for(const cell of cells){
    const j=+cell.dataset.cell
    cell.setAttribute('rx',27.455*(1-ease((step-j+.26)/.26)))
   }
  }else if(i===1){
   orbit.setAttribute('transform',`rotate(${180*ease(p)} 329 266.5)`)
  }else{
   // Invert the x coordinate of Figma's cubic-bezier(.25,0,.75,1).
   let u=p
   for(let j=0;j<4;j++)u-=(u*(.75+u*(.75-.5*u))-p)/(.75+1.5*u*(1-u))
   const x=140*u*u*(3-2*u)-70
   for(const body of runners)body.setAttribute('transform',`translate(${x} ${.75*(Math.cos(4*Math.PI*p)-1)})`)
  }
 }
 let active=-1
 const easing='cubic-bezier(.65,0,.35,1)'
 function select(next){
  const prev=active
  active=next
  const animate=!reduced.matches&&prev>=0&&Math.abs(next-prev)===1&&
   !views[prev].getAnimations().some(a=>a.playState==='running')
  titles.forEach((title,i)=>{
   const view=views[i],selected=i===next
   const switching=animate&&(selected||i===prev)
   title.setAttribute('aria-hidden',String(!selected))
   bars[i].classList.toggle('current',selected)
   for(const el of [view,...words[i]])el.getAnimations().forEach(a=>a.cancel())
   title.style.visibility=view.style.visibility=selected||switching?'visible':'hidden'
   if(!switching)return
   words[i].forEach((word,k)=>{
    word.animate([
     {transform:selected?'translateY(105%)':'translateY(0)'},
     {transform:selected?'translateY(0)':'translateY(-105%)'}
    ],{duration:350,delay:k*10+(selected?100:0),easing,fill:'both'})
   })
   // Exchange scenes in place so the artwork never flies across the panel.
   const fade=view.animate(selected?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],
    {duration:420,delay:selected?140:0,easing:'cubic-bezier(.42,0,.58,1)',fill:'both'})
   fade.onfinish=()=>{
    if(fade.playState!=='finished')return
    if(active!==i)title.style.visibility=view.style.visibility='hidden'
    fade.cancel()
   }
  })
 }
 function update(progress){
  const pos=clamp(progress)*titles.length
  const next=Math.min(titles.length-1,Math.floor(pos))
  if(active!==next)select(next)
  bars.forEach((bar,i)=>{
   const p=clamp(pos-i)
   bar.firstElementChild.style.transform='scaleX('+p+')'
   draw(i,reduced.matches?[0,0,.5][i]:p)
  })
 }
 function measure(){
  const box=root.getBoundingClientRect()
  update(-box.top/Math.max(1,box.height-innerHeight))
 }
 measure()
 if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.create({trigger:root,start:'top top',end:'bottom bottom',onUpdate:s=>update(s.progress),onRefresh:measure})
 }else{
  addEventListener('scroll',measure,{passive:true})
  addEventListener('resize',measure)
 }
 reduced.addEventListener('change',()=>{active=-1;measure()})
}
platformShowcase()
