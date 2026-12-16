'use strict';
(() => {
  const pages={
    ore_fox:{
      key:'fox',project:'Ore Fox',name:'Рудоух',intro:'Когда рыжий нос скроется в земле, ставь бур. Самое ценное лежит прямо под ним.',
      title:'Разведка жил',
      meeting:'Днём ищи лиса в Пепельной долине, на Сухих кряжах и в Ржавой пустоши. Приручи его реликтовым зерном или присядь и нажми зерном на кучу плотного лома.',
      how:'Возьми слиток железа, меди или золота и нажми ПКМ по лису. Он принюхается, прислушается и побежит к ближайшей богатой жиле этого металла. Слиток останется у тебя.',
      facts:[['Радиус поиска','48 блоков'],['На месте','25 секунд'],['Чем проверить','Анализатор']],
      focus:'Смотри под нос',
      tip:'Ставь бур там, откуда летят комочки земли. Анализатор или Shift и ПКМ пустой рукой по лису покажут высоту жилы Y. Лис ищет в загруженных чанках на уровне лап и ниже.',
      poses:['Покой','Бег','Поиск','Зов','Отдых','Раскопки'],
      hints:['Покажи слиток приручённому Рудоуху.','На следу лис может обойти препятствие. Не теряй его из виду.','В поиске лис опускает уши и ведёт носом у самой земли.','Перед раскопками лис подаёт голос.','Нажми пустой рукой, чтобы оставить лиса на месте. Повторное нажатие вернёт его к тебе.','Лис подгребает землю лапами и утыкается носом точно над жилой. Блоки остаются целыми.'],
      photos:['Рудоух у кучи лома. Если рядом уже есть лис, зерно для вызова второго останется у тебя.','Место раскопок. Пыль вылетает из того блока, под которым лис нашёл богатую жилу.'],
      target:[0,10.8,1.7],home:[.60,1.39],scale:[66,89],start:5,light:[2,3,5],snap:[.2,.12,.38,.42,1.8,.35]
    },
    dew_frog:{
      key:'frog',project:'Dew Frog',name:'Росоквак',intro:'Пока вентилятор промывает руду, в розовом бутоне собирается ещё одна капля.',
      title:'Сбор росы',
      meeting:'На Илистом берегу и в Затопленной котловине ищи Росоквака у воды. Предложи ему солнечную пыльцу или присядь и нажми ею на цветущий росник.',
      how:'Подведи его к горизонтальному потоку промывки. Нажми пустой рукой на питомца в самих брызгах или в одном блоке сбоку. Вода должна быть между ним и работающим вентилятором.',
      facts:[['От вентилятора','До 8 блоков'],['На одну каплю','30 секунд'],['С одной пыльцы','3 жемчужины']],
      focus:'Пусть собирает сам',
      tip:'Поставь рядом сбоку депо Create на уровне лап. Если места нет, жемчужина останется в цветке. Забрать её можно и рукой. Состояние покажет почвенный анализатор.',
      poses:['Покой','Прыжок','Брызги','Цветение','Отдых'],
      hints:['Высматривай два золотых глаза у самой воды.','В пути лягушка отталкивается задними лапами.','Пока Росоквак сидит у промывки, бутон начинает раскрываться.','Светящаяся капля поднялась над лепестками. Урожай готов.','Если вентилятор остановился, накопленная роса не пропадёт.'],
      photos:['Дикие Росокваки держатся у кромки воды. Цветок на спине раскрывается постепенно.','Зрелая жемчужина. Опустевший цветок снова начнёт собирать росу, если осталась пыльца.'],
      target:[0,6.1,.2],home:[.58,1.24],scale:[32,40],start:3,light:[3],snap:[.2,.32,.5,.5,.86]
    },
    silt_crab:{
      key:'crab',project:'Silt Crab',name:'Илохват',intro:'Камыш шевельнулся против ветра. Потом из-под ржавого железа показались глаза.',
      title:'Засада на отмели',
      meeting:'Ночью у воды на Илистом берегу и в Затопленной котловине прячутся Илохваты. Если заранее присесть, можно прокрасться мимо.',
      how:'Когда большая клешня поднимется, отойди на четыре блока от краба или шагни вбок. Попадание ненадолго замедляет и притягивает к береговому охотнику.',
      facts:[['До щелчка','1,15 секунды'],['Промывка','2 секунды'],['Передышка','30 секунд']],
      focus:'Чистый лом',
      tip:'Заведи краба в брызги промывки. Первый раз с него смоет две порции чистого лома. Пока он спокоен, уходи. Если ударить его, он ответит.',
      poses:['Покой','Бег','Засада','Замах','Щелчок','Промывка'],
      hints:['Ржавый панцирь закрывает спину.','Илохват догоняет замеченного игрока.','Когда ноги сложены, из ила выглядывает островок ржавого металла.','Клешня поднимается. Сейчас самое время отойти.','Успей выйти из захвата сбоку.','Простой лужи мало. Нужны брызги от работающего вентилятора Create.'],
      photos:['С виду куча хлама. Пока краб прячется, панцирь смягчает урон от игрока.','Клешня блестит перед ударом. Если не хочешь драться, отступи в восстановленный оазис.'],
      target:[0,8,-2.5],home:[.61,1.14],scale:[63,84],start:3,light:[3,4],snap:[.2,.17,.4,.38,.26,.54]
    },
    star_stag:{
      key:'stag',project:'Star Stag',name:'Звёздный олень',intro:'Светосад можно взять с собой. Достаточно, чтобы из-за цветущих орхидей вышел его хранитель.',
      title:'Под светом рогов',
      meeting:'Восстанови светосад станцией. Дождись ночи, присядь и нажми сердцем звезды на цветущую орхидею под открытым небом. Обычный цветочный лес не подойдёт.',
      how:'Заряженный олень укрывает от опасной погоды игроков, которых видит. Если монстр погонится за игроком под защитой оленя, вспышка оттолкнёт врага и ненадолго замедлит.',
      facts:[['Радиус защиты','7 блоков'],['Полный заряд','3 минуты'],['Между вспышками','5 секунд']],
      focus:'Ночная стоянка',
      tip:'Ночью оставь его в светосаде под открытым небом. Если ты в пути и осталось не больше половины запаса, предложи ещё одно сердце. Анализатор покажет время защиты.',
      poses:['Покой','Рысь','Вспышка','Дозор','Зарядка'],
      hints:['Когда рога погасли, пора возвращаться в светосад.','Пустой рукой можно позвать его за собой.','Олень вскидывает рога. Вспышка отталкивает нападающих обычных монстров.','Светятся рога и узор на боках. Защита действует, пока олень видит тебя.','В родном светосаде запас восполняется за полминуты.'],
      photos:['Первая встреча в восстановленном светосаде. Понадобится сердце звезды с распустившейся орхидеи.','Олень на страже. Стена между ним и игроком перекроет действие света.'],
      target:[0,22,-4],home:[.57,1.39],scale:[109,117],start:3,light:[2,3,4],snap:[.2,.19,.68,1.12,2.4]
    },
    copperwing:{
      key:'wing',project:'Copperwing',name:'Меднокрыл',intro:'К вечеру в сухой траве загораются крошечные огоньки. Поднеси к одному из них солнечную пыльцу.',
      title:'Встреча в пустоши',
      meeting:'Ищи его в Пепельной долине, Ржавой пустоши и на Сухих кряжах. Подманить можно реликтовым зерном.',
      how:'Собери две порции солнечной пыльцы с янтарника. Одну нанеси на сухой колос на истощённой почве. Второй угости прилетевшего меднокрыла.',
      facts:[['Радиус клумбы','6 блоков'],['С одной порции','3 бутона'],['Над цветком','2,4 секунды']],
      focus:'Опыление',
      tip:'Нажми на него ПКМ пустой рукой, и он полетит за тобой. Нажми ещё раз у клумбы. Меднокрыл раскроет три бутона в радиусе шести блоков. Урожай заберёт рука Create.',
      poses:['Полёт','Опыление','Отдых','Буря'],
      hints:['Потяни, чтобы повернуть модель. Стрелки меняют ракурс, пробел ставит на паузу.','Перед раскрытием бутона меднокрыл зависает над ним на 2,4 секунды.','Днём он присаживается на землю, складывает крылья и шевелит усиками.','Перед бурей мотылёк сгибает усики и прижимает крылья друг к другу.'],
      photos:['На обычной прогулке. Повернись к нему с пыльцой в руке.','В светосаде во время настоящего прилива.'],
      photosKeys:['portrait','night'],target:[0,8.5,1],home:[.27,1.04],scale:[64,91],start:0,light:[],snap:[.082,.104,.60,.5]
    },
    ashhorn:{
      key:'horn',project:'Ashhorn',name:'Пепельный рогач',intro:'Два огонька в золе выдают глаза. Когда вспыхнет вся спина, пора прыгать вбок.',
      title:'Как выйти живым',
      meeting:'Ночью рогач выходит на истощённую почву в Пепельной долине, на Сухих кряжах и в Ржавой пустоши.',
      how:'Рога покажут направление. Шагни в сторону и подставь стену. После удара глаза станут голубыми, а сам рогач на время станет уязвимее.',
      facts:[['До рывка','1,2 секунды'],['Оглушение','2,5 секунды'],['Здоровье','13 сердец']],
      focus:'Осколок панциря',
      tip:'Один за первый сильный удар о стену, ещё один за победу. В дробильных колёсах из каждого выйдут две грязные медные дроблёнки. Шанс получить ещё и железную составляет 50%.',
      poses:['Покой','Шаг','Замах','Рывок','Оглушение','Укус'],
      hints:['Поверни модель мышью или стрелками. В темноте видны оранжевые глаза.','Рогач преследует замеченного игрока. Попробуй добежать до живого луга.','Створки подняты. Рогач запомнил направление и через 1,2 секунды рванёт по прямой.','Рывок унесёт 3,5 сердца на нормальной сложности без брони.','Голубые глаза выдают оглушение. У тебя 2,5 секунды, чтобы подобрать осколок и отойти.','Укус достаёт почти на два блока. На нормальной сложности без брони он снимает два сердца.'],
      photos:['Держи путь к восстановленному лугу. Рогач потеряет тебя, как только ты пересечёшь границу живого биома. Обычный дёрн его не остановит.','На открытом месте следи за створками панциря. Если рогач уже в двух шагах, он может укусить без разбега.','Свет в трещинах и искры над спиной предупреждают о рывке. Рогач уже выбрал направление и не свернёт.','Когда глаза загорятся голубым, подбери осколок. Брось его между дробильными колёсами, промой дроблёнку и переплавь её потоком воздуха через лаву.'],
      photosKeys:['portrait','night','sunset','stun'],target:[0,8,-2],home:[.5,1.18],scale:[61,82],start:2,light:[2,3],snap:[.082,.141,.68,.149,.56,.34]
    }
  }
  // Values are Minecraft attributes. Damage is in health points, not hearts.
  const profiles={
    ore_fox:{role:'Следопыт',nature:'Добрый',hp:18,armor:0,speed:.31,attack:'Нет',damage:0,tame:'Реликтовое зерно',
      purpose:'Находит богатую жилу нужного металла и показывает, где ставить бур. Дай лису понюхать слиток и иди за ним до места раскопок.'},
    copperwing:{role:'Опылитель',nature:'Добрый',hp:12,armor:0,speed:.24,flight:.23,attack:'Нет',damage:0,tame:'Солнечная пыльца',
      purpose:'Помогает выращивать цветы. За одну порцию пыльцы раскрывает три бутона рядом с клумбой. Поставь у цветов автономный активатор Create, чтобы собирать урожай.'},
    dew_frog:{role:'Сборщик росы',nature:'Добрый',hp:14,armor:0,speed:.23,attack:'Нет',damage:0,tame:'Солнечная пыльца',
      purpose:'Выращивает жемчужины росы, пока вентилятор Create промывает руду. Посади его рядом с брызгами и поставь сбоку депо для сбора.'},
    star_stag:{role:'Хранитель',nature:'Добрый',hp:36,armor:0,speed:.31,attack:'Защитная вспышка',damage:0,tame:'Сердце звезды',
      purpose:'Укрывает от бурь и отталкивает преследующих тебя монстров. Помогает в дальних вылазках, пока хватает света в рогах. Стена между вами прервёт защиту.'},
    silt_crab:{role:'Засадный охотник',nature:'Агрессивный',hp:22,armor:4,speed:.215,attack:'Захват клешнёй',damage:5,tame:'Нельзя',
      purpose:'Прячется под ломом и хватает прохожих. Прокрадись мимо или заведи его в брызги промывки. Получишь чистый лом и время на отход.'},
    ashhorn:{role:'Ночной охотник',nature:'Агрессивный',hp:26,armor:5,speed:.235,attack:'Укус и рывок',damage:4,rush:7,tame:'Нельзя',
      purpose:'Гонится за игроком и бьёт рогами. Встань перед стеной и отскочи вбок. Оглушённый рогач уронит осколок, из которого можно получить медь.'}
  }
  const id=new URLSearchParams(location.search).get('mob')
  const mob=id&&Object.hasOwn(profiles,id)?id:'ore_fox'
  const book=pages[mob],p=profiles[mob], $=key=>document.getElementById(key)
  const folder=key=>['ashhorn','copperwing'].includes(key)?key:'wildlife/'+key
  const portrait=key=>folder(key)+'/portrait.png'
  window.fieldEntry={...book,id:mob}
  document.body.dataset.mob=mob
  document.title=book.name+' · Фауна · Вторая весна'
  const list=Object.keys(profiles)
  for(const key of list){
    const link=document.createElement('a'),img=new Image(48,42),name=document.createElement('span')
    link.dataset.id=key
    link.href='wildlife.html?mob='+key
    img.src='wildlife/thumbs/'+key+'.png'
    img.alt='';img.decoding='async'
    name.textContent=pages[key].name
    if(key===mob)link.setAttribute('aria-current','page')
    link.append(img,name);$('species').append(link)
  }
  $('number').textContent='Фауна   /   '+String(list.indexOf(mob)+1).padStart(2,'0')+'  из  '+String(list.length).padStart(2,'0')
  for(const key of ['name','title','meeting','how','tip','focus'])$(key).textContent=book[key]
  if(mob==='ashhorn'){
    const shell=new Image(42,42)
    shell.src='ashhorn/scute.png';shell.alt=''
    $('focus').prepend(shell)
  }
  $('quote').textContent=book.intro
  $('purpose').textContent=p.purpose
  $('role').textContent=p.role
  $('command').textContent='/summon fuuka_rich_iron:'+mob+' ~ ~ ~'
  function pair(group,label,value,kind){
    const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd')
    dt.textContent=label;dd.textContent=value
    if(kind)row.className=kind
    row.append(dt,dd);$(group).append(row)
  }
  for(const [label,value] of book.facts)pair('facts',label,value)
  const nf=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:3})
  const hearts=hp=>nf.format(hp/2)+' '+(hp/2===1?'сердце':hp/2>1&&hp/2<5?'сердца':'сердец')
  const attributes=[
    ['Тип',a=>a.nature],
    ['Здоровье',a=>hearts(a.hp)],
    ['Тип атаки',a=>a.attack],
    ['Урон',a=>a.rush?'Укус '+nf.format(a.damage/2)+' · рывок '+hearts(a.rush):a.damage?hearts(a.damage):'Не наносит'],
    ['Броня',a=>a.armor?a.armor+' '+(a.armor===4?'очка':'очков'):'Нет'],
    ['Скорость',a=>a.flight?'Полёт '+nf.format(a.flight)+' · шаг '+nf.format(a.speed):nf.format(a.speed)],
    ['Приручение',a=>a.tame]
  ]
  const temperament=a=>a.nature==='Добрый'?'friendly':a.nature==='Агрессивный'?'hostile':'neutral'
  const compare=$('comparison'),metric=$('metric')
  attributes.forEach(([label,value],i)=>{
    pair('stats',label,value(p),i===0?temperament(p):i===1?'health':null)
    const header=document.createElement('th')
    header.scope='col';header.textContent=label
    $('labels').append(header)
    metric.append(new Option(label,String(i)))
  })
  for(const key of list){
    const profile=profiles[key],row=$('ratings').insertRow(),title=document.createElement('th')
    const link=document.createElement('a'),caption=document.createElement('small'),img=new Image(43,38)
    title.scope='row'
    link.href='wildlife.html?mob='+key
    link.textContent=pages[key].name;caption.textContent=profile.role
    img.src='wildlife/thumbs/'+key+'.png';img.alt=''
    if(key===mob)link.setAttribute('aria-current','page')
    title.append(img,link,caption);row.append(title)
    for(const [,value] of attributes)row.insertCell().textContent=value(profile)
    row.cells[1].className=temperament(profile)
  }
  function chooseMetric(){
    const index=Number(metric.value)+1
    for(const row of compare.querySelectorAll('tr')){
      for(const td of row.cells)td.classList.toggle('picked',td.cellIndex===index)
    }
  }
  metric.value='1'
  metric.onchange=chooseMetric;chooseMetric()
  $('compare-all').onclick=()=>{compare.showModal();compare.scrollTop=0}
  compare.onclick=e=>{
    if(e.target!==compare)return
    const r=compare.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)compare.close()
  }
  $('poster').src=portrait(mob)
  $('poster').alt=book.name+' в Minecraft'
  for(const [i,name] of (book.photosKeys||['portrait','action']).entries()){
    const figure=document.createElement('figure'),link=document.createElement('a'),caption=document.createElement('figcaption')
    const img=new Image(1536,896)
    img.loading=i<2?'eager':'lazy';img.decoding='async';img.alt=book.name+' · '+book.photos[i]
    link.href=img.src=folder(mob)+'/'+name+'.png'
    caption.textContent=book.photos[i]
    if(mob==='copperwing'&&i===1){
      const weather=document.createElement('a')
      weather.href='weather.html#aurora';weather.textContent='Когда ждать прилив'
      caption.append(' ',weather)
    }
    link.append(img);figure.append(link,caption);$('plates').append(figure)
  }
  if(mob==='copperwing')$('skin').textContent='Звёздный прилив'
  function ready(){
    const data=window[mob+'Data']
    if(data){
      $('moves').style.setProperty('--n',book.poses.length)
      Object.keys(data.loops).forEach((key,i)=>{
        const b=document.createElement('button')
        b.type='button';b.dataset.clip=key;b.textContent=book.poses[i]
        b.setAttribute('aria-pressed',String(i===book.start))
        $('moves').append(b)
      })
    }
    return data
  }
  window.fieldModel=new Promise(resolve=>{
    const model=document.createElement('script')
    model.src=folder(mob)+'/model.js'
    model.onload=()=>resolve(ready())
    model.onerror=()=>resolve(null)
    document.head.append(model)
  })
})()
