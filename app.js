const $ = s => document.querySelector(s)
const fit = () => $('main').style.zoom = Math.max(1024, document.documentElement.clientWidth)/1440
fit()
window.addEventListener('resize', fit)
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
$('#blog .track').innerHTML = '<button class="news"><small>12 НОЯБРЯ</small>Что происходит,<br>если основной канал недоступен<small>СОБЫТИЕ</small></button>'.repeat(9)
const stories = ["Интегрировали СМС-рассылки с SAS CRM, автоматизировали передачу данных и сбор статусов доставки. Теперь команда тратит меньше времени на подготовку кампаний и больше — на работу с аудиторией.","Объединили сервисные и информационные рассылки на одной платформе. Настроили автоматическую отправку уведомлений и контроль доставки сообщений абонентам.","Настроили отправку одноразовых кодов для подтверждения операций и входа в личный кабинет. Обеспечили стабильную доставку сообщений в периоды пиковых нагрузок.","Объединили сервисные и информационные рассылки на одной платформе. Настроили автоматическую отправку уведомлений и контроль доставки сообщений абонентам."]
const stats = [['Лэтуаль','В 4 раза','СМС-кампании занимает<br>30 минут вместо двух часов.'],['Ростелеком','99,8%','Уровень доставки сервисных<br>сообщений.'],['Уралсиб','До 3 секунд','Среднее время доставки кода<br>подтверждения.']]
$('#cases .track').innerHTML = stories.map((s,i)=>{
 const n=i===3?1:i, [name,metric,detail]=stats[n]
 return `<button class="story" data-title="${name}"><img src="assets/brand${n}.png" alt="${name}">${s}<h3>${metric}</h3><p>${detail}</p></button>`
}).join('')
document.querySelectorAll('.carousel').forEach(section=>{
 const track=section.querySelector('.track')
 section.insertAdjacentHTML('beforeend','<div class="controls"><button aria-label="Назад">◀</button><button aria-label="Вперёд">▶</button></div>')
 section.querySelectorAll('.controls button').forEach((btn,i)=>btn.onclick=()=>{
  if(i)track.append(track.firstElementChild)
  else track.prepend(track.lastElementChild)
  track.animate([{opacity:.55},{opacity:1}],220)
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
function show(title,text,cta=false){
 $('dialog h3').innerText=title
 $('dialog p').innerText=text
 $('dialog a').hidden=!cta
 dialog.showModal()
}
document.addEventListener('click',e=>{
 document.querySelectorAll('details').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false})
 const b=e.target.closest('button')
 if(e.target.closest('dialog'))return dialog.close()
 if(!b||b.closest('.controls')||b.matches('[type=submit]'))return
 if(b.matches('.card,.benefits button'))return show(b.querySelector('span').innerText,b.querySelector('p').innerText,true)
 if(b.matches('.story'))return show(b.dataset.title,b.innerText,true)
 if(b.matches('.product .action'))return show('Все продукты',products.map(p=>p[0].replace('<br>',' ')).join('\n'),true)
 if(b.matches('#cases .action'))return show('Все кейсы',stats.map(s=>s.slice(0,2).join(' — ')).join('\n'))
 if(b.matches('#security .action'))return show('Инфраструктура',[...document.querySelectorAll('#security .card p')].map(p=>p.innerText).join('\n'),true)
 show(b.innerText.replace('↗',''),'Для этого раздела пока нет отдельной страницы в демоверсии.')
})
$('form').onsubmit=e=>{
 e.preventDefault()
 show('Заявка не отправлена','Это демоверсия. Поля заполнены, но отправка на сервер пока не подключена.')
}
