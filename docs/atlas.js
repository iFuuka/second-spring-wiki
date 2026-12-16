'use strict'
const $ = id => document.getElementById(id)
const img = key => 'img/' + key + '.png'
const tabs = {
  stations: 'Три станции на краю ожившей пустоши. Выбери модель, чтобы посмотреть, куда подвести вал, воду и субстрат.',
  valley: 'Один склон до и после посева. Сравни свежие всходы, взрослую рощу и ночное свечение орхидей.',
  drive: 'Вал выходит сзади, вода поступает спереди. Посмотри на все четыре стороны большой станции. Переключатель покажет её с валом Create и без него.',
  first: 'От сухого колоса до пасеки. В игре зажми W над станцией или янтарником, чтобы открыть урок Create.',
  range: 'Готовая площадка с четырьмя участками. Испытай подачу воды, вырасти рощу и верни первый пчелиный рой.'
}
function select(group, index, onSelect) {
  const buttons = [...$(group).querySelectorAll('button')]
  function activate(i) {
    buttons.forEach((b,n) => b.setAttribute('aria-pressed', String(i===n)))
    onSelect(i)
  }
  buttons.forEach((button,i) => {
    button.addEventListener('click', () => activate(i))
    button.addEventListener('keydown', e => {
      if (!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)) return
      e.preventDefault()
      const n = (i + (e.key==='ArrowLeft'||e.key==='ArrowUp' ? -1 : 1) + buttons.length) % buttons.length
      buttons[n].focus()
      activate(n)
    })
  })
  activate(index)
}
document.querySelectorAll('.subject img').forEach(element => {
  element.addEventListener('error', () => {
    if (element.parentElement.querySelector('.error')) return
    const msg=document.createElement('div')
    msg.className='error'
    msg.textContent='Нет снимка. Распакуй папку img рядом с файлом index.html.'
    msg.setAttribute('role','status')
    element.parentElement.append(msg)
  })
  element.addEventListener('load', () => element.parentElement.querySelector('.error')?.remove())
})
const units=[
  ['stations','Одна мастерская','Три станции','Слева направо стоят малая, средняя и большая станции.',
    'Каждая занимает <strong>один блок</strong>. В боковых окнах видна вода, при посеве движутся поршни. Табличка с ростком, манометр и капля помогают различать корпуса.',
    [['Объём бака','1 000 мБ'],['Зона посева','Сфера'],['Минимальный радиус','8 блоков']],
    'Для первого луга хватит малой. Установи её на краю участка и открой правой кнопкой.'],
  ['small','Малая станция','Ручная загрузка','Поршень с поперечной рукояткой движется во время посева.',
    'Положи ведро и субстрат в меню. Этой станции не нужен привод. Трубы, воронки и желоба к ней не подключаются.',
    [['Радиус','до 32 блоков'],['Одна порция','96 клеток'],['Вода на порцию','100 мБ']],
    'Для поля 16 × 16 выбери радиус 16 и три порции. Место для станции лучше оставить в центре.'],
  ['medium','Средняя станция','Механическая подача','Зелёная горловина принимает субстрат из воронки или жёлоба.',
    'Подключи вал сзади. Субстрат можно загружать сверху. Воду по-прежнему наливай из ведра через меню.',
    [['Привод','от 32 об/мин'],['Радиус','до 64 блоков'],['Одна порция','384 клетки'],['Вода на порцию','200 мБ']],
    'Для рощи приготовь лесной субстрат. Механический пресс над чашей уплотнит бревно и питательную смесь в две порции.'],
  ['large','Большая станция','Полная автоматизация','Капля указывает, к какой стороне подвести трубу.',
    'Подай смесь сверху, вращение сзади, воду спереди. Помпа направляет поток из внешнего бака в медный штуцер.',
    [['Привод','от 64 об/мин'],['Радиус','до 128 блоков'],['Одна порция','1 536 клеток'],['Вода на порцию','250 мБ']],
    'Четырёх порций и одного ведра хватит на 6 144 клетки. Станция ищет почву только в загруженных чанках.'],
  ['rear','Вид сзади','Куда подать вращение','С этой стороны большая станция слева. По центру стоит средняя.',
    'У большой и средней станций вал выходит с обратной стороны корпуса. Поверни станцию ключом Create и совмести ось со своим валом.',
    [['Средняя','32 об/мин'],['Большая','64 об/мин'],['Малая','Без вала']],
    'В очках инженера проверь скорость и воду. Диагностику можно вызвать и пустой рукой через Shift + ПКМ.'],
  ['panel','Управление','Настройка посева','Здесь выбрана снежная равнина. На крайней правой кнопке перед минусом виден результат местного климата.',
    'Нажми на значок смеси или включи автоматическую подачу. В этом режиме станция сначала расходует оплаченную порцию, затем ищет следующую слева направо.',
    [['Пауза','Редстоун'],['Шаг радиуса','Вдвое'],['Запас','По смеси']],
    'Кнопка перед минусом включает <a href="climate.html">режим «По климату»</a>. Для него нужен обычный субстрат. Запас покажет, на сколько клеток его хватит.']
]
select('units',0, i => {
  const [picture,name,title,caption,body,lines,note]=units[i]
  $('equipment').src=img(picture)
  $('equipment').alt=caption
  $('unitURL').href=img(picture)
  $('unitCredit').textContent=caption
  $('unitData').innerHTML='<div><p class="kicker">'+name+'</p><h2>'+title+'</h2></div><p>'+body+'</p><div class="rule"></div><dl>'+
  lines.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl><div class="rule"></div><p>'+note+'</p>'+
  (i>=2 && i<=4 ? '<a href="#drive">Вал при четырёх поворотах</a>' : '<a href="#valley">Посмотреть долину</a>')
})
const photos=[
  ['slope','day','После посева','С одного ракурса видны три цвета соцветий и ручьи на склоне.'],
  ['before','after','Роща','Между снимками прошло около двух минут после включения станций.'],
  ['before','sprouts','Всходы','Под слоем всходов уже появились корни. Первые цветки раскрываются ближе к воде.'],
  ['slope','night','Ночь','Орхидеи освещают склоны и гаснут, когда с них собирают урожай.']
]
const recipes=[
  '<strong>Луг.</strong> Смешай реликтовое зерно, древесный уголь и 250 мБ воды. Четыре порции дадут травы и янтарник, с которого собирают пыльцу.',
  '<strong>Роща.</strong> Спрессуй бревно с питательным субстратом в чаше. На поляне вырастут дубы, берёзы и ягодные кусты.',
  '<strong>Пойма.</strong> Смешай питательный субстрат, глину и 500 мБ воды. На участках с дном и берегами появятся ручьи. Собирай жемчужины с росника.',
  '<strong>Светосад.</strong> Залей очищенный лом 90 мБ латуни в отливочной чаше. Смешай готовую капсулу с пыльцой, жемчужиной росы и саженцем.'
]
let selectedPhoto=0
function showPair(i) {
  selectedPhoto=i
  const [old,fresh,label,description]=photos[i]
  if ($('valley').hidden) return
  $('before').src=img(old)
  $('after').src=img(fresh)
  $('after').alt=description
  $('sceneURL').href=img(fresh)
  $('rightLabel').textContent=label
  $('sceneCredit').textContent=description+' Передвинь границу для сравнения.'
}
function slide(){
  const p=Number($('reveal').value)
  $('comparison').style.setProperty('--pos',p+'%')
  $('reveal').setAttribute('aria-valuetext','Исходная пустошь занимает '+p+'% снимка')
  document.querySelector('.left').hidden=p<18
  document.querySelector('.right').hidden=p>80
}
$('reveal').addEventListener('input',slide)
slide()
select('scenes',0,showPair)
select('crops',0,i => $('cropDetail').innerHTML=recipes[i])
const chapters=[
  ['world','Первый день','Мир с пустошами','Вкладка «Мир» в меню создания одиночной игры.',[
    'Выбери тип мира <strong>«Вторая весна»</strong>. Для той же долины введи ключ 1201. Её центр находится около X −40, Z 32.',
    'Справочник механика появится при первом входе в пустошь или получении реликтового зерна. Потерянный экземпляр можно восстановить из книги и андезита.',
    'Собери сухие колосья. Часть зёрен съешь, одно оставь для первой смеси. Найди воду и сухие стволы.']],
  ['sowing','Первая смесь','Засей луг','Подсказка Create при наведении на малую станцию.',[
    'Обожги бревно на древесный уголь. В чаше смешай уголь, зерно и 250 мБ воды. Выход составит <strong>4 порции</strong>.',
    'Открой малую станцию. Положи ведро воды в гнездо у шкалы, загрузи питательный субстрат, выбери луг и радиус 8.',
    'Убери лом и колосья. Станция пропускает закрытые клетки и сама счищает сухие кусты.']],
  ['meter','Полевой дневник','Прочитай почву','Анализатор показывает участок 9 × 9 под прицелом.',[
    'Подними анализатор. Охра отмечает сухую почву, золото показывает посев, зелёный цвет означает дёрн, голубой обозначает воду.',
    'Нажми ПКМ по почве, чтобы увидеть биом и индекс тепла. <strong>Shift + ПКМ</strong> открывает карту. <a href="climate.html">Найти снег и песок</a>.',
    'На сухом месте рост займёт 54–96 секунд. Дождь и вода рядом ускоряют следующий этап. Костная мука продвигает на шаг.']],
  ['harvest','Автоматизация','Собери урожай','Воронка под корпусом выдаёт урожай в бочку.',[
    'Поставь автономный активатор на высоте цветка и оставь между ними один блок воздуха. Разверни его ладонью к растению.',
    'Оставь руку пустой и включи режим использования. Подай вращение, например 32 об/мин. Воронку под активатором направь в бочку.',
    'Янтарник даёт больше пыльцы в ясный день, росник любит воду, а орхидея даёт два сердца ночью и три на пике звездопада в светосаде. Цветы распустятся снова.']],
  ['bees','Первый рой','Верни пчёл','Гнездо с двумя пчёлами можно поставить у дома.',[
    'Посади янтарник, росник и звёздную орхидею под живой кроной дуба или берёзы.',
    'Оставь до шести блоков от орхидеи до каждого соседа и перепад высоты до двух блоков. Дождись, когда все три растения расцветут.',
    'Приостанови автосбор и нажми латунной капсулой на орхидею. Поставь гнездо так, чтобы перед входом было свободно.']]
]
let selectedPage=0
function showPage(i){
  selectedPage=i
  if ($('first').hidden) return
  const [picture,label,title,caption,steps]=chapters[i]
  $('page').src=img(picture)
  $('page').alt=caption
  $('pageCredit').textContent=caption
  $('pageURL').href=img(picture)
  $('chapter').innerHTML='<div><p class="kicker">'+label+'</p><h2>'+title+'</h2></div><ol>'+steps.map(step=>'<li>'+step+'</li>').join('')+'</ol>'
}
select('pages',0,showPage)
const tour = [
  ['range','Слева луг, по центру роща, справа пойма. Внизу находится светосад.',
    'Точка старта находится на перекрёстке у средней станции. Если улетишь далеко, вернуться можно командой <code>/tp @s -39.5 80 36.5 180 12</code>.'],
  ['landing','Первый взгляд на полигон. Впереди светосад, за спиной механическая станция.',
    'Посмотри под ноги. Дорожка из еловых досок ведёт к фиолетовой полосе перед малой станцией. В бочке у перекрёстка лежат анализатор, очки инженера и запасные смеси.'],
  ['start','Средняя станция получает лесной субстрат через воронку.',
    'Проверь привод в очках инженера. За станцией стоит мотор на 32 об/мин. Одна порция уже в приёмнике. Её хватит на 384 клетки.'],
  ['pipes','Помпа гонит воду по медной трубе справа налево.',
    'После первой порции большая станция заберёт из бака 250 мБ воды. Внешний бак восполнит потраченное. Вращение подведено с противоположной стороны.'],
  ['deployer','Под активатором спрятана воронка. Бочка с пыльцой стоит рядом.',
    'Найди дуб у дорожки в светосад. Возьми из бочки с припасами латунную капсулу и нажми ею на цветущую орхидею под дубом. Полученное гнездо можно поставить рядом.'],
  ['garden','Те же участки после включения четырёх установок.',
    'Проверь анализатором границу двух участков. В этом испытании ожили 542 клетки. Станции сохранили площадку, дорожки, таблички и устройства.'],
  ['orchids','Свечение звёздных орхидей видно после заката.',
    'Введи <code>/springweather</code> в светосаде. В ночь прилива с 23 до 1 часа орхидея даст три сердца, в обычную ночь два. Чтобы увидеть сияние сразу, введи <code>/springweather preview aurora</code> и посмотри на север.']
]
let stopIndex=0
function showStop(i){
  stopIndex=i
  if($('range').hidden)return
  const [picture,label,tip]=tour[i]
  $('field').src=img(picture)
  $('field').alt=label
  $('fieldURL').href=img(picture)
  $('fieldCredit').textContent=label
  $('fieldInfo').innerHTML=tip
}
select('tour',0,showStop)
const sides=[
  ['north','Юг','север'],
  ['east','Запад','восток'],
  ['south','Север','юг'],
  ['west','Восток','запад']
]
let power=0
function showShaft(i){
  power=i
  if($('drive').hidden)return
  $('views').innerHTML=sides.map(([direction,back,front])=>{
    const url=img((power?'rotor-':'shaft-')+direction)
    const caption='Вал · '+back.toLowerCase()+' / Вода · '+front
    return '<figure><a href="'+url+'" target="_blank" rel="noopener"><img src="'+url+'" width="1536" height="896" alt="'+caption+'"></a><figcaption>'+caption+'</figcaption></figure>'
  }).join('')
}
select('motor',0,showShaft)
function route(){
  const section=Object.hasOwn(tabs,location.hash.slice(1)) ? location.hash.slice(1) : 'stations'
  for(const key of Object.keys(tabs)){
    $(key).hidden=key!==section
    const link=document.querySelector('nav a[href="#'+key+'"]')
    if(!link)continue
    if (section===key) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  $('introText').textContent=tabs[section]
  const heads={stations:['Станции','Вторая весна'],first:['Как начать','Первые шаги'],drive:['Станции','Вал и трубы'],valley:['Долина','До и после'],range:['Полигон','На испытаниях']}
  $('section-number').textContent=heads[section][0]
  $('page-title').textContent=heads[section][1]
  document.title=heads[section][1]+' · Create by Fuuka'
  if(section==='drive')document.querySelector('nav a[href="#stations"]').setAttribute('aria-current','page')
  if(section==='valley')showPair(selectedPhoto)
  if(section==='first')showPage(selectedPage)
  if(section==='range')showStop(stopIndex)
  if(section==='drive')showShaft(power)
  window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
document.querySelector('nav').addEventListener('click',event=>{
  const link=event.target.closest('a[aria-current="page"]')
  if(!link || link.hash!==location.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return
  event.preventDefault()
  window.scrollTo(0,0)
})
route()
