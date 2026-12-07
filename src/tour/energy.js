import * as T from 'three'

// Round the elbows while keeping long conduit runs straight and flush to their surfaces.
function conduit(points) {
  const p=points.map(v=>new T.Vector3(...v)), curve=new T.CurvePath()
  let start=p[0]
  for(let i=1;i<p.length-1;i++){
    const radius=Math.min(.08,p[i].distanceTo(p[i-1])*.35,p[i].distanceTo(p[i+1])*.35)
    const before=p[i].clone().addScaledVector(p[i-1].clone().sub(p[i]).normalize(),radius)
    const after=p[i].clone().addScaledVector(p[i+1].clone().sub(p[i]).normalize(),radius)
    curve.add(new T.LineCurve3(start,before))
    curve.add(new T.QuadraticBezierCurve3(before,p[i],after))
    start=after
  }
  curve.add(new T.LineCurve3(start,p.at(-1)))
  return curve
}

export function buildEnergy(scene) {
  const feed=[-.35,3.60,-3.04], tap=[-.35,3.60,.12]
  const incoming=[[2.60,4.47,2.19],[2.60,4.16,2.49],[4.08,4.16,2.49],[4.08,4.16,4.27],[4.08,3.68,4.27],[4.08,3.68,2.80],[4.08,1.22,2.80],[4.08,1.22,3.00],[4.08,1.42,3.00]]
  const outgoing=[[4.53,1.42,3],[4.53,1.11,3],[4.89,1.11,3],[4.89,3.60,3],[4.89,3.60,3.22],[-.35,3.60,3.22],tap,feed]
  const runs=[
    [incoming,4.2,12.6,true],
    [outgoing,13.3,20.8,false],
    [[feed,[-2.79,3.60,-3.04],[-2.79,2.35,-3.04]],20.8,21.8,false],
    [[feed,[1.91,3.60,-3.04],[1.91,2.35,-3.04]],20.8,21.8,false],
    [[tap,[-.70,3.60,.12],[-.70,3.15,.12]],21.5,22.5,false],
    [[feed,[-.35,2.57,-3.04]],22.5,23.5,false],
    [[feed,[2.55,3.60,-3.04],[2.55,3.19,-3.04]],23.5,24.8,false],
  ]
  const base=new T.MeshStandardMaterial({color:0x555b54,roughness:.48,metalness:.36})
  const pulses = runs.map(([points,start,end,dc])=>{
    const path=conduit(points),length=path.getLength(),segments=Math.ceil(length*22)
    const tube=(radius,mat)=>{const obj=new T.Mesh(new T.TubeGeometry(path,segments,radius,8,false),mat);scene.add(obj);return obj}
    tube(.017,base)
    const color=dc?0xf3b963:0x8bbda9
    const core=tube(.019,new T.MeshBasicMaterial({color,toneMapped:false}))
    const halo=tube(.032,new T.MeshBasicMaterial({color,transparent:true,opacity:.105,depthWrite:false,blending:T.AdditiveBlending}))
    const n=Math.max(2,Math.ceil(length/1.35))
    const dots=new T.InstancedMesh(new T.SphereGeometry(.027,10,8),new T.MeshBasicMaterial({color:dc?0xffefab:0xd0fff1,toneMapped:false}),n)
    dots.frustumCulled=false;scene.add(dots)
    return {path,length,core,halo,dots,n,start,end,segments}
  })
  const matrix=new T.Matrix4(),point=new T.Vector3()
  return function update(t,clock) {
    for(const {path,length,core,halo,dots,n,start,end,segments} of pulses){
      const lit=T.MathUtils.clamp((t-start)/(end-start),0,1)
      const count=Math.floor(segments*lit)*8*6
      core.geometry.setDrawRange(0,count);halo.geometry.setDrawRange(0,count)
      let visible=0
      for(let i=0;i<n && lit>0;i++){
        const u=(clock*1.4/length+i/n)%1
        if(u>lit)continue
        path.getPointAt(u,point);matrix.makeTranslation(point.x,point.y,point.z);dots.setMatrixAt(visible++,matrix)
      }
      dots.count=visible;dots.instanceMatrix.needsUpdate=true
    }
  }
}
