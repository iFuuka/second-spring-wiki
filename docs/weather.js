'use strict'
const el = id=>document.getElementById(id)
const zones=[['ash','rust','hail','static'],['pollen','fireflies'],['leaves','spores'],['mist','wisps'],['halo','aurora']]
const labels=['Мёртвые земли','Луг','Роща','Пойма','Светосад']
const events={
  ash:['Шквал','Пепельный шквал','Ветер несёт горячую пыль. Порывы каждые две секунды сбивают с ног. Без защиты пепел отнимает здоровье и быстрее утомляет.','Глаза и опора','Надень очки инженера Create, затем присядь. Очки задерживают пепел, а приседание защищает от порывов.'],
  rust:['Ливень','Ржавый ливень','Тучи зеленеют, на землю летят едкие капли. Под открытым небом они отнимают по сердцу каждые три секунды у игрока без брони.','Вода спасает','Встань в воду или пережди под навесом. Рядом с буровой выручит обыкновенное ведро.'],
  hail:['Град','Стеклянный град','Синевато-белые льдины отскакивают от земли. Каждые четыре секунды удар ранит и на время замедляет.','Прикрой голову','Шлем убирает замедление и снижает исходный урон в пять раз. Стеклянная крыша защитит полностью.'],
  static:['Гроза','Магнитная гроза','Вокруг тебя загорается кольцо радиусом три блока. Внутренняя дуга отсчитывает время до удара. В зоне разряда можно потерять три сердца.','Есть три секунды','Отойди на четыре блока в любую сторону. Разряд останется на отмеченном месте. Буря не поджигает лес и не ломает постройки.'],
  pollen:['День','Медовый ветер','Между стеблями пролетают пушинки и комочки янтарной пыльцы. Поток меняет направление вместе с местным ветром.','Пора собирать пыльцу','Днём на своём лугу янтарник вдвое быстрее выпускает следующий бутон. В ясную погоду сбор даёт две порции пыльцы.'],
  fireflies:['Ночь','Танец светляков','Над травой зажигаются золотые огни. Они кружат невысоко над землёй и гаснут по одному.','Передышка','Постой на земле 12 секунд без движения и урона, чтобы восстановить половину сердца. Движение прерывает отдых.'],
  leaves:['День','Хоровод листвы','Потоки воздуха подхватывают медные и зелёные листья. Присмотрись к просветам между кронами.','Быстрый рост','В восстановленной роще новые лесные побеги днём вдвое быстрее становятся деревьями. Для ствола и кроны нужно свободное место.'],
  spores:['Ночь','Лунные споры','Из-под кроны поднимаются крошечные светящиеся споры. Между деревьями мерцают зелёные полосы света.','Антидот','Проведи четыре секунды в облаке лунных спор, чтобы снять отравление. Эффект работает на поверхности.'],
  mist:['День','Жемчужная морось','Голубая дымка стелется над водой. Светлые капли разбиваются о ручей и расходятся мелкими кругами.','Собери росу','Днём в пойме росник вдвое быстрее раскрывает новые бутоны. Вода рядом с цветком даёт вторую жемчужину.'],
  wisps:['Ночь','Блуждающие огни','Над водой проплывают бирюзовые огоньки. Под ними можно задержаться у самого дна.','Второе дыхание','Пока видны огни, на мелководье восстановленной поймы воздух восполняется даже под водой. Следи за пузырьками, когда ныряешь глубже.'],
  halo:['День','Венец солнца','Повернись к солнцу. С двух сторон загорятся яркие пятна, вокруг них появятся радужное кольцо и тонкая внешняя дуга.','Подготовка к ночи','Днём в светосаде следующий бутон звёздной орхидеи развивается вдвое быстрее. Быстрый рост сохраняется и в дни без венца.'],
  aurora:['Ночь','Звёздный прилив','Встань среди орхидей и посмотри на север, чуть выше горизонта. За лентами сияния видна планета с ледяными кольцами. Следи за росчерками падающих звёзд.','С 23:00 до 01:00','В светосаде три сердца даёт только пик настоящего прилива. В остальные ночи получишь два. Активатор Create тоже собирает урожай. Показ не даёт бонуса.']
}
let zone=4,selected='aurora',open=false,engine=null,timer=0
const views=[
  ['aurora','Над долиной','Кольца планеты над тёмной долиной и бирюзовое сияние'],
  ['station','У станции','Падающая звезда рядом со станцией на краю светосада'],
  ['orchids','Среди цветов','Цветущие орхидеи и следы метеоров в небе']
]
let frameNo=0
function shiftFrame(delta){
  frameNo=(frameNo+views.length+delta)%views.length
  const [key,title,alt]=views[frameNo]
  el('shot').src=el('source').href='weather/'+key+'.png'
  el('shot').alt=alt
  el('frameLabel').textContent=title+' · '+(frameNo+1)+' / '+views.length
}
el('prev').addEventListener('click',()=>shiftFrame(-1))
el('next').addEventListener('click',()=>shiftFrame(1))
const buttons=[...el('zone').querySelectorAll('button')]
function showEvent(id,pan=false){
  selected=id
  open=false
  if(engine)engine.stop()
  if(pan){
    try{engine=engine||planetarium(el('dome'));open=true}
    catch{el('legend').textContent='Браузер не поддерживает WebGL 2. Открыт игровой кадр.'}
  }
  el('shot').hidden=open
  el('dome').hidden=el('tools').hidden=!open
  const data=events[id]
  const ref='weather/'+id+'.png'
  el('shot').src=ref
  el('shot').alt=data[1]+' · снимок из Minecraft'
  el('source').href=ref
  el('orbit').hidden=id!=='aurora'||pan
  el('legend').hidden=!el('orbit').hidden
  if(!el('orbit').hidden)shiftFrame(-frameNo)
  el('eyebrow').textContent=labels[zone]+(open?' · панорама':zone===0?' · опасность':' · '+data[0].toLowerCase())
  el('title').textContent=data[1]
  el('frequency').textContent=id==='aurora'?'Раз в 7–9 ночей · 21:00–03:00':zone===0?'Одна из четырёх бурь · 68–90 секунд':'Раз в 3–5 игровых суток · 2–4 минуты'
  el('about').textContent=data[2]
  el('tiptitle').textContent=data[3]
  el('tip').textContent=data[4]
  el('code').textContent='/springweather preview '+id
  clearTimeout(timer)
  el('copyNote').textContent='Нажми на команду, чтобы скопировать.'
  if(open || !pan)el('legend').textContent=open?'Веди мышью, пальцем или стрелками. Здесь работает шейдер из мода.':'Кадр из Minecraft · '+labels[zone].toLowerCase()+'.'
  el('types').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.event===(open?'sky':id))))
  if(open){engine.start();el('dome').focus({preventScroll:true})}
  history.replaceState(null,'','#'+(open?'sky':id))
}
function showZone(index,id=null,pan=false){
  zone=index
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(zone===i)))
  el('types').replaceChildren()
  for(const key of zones[index]){
    const b=document.createElement('button')
    b.dataset.event=key
    b.textContent=events[key][0]
    const icon=document.createElement('i')
    const n=Object.keys(events).indexOf(key)+1
    icon.style.backgroundPosition=(n%4*100/3)+'% '+(Math.floor(n/4)*100/3)+'%'
    b.prepend(icon)
    b.addEventListener('click',()=>showEvent(key))
    el('types').append(b)
  }
  if(index===4){
    const b=document.createElement('button')
    b.dataset.event='sky'
    b.className='pan'
    b.textContent='Панорама неба'
    b.addEventListener('click',()=>showEvent('aurora',true))
    el('types').append(b)
  }
  showEvent(id || zones[index][index===4?1:0],pan)
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>showZone(i)))
for(const group of [el('types'),el('zone')]){
  group.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return
    e.preventDefault()
    const bs=[...group.querySelectorAll('button')]
    const target=bs[(bs.indexOf(e.target)+(e.key==='ArrowRight'?1:bs.length-1))%bs.length]
    target.focus()
    target.click()
  })
}
el('copy').addEventListener('click',async()=>{
  const note=el('copyNote')
  try{
    await navigator.clipboard.writeText(el('code').textContent)
    note.textContent='Скопировано. Вставь в чат Minecraft.'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(el('code'))
    const s=window.getSelection()
    s.removeAllRanges();s.addRange(range)
    note.textContent='Команда выделена. Нажми Ctrl+C.'
  }
  clearTimeout(timer)
  timer=setTimeout(()=>note.textContent='Нажми на команду, чтобы скопировать.',4000)
})
function planetarium(canvas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
  if(!gl)throw Error('WebGL2')
  const program=gl.createProgram()
  for(const [i,type] of [gl.VERTEX_SHADER,gl.FRAGMENT_SHADER].entries()){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,skySource[i])
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,0, 3,-1,0, -1,3,0]),gl.STATIC_DRAW)
  const attribute=gl.getAttribLocation(program,'Position')
  gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,3,gl.FLOAT,false,0,0)
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
  const u=name=>gl.getUniformLocation(program,name)
  const mat=u('SkyInv'),t=u('Weather')
  gl.uniform4f(u('Light'),0,0,0,1)
  gl.uniform4f(u('Motion'),0,0,0,0)
  let theta=.12,pitch=.48,time=20,frame=0,last=0
  let frozen=matchMedia('(prefers-reduced-motion: reduce)').matches
  function render(){
    if(!open)return
    const w=Math.min(1440,Math.round(canvas.clientWidth*devicePixelRatio))
    const h=Math.round(w*7/12)
    if(w<2||h<2)return
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
    const sx=Math.cos(pitch),sy=Math.sin(pitch),c=Math.cos(theta),s=Math.sin(theta),z=.65
    gl.uniformMatrix4fv(mat,false,new Float32Array([c*z*w/h,0,s*z*w/h,0,-sy*s*z,sx*z,sy*c*z,0,0,0,0,0,sx*s,sy,-sx*c,1]))
    gl.uniform4f(t,time,1,12,0)
    gl.clearColor(.046,.046,.083,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)
  }
  function stop(){cancelAnimationFrame(frame);frame=0;last=0}
  function draw(now){
    if(!open||frozen||document.hidden)return
    if(now-last>=31){
      if(last)time+=Math.min(.15,(now-last)*.001)
      last=now;render()
    }
    frame=requestAnimationFrame(draw)
  }
  function start(){stop();el('pause').textContent=frozen?'Продолжить':'Пауза';render();if(!frozen)frame=requestAnimationFrame(draw)}
  function view(dx,dy){theta-=dx;pitch=Math.max(.32,Math.min(1.48,pitch+dy));render()}
  function toggle(){frozen=!frozen;start()}
  let drag
  canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]})
  canvas.addEventListener('pointermove',e=>{
    if(!drag)return
    view((e.clientX-drag[0])/canvas.clientWidth*2,(e.clientY-drag[1])/canvas.clientHeight*1.4)
    drag=[e.clientX,e.clientY]
  })
  canvas.addEventListener('lostpointercapture',()=>drag=null)
  canvas.addEventListener('keydown',e=>{
    const commands={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowDown:[0,-.08],ArrowUp:[0,.08]}
    if(commands[e.key]){e.preventDefault();view(...commands[e.key])}
    if(e.code==='Space'){e.preventDefault();toggle()}
    if(e.key==='Escape'){showEvent('aurora');el('types').querySelector('.pan').focus()}
  })
  el('north').addEventListener('click',()=>{theta=.12;pitch=.48;render()})
  el('pause').addEventListener('click',toggle)
  window.addEventListener('resize',render)
  document.addEventListener('visibilitychange',()=>{if(open&&!document.hidden)start();else stop()})
  canvas.addEventListener('webglcontextlost',()=>{stop();showEvent('aurora')})
  return {start,stop}
}
function route(){
 const name=location.hash.slice(1)
 let group=zones.findIndex(ids=>ids.includes(name))
 if(group<0)showZone(4,'aurora',name==='sky')
 else showZone(group,name)
}
window.addEventListener('hashchange',route)
route()
