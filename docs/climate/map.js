'use strict'
;(()=>{
  const data=window.sampleField
  const $=id=>document.getElementById(id)
  const map=$('heat'),ctx=map.getContext('2d')
  const places=[
    [2,16,16,'Снежная равнина','На истощённой почве вырастет дёрн под снегом. Когда в тёплом регионе пойдёт дождь, здесь начнётся снегопад.','snow','Станция на холодном склоне Пепельной долины.'],
    [0,10,26,'Луг','Дёрн, полевые цветы и янтарник. В таком регионе обычная смесь даёт тот же результат, что и кнопка луга.','meadow','Опыт с обычным субстратом в умеренном регионе.'],
    [2,7,16,'Пустыня','Землю заменит песок. Здесь могут вырасти кактусы, а осадки прекратятся. Скалы и старый лом останутся на месте.','desert','Станция среди песков Ржавой пустоши.']
  ]
  let scale=2,x=7,z=16
  const radii=[...$('radii').querySelectorAll('button')]
  const spots=[...document.querySelectorAll('[data-spot]')]
  const val=(a,b)=>data.grids[scale][a+33*b]
  const band=n=>n<=-35?0:n>=35?2:1
  function mix(a,b,t){
    const c=a.map((v,i)=>Math.round(v+(b[i]-v)*t))
    return 'rgb('+c.join(',')+')'
  }
  function ink(t){
    if(t<=-35)return mix([99,153,196],[219,246,255],(-t-35)/65)
    if(t>=35)return mix([216,139,82],[255,230,151],(t-35)/65)
    return mix([37,100,107],[143,174,107],(t+35)/70)
  }
  function select(){
    for(let b=0;b<33;b++)for(let a=0;a<33;a++){
      ctx.fillStyle=ink(val(a,b));ctx.fillRect(a*20,b*20,20,20)
    }
    ctx.lineWidth=1
    ctx.strokeStyle='#10231d24'
    for(let a=1;a<33;a++){
      ctx.beginPath();ctx.moveTo(a*20+.5,0);ctx.lineTo(a*20+.5,660)
      ctx.moveTo(0,a*20+.5);ctx.lineTo(660,a*20+.5);ctx.stroke()
    }
    ctx.fillStyle='#132526';ctx.fillRect(322,322,16,16)
    ctx.fillStyle='#fffef1';ctx.fillRect(325,325,10,10)
    ctx.strokeStyle='#131b19';ctx.lineWidth=5;ctx.strokeRect(x*20+1,z*20+1,18,18)
    ctx.strokeStyle='#fff4c8';ctx.lineWidth=3;ctx.strokeRect(x*20+1,z*20+1,18,18)
    const v=val(x,z), region=band(v), row=places[region]
    const step=data.spacing[scale], bx=data.origin[0]+step*(x-16),bz=data.origin[1]+step*(z-16)
    $('position').textContent='X '+bx+'   ·   Z '+bz
    $('temperature').textContent='Индекс '+(v>0?'+':'')+v
    $('spacing').textContent='Шаг '+step+(scale===0?' блока':' блоков')
    $('biome').textContent=row[3]
    $('outcome').textContent=row[4]
    const image='climate/'+row[5]+'.png'
    if($('shot').getAttribute('src')!==image)$('shot').src=image
    $('shot').alt=row[3]+' в игре'
    $('scene').textContent=row[6]
    document.body.dataset.zone=row[5]
    spots.forEach((b,i)=>b.setAttribute('aria-pressed',String(region===i)))
    radii.forEach((b,i)=>b.setAttribute('aria-pressed',String(scale===i)))
  }
  function radius(i){if(i===scale)return;scale=i;x=z=16;select()}
  spots.forEach((b,i)=>b.onclick=()=>{[scale,x,z]=places[i];select()})
  radii.forEach((b,i)=>b.onclick=()=>radius(i))
  map.addEventListener('click',e=>{
    const rect=map.getBoundingClientRect()
    x=Math.min(32,Math.max(0,Math.floor((e.clientX-rect.left)*33/rect.width)))
    z=Math.min(32,Math.max(0,Math.floor((e.clientY-rect.top)*33/rect.height)))
    select()
  })
  map.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return
    if(/^[123]$/.test(e.key)){radius(Number(e.key)-1);return}
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home'].includes(e.key))return
    e.preventDefault()
    if(e.key==='Home')x=z=16
    x=Math.min(32,Math.max(0,x+Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft')))
    z=Math.min(32,Math.max(0,z+Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp')))
    select()
  })
  select()
})()
