'use strict'
;(()=>{
  const $=id=>document.getElementById(id)
  const menu=$('nav-toggle'),header=document.querySelector('header')
  function openMenu(show){
    header.classList.toggle('open',show)
    menu.setAttribute('aria-expanded',String(show))
    menu.textContent=show?'Закрыть':'Меню'
  }
  menu.addEventListener('click',()=>openMenu(menu.getAttribute('aria-expanded')!=='true'))
  document.addEventListener('click',event=>{if(!menu.contains(event.target))openMenu(false)})
  $('backtop').onclick=()=>{window.scrollTo(0,0);header.querySelector('a').focus({preventScroll:true})}
  const entries=[
    ['Начало','Первый день и книга','как начать справочник механика андезит посев жилище зерно','index.html#first'],
    ['Механизмы','Станции восстановления','восстановитель малая средняя большая субстрат вода радиус механический привод','index.html#stations'],
    ['Механизмы','Вал и трубы','вход вала мотор подключение вода шестерня','index.html#drive'],
    ['Полевой опыт','Долина до и после','сравнить субстраты луг роща пойма светосад всходы посадка','index.html#valley'],
    ['Климат','Как получить снег или пустыню','зима мороз песок жара анализатор карта тепла температура регион климат биом глина','climate.html'],
    ['Фауна','Меднопёр','меднопер рыбка рыба рыбы стайка тревога угорь водная фауна вода пруд ведро','wildlife.html?mob=copperfin#alarm'],
    ['Фауна','Креветка-мойщица','креветка мойщица обломки помпа насос напор дозатор spout 125 мб депо промывка лом','wildlife.html?mob=brass_shrimp#wash'],
    ['Фауна','Стеклозвон','медуза пузырьки воздух кислород дыхание пыльца нырять под водой стеклозвон','wildlife.html?mob=bell_jelly#bloom'],
    ['Фауна','Лазурный скат','скат ускорение под водой проводник жемчужина росы плавание','wildlife.html?mob=sail_ray#glide'],
    ['Фауна','Ржавый угорь','угорь опасность рыба охота монстр глубина хищник бросок','wildlife.html?mob=rust_eel#coil'],
    ['Фауна','Как заселить пруд','вода водоём приманка аквариум водная фауна вызвать рыбу','wildlife.html?mob=copperfin#pond'],
    ['Фауна','Рудоух','лиса лис следопыт железо медь золото бур руда жила реликтовое зерно','wildlife.html?mob=ore_fox#dig'],
    ['Фауна','Меднокрыл','мотылек опыление крылья цветок пыльца ферма','wildlife.html?mob=copperwing#nectar'],
    ['Фауна','Росоквак','роса росник жемчужина жаба лягушка промывка депо вентилятор подача пыльцы','wildlife.html?mob=dew_frog#bloom'],
    ['Фауна','Звёздный олень','рога защита от бури светосад сердце звезды хранитель','wildlife.html?mob=star_stag#ward'],
    ['Фауна','Илохват','краб враг клешня агрессивный промывка лом депо','wildlife.html?mob=silt_crab#raise_claw'],
    ['Фауна','Пепельный рогач','рогач враг рывок оглушение агрессивный панцирь осколок босс','wildlife.html?mob=ashhorn#brace'],
    ['Погода','Ржавый ливень','кислота дождь защита буря','weather.html#rust'],
    ['Погода','Пепельный шквал','пепел буря ветер','weather.html#ash'],
    ['Погода','Стеклянный град','град защита','weather.html#hail'],
    ['Погода','Магнитная гроза','разряд статическое электричество молния','weather.html#static'],
    ['Погода','Медовый ветер','пыльца луг день','weather.html#pollen'],
    ['Погода','Танец светляков','луг ночь светлячки отдых','weather.html#fireflies'],
    ['Погода','Хоровод листвы','роща листья день','weather.html#leaves'],
    ['Погода','Лунные споры','роща ночь грибы луна','weather.html#spores'],
    ['Погода','Жемчужная морось','пойма туман день','weather.html#mist'],
    ['Погода','Блуждающие огни','пойма огоньки ночь','weather.html#wisps'],
    ['Погода','Венец солнца','светосад день гало','weather.html#halo'],
    ['Погода','Звёздный прилив','сияние светосад планета звезда небо орхидея панорама','weather.html#aurora'],
    ['Полевой опыт','Полигон','тестовый мир рычаг испытания','index.html#range']
  ]
  const modal=document.createElement('dialog')
  modal.className='directory'
  modal.setAttribute('aria-label','Поиск по справочнику')
  modal.innerHTML='<form method="dialog"><label for="query">Найти в справочнике</label><button aria-label="Закрыть поиск">Закрыть</button></form><input type="search" id="query" placeholder="Например, жила или пыльца" autocomplete="off" maxlength="96"><p id="results" role="status"></p><div id="matches"></div>'
  document.body.append(modal)
  const field=$('query')
  const clean=s=>s.toLocaleLowerCase('ru').replaceAll('ё','е')
  function match(){
    const words=clean(field.value.trim()).split(/\s+/)
    $('matches').replaceChildren()
    const rows=entries.filter(a=>words.every(w=>clean(a.slice(0,3).join(' ')).includes(w)))
    for(const [section,title,,url] of rows){
      const a=document.createElement('a'),caption=document.createElement('small')
      a.href=url
      a.append(title)
      caption.textContent=section
      a.append(caption)
      a.addEventListener('click',()=>modal.close())
      $('matches').append(a)
    }
    $('results').textContent=rows.length?'Найдено · '+rows.length:'Ничего не нашлось. Попробуй другое слово.'
    $('matches').scrollTop=0
  }
  $('find').onclick=()=>{
    openMenu(false);field.value='';match();modal.showModal();field.focus()
  }
  field.addEventListener('input',match)
  modal.onkeydown=e=>{
    if(e.key==='Enter'&&document.activeElement===field){
      e.preventDefault();$('matches').querySelector('a')?.click()
    }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault()
      const current=document.activeElement,box=$('matches')
      if(current===field)(e.key==='ArrowDown'?box.firstElementChild:box.lastElementChild)?.focus()
      else if(box.contains(current))(e.key==='ArrowDown'?current.nextElementSibling||field:current.previousElementSibling||field).focus()
    }
  }
  const viewer=document.createElement('dialog')
  viewer.className='photo-view'
  viewer.setAttribute('aria-label','Снимок из игры')
  viewer.innerHTML='<form method="dialog"><span id="image-num"></span><button>Закрыть</button></form><img alt=""><div><button id="prev-pic" aria-label="Назад">←</button><span id="pic-cap"></span><button id="next-pic" aria-label="Вперёд">→</button></div>'
  document.body.append(viewer)
  let current=0
  function photos(){return [...document.querySelectorAll('#plates figure, .photo-strip figure')]}
  function show(n){
    const all=photos()
    current=(n+all.length)%all.length
    const pick=all[current],image=viewer.querySelector('img')
    image.alt=pick.querySelector('img').alt;image.src=pick.querySelector('a').href
    $('pic-cap').textContent=pick.querySelector('figcaption').firstChild.textContent
    $('image-num').textContent=(current+1)+' / '+all.length
    if(!viewer.open)viewer.showModal()
  }
  document.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button!==0)return
    const link=e.target.closest('#plates figure > a, .photo-strip figure > a')
    if(!link)return
    e.preventDefault();show(photos().indexOf(link.parentElement))
  })
  $('prev-pic').onclick=()=>show(current-1)
  $('next-pic').onclick=()=>show(current+1)
  viewer.onkeydown=e=>{
    if(e.key==='ArrowLeft')show(current-1)
    if(e.key==='ArrowRight')show(current+1)
  }
  for(const d of [modal,viewer])d.addEventListener('click',e=>{
    const a=d.getBoundingClientRect()
    if(e.target===d&&(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom))d.close()
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&header.classList.contains('open')){openMenu(false);menu.focus();return}
    if(document.querySelector('dialog[open]')||e.defaultPrevented||e.target.matches('input,textarea,[contenteditable=true]'))return
    if((e.key==='/'&&!e.ctrlKey&&!e.metaKey)||((e.ctrlKey||e.metaKey)&&e.code==='KeyK')){
      e.preventDefault();$('find').click()
    }
  })
})()
