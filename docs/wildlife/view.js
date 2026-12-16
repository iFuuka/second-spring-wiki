'use strict';
(() => {
  const entry=window.fieldEntry
  const $=id=>document.getElementById(id)
  const explanation=$('explain'), canvas=$('model'), switches=['moves','viewTools','orbitTools']
  const wing=entry.id==='copperwing'
  if(wing)switches.push('pollen')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let closed=false
  function fallback(){
    canvas.hidden=true
    $('poster').hidden=false
    switches.forEach(id=>$(id).hidden=true)
    explanation.textContent='Здесь показан снимок из игры. Для поворота модели нужен WebGL 2.'
  }
  $('copy').onclick=async event=>{
    const btn=event.currentTarget
    try{
      await navigator.clipboard.writeText($('command').textContent)
      btn.textContent='Скопировано'
    }catch{
      const range=document.createRange()
      range.selectNodeContents($('command'))
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      btn.textContent='Нажми Ctrl+C'
    }
    clearTimeout(btn.timer)
    btn.timer=setTimeout(()=>btn.textContent='Копировать',2100)
  }
  function sample(a,p){
    const n=a.length,v=p*n,i=Math.floor(v),t=v-i
    const r=a[(i+n-1)%n],s=a[i%n],e=a[(i+1)%n],f=a[(i+2)%n]
    return s+.5*t*((e-r)+t*((2*r-5*s+4*e-f)+t*(3*(s-e)+f-r)))
  }
  async function view(T,data){
    if(!T||!data||!canvas.getContext('webgl2',{alpha:true,antialias:true}))throw Error('WebGL 2')
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
    renderer.setPixelRatio(Math.min(2,devicePixelRatio||1))
    renderer.setClearColor(0x000000,0)
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.1,500)
    const controls=new T.OrbitControls(camera,canvas)
    canvas.style.touchAction='pan-y'
    controls.enablePan=false
    controls.enableZoom=false
    controls.rotateSpeed=.72
    controls.target.set(...entry.target)
    controls.minPolarAngle=.09
    controls.maxPolarAngle=Math.PI-.12
    const fill=new T.HemisphereLight(0xfffafa,0xc5d2e9,2.04)
    const sun=new T.DirectionalLight(0xfff4e5,1.62), rim=new T.DirectionalLight(0xaffff3,.58)
    sun.position.set(8,14,-13);rim.position.set(-8,10,13)
    scene.add(fill,sun,rim)
    const textures={}, loader=new T.TextureLoader()
    await Promise.all(Object.entries(data.textures).map(async ([key,url])=>{
      const map=await loader.loadAsync(url)
      map.colorSpace=T.SRGBColorSpace
      map.magFilter=map.minFilter=T.NearestFilter
      map.generateMipmaps=false
      textures[key]=map
    }))
    let units=3
    function light(i){
      return wing ? units : entry.id==='ashhorn'&&i===4 ? 2 : Number(entry.light.includes(i))
    }
    const mat=new T.MeshLambertMaterial({map:textures[entry.id],alphaTest:.5,emissive:0xffffff,emissiveMap:textures[entry.id+'_light_'+light(entry.start)]})
    const bones={}, geometries=[]
    for(const [name] of data.bones)bones[name]=new T.Group()
    for(const [name,parent,pos,rot,order] of data.bones){
      const group=bones[name]
      group.position.fromArray(pos)
      group.rotation.set(...rot,order)
      ;(bones[parent]||scene).add(group)
    }
    // Merge the native Blockbench cuboids per joint. Keep paws, ears, petals and pendants independent.
    for(const [name] of data.bones){
      const points=[],coords=[],indices=[]
      for(const [,joint,pos,,xyz,uv,index] of data.boxes){
        if(joint!==name)continue
        const base=points.length/3
        xyz.forEach((v,i)=>points.push(v+pos[i%3]))
        coords.push(...uv)
        index.forEach(v=>indices.push(v+base))
      }
      const shape=new T.BufferGeometry()
      shape.setAttribute('position',new T.Float32BufferAttribute(points,3))
      shape.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
      shape.setIndex(indices)
      shape.computeVertexNormals()
      bones[name].add(new T.Mesh(shape,mat))
      geometries.push(shape)
    }
    const clips=Object.keys(data.loops)
    // Keep body motion, tail, feelers and non-locomotion clips on the original timeline.
    // These rigs reach forward with a planted foot. Shift just the swing by half a stride.
    const loops=clips.map(clip=>{
      const fox=entry.id==='ore_fox'&&clip==='walk'
      const sixLegs=(entry.id==='silt_crab'&&clip==='scuttle')||
        (entry.id==='ashhorn'&&(clip==='walk'||clip==='rush'))
      if(!fox&&!sixLegs)return data.loops[clip]
      const [seconds,rows]=data.loops[clip]
      return [seconds,rows.map(row=>{
        const [name,channel]=row
        const reach=fox ? channel===3&&/^(front|rear)_[lr]$/.test(name)
                        : channel===4&&/^hip_[lr][012]$/.test(name)
        // The middle foot lands with the opposite outer pair. Correct the roll
        // around the original hip pivot so the foot clears the ground on its return.
        if(sixLegs&&channel===5&&/^hip_[lr][012]$/.test(name)){
          const side=name[4]==='l'?1:-1, pair=Number(name[5])
          const bias=(clip==='rush'?[11,8,6]:[3,0,3])[pair]
          return [...row,0,{side,bias,group:pair===1?-side:side}]
        }
        return reach ? [...row,.5] : row
      })]
    })
// The exported Blockbench pivots drive both the animal and the real pack item in its grasp.
    const handoff=new Set(['lift','lower','catch','pass','shed'])
    const working=['brass_shrimp','dew_frog','silt_crab'].includes(entry.id)
    const cargo=[],tools=[]
    if(working){
      const shape=new T.BufferGeometry()
      shape.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3))
      shape.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2))
      shape.setIndex([0,1,2,0,2,3])
      shape.computeVertexNormals()
      geometries.push(shape)
      for(const name of ['rusty_scrap','clean_scrap','sun_pollen','dew_pearl']){
        if(textures[name])tools.push(new T.MeshLambertMaterial({map:textures[name],alphaTest:.5}))
      }
      for(let j=0;j<(entry.id==='silt_crab'?2:1);j++){
        const stack=new T.Mesh(shape,tools[0])
        stack.visible=false
        cargo.push(stack);scene.add(stack)
      }
    }
    const a=new T.Vector3(),b=new T.Vector3(),far=new T.Vector3(0,16,-16)
    const ease=(x,y,n)=>{let r=Math.min(1,Math.max(0,(n-x)/(y-x)));return r*r*(3-2*r)}
    function inHand(){
      const name=clips[mode],t=20*(time%loops[mode][0])
      const weight=blend[mode]
      for(const stack of cargo)stack.visible=false
      if(bones.tongue){
        bones.tongue.visible=name==='catch'&&t>=7&&t<17
        bones.bead.visible=name!=='pass'||t<3||t>22
      }
      if(weight<.15)return
      function put(i,pos,kind,size,spin){
        if(size<.08)return
        const stack=cargo[i]
        stack.visible=true;stack.material=tools[kind]
        stack.position.copy(pos)
        stack.quaternion.copy(camera.quaternion)
        stack.rotateZ(spin)
        stack.scale.setScalar(size*weight)
      }
      if(entry.id==='brass_shrimp'){
        if(name==='idle'||name==='swim'||name==='flop')return
        bones.pincer_l.localToWorld(a.set(0,0,-3.58))
        bones.pincer_r.localToWorld(b.set(0,0,-3.58))
        a.lerp(b,.5)
        const clean=name==='offer'||name==='lower'
        if(name==='lift'&&t<12)a.copy(far)
        if(name==='lower'&&t>12)a.copy(far)
        if(name==='lift'||name==='lower')a.lerp(far,ease(7,11,t)*(1-ease(13,18,t)))
        put(0,a,+clean,6.1,name==='wash'?.34*Math.sin(t*.61):.09)
      }else if(name==='catch'){
        bones.tongue.localToWorld(a.set(0,0,-3.12))
        if(t<12)a.copy(far)
        else a.lerp(far,1-ease(13,17,t))
        put(0,a,0,5.3*(1-ease(14,18,t)),.2)
      }else if(name==='pass'&&t>=3){
        bones.bead.localToWorld(a.set(0,0,0))
        const f=ease(4,12,t)
        a.lerp(far,f);a.y+=7.2*Math.sin(f*Math.PI)
        put(0,a,1,5.2*(1-ease(23,28,t)),f*1.57)
      }else if(name==='shed'){
        const f=ease(1,11,t),land=ease(14,20,t)
        for(let i=0;i<2;i++){
          const side=i?-1:1
          bones.shell.localToWorld(a.set(side*4.2,3.35,-2.4))
          bones[i?'thumb_r':'thumb_l'].localToWorld(b.set(side*.61,0,-2.96))
          a.lerp(b,f);a.y+=4.5*Math.sin(Math.PI*f)
          a.lerp(far,land);a.x+=side*1.25*land
          put(i,a,+(t>7),6.1*ease(0,4,t)*(1-ease(28,33,t)),side*(.35+.83*f))
        }
      }
    }

    const blend=clips.map((_,i)=>Number(i===entry.start))
    const hints=entry.hints
    let mode=entry.start,time=.16,prev=0,paused=reduced.matches,seen=true,spin=false,zoom=1
    function render(){
      if(closed)return
      for(const [name,,pos,rot,order] of data.bones){
        const group=bones[name]
        group.position.fromArray(pos)
        group.rotation.set(...rot,order)
      }
      for(let i=0;i<blend.length;i++){
        const w=blend[i]
        if(w<.001)continue
        const [seconds,rows]=loops[i],phase=(time%seconds)/seconds
        const wave=Math.sin(phase*Math.PI*2)
        for(const [name,channel,values,offset=0,hip] of rows){
          const obj=channel<3?bones[name].position:bones[name].rotation
          let value=sample(values,phase+offset)
          if(hip){
            const support=Math.min(0,wave*hip.group)
            value+=hip.side*(hip.bias+(clips[i]==='rush'?11:8)*support)
          }
          obj['xyz'[channel%3]]+=w*value*(channel<3?1:Math.PI/180)
        }
      }
      mat.emissiveIntensity=mode===2 ? .80+.19*Math.sin(time*5.236) : .90+.09*Math.sin(time*2.16)
      if(document.body.dataset.habitat==='water'&&!$('terrarium').classList.contains('night'))mat.emissiveIntensity*=.32
      if(working)inHand()
      renderer.render(scene,camera)
    }
    function orbit(azimuth,polar){
      const wide=handoff.has(clips[mode])
      const radius=Math.max(wide?Math.max(59,entry.scale[0]):entry.scale[0],(wide?Math.max(66,entry.scale[1]):entry.scale[1])/camera.aspect)/zoom
      camera.position.setFromSphericalCoords(radius,Math.max(.10,Math.min(3.01,polar)),azimuth).add(controls.target)
      controls.update()
      render()
    }
    function home(){zoom=1;orbit(Math.PI-entry.home[0],entry.home[1])}
    function resize(){
      const r=canvas.getBoundingClientRect()
      if(r.width<1||r.height<1)return
      renderer.setSize(r.width,r.height,false)
      camera.aspect=r.width/r.height
      camera.updateProjectionMatrix()
      orbit(controls.getAzimuthalAngle(),controls.getPolarAngle())
    }
    function frame(ms){
      const dt=prev?Math.min(.08,Math.max(0,(ms-prev)*.001)):0
      prev=ms
      time+=dt
      const k=1-Math.exp(-dt*12)
      for(let i=0;i<blend.length;i++)blend[i]+=(Number(mode===i)-blend[i])*k
      render()
    }
    function clock(){
      const play=seen&&!paused&&!closed&&document.visibilityState!=='hidden'
      if(spin!==play){spin=play;prev=0;renderer.setAnimationLoop(play?frame:null)}
      $('pause').textContent=paused?'Продолжить':'Пауза'
      render()
    }
    function toggle(){paused=!paused;clock()}
    function distance(factor){
      zoom=Math.min(2.3,Math.max(.68,zoom*factor))
      orbit(controls.getAzimuthalAngle(),controls.getPolarAngle())
    }
    function modeTo(i){
      if(i<0||i>=clips.length)return
      const active=handoff.has(clips[i])||entry.id==='brass_shrimp'&&clips[i]==='wash'
      const anchor=active ? (entry.id==='silt_crab'?[0,9,-4]:entry.id==='brass_shrimp'&&clips[i]==='wash'?[0,10,-2.35]:(clips[i]==='pass'?[0,14,-4]:entry.id==='brass_shrimp'?[0,12.4,-4]:[0,11,-4])) : entry.target
      controls.target.set(...anchor)
      mode=i
      if(working)orbit(controls.getAzimuthalAngle(),controls.getPolarAngle())
      if((!['#pond','#workshop'].includes(location.hash)||canvas.dataset.ready==='true')&&location.hash!=='#'+clips[i]){
        try{ history.replaceState(null,'','#'+clips[i]) }catch{}
      }
      time=0
      mat.emissiveMap=textures[entry.id+'_light_'+light(i)]
      $('moves').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.clip===clips[i])))
      explanation.textContent=hints[i]
      if(paused){
        blend.fill(0);blend[i]=1
        time=entry.snap[i]
      }
      render()
    }
    $('moves').onclick=e=>{if(e.target.dataset.clip)modeTo(clips.indexOf(e.target.dataset.clip))}
    $('meter').onclick=e=>{
      if(!wing||e.target.dataset.units==null)return
      units=Number(e.target.dataset.units)
      $('meter').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(units===Number(b.dataset.units))))
      $('count').textContent=units+' из 3'
      mat.emissiveMap=textures['copperwing_light_'+units]
      render()
    }
    $('skin').onclick=()=>{
      if(wing){
        const star=$('terrarium').classList.toggle('astral')
        $('skin').setAttribute('aria-pressed',String(star))
        mat.map=star?textures.copperwing_astral:textures.copperwing
        fill.intensity=star?1.60:2.04
        sun.color.set(star?0xe2e3ff:0xfff4e5)
        explanation.textContent=star?'В игре эта окраска появляется в светосаде под открытым небом в ночь Звёздного прилива.':hints[mode]
        render()
        return
      }
      const night=$('terrarium').classList.toggle('night')
      $('skin').setAttribute('aria-pressed',String(night))
      fill.intensity=night ? .56:2.04
      rim.intensity=night?1.12:.58
      sun.intensity=night ? .53:1.62
      sun.color.set(night?0xbbd8ff:0xfff4e5)
      render()
    }
    $('pause').onclick=toggle
    $('closer').onclick=()=>distance(1.16)
    $('farther').onclick=()=>distance(1/1.16)
    $('home').onclick=home
    canvas.ondblclick=home
    canvas.onkeydown=e=>{
      if(e.altKey||e.metaKey||e.ctrlKey)return
      const turn=controls.getAzimuthalAngle(),tilt=controls.getPolarAngle()
      const keys={ArrowLeft:()=>orbit(turn-.17,tilt),ArrowRight:()=>orbit(turn+.17,tilt),ArrowUp:()=>orbit(turn,tilt-.15),ArrowDown:()=>orbit(turn,tilt+.15),Home:home,' ':toggle,'+':()=>distance(1.16),'-':()=>distance(1/1.16)}
      if(Object.hasOwn(keys,e.key)){e.preventDefault();keys[e.key]()}
    }
    const ro=new ResizeObserver(resize)
    const io=new IntersectionObserver(entries=>{seen=entries[0].isIntersecting;clock()})
    controls.addEventListener('change',render)
    canvas.hidden=false
    $('poster').hidden=true
    switches.forEach(id=>$(id).hidden=false)
    resize();home();modeTo(clips.includes(location.hash.slice(1)) ? clips.indexOf(location.hash.slice(1)) : entry.start);clock()
    ro.observe(canvas);io.observe(canvas)
    const goHash=()=>{const i=clips.indexOf(location.hash.slice(1));if(i>=0&&i!==mode)modeTo(i)}
    window.addEventListener('hashchange',goHash)
    const reduce=()=>{paused=reduced.matches;clock()}
    document.addEventListener('visibilitychange',clock)
    reduced.addEventListener('change',reduce)
    function dispose(){
      if(closed)return
      closed=true
      renderer.setAnimationLoop(null)
      controls.removeEventListener('change',render)
      window.removeEventListener('hashchange',goHash)
      controls.dispose();io.disconnect();ro.disconnect()
      document.removeEventListener('visibilitychange',clock)
      reduced.removeEventListener('change',reduce)
      geometries.forEach(g=>g.dispose())
      Object.values(textures).forEach(t=>t.dispose())
      tools.forEach(tool=>tool.dispose())
      mat.dispose();renderer.dispose()
    }
    addEventListener('pagehide',e=>{if(!e.persisted)dispose()})
    canvas.addEventListener('webglcontextlost',()=>{dispose();fallback()})
    canvas.dataset.ready='true'
  }
  window.fieldModel.then(data=>view(window.Wing3D,data)).catch(fallback)
})()
