/* Civilian ship demonstrations on the original A21 canvas; no AIS feed. */
(()=>{
 const cases=globalThis.A21KeelungShipRoutes;if(!cases)return;
 const keys=Object.keys(cases),D=Math.PI/180;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),ease=t=>t*t*(3-2*t);
 const hullShape=[[-.50,.28],[-.445,.45],[-.31,.50],[.24,.5],[.39,.38],[.50,0]];
 function track(a){
  let sum=0;const lengths=[0];
  for(let i=1;i<a.length;i++){
   const p=a[i-1],q=a[i],da=((q[2]-p[2]+540)%360)-180;
   sum+=Math.max(Math.hypot(q[0]-p[0],q[1]-p[1]),Math.abs(da)*1.8);lengths.push(sum)
  }
  return {a,lengths,total:sum};
 }
 const paths=Object.fromEntries(keys.map(k=>[k,[track(cases[k].inbound),track(cases[k].exit)]]));
 function onTrack(q,t){
  const dist=q.total*clamp(t,0,1);
  let i=1;while(i<q.a.length-1&&q.lengths[i]<dist)i++;
  const p=q.a[i-1],n=q.a[i],k=ease((dist-q.lengths[i-1])/(q.lengths[i]-q.lengths[i-1]));
  const da=((n[2]-p[2]+540)%360)-180;
  return [p[0]+k*(n[0]-p[0]),p[1]+k*(n[1]-p[1]),(p[2]+k*da)*D]
 }
 function pose(key,t){
  const [a,b]=paths[key];
  if(t<.42)return onTrack(a,t/.42);
  if(t<=.58)return onTrack(a,1);
  return onTrack(b,(t-.58)/.42);
 }
 function stage(t){return t<.35?0:t<.42?1:t<=.58?2:t<.70?3:t<1?4:5}
 const states=['進港','減速靠岸','停靠泊位','解纜離泊','駛離港口','已出港'];
 function createModel(api,len,beam,cargo){
  const g=new api.Group();g.name=cargo?'貨櫃船（示意）':'郵輪（示意）';
  const colors=cargo?[0x2f484f,0xd87b41,0x836a57,0xf0ebe0,0x354b5a,0xffcd82,0xbf5639,0x3d7682,0x978a67]:
    [0x284557,0xecede7,0x9a886b,0xf5f3ea,0x37576a,0xf9bd61,0xc95536,0x5da9b1,0xc9dadd];
  const geometry=colors.map(()=>[]);
  const face=(m,A,B,C,E)=>geometry[m].push(...A,...B,...C,...A,...C,...E);
  function box(m,x,y,z,w,h,l){
   const a=x-w/2,b=x+w/2,c=y-h/2,d=y+h/2,j=z-l/2,k=z+l/2;
   const v=[[a,c,j],[b,c,j],[b,c,k],[a,c,k],[a,d,j],[b,d,j],[b,d,k],[a,d,k]];
   for(const ix of [[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7],[3,2,1,0]])face(m,...ix.map(i=>v[i]))
  }
  const points=[...hullShape,...hullShape.slice(0,-1).reverse().map(([z,x])=>[z,-x])];
  const top=cargo?8.5:10.8;
  const p=(i,y,scale)=>[points[i][1]*beam*scale,y,points[i][0]*len];
  for(let i=0;i<points.length;i++){
   const j=(i+1)%points.length;
   face(0,p(i,-3,.82),p(j,-3,.82),p(j,1.8,.93),p(i,1.8,.93));
   face(1,p(i,1.8,.93),p(j,1.8,.93),p(j,top,1),p(i,top,1));
   geometry[2].push(...p(i,top,1),...p(j,top,1),0,top,0);
  }
  if(!cargo){
   for(let f=0;f<5;f++){
    const l=len*(.77-f*.054),w=beam*(.88-f*.06),z=-(f*.009)*len,y=top+2.05+3.68*f;
    box(3,0,y,z,w,3.7,l);
    for(const d of [-1,1]){
     box(4,d*w*.5007,y+.25,z,w*.015,1.58,l*.97);
     const k=Math.floor(l/4);
     for(let i=1;i<k;i++)box(3,d*w*.511,y+.26,z+l*(i/k-.5),.21,1.65,.41)
    }
   }
   for(let i=0;i<8;i++)for(const d of [-1,1])box(5,d*beam*.482,top+2.1,(i-3.5)*len*.073,3.1,1.8,7.6);
   box(7,0,top+20.58,len*.13,beam*.45,.56,len*.13);
   box(6,0,top+23,-len*.14,8,8,10);box(4,0,top+27,-len*.14,8.8,1.15,10.8);
   box(8,0,top+22,len*.31,beam*.63,3.1,10);box(4,0,top+22.4,len*.338,beam*.59,1.48,.8);
   box(3,0,top+24,len*.27,.75,8,.75);
  }else{
   for(let ix=0;ix<8;ix++)for(let iz=0;iz<5;iz++){
    const rows=2+(ix+iz*7)%3;
    for(let j=0;j<rows;j++)box(5+(ix*2+iz+j)%4,(iz-2)*4.7,top+1.24+2.56*j,(ix-2.95)*len*.070,4.4,2.47,len*.066)
   }
   box(3,0,top+6.3,-len*.37,beam*.71,12.8,17);
   box(4,0,top+11.1,-len*.316,beam*.68,2.25,1.0);
   box(6,0,top+14.6,-len*.40,5,6.5,5);box(4,0,top+18,-len*.40,5.5,1.1,5.5);
  }
  for(const [i,points] of geometry.entries())if(points.length){
   const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(points,3));geo.computeVertexNormals();geo.computeBoundingSphere();
   const mat=new api.MeshStandardMaterial({color:colors[i],roughness:i===4?.52:.79,side:2});
   const m=new api.Mesh(geo,mat);m.receiveShadow=true;g.add(m)
  }
  const wake=new api.Group();
  for(const d of [-1,1]){
   const pts=[d*1.5,0,-len*.49,d*10,0,-len*.59,d*19,0,-len*.70,d*29,0,-len*.86,d*39,0,-len*1.06];
   const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(pts,3));
   wake.add(new api.Line(geo,new api.LineBasicMaterial({color:0xd8f5ff,transparent:true,opacity:.49,depthWrite:false})))
  }
  wake.position.y=.22;g.add(wake);return {g,wake}
 }
 function install(api,{go}){
  const el=id=>document.getElementById('kl-ship-'+id),ui=el('panel');if(!ui)return null;
  const {manager:m,Group,BufferGeometry,Float32BufferAttribute,Line,LineBasicMaterial}=api;
  const root=new Group();root.name='基隆港船隻進出與停靠';root.visible=false;m.scene.add(root);
  const route=new Group(),vessels=new Group();root.add(route,vessels);
  const models=new Map(),select=el('choice'),slider=el('timeline');
  let which='west',time=.5,active=false,playing=false,started=false,previous=0,lastUi=0,lastStage=-1,followPoint=null;
  function status(force=false){
   if(!force&&performance.now()-lastUi<125)return;
   lastUi=performance.now();
   const s=stage(time);slider.value=String(Math.round(time*1000));slider.setAttribute('aria-valuetext',states[s]);
   if(s!==lastStage||force){el('status').textContent=cases[which].name+'｜'+states[s];lastStage=s}
   el('play').textContent=playing?'暫停':started&&time<1?'繼續播放':'播放完整進出港';
  }
  function makeLine(pts,c,o){
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pts.flat(),3));
   const l=new Line(g,new LineBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,fog:false}));
   l.renderOrder=180;route.add(l)
  }
  function draw(){
   for(const a of [...route.children]){a.removeFromParent();a.geometry.dispose();a.material.dispose()}
   const a=cases[which], [from,to]=a.dock, [px,pz]=a.inbound.at(-1);
   makeLine(a.inbound.map(([x,z])=>[x,.8,z]),0x4ce7f2,.85);
   const dx=to[0]-from[0],dz=to[1]-from[1],length=Math.hypot(dx,dz),u=dx/length,v=dz/length;
   const c=(px-from[0])*u+(pz-from[1])*v;
   const X=from[0]+c*u,Z=from[1]+c*v;
   makeLine([[X-u*42,1.22,Z-v*42],[X+u*42,1.22,Z+v*42]],0xffc776,1)
  }
  function positionView(){
   const [x,z]=pose(which,time),[lon,lat]=api.worldToGeo(x,z);
   go({lon,lat,height:which==='cargo'?250:280,approach:[-.55,.64]});followPoint=null
  }
  function sync(){
   const [x,z,r]=pose(which,time);
   const current=models.get(which);if(!current)return;
   current.g.position.set(x,.34,z);current.g.rotation.y=r;
   const phase=stage(time),p0=pose(which,Math.max(0,time-.001)),forwards=Math.sin(r)*(x-p0[0])+Math.cos(r)*(z-p0[1])>0;
   current.wake.visible=playing&&forwards&&(phase===0||phase===4);
   if(playing&&el('follow').checked&&!m.cameraRig.isTransitioning&&followPoint){
    const dx=x-followPoint[0],dz=z-followPoint[1];
    m.camera.position.x+=dx;m.camera.position.z+=dz;
    m.controls.target.x+=dx;m.controls.target.z+=dz
   }
   followPoint=[x,z];
  }
  function open(id='west'){
   which=Object.hasOwn(cases,id)?id:'west';active=true;playing=false;time=.5;started=false;
   if(!models.has(which)){
    const a=cases[which],r=createModel(api,...a.size,which==='cargo');
    vessels.add(r.g);models.set(which,r)
   }
   for(const [k,value] of models)value.g.visible=k===which;
   root.visible=true;select.value=which;ui.open=true;document.getElementById('native-national-panel').open=true;
   const shell=document.getElementById('nation-window');if(shell?.hidden)document.getElementById('nation-window-launch')?.click();
   requestAnimationFrame(()=>ui.scrollIntoView({block:'nearest'}));draw();sync();status(true);positionView();return true
  }
  function set(t){
   if(!active)open(select.value);playing=false;time=clamp(t,0,1);started=true;sync();status(true);positionView()
  }
  select.onchange=()=>open(select.value);
  el('start').onclick=()=>open(select.value);
  el('overview').onclick=()=>{
   if(!active)open(select.value);playing=false;status(true);
   const [lon,lat]=api.worldToGeo(18880,-12840);go({lon,lat,height:2850,approach:[-.08,.54]})
  };
  el('play').onclick=()=>{
   if(!active)open(select.value);
   if(playing){playing=false;sync();status(true);return}
   if(!started||time===1){time=0;sync();positionView()}
   started=true;playing=true;previous=performance.now();sync();status(true)
  };
  el('hide').onclick=()=>{active=false;playing=false;root.visible=false;followPoint=null;el('play').textContent='播放完整進出港';el('status').textContent='船隻示意已隱藏'};
  slider.oninput=()=>set(Number(slider.value)/1000);
  for(const [id,t] of [['in',0.12],['dock',.50],['out',.78]])el(id).onclick=()=>set(t);
  function update(){
   if(!active)return;
   const p=m.controls.target,isNear=p.x>16500&&p.x<21000&&p.z<-9800&&p.z>-17000&&m.camera.position.distanceTo(p)<9600&&!m.studio?.rail?.isolated;
   root.visible=isNear;
   const now=performance.now();if(!playing||!isNear){previous=now;if(playing&&!m.cameraRig.isTransitioning){playing=false;status(true)}return}
   if(m.cameraRig.isTransitioning){previous=now;return}
   time=clamp(time+clamp(now-previous,0,130)/52000,0,1);previous=now;
   if(time>=1)playing=false;sync();status(time>=1)
  }
  return {open,update,root,models,pose,set,get time(){return time},get playing(){return playing}};
 }
 globalThis.A21KeelungShips={install,pose,stage,hullShape};
})();
