import * as T from 'three'
import { GroundedSkybox } from 'three/addons/objects/GroundedSkybox.js'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import { buildHouse } from './house'
import { buildEnergy } from './energy'

// Keyframes are in metres and seconds. Interpolate through physical openings in the villa.
const shots=[
  [0,[10.6,5.75,13.7],[0,2.1,.1]], [2.1,[10.25,6.02,13.3],[0,2.18,.1]],
  [4.6,[8.2,10.6,10.2],[.2,3.8,.15]], [7.1,[4.9,8.12,6.9],[.45,4.44,.45]],
  [8.7,[4.4,7.82,6.75],[.65,4.46,.59]], [10.8,[5.65,5.45,7.1],[3.95,3.9,3.15]],
  [13.2,[4.98,2.75,5.83],[4.28,2.15,2.99]], [15.0,[4.69,2.28,5.5],[4.30,2.13,2.96]],
  [16.6,[3.73,2.15,5.10],[2.86,2.27,2.53]], [18.1,[2.03,1.98,4.58],[.57,2.08,-.68]],
  [20.4,[1.45,1.62,3.07],[-.90,1.98,-1.9]], [22.6,[1.26,1.62,2.76],[-.80,2.15,-1.9]],
  [25.5,[1.18,1.67,2.67],[-.52,2.12,-1.96]], [29,[1.02,1.72,2.69],[-.52,2.05,-2.02]]
]
const positions=new T.CatmullRomCurve3(shots.map(s=>new T.Vector3(...s[1])))
const targets=new T.CatmullRomCurve3(shots.map(s=>new T.Vector3(...s[2])))

export function createTour(canvas,{onReady,onError,frame,cinematic=false}) {
  let disposed=false,raf=0,last=0,active=true
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
  renderer.setSize(1920,1080,false)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=.91
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(47,16/9,.055,220), gaze=new T.Vector3()
  scene.background=new T.Color(0xc3d7dc)
  scene.fog=new T.FogExp2(0xb9c9c3,.008)
  scene.add(new T.HemisphereLight(0xfff6e4,0x918a79,.48))
  const sun=new T.DirectionalLight(0xffeddb,2.15);sun.position.set(-11,18,10)
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00025;sun.shadow.normalBias=.016
  Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.15,far:48})
  sun.shadow.camera.updateProjectionMatrix();scene.add(sun)
  const manager=new T.LoadingManager()
  let ready=false,broken=false
  const fail=()=>{if(!disposed && !broken){broken=true;cancelAnimationFrame(raf);onError()}}
  manager.onError=fail
  let composer
  if(cinematic){
    const target=new T.WebGLRenderTarget(1920,1080,{type:T.HalfFloatType,samples:4})
    composer=new EffectComposer(renderer,target)
    composer.addPass(new RenderPass(scene,camera))
    const ao=new GTAOPass(scene,camera,960,540,undefined,{radius:.65,thickness:.5,samples:12},{samples:8,radius:4})
    ao.blendIntensity=.82
    composer.addPass(ao);ao.setSize(960,540)
    composer.addPass(new OutputPass())
  }
  const house=buildHouse(scene,manager)
  const energy=buildEnergy(scene)
  new HDRLoader(manager).load('/house/garden.hdr',texture=>{
    if(disposed){texture.dispose();return}
    texture.mapping=T.EquirectangularReflectionMapping
    scene.environment=scene.background=texture
    scene.environmentIntensity=.82;scene.backgroundIntensity=1
    scene.backgroundRotation.y=scene.environmentRotation.y=.60
    const sky=new GroundedSkybox(texture,4.4,62,80)
    sky.position.y=4.25;sky.rotation.y=-.60;sky.renderOrder=-10;sky.material.fog=false;sky.material.color.setScalar(1.15)
    scene.add(sky)
  })
  const ease=(x)=>T.MathUtils.smoothstep(x,0,1)
  function render(now) {
    if(disposed || broken || !ready || !active || document.hidden)return
    const dt=last?Math.min((now-last)/1000,.35):0;last=now
    const {time,clock,animate}=frame(dt)
    let i=0
    while(i<shots.length-2 && time>shots[i+1][0])i++
    const u=T.MathUtils.clamp((time-shots[i][0])/(shots[i+1][0]-shots[i][0]),0,1)
    const pathT=(i+u)/(shots.length-1)
    positions.getPoint(pathT,camera.position);targets.getPoint(pathT,gaze);camera.lookAt(gaze)
    energy(time,clock)
    const lighting=ease((time-21.55)/.7)
    house.lens.emissiveIntensity=lighting*3;house.lamp.intensity=lighting*12
    house.display.emissiveIntensity=ease((time-12.4)/.6)*.65
    const spin=Math.max(0,time-21.9)
    house.fan.rotation.y=8.3*(spin<1.3?spin*spin/(2*1.3):spin-.65)
    house.tv.uniforms.uPower.value=ease((time-23.15)/.6);house.tv.uniforms.uTime.value=clock
    const ac=ease((time-24.3)/.8)
    house.flap.rotation.x=-ac*.95;house.airMat.opacity=ac*(.32+.15*Math.sin(clock*3.3));house.air.position.y=-ac*.04*(1+Math.sin(clock*3.3))
    if(composer)composer.render();else renderer.render(scene,camera)
    if(animate)raf=requestAnimationFrame(render)
  }
  function wake(){cancelAnimationFrame(raf);last=0;if(ready && active && !document.hidden && !disposed)raf=requestAnimationFrame(render)}
  manager.onLoad=()=>{if(!disposed&&!broken){ready=true;onReady();wake()}}
  const observer=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()})
  observer.observe(canvas);document.addEventListener('visibilitychange',wake)
  const lost=e=>{e.preventDefault();fail()};canvas.addEventListener('webglcontextlost',lost)
  return {wake,dispose(){
    disposed=true;cancelAnimationFrame(raf);observer.disconnect();document.removeEventListener('visibilitychange',wake);canvas.removeEventListener('webglcontextlost',lost)
    const objects=new Set()
    scene.traverse(o=>{if(o.geometry)objects.add(o.geometry);if(o.material){objects.add(o.material);if(o.material.map)objects.add(o.material.map)}if(o.isInstancedMesh)o.dispose()})
    composer?.passes.forEach(pass=>pass.dispose());composer?.dispose()
    objects.forEach(o=>o.dispose());scene.environment?.dispose();sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss()
  }}
}
