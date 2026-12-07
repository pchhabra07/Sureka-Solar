import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Keep fixed architectural details in material batches. Moving parts remain individual meshes.
export function buildHouse(scene, manager) {
  const fixed = new Map()
  const group = new T.Group()
  scene.add(group)
  const material = (color, options = {}) => new T.MeshStandardMaterial({color, roughness: .72, ...options})
  const loader = new T.TextureLoader(manager)
  function photo(name, x, y) {
    const texture = loader.load('/house/' + name + '.jpg')
    texture.colorSpace = T.SRGBColorSpace
    texture.wrapS = texture.wrapT = T.RepeatWrapping
    texture.repeat.set(x, y)
    texture.anisotropy = 4
    return texture
  }
  const limestone = material(0xffefcf,{map:photo('beige_wall_001',3,1)})
  const oak = material(0xd6cfc5,{map:photo('oak_wood_planks',1,1)})
  const plaster = material(0xf7f0dc), bronze = material(0x403b35,{metalness:.55,roughness:.39})
  const brass = material(0xb09460,{metalness:.68,roughness:.31}), white = material(0xeeeae2)
  const charcoal = material(0x2c3030), concrete = material(0xb3a797), floor = material(0xc7bda9,{map:photo('marble_01',6,4),roughness:.48})
  const boxGeometry = new T.BoxGeometry()
  function put(geometry, mat, pos, scale, rotation=[0,0,0], moving=false) {
    const obj = new T.Mesh(geometry,mat)
    obj.position.fromArray(pos); obj.scale.fromArray(scale); obj.rotation.set(...rotation)
    obj.castShadow = obj.receiveShadow = true
    if (moving) group.add(obj)
    else {
      obj.updateMatrix()
      let batch = fixed.get(mat)
      if(!batch) fixed.set(mat,batch=[])
      const copy = geometry.index ? geometry.toNonIndexed() : geometry.clone()
      copy.applyMatrix4(obj.matrix)
      batch.push(copy)
    }
    return obj
  }
  const box = (pos,size,mat,rot) => put(boxGeometry,mat,pos,size,rot)
  const round = (pos,size,mat,r=.05,moving=false) => put(new RoundedBoxGeometry(...size,2,r),mat,pos,[1,1,1],[0,0,0],moving)
  const cyl = (pos,top,bottom,height,mat,segments=32) => put(new T.CylinderGeometry(top,bottom,height,segments),mat,pos,[1,1,1])
  const ball = (pos,size,mat) => put(new T.SphereGeometry(1,24,16),mat,pos,size)
  // Terrace, recessed glazing, long solid roof and timber screening.
  const lawnCanvas=document.createElement('canvas');lawnCanvas.width=lawnCanvas.height=256
  const lc=lawnCanvas.getContext('2d'),fade=lc.createRadialGradient(128,128,66,128,128,127)
  fade.addColorStop(0,'#fff');fade.addColorStop(1,'#000');lc.fillStyle=fade;lc.fillRect(0,0,256,256)
  const turf=material(0xaeb19f,{map:photo('aerial_grass_rock',12,12),alphaMap:new T.CanvasTexture(lawnCanvas),transparent:true,depthWrite:false})
  const lawn=new T.Mesh(new T.PlaneGeometry(44,44),turf)
  lawn.rotation.x=-Math.PI/2;lawn.position.y=-.014;lawn.receiveShadow=true;lawn.renderOrder=-1;group.add(lawn)
  box([0,.09,.3],[12.5,.25,8.35],limestone)
  box([0,.26,.19],[12.12,.12,8.04],floor)
  box([0,3.89,0],[12.7,.24,8.5],limestone)
  box([0,3.735,0],[12.42,.07,8.28],oak)
  box([0,4.035,0],[12.52,.05,8.32],concrete)
  box([0,2.02,-3.5],[11.76,3.45,.22],plaster)
  box([-5.8,2.02,0],[.24,3.46,7.2],limestone)
  box([5.65,2.02,0],[.32,3.46,7.2],limestone)
  box([4.43,2.02,2.62],[2.48,3.46,.25],material(0xefe9dc,{map:photo('white_sandstone_blocks_02',1,1.5)}))
  box([3.22,2.02,-.44],[.18,3.46,6.2],plaster)
  for(const x of [-5.49,-2.38,2.98,5.65]) box([x,2.02,3.52],[.105,3.46,.105],bronze)
  const glass = material(0xa8d3cc,{metalness:.23,roughness:.09,transparent:true,opacity:.16,depthWrite:false})
  box([-3.93,2.01,3.5],[2.98,3.34,.028],glass)
  for(const y of [.37,3.67]) box([-1.25,y,3.51],[8.49,.065,.13],bronze)
  for(let i=0;i<19;i++) box([-5.54+i*.166,2.04,3.78],[.065,3.42,.175],oak,[0,.19,0])
  for(let i=0;i<13;i++) box([5.9,2.02,-3.1+i*.45],[.14,3.40,.09],oak)
  for(let i=0;i<4;i++) box([1,.24-i*.072,4.26+i*.32],[5.5,.14,.56],limestone)
  for(let i=0;i<7;i++) box([1,.018,5.9+i*.79],[2.32,.075,.62],concrete)
  // Roof parapet, two banks of six modules, mounting rails and cell conductors.
  for(const x of [-6.18,6.18]) box([x,4.14,0],[.12,.25,8.17],limestone)
  box([0,4.14,-4.03],[12.36,.25,.12],limestone)
  const panelCanvas=document.createElement('canvas')
  panelCanvas.width=1024;panelCanvas.height=1024
  const pc=panelCanvas.getContext('2d')
  pc.fillStyle='#adbac0';pc.fillRect(0,0,1024,1024)
  for(let col=0;col<6;col++) for(let row=0;row<10;row++){
    const x=col*170.66+3,y=row*102.4+2
    const grad=pc.createLinearGradient(x,y,x+166,y+100)
    grad.addColorStop(0,'#162c47');grad.addColorStop(1,'#203552')
    pc.fillStyle=grad;pc.beginPath();pc.roundRect(x,y,166,99,5);pc.fill()
    pc.fillStyle='#718092';for(let j=1;j<10;j++)pc.fillRect(x,y+j*10,166,.8)
    pc.fillStyle='#b2bac2';for(let j=1;j<5;j++)pc.fillRect(x+j*33,y,1.6,99)
  }
  const cellMap=new T.CanvasTexture(panelCanvas);cellMap.colorSpace=T.SRGBColorSpace;cellMap.anisotropy=8
  const panelMat=material(0x77899f,{map:cellMap,metalness:.29,roughness:.25})
  const silver=material(0xc6cbd0,{metalness:.85,roughness:.35})
  for(const z of [-1.48,1.16]) for(let i=0;i<6;i++){
    const x=-4.85+i*1.86
    box([x,4.58,z],[1.81,.072,2.19],silver,[.15,0,0])
    put(new T.PlaneGeometry(1.75,2.13),panelMat,[x,4.621,z],[1,1,1],[.15-Math.PI/2,0,0])
    for(const dz of [-.82,.82]) box([x,4.24-dz*.075,z+dz],[.1,.36-dz*.15,.13],bronze)
  }
  // Scale the scanned plant in metres and vary its silhouette around the terrace.
  new GLTFLoader(manager).load('/house/plant/plant.gltf',({scene:model})=>{
    const bounds=new T.Box3().setFromObject(model)
    const height=bounds.max.y-bounds.min.y
    model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}})
    for(const [x,y,z,h,angle] of [[-4.5,.33,3.91,1.27,.7],[2.48,.33,-2.38,1.43,2.8],[6.35,0,2.9,1.7,-.9],[-7.48,0,-3.95,1.8,1.3]]){
      const plant=model.clone(true)
      plant.scale.setScalar(h/height);plant.rotation.y=angle
      plant.position.set(x,y-bounds.min.y*h/height,z);group.add(plant)
    }
  })
  // Side-wing inverter with cast housing, finned heat sink, cable glands and display.
  const inverterX=4.27
  round([inverterX,2.07,2.85],[1.03,1.45,.17],charcoal,.065)
  for(let i=0;i<14;i++) box([inverterX-.47+i*.072,2.04,2.9],[.03,1.30,.27],bronze)
  round([inverterX,2.09,3.01],[.95,1.37,.25],white,.075)
  round([inverterX,2.28,3.146],[.56,.20,.025],charcoal,.025)
  const display=material(0x1d4437,{emissive:0x64ffbc,emissiveIntensity:0})
  const lcd=document.createElement('canvas');lcd.width=512;lcd.height=144
  const screen=lcd.getContext('2d');screen.fillStyle='#203935';screen.fillRect(0,0,512,144)
  screen.lineWidth=8;screen.strokeStyle='#a8f6cb';screen.beginPath()
  for(let x=0;x<190;x++){const y=73+36*Math.sin(x*.063);if(x===0)screen.moveTo(x+16,y);else screen.lineTo(x+16,y)}
  screen.stroke();screen.fillStyle='#d2ffdc';screen.font='bold 45px monospace';screen.fillText('AC OUT',240,86)
  const readout=new T.CanvasTexture(lcd);readout.colorSpace=T.SRGBColorSpace;display.map=display.emissiveMap=readout;display.color.set(0xffffff)
  put(new T.PlaneGeometry(.42,.117),display,[inverterX,2.29,3.167],[1,1,1])
  for(let i=0;i<4;i++) cyl([3.99+i*.18,1.36,2.99],.048,.048,.14,bronze)
  const plaque=document.createElement('canvas');plaque.width=512;plaque.height=128
  const ctx=plaque.getContext('2d');ctx.fillStyle='#eeeae2';ctx.fillRect(0,0,512,128);ctx.fillStyle='#39463e';ctx.font='bold 44px Arial';ctx.fillText('SUREKA ENERGIES',24,76)
  const plaqueTex=new T.CanvasTexture(plaque);plaqueTex.colorSpace=T.SRGBColorSpace
  put(new T.PlaneGeometry(.51,.125),material(0xffffff,{map:plaqueTex}),[inverterX,1.88,3.14],[1,1,1])
  // Living room: TV wall, floating media cabinet, sofa, rug, nesting tables, lighting and AC.
  const fabric=material(0xd2c5a8,{map:photo('rough_linen',4,3)}), piping=material(0x938675), cushion=material(0x718371)
  box([-.45,2.02,-3.35],[4.6,3.4,.12],oak)
  for(let i=0;i<26;i++) box([-5.46+i*.097,2.02,-3.31],[.052,3.42,.11],oak)
  round([-.42,.70,-3.00],[4.26,.38,.55],oak,.038)
  for(const x of [-1.51,-.43,.65])box([x,.70,-2.714],[.015,.32,.01],bronze)
  round([-.37,1.95,-3.21],[2.33,1.32,.084],charcoal,.036)
  const tv=new T.ShaderMaterial({
    uniforms:{uPower:{value:0},uTime:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;uniform float uPower,uTime;
      void main(){vec2 p=v;float t=uTime*.032;vec3 c=mix(vec3(.95,.60,.29),vec3(.12,.36,.48),p.y);
      c=mix(c,vec3(1.,.87,.56),1.-smoothstep(.085,.088,length((p-vec2(.69,.60))*vec2(1.78,1.))));
      for(int i=0;i<4;i++){float f=float(i);float ridge=.45-.078*f+.075*sin(7.*p.x+t+f*1.9)+.025*sin(19.*p.x+f);
      c=mix(c,mix(vec3(.40,.48,.48),vec3(.035,.15,.19),f/3.),1.-smoothstep(ridge,ridge+.006,p.y));}
      gl_FragColor=vec4(mix(vec3(.018,.024,.026),c,uPower),1.);}`
  })
  put(new T.PlaneGeometry(2.27,1.257),tv,[-.37,1.95,-3.162],[1,1,1])
  box([-3.85,.335,.34],[3.22,.035,4.64],material(0xb4a083))
  for(let i=0;i<26;i++)box([-3.85,.358,-1.84+i*.174],[3.19,.006,.012],piping)
  round([-4.35,.64,.14],[1.22,.40,3.60],fabric,.15)
  round([-4.87,1.01,.14],[.30,.76,3.58],fabric,.10)
  for(const z of [-.97,.14,1.26])round([-4.29,.88,z],[.98,.23,1.09],fabric,.105)
  for(const z of [-1.55,1.84])round([-4.31,.94,z],[1.28,.46,.23],fabric,.09)
  for(const z of [-.92,1.13])round([-4.68,1.16,z],[.25,.48,.54],cushion,.095)
  for(const [x,z,r,h] of [[-2.51,.15,.68,.62],[-2.10,1,.40,.49]]){
    cyl([x,.32+h*.48,z],r*.34,r*.48,h*.96,oak)
    cyl([x,.32+h,z],r,r,.07,limestone,64)
  }
  // Low objects frame the TV wall without hiding the distribution wiring.
  cyl([1.06,1.04,-2.95],.09,.14,.29,brass)
  for(let i=0;i<3;i++)box([-1.95,.924+i*.045,-2.95],[.60,.042,.29],i%2?oak:cushion,[0,i*.08,0])
  const fan=new T.Group();fan.position.set(-.70,3.06,.12);group.add(fan)
  cyl([-.70,3.48,.12],.027,.027,.5,bronze)
  ball([-.70,3.11,.12],[.15,.13,.15],bronze)
  for(let i=0;i<3;i++){
    const arm=new T.Group();arm.rotation.y=i*Math.PI*2/3;fan.add(arm)
    const blade=new T.Mesh(new RoundedBoxGeometry(.94,.043,.16,2,.02),oak)
    blade.position.x=.55;blade.rotation.y=.16;blade.rotation.x=.14;arm.add(blade)
  }
  const lens=material(0xffdeb0,{emissive:0xffbc5a,emissiveIntensity:0})
  for(const x of [-2.79,1.91]){
    box([x,2.12,-3.17],[.15,.53,.12],brass)
    round([x,2.13,-3.08],[.10,.40,.08],lens,.035)
  }
  const lamp=new T.PointLight(0xffc78a,0,8,2);lamp.position.set(.2,2.65,-1.85);scene.add(lamp)
  const acX=1.91
  round([acX,3.10,-3.14],[1.68,.49,.38],white,.10)
  box([acX,2.994,-2.945],[1.43,.10,.014],charcoal)
  const flap=round([acX,2.986,-2.925],[1.45,.105,.036],white,.014,true)
  const airMat=new T.LineBasicMaterial({color:0x8cd7ee,transparent:true,opacity:0,depthWrite:false})
  const air=new T.Group();group.add(air)
  for(let j=0;j<5;j++){
    const x=acX-.56+j*.28
    const curve=new T.CatmullRomCurve3([[x,2.93,-2.90],[x,2.89,-2.71],[x+.03,2.74,-2.42],[x+.07,2.63,-2.17]].map(point=>new T.Vector3(...point)))
    air.add(new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(20)),airMat))
  }
  // Courtyard boundary and timber pergola extend the architecture into the garden.
  box([-9,.68,-1],[.22,1.45,14],limestone);box([0,.68,-7.6],[18.2,1.45,.22],limestone)
  for(const z of [-2.8,2.78])box([-8.1,1.73,z],[.13,3.5,.13],bronze)
  for(let i=0;i<16;i++)box([-7,3.52,-3+i*.40],[2.38,.165,.095],oak)

  // Diffuse contact shadows ground furniture and planting even in shaded parts of the room.
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128
  const sc=shadowCanvas.getContext('2d'),gradient=sc.createRadialGradient(64,64,5,64,64,64)
  gradient.addColorStop(0,'rgba(36,29,20,.63)');gradient.addColorStop(.42,'rgba(43,32,21,.38)');gradient.addColorStop(1,'rgba(40,35,25,0)')
  sc.fillStyle=gradient;sc.fillRect(0,0,128,128)
  const ao=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false})
  function contact(x,y,z,w,d){
    const shadow=new T.Mesh(new T.PlaneGeometry(w,d),ao);shadow.rotation.x=-Math.PI/2;shadow.position.set(x,y,z);group.add(shadow)
  }
  contact(-4.3,.365,.14,2,4.2);contact(-2.5,.364,.15,1.55,1.25);contact(-2.1,.364,1,.95,.85)
  contact(-.42,.327,-3,5,1.9);contact(2.5,.326,-2.52,1.2,1.1);contact(0,.003,.5,17,12)
  // Large-format terrace tiles, with narrow recessed joints.
  for(let x=-5.4;x<6;x+=1.22)box([x,.321,.22],[.009,.004,7.88],concrete)
  for(let z=-3.45;z<4.1;z+=1.22)box([0,.321,z],[12,.004,.009],concrete)
  // Join compatible vertex streams once instead of drawing every slat and cable connector individually.
  for(const [mat,geometries] of fixed){
    const geom=mergeGeometries(geometries)
    const mesh=new T.Mesh(geom,mat);mesh.castShadow=mesh.receiveShadow=!mat.transparent;group.add(mesh)
    geometries.forEach(g=>g.dispose())
  }
  return {fan, lens, lamp, display, tv, flap, air, airMat}
}
