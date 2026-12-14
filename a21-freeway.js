/* NLSC freeway centerlines and Freeway Bureau service areas.
 * Models and traffic are illustrative, not real traffic, access or road surveying. */
(()=>{
'use strict';
const P=globalThis.A21FreewayData;
if(!P)return;
const HCOL=[0x3c90ca,0x31996b,0xe99d44,0xdb6849,0x8b7fc9,0x3bb9b1,0x946d57,0x809eb2,0xcb6bb5,0x6e81cf];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function install(api,{go,goNation,grade}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,LineSegments,LineBasicMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const layers=globalThis.A21FreewayFacilities||{}, rows=layers.sites||[], nav=layers.interchanges||[];
 const net=new Group(),wide=new Group(),local=new Group(),fac=new Group(),traffic=new Group(),pins=new Group();
 net.name='國道、服務區與車流 3D';wide.name='國道路網總覽';local.name='國道近景路面';fac.name='公路服務區';traffic.name='公路車流示範';pins.name='服務區、休息站、交流道位置';
 net.add(wide,local,fac,traffic,pins);m.scene.add(net);net.visible=false;
 const state={enabled:false,roads:true,facilities:true,vehicles:true,interchanges:false,picked:'',ref:'',routeFilter:'',visible:false};
 const picker=document.getElementById('fwy-place'), rPick=document.getElementById('fwy-route'),text=document.getElementById('fwy-status');
 const $=s=>document.getElementById('fwy-'+s);
 // 國1: follow the two *directed* connected chains, not the endpoints of individual
 // pieces. NLSC 73232 (1151110). Alternate tracks, disconnected high-level links,
 // duplicate shortcuts and ramps are not through routes. The two station origins
 // are separate, purely graphical distances, not official kilometre posts.
 const views={
  nh1:{name:'國1｜桃園楊梅',lon:121.12138,lat:24.893032,terrainHint:183,approach:[1.62,.47]},
  'nh1-central':{name:'國1｜台中西屯',lon:120.62833,lat:24.17223,terrainHint:83,approach:[-.64,1.55]},
  'nh1-south':{name:'國1｜台南段',lon:120.25003,lat:22.96416,terrainHint:5,approach:[.48,1.66]}
 };
 const nhCars=new Group();nhCars.name='國道一號｜雙向模擬車流';traffic.add(nhCars);
 const info={chains:[],rendered:0,reused:0,vehicles:0,tracks:0};
 let track=[],pendingView=null,nhMat;
 const keys=p=>p.map(v=>Math.round(v*1e6)).join(',');
 function makeChains(){
  const byStart=new Map();
  for(const l of lines){
   if(l.name!=='國1'||l.k===1)continue;
   if(!byStart.has(l.from))byStart.set(l.from,[]);
   byStart.get(l.from).push(l);
  }
  // First prefer the detailed branches where redundant straight shortcuts exist.
  const walk=(from,to,active=new Set())=>{
   if(from===to)return [];
   if(active.has(from))return null;
   active.add(from);
   for(const edge of (byStart.get(from)||[]).slice().sort((a,b)=>b.path.length-a.path.length)){
    const suffix=walk(edge.to,to,active);
    if(suffix)return [edge,...suffix];
   }
   active.delete(from);return null
  };
  for(const [dir,start,end] of [['北上','120328270,22585491','121735546,25122212'],['南下','121735287,25122352','120328111,22585618']]){
   const route=walk(start,end);if(!route)continue;
   let s=0;
   for(const l of route){l.main={dir,s};s+=l.length}
   info.chains.push({dir,edges:route.length,bridge:route.filter(l=>l.k===2).length,tunnel:route.filter(l=>l.k===3).length,metres:Math.round(s)});
  }
 }
 // Compact spatial lookup for original road surfaces and parallel carriageways.
 function grid(){
  const cells=new Map(),id=(x,z)=>Math.floor(x/80)+'/'+Math.floor(z/80);
  function add(a,b,row){
   const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);if(length<.1)return;
   const obj={a,b,dx,dz,length,row};
   for(let i=Math.floor((Math.min(a[0],b[0])-25)/80);i<=Math.floor((Math.max(a[0],b[0])+25)/80);i++)
    for(let j=Math.floor((Math.min(a[1],b[1])-25)/80);j<=Math.floor((Math.max(a[1],b[1])+25)/80);j++){
     const k=i+'/'+j;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(obj)
    }
  }
  function match(x,z,ux,uz,limit,reverse=false){
   let best=null;
   for(const q of cells.get(id(x,z))||[]){
    const {dx,dz,a,length:L}=q,dot=(dx*ux+dz*uz)/L;
    if(reverse?dot>-.90:dot<.91)continue;
    const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(L*L)),X=a[0]+dx*t,Z=a[1]+dz*t,d=Math.hypot(X-x,Z-z);
    if(!reverse&&Math.abs((X-x)*dx+(Z-z)*dz)>L*1.8)continue;
    if(d<limit){best={q,x:X,z:Z,d,t};limit=d}
   }
   return best
  }
  return {add,match}
 }
 function nativeRoads(){
  const roads=[];
  if(m.region?.root?.visible&&m.region.road?.visible)for(const o of m.region.road.children)if(o.visible&&o.userData?.detailRoadPaths)roads.push(o);
  if(m.district?.root?.visible&&m.district.streets?.visible)for(const r of m.district.rows||[])if(r.road?.visible&&r.road.userData?.detailRoadPaths)roads.push(r.road);
  return roads
 }
 // The original MetroMotors already owns the visible 中山高速公路 bridge
 // traffic. Its bridge footprint is more precise than the generalized NLSC
 // bridge flag. Do not add a second surface or simulated stream underneath.
 function activeNH1Decks(){
  if(!m.region?.crossings?.visible)return [];
  const ways=[];
  for(const c of m.region.struct||[])for(const row of c.ways||[]){
   if(row.deckActive&&row.kind===0&&row.corridor==='中山高速公路'&&!row.name&&!row.ramp&&row.flags&3&&!(row.flags&8))ways.push(row);
  }
  return ways
 }
 function addNH1(selected,focus){
  track=[];info.rendered=info.reused=info.tracks=0;
  if(!selected.length)return;
  const {x:X,z:Z}=focus;
  const visible=(a,b)=>Math.max(a[0],b[0])>=X-1490&&Math.min(a[0],b[0])<=X+1490&&Math.max(a[1],b[1])>=Z-1490&&Math.min(a[1],b[1])<=Z+1490;
  const original=grid(),opposite=grid(),native=nativeRoads(),decks=grid();
  for(const line of activeNH1Decks()){
   for(let i=1;i<line.pts.length;i++){
    const a=line.pts[i-1],b=line.pts[i];if(visible(a,b))decks.add(a,b,line)
   }
  }
  for(const o of native)for(const line of o.userData.detailRoadPaths){
   if(line.kind!==0||line.width<6||line.flags&8)continue;
   for(let i=1;i<line.pts.length;i++){
    const a=line.pts[i-1],b=line.pts[i];if(visible(a,b))original.add(a,b,line)
   }
  }
  const samples={北上:[],南下:[]};
  for(const l of selected){
   const run=samples[l.main.dir];
   for(let i=1;i<l.path.length;i++){
    const a=l.path[i-1],b=l.path[i];if(!visible(a,b))continue;
    opposite.add(a,b,l);
    const len=l.s[i]-l.s[i-1],ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len;
    const base=l.main.s+l.s[i-1],n=Math.ceil(len/5);
    for(let j=0;j<=n;j++){
     const ds=j*len/n,x=a[0]+ux*ds,z=a[1]+uz*ds;
     if((x-X)**2+(z-Z)**2>1450**2)continue;
     run.push({x,z,s:base+ds,ux,uz,bridge:l.k===2,rise:l.k===2?Math.min(7.8,(ds+l.s[i-1])*.049,(l.length-l.s[i-1]-ds)*.049):0})
    }
   }
  }
  const vertices=[],colors=[],faces=[],palette=new Map();
  function quad(a,b,c,d,col){
   if(!palette.has(col))palette.set(col,[16,8,0].map(i=>(((col>>i)&255)/255)**2.2));
   const color=palette.get(col),base=vertices.length/3;
   for(const v of [a,b,c,d]){vertices.push(...v);colors.push(...color)}
   faces.push(base,base+1,base+2,base,base+2,base+3);
  }
  const point=(p,w,y)=>[p.x-p.uz*w,p.y+p.tilt*w+y,p.z+p.ux*w];
  for(const [dir,rows] of Object.entries(samples)){
   rows.sort((a,b)=>a.s-b.s);
   let last,chunk;
   for(let i=0;i<rows.length;i++){
    const p=rows[i];if(last&&p.s-last.s<.02)continue;
    const before=rows[Math.max(0,i-1)],after=rows[Math.min(rows.length-1,i+1)];
    if(after.s-before.s<12){
     const u=before.ux+p.ux+after.ux,v=before.uz+p.uz+after.uz,l=Math.hypot(u,v);
     if(l>.8){p.ux=u/l;p.uz=v/l}
    }
    const legacy=api.insideLegacy?.(p.x,p.z)&&m.region?.root?.visible;
    if(legacy&&decks.match(p.x,p.z,p.ux,p.uz,15)){last=null;continue}
    const prior=legacy&&original.match(p.x,p.z,p.ux,p.uz,16);
    let half=5.3;
    if(prior){
     p.x=prior.x;p.z=prior.z;half=prior.q.row.width/2;
     p.ux=prior.q.dx/prior.q.length;p.uz=prior.q.dz/prior.q.length;
     p.native=true;
    }else{
     // Native bridges own their own traffic. Keep a layer gap rather than
     // projecting a second stream onto a deck or a tunnel with unknown profile.
     if(legacy&&p.bridge){last=null;continue}
     const across=opposite.match(p.x,p.z,p.ux,p.uz,14,true);
     if(across){
      const sep=(across.x-p.x)*p.uz-(across.z-p.z)*p.ux;
      const shift=clamp((11.3-sep)*.5,0,9);
      p.x-=p.uz*shift;p.z+=p.ux*shift;
     }
    }
    p.half=half;
    const cy=h(p.x,p.z),right=h(p.x-p.uz*half,p.z+p.ux*half),left=h(p.x+p.uz*half,p.z-p.ux*half);
    if(![cy,left,right].every(Number.isFinite)){last=null;continue}
    if(prior){
     const f=prior.q.row.flags;
     p.y=(f&7?cy+((f&4)?7.8:5.35):Math.max((left+right)/2,cy-.035))+.286;
     p.tilt=f&7?0:(right-left)/(2*half);
    }else{
     p.tilt=p.bridge?0:clamp((right-left)/(2*half),-.065,.065);
     p.y=Math.max(cy,right-p.tilt*half,left+p.tilt*half)+.29+p.rise
    }
    if(!last||p.s-last.s>5.2||Math.hypot(p.x-last.x,p.z-last.z)>9||Math.abs(p.y-last.y)>2.5){
     chunk={dir,pts:[p]};track.push(chunk);last=p;continue
    }
    const a=last,b=p;
    const band=(u,v,y,y2,color)=>quad(point(a,u,y),point(b,u,y),point(b,v,y2),point(a,v,y2),color);
    const stripe=(w,c)=>band(w-.092,w+.092,.046,.046,c);
    if(!a.native&&!b.native){
     band(-half,half,0,0,0x414954);
     band(-half,-4.25,.008,.008,0x59606a);band(4.25,half,.008,.008,0x59606a);
     if(Math.floor((a.s+b.s)/10)%3===0)stripe(0,0xf6f7f2);
     for(const side of [-1,1]){
      const edge=side*half,foot=side*(half-.29);
      band(edge,edge,-.85,.62,0x777e84);
      band(foot,foot,.62,0,0xa3a9ad);
      band(foot,edge,.62,.62,0xc7cccd);
      if(!a.bridge&&Math.floor(a.s/43)!==Math.floor(b.s/43)){
       const q=side*(half-.31);
       band(q,q,.31,.42,side<0?0xe2ae44:0xeee6c8);
      }
     }
     if(a.bridge||b.bridge)band(-half,half,-.85,-.85,0x737b84);
     info.rendered++
    }else info.reused++;
    if(!!a.native===!!b.native&&Math.abs(a.half-b.half)<.4){
     const w=Math.min(half-.38,4.24);
     stripe(-w,0xedb343);stripe(w,0xf5f6f4);
    }
    chunk.pts.push(p);last=p;
   }
  }
  track=track.filter(r=>r.pts.length>2);info.tracks=track.length;
  if(vertices.length){
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(vertices,3));g.setAttribute('color',new Float32BufferAttribute(colors,3));
   g.setIndex(faces);g.computeVertexNormals();g.computeBoundingSphere();
   const o=new Mesh(g,matsRoad);o.name='國道一號｜主線、路肩、邊線與護欄（示意）';o.receiveShadow=true;local.add(o)
  }
 }
 // A single, shared, vertex-coloured mesh per vehicle variant. +X points forward;
 // local +Z is the right verge. The two streams are illustrative, not a lane survey.
 const models=new Map(),pool=[],paints=[0xdce2e3,0x984536,0x2b4557,0xbec6cd,0xe5b342,0x425e79,0xf7f8f4];
 function vehicle(type,paint,detail){
  const key=type+'/'+paint+'/'+detail;
  if(models.has(key))return models.get(key);
  const vertices=[],colors=[],indices=[];
  function face(a,b,c,d,col){
   const i=vertices.length/3,color=[16,8,0].map(k=>(((col>>k)&255)/255)**2.2);
   for(const p of [a,b,c,d]){vertices.push(...p);colors.push(...color)}
   indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  function shell(x,y,z,l,H,w,c,dx=0,dl=l,dw=w){
   const r=(X,Y,L,W)=>[[X-L/2,Y,z-W/2],[X-L/2,Y,z+W/2],[X+L/2,Y,z+W/2],[X+L/2,Y,z-W/2]];
   const a=r(x,y,l,w),b=r(x+dx,y+H,dl,dw);
   face(...b,c);face(...a.slice().reverse(),c);
   for(let j=0;j<4;j++)face(a[j],a[(j+1)%4],b[(j+1)%4],b[j],c)
  }
  const truck=type==='truck',bus=type==='bus',car=type==='car',L=car?4.54:bus?11.65:9.68,W=car?1.86:2.47,R=car?.33:.485,glass=0x233e52;
  shell(0,.047,0,L*.94,.14,W*.93,0x222b32);
  if(car){
   shell(0,.235,0,L,.64,W,paint,0,4.37,1.82);
   shell(-.12,.875,0,3.17,.638,1.80,glass,-.13,1.98,1.52);
   shell(-.25,1.504,0,2.03,.067,1.53,paint);
   if(detail)shell(-.23,.869,0,.112,.64,1.825,paint,0,.10,1.54);
  }else if(truck){
   shell(0,.45,0,L,.55,W,0x485259);
   shell(3.54,.65,0,2.6,2.38,W,paint);
   shell(3.68,1.73,0,2.36,1.03,W+.025,glass);
   shell(-1.40,1,0,6.78,2.61,W,0xe6e5de);
   if(detail){
    shell(-4.81,1.02,0,.06,2.51,2.29,0x95a2a6);shell(-4.847,1.12,0,.035,2.31,.06,0x394353);
    for(const s of [-1,1])shell(-1.42,1.36,s*1.243,6.65,.18,.027,paint)
   }
  }else{
   shell(0,.34,0,L,2.93,W,paint);
   shell(0,1.68,0,L+.03,1.18,W+.025,glass);
   if(detail){
    for(let k=-4;k<=4;k++)shell(k*1.11,1.68,0,.055,1.18,W+.044,0x5d7281);
    shell(-.62,3.27,0,4.24,.24,1.75,0xc3cbce)
   }
  }
  if(detail){
   for(const s of [-1,1]){
    shell(L/2-.014,car?.54:.86,s*W*.32,.104,.179,.39,0xfff3d5);
    shell(-L/2+.014,car?.53:.68,s*W*.32,.104,.202,.37,0xf04438);
   }
   for(const dx of car?[-1.45,1.45]:truck?[-3.42,-2.20,3.54]:[-3.63,3.71]){
    for(const s of [-1,1]){
     const side=W*.5*s;
     for(let j=0;j<10;j++){
      const circle=(i,off,r=R)=>[dx+r*Math.cos(i*Math.PI*.2),R+r*Math.sin(i*Math.PI*.2),side+s*off];
      const a=circle(j,.047),b=circle(j+1,.047);
      face(a,b,circle(j+1,-.226),circle(j,-.226),0x202327);
      face(a,b,circle(j+1,.047,R*.51),circle(j,.047,R*.51),0x151b20);
      face(circle(j,.047,R*.51),circle(j+1,.047,R*.51),[dx,R,side+s*.047],[dx,R,side+s*.047],0x929da5)
     }
    }
   }
  }
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(vertices,3));g.setAttribute('color',new Float32BufferAttribute(colors,3));g.setIndex(indices);
  g.computeVertexNormals();g.computeBoundingSphere();models.set(key,g);return g
 }
 const hash=k=>{let x=Math.imul(k,0x45d9f3b);x=Math.imul((x>>>16)^x,0x45d9f3b);return ((x>>>16)^x)>>>0};
 const frames=[];
 function drive(now,p,range){
  let used=0;frames.length=0;
  const cap=m.quality==='low'?48:78;
  const candidates=[];
  if(traffic.visible&&range<1400)for(const row of track){
   const {dir,pts}=row,first=pts[0].s,end=pts.at(-1).s;
   for(const lane of [0,1]){
    const north=dir==='北上',speed=lane?(north?21.2:20.8):(north?26.4:25.8);
    const spacing=lane?51:62,step=now*.001*speed+(north?11:35)+lane*19;
    for(let k=Math.floor((first-step)/spacing)-1;k<=Math.ceil((end-step)/spacing)+1;k++){
     const token=hash(k*4+lane*2+Number(north)),s=k*spacing+step+((token%21)-10);
     if(s<first||s>=end)continue;
     let lo=1,hi=pts.length-1;
     while(lo<hi){const mid=(lo+hi)>>>1;if(pts[mid].s<s)lo=mid+1;else hi=mid}
     const a=pts[lo-1],b=pts[lo],t=(s-a.s)/(b.s-a.s),f=v=>a[v]+(b[v]-a[v])*t;
     const offset=(lane?1:-1)*Math.min(1.97,f('half')*.42);
     const dx=f('ux'),dz=f('uz'),x=f('x')-dz*offset,z=f('z')+dx*offset,d=Math.hypot(x-p.x,z-p.z);
     if(d>595||Math.hypot(x-m.camera.position.x,z-m.camera.position.z)>1600)continue;
     const type=lane&&k%3===0?'truck':lane&&((k%11)+11)%11===1?'bus':'car';
     const len=type==='truck'?9.68:type==='bus'?11.65:4.54;
     if(s-first<len*.5||end-s<len*.5)continue;
     const y=f('y')+f('tilt')*offset+.021;
     const slope=(b.y-a.y)/(b.s-a.s);
     candidates.push({id:dir+'/'+lane+'/'+k,type,speed,lane,dir,x,y,z,s,d,dx,dz,slope,tilt:f('tilt'),token});
    }
   }
  }
  candidates.sort((a,b)=>a.d-b.d);
  for(const v of candidates){
   if(used>=cap)break;
   const {x,y,z,dx,dz,slope,tilt,type}=v;
   const detail=v.d<200&&range<460;
   const geo=vehicle(type,paints[(v.token>>>7)%paints.length],detail);
   if(!nhMat)nhMat=new MeshStandardMaterial({vertexColors:true,roughness:.56,metalness:.09,side:2});
   if(!pool[used]){const o=new Mesh(geo,nhMat);nhCars.add(o);pool.push(o)}
   const o=pool[used++];o.visible=true;o.geometry=geo;
   o.position.set(x,y,z);o.rotation.set(-Math.atan(tilt),Math.atan2(-dz,dx),Math.atan(slope),'YZX');
   o.name=v.dir+'｜'+({truck:'貨車',bus:'客車',car:'小客車'})[type];o.userData.vehicle=v.id;
   frames.push(v)
  }
  for(let i=used;i<pool.length;i++)pool[i].visible=false;
  info.vehicles=used
 }
 const cells=new Map(), lines=[], span=1700,key=(x,z)=>Math.floor(x/span)+'/'+Math.floor(z/span);
 function ensureNetwork(){
 if(lines.length)return;
 for(const [name,k,runs] of P.groups){
  const verts=[], ref=Object.keys(P.records).sort().indexOf(name);
  for(const raw of runs){
   const path=raw.map(p=>api.geoToWorld(...p)),s=[0],bounds=[Infinity,Infinity,-Infinity,-Infinity];
   for(let i=0;i<path.length;i++){
    const [x,z]=path[i];bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],z);bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],z);
    if(i){s.push(s.at(-1)+dist(path[i],path[i-1]));
     if(k!==1)verts.push(path[i-1][0],215,path[i-1][1],x,215,z)
    }
   }
   const line={name,k,path,s,length:s.at(-1),bounds,from:keys(raw[0]),to:keys(raw.at(-1))};lines.push(line);
   for(let x=Math.floor(bounds[0]/span);x<=Math.floor(bounds[2]/span);x++)for(let z=Math.floor(bounds[1]/span);z<=Math.floor(bounds[3]/span);z++){
    const q=x+'/'+z;if(!cells.has(q))cells.set(q,[]);cells.get(q).push(line);
   }
  }
  if(verts.length){
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(verts,3));g.computeBoundingSphere();
   const l=new LineSegments(g,new LineBasicMaterial({color:k===3?0x777f99:HCOL[(ref+HCOL.length)%HCOL.length],transparent:k===3,opacity:k===3?.65:1,fog:false,depthTest:false,depthWrite:false}));
   l.name=name+(k===3?'｜隧道平面線':'');l.userData.ref=name;l.renderOrder=7;wide.add(l);
  }
 }
 makeChains();
 }
 const mats=new Map();
 const mat=(c)=>{
  if(!mats.has(c))mats.set(c,new MeshStandardMaterial({color:c,roughness:.88,metalness:0,side:2}));
  return mats.get(c)
 };
 function box(root,c,x,y,z,l,h,w){
  const a=x-l/2,b=x+l/2,d=z-w/2,e=z+w/2,L=y-h/2,U=y+h/2;
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute([a,L,d,b,L,d,b,L,e,a,L,e,a,U,d,b,U,d,b,U,e,a,U,e],3));
  g.setIndex([0,1,2,0,2,3,4,7,6,4,6,5,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0]);g.computeVertexNormals();g.computeBoundingSphere();
  const o=new Mesh(g,mat(c));root.add(o);return o
 }
 function roadSample(l,v){
  let a=1,b=l.s.length-1;v=clamp(v,0,l.length);
  while(a<b){const c=(a+b)>>>1;if(l.s[c]<v)a=c+1;else b=c}
  const p=l.path[a-1],q=l.path[a],d=l.s[a]-l.s[a-1],k=d?(v-l.s[a-1])/d:0;
  return {x:p[0]+(q[0]-p[0])*k,z:p[1]+(q[1]-p[1])*k,dx:d?(q[0]-p[0])/d:1,dz:d?(q[1]-p[1])/d:0}
 }
 function inCell(x,z,k=2){
  const out=new Set(),a=Math.floor(x/span),b=Math.floor(z/span);
  for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++)for(const l of cells.get((a+i)+'/'+(b+j))||[])out.add(l);
  return [...out]
 }
 const allSites=rows.map((r,i)=>({...r,id:r.id||String(i), xy:api.geoToWorld(r.lon,r.lat)}));
 let last=null,lastTile='',lod='',moving=[],chosen=null,activity=0;
 const matsRoad=new MeshStandardMaterial({roughness:.86,vertexColors:true,side:2,polygonOffset:true,polygonOffsetFactor:-1});
 function h(x,z){
  const r=grade(x,z);return r?.key&&!r.key.endsWith(':flat')&&Number.isFinite(r.y)?r.y:undefined
 }
 function free(p){for(const o of p.children.slice()){o.traverse(n=>n.geometry?.dispose());o.removeFromParent()}}
 function nearGeometry(focus){
  const {x,z}=focus;free(local);
  const paths=[],drives=[],selected=[];
  const lim=1450;let min=Infinity;
  for(const l of inCell(x,z)){
   if(state.routeFilter&&l.name!==state.routeFilter||l.k===3||l.length<.5)continue;
   const [a,b,c,d]=l.bounds;if(a>x+lim||b>z+lim||c<x-lim||d<z-lim)continue;
   if(l.name==='國1'&&l.k!==1&&info.chains.length===2){
    if(l.main)selected.push(l);continue
   }
   const run=[],len=l.length;
   for(let j=0;j<l.path.length-1;j++){
    const A=l.path[j],B=l.path[j+1],n=Math.max(1,Math.ceil(dist(A,B)/23));
    for(let i=0;i<=n;i++){
     if(i===n&&j<l.path.length-2)continue;
     const p=[A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n], d=dist(p,[x,z]);
     if(d>lim||api.insideLegacy?.(p[0],p[1])&&m.region?.root?.visible||!Number.isFinite(h(...p))){
      if(run.length>1)paths.push({kind:l.k===1?6:0,width:l.k===1?5.4:10.6,flags:l.k===2?4:0,pts:run.splice(0)});else run.length=0;
      continue
     }
     run.push(p);
     if(l.k!==1&&d<650)min=Math.min(min,d)
    }
   }
   if(run.length>1){
    paths.push({kind:l.k===1?6:0,width:l.k===1?5.4:10.6,flags:l.k===2?4:0,pts:run});
   }
   if(l.k!==1&&len>100){
    for(let j=10;j<len;j+=Math.max(20,Math.min(85,len/35))){
     const p=roadSample(l,j),d=Math.hypot(x-p.x,z-p.z);
     if(d<720&&Number.isFinite(h(p.x,p.z)))drives.push({d,l,s:j});
    }
   }
  }
  addNH1(selected,focus);
  if(paths.length){
   const g=api.buildRoads(paths,(x,z)=>h(x,z)??h(x+.6,z)??h(x,z+.6)??0);
   if(g.getAttribute('position')?.count){const o=new Mesh(g,matsRoad);o.name='官方線形的國道 3D 路面';local.add(o)}
  }
  drives.sort((a,b)=>a.d-b.d);const bins=new Set,chosen=[];
  for(const q of drives){
    const p=roadSample(q.l,q.s),i=Math.floor(p.x/37)+'/'+Math.floor(p.z/37);
    if(!bins.has(i)){bins.add(i);chosen.push(q)}if(chosen.length>=27)break
  }
  if(chosen.length&&!moving.length)for(let i=0;i<24;i++){
   const o=new Group(),c=[0xe0e8ed,0xb43f42,0x7193ae,0x242c32,0x19a68f,0xe6a838][i%6];
   const type=i%9===0?'bus':i%5===0?'truck':'car', L=type==='bus'?11.5:type==='truck'?9.5:4.38,H=type==='bus'?3.56:type==='truck'?3.55:1.56,W=type==='car'?1.88:2.42;
   if(type==='truck'){box(o,c,2.83,1.65,0,2.6,2.3,W);box(o,0xe0e4e4,-1.3,1.91,0,L-2.8,2.9,W);}
   else {box(o,c,0,.21+H*.33,0,L,H*.61,W);box(o,type==='car'?0x355365:0x477587,type==='car'?-.28:0,H*.78,0,L*.72,H*.38,W*.91)}
   for(const t of [-1,1])for(const v of [-1,1]){
    box(o,0x232528,t*L*.31,.30,v*W*.44,.75,.61,.26);
    box(o,t===1?0xffecd4:0xcb322d,t*(L*.5+.016),H*.48,v*W*.31,.033,.18,.27)
   }
   o.name=type;o.visible=false;traffic.add(o);moving.push({o,v:16+i%5,L})
  }
  const now=performance.now();
  for(const [i,o] of moving.entries()){
   const data=chosen[i];o.base=data?.s;o.p=data?.l;o.t=now;
  }
  return {paths:paths.length+info.tracks,vehicles:Math.min(24,chosen.length)}
 }
 const siteModels=new Map();
 function modelSite(r){
  const g=new Group(),m=(layers.models||{})[r.id],c=r.kind==='rest'?0x699aa2:0x709ca9;
  const [x,z]=r.xy;
  const patches=(m||[]).filter(p=>p?.ring?.length>=3&&p.ring.length<250);
  if(patches.length){
   for(const d of patches){
    const p=d.ring.map(a=>api.geoToWorld(...a)),q=p.map(([a,b])=>[a-x,b-z]),cap=d.h>3&&d.h<36?d.h:5.8;
    const arr=[],v=[],idx=[],tri=api.triangulate(q);
    for(const [a,b] of q)v.push(a,.12,b,a,cap,b);
    for(const [a,b,c] of tri)idx.push(a*2+1,c*2+1,b*2+1);
    for(let i=0;i<q.length;i++){const a=i*2,b=((i+1)%q.length)*2;idx.push(a,b,b+1,a,b+1,a+1)}
    if(!idx.length)continue;
    const f=new BufferGeometry();f.setAttribute('position',new Float32BufferAttribute(v,3));f.setIndex(idx);f.computeVertexNormals();g.add(new Mesh(f,mat(c)));
    // Low, sample-by-vertex parking outline; no flat fill over carriageways.
    const verts=[];
    for(const ring of d.parking||[]){
     if(ring.length<3||ring.length>250)continue;
     for(let i=0;i<ring.length;i++){
      const a=api.geoToWorld(...ring[i]),b=api.geoToWorld(...ring[(i+1)%ring.length]);
      const ya=h(...a),yb=h(...b),base=h(x,z);if(ya==null||yb==null||base==null)continue;
      verts.push(a[0]-x,ya-base+.20,a[1]-z,b[0]-x,yb-base+.20,b[1]-z);
     }
    }
    if(verts.length){const p=new BufferGeometry();p.setAttribute('position',new Float32BufferAttribute(verts,3));const o=new LineSegments(p,new LineBasicMaterial({color:0xd8c284}));o.name='公開停車區邊界，非車位';g.add(o)}
   }
  }else{
   // A locator sign is safer than inventing a building or parking lot at a registry point.
   box(g,0x485a60,0,.6,0,.3,1.2,.3);box(g,c,0,1.72,0,2.3,1.08,.20);
   box(g,0xf4eed9,0,1.74,.11,1.59,.16,.018);
  }
  g.name=r.name+(patches.length?'｜公開輪廓、概略高度':'｜官方定位標誌');
  g.position.set(x,0,z);fac.add(g);return g
 }
 function sync(){
  for(const k of ['roads','facilities','vehicles','interchanges'])$(k)?.setAttribute('aria-pressed',String(state[k]));
  $('qvehicles')?.setAttribute('aria-pressed',String(state.vehicles));
 $('on')?.setAttribute('aria-pressed',String(state.enabled));
 }
 function listSites(){
  if(!picker)return;
  for(const [kind,label] of [['service','服務區'],['rest','休息站']]){
   const grp=document.createElement('optgroup');grp.label=label;
   for(const r of allSites.filter(r=>r.kind===kind)){const o=document.createElement('option');o.value=r.id;o.textContent=r.name+'｜'+(r.dir||'');grp.append(o)}
   picker.append(grp)
  }
  picker.onchange=()=>focus(picker.value);
  if(rPick){for(const ref of Object.keys(P.records).sort((a,b)=>a.localeCompare(b,'zh',{numeric:true}))){const o=document.createElement('option');o.value=ref;o.textContent=ref;rPick.append(o)}
   rPick.onchange=()=>{filter(rPick.value);chosen=null;state.picked='';pendingView=null;sync()}
  }
 }
 function filter(ref){
  state.routeFilter=ref;if(rPick)rPick.value=ref;
  for(const o of wide.children)o.visible=!ref||o.userData.ref===ref;
  lastTile='';activity=0
 }
 function focus(tag){
  if(Object.hasOwn(views,tag)){
   chosen=views[tag];
   state.enabled=state.vehicles=state.roads=true;
   ensureNetwork();filter('國1');state.picked=chosen.name;
   if(picker)picker.value='';
   const [x,z]=api.geoToWorld(chosen.lon,chosen.lat);
   pendingView={x,z,expires:performance.now()+26000};
   go({...chosen,height:44,targetAbove:1.4});sync();
   const panel=document.getElementById('native-national-panel');if(panel)panel.open=false;
   return true
  }
  pendingView=null;
  let r=allSites.find(x=>x.id===tag||x.name===tag||x.aliases?.includes(tag));
  if(!r&&tag==='overview'){state.enabled=true;ensureNetwork();filter('');chosen=null;state.picked='';goNation();sync();return true}
  r||=allSites.find(x=>x.name.includes('南投'))||allSites[0];
  if(!r)return false;
  state.enabled=true;ensureNetwork();filter('');state.picked=r.name;chosen=r;lastTile='';if(picker)picker.value=r.id;
  go({lon:r.lon,lat:r.lat,height:177,approach:[.35,.45]});sync();return true
 }
 listSites();
 for(const name of Object.keys(views))if($(name))$(name).onclick=()=>focus(name);
 for(const n of ['roads','facilities','vehicles','interchanges'])if($(n))$(n).onclick=()=>{state[n]=!state[n];if(n==='roads'){lastTile='';if(!state[n])state.vehicles=false}if(n==='vehicles'&&state.vehicles)state.roads=true;activity=0;sync()};
 if($('on'))$('on').onclick=()=>{state.enabled=!state.enabled;if(state.enabled)ensureNetwork();if(!state.enabled){frames.length=0;info.vehicles=0}lastTile='';activity=0;sync()};
 if($('overview'))$('overview').onclick=()=>focus('overview');
 if($('qmenu'))$('qmenu').onclick=()=>{document.getElementById('native-national-panel').open=true;$('panel').open=true};
 if($('qvehicles'))$('qvehicles').onclick=()=>{$('vehicles').click();$('qvehicles').setAttribute('aria-pressed',String(state.vehicles))};
 const pgeo=(a)=>api.geoToWorld(a.lon,a.lat);
 function drawPins(middle,far){
  free(pins);const p=[],o=[];
  const push=(x,z,y,w)=>{p.push(x-w,y,z,x,y+w,z,x+w,y,z,x,y,z+w,x,y,z-w);let a=p.length/3-5;o.push(a,a+1,a+3,a+3,a+1,a+2,a+2,a+1,a+4,a+4,a+1,a);};
  for(const r of allSites){const [x,z]=r.xy;const d=Math.hypot(x-middle.x,z-middle.z);if(!far&&d>4800)continue;push(x,z,far?245:(h(x,z)??0)+11,far?115:3.8);}
  if(state.interchanges)for(const [ref,name,km,lon,lat] of nav){
   const [x,z]=api.geoToWorld(lon,lat);if(!far&&Math.hypot(x-middle.x,z-middle.z)>6500)continue;push(x,z,far?220:(h(x,z)??0)+5,far?49:1.9);
  }
  const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));b.setIndex(o);b.computeVertexNormals();pins.add(new Mesh(b,mat(0xe6b46f)));
 }
 function update(now=performance.now()){
  net.visible=state.enabled&&!m.studio?.rail?.isolated;state.visible=net.visible;if($('quick'))$('quick').hidden=!net.visible||m.camera.position.distanceTo(m.controls.target)>550;if(!net.visible)return;
  const p=m.controls.target,d=m.camera.position.distanceTo(p),far=d>3900;
  if(pendingView&&!m.cameraRig?.isTransitioning){
   const {x,z,expires}=pendingView;
   if(Math.hypot(p.x-x,p.z-z)<1.5){
    const y=h(x,z);
    if(Number.isFinite(y)){
     const delta=y+1.4-p.y;m.camera.position.y+=delta;p.y+=delta;pendingView=null
    }
   }
   if(performance.now()>expires)pendingView=null;
  }
  if($('qname'))$('qname').textContent=chosen?.name||'國道近景';
  wide.visible=state.roads&&far;local.visible=state.roads&&!far;fac.visible=state.facilities&&!far;traffic.visible=state.vehicles&&local.visible&&d<1400;pins.visible=state.facilities||state.interchanges;
  if(now>activity){
   activity=now+620;
   const epoch=m.nationalTerrain?.stats?.().surfaceRevision||0,
         gate=[Math.floor(p.x/200),Math.floor(p.z/200),far,far?0:epoch,state.routeFilter,far?'':nativeRoads().map(o=>o.id).join(','),far?'':activeNH1Decks().map(l=>l.pts[0].join(',')).join(';')].join('/');
   if(gate!==lastTile){lastTile=gate;if(!far)last=nearGeometry(p);drawPins(p,far)}
   for(const r of allSites){
    const [x,z]=r.xy,out=Math.hypot(x-p.x,z-p.z)>1550||far;
    let o=siteModels.get(r.id);
    if(!out&&!o){o=modelSite(r);siteModels.set(r.id,o)}
    if(o){
     const y=h(x,z);o.visible=!out&&y!=null;if(y!=null)o.position.y=y
    }
   }
  }
  drive(now,p,d);
  if(text){
    const count=Object.keys(P.records).length, selected=chosen?chosen.name+'｜'+(chosen.dir||'')+'　':'';
    const msg=selected+(far?(state.routeFilter||count+' 條國道及支線')+'：隧道只在總覽標記':!state.roads?'路面與車流已關閉':!state.vehicles?'模擬車流已關閉':d>=1400?'拉近查看模擬車流':state.routeFilter==='國1'?(info.vehicles?'南下 '+frames.filter(f=>f.dir==='南下').length+'／北上 '+frames.filter(f=>f.dir==='北上').length+' 輛（模擬）':'目前視野尚無可用主線路面'):(last?.paths||0)+' 段附近道路／'+((last?.vehicles||0)+info.vehicles)+' 輛模擬車');
    if(text.textContent!==msg)text.textContent=msg
   }
  if(traffic.visible)for(const v of moving){
   if(!v.p){v.o.visible=false;continue}
   const q=v.p,dist=(v.base+(now-v.t)/1000*v.v)%q.length,r=roadSample(q,dist),x=r.x+r.dz*2.3,z=r.z-r.dx*2.3;
   const g=h(x,z);v.o.visible=Number.isFinite(g)&&q.k!==3&&Math.hypot(x-p.x,z-p.z)<970;
   if(v.o.visible){v.o.position.set(x,g+.32+(q.k===2?7.8:0),z);v.o.rotation.y=Math.atan2(-r.dz,r.dx)}
  }
 }
 sync();
 function covers(a,b,c){
  if(!net.visible||!local.visible||c!=='motorway')return false;
  const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5;if(api.insideLegacy?.(x,z)&&m.region?.root?.visible)return false;
  if(Math.hypot(x-m.controls.target.x,z-m.controls.target.z)>1410||h(x,z)==null)return false;
  const dx=b[0]-a[0],dz=b[1]-a[1],d=dist(a,b);if(d<.05)return false;
  return (cells.get(key(x,z))||[]).some(l=>{
    if(l.k===3||state.routeFilter&&l.name!==state.routeFilter||l.name==='國1'&&l.k!==1&&!l.main&&info.chains.length===2)return false;
    return l.path.some((q,i)=>{
      if(!i)return false;const r=l.path[i-1],X=q[0]-r[0],Z=q[1]-r[1],L=Math.hypot(X,Z);
      if(L<.1||Math.abs(dx*X+dz*Z)<.92*d*L)return false;
      const t=clamp(((x-r[0])*X+(z-r[1])*Z)/(L*L));
      return Math.hypot(x-r[0]-X*t,z-r[1]-Z*t)<8;
    })
  });
 }
 return {root:net,wide,local,fac,traffic,focus,update,covers,frame:()=>frames.map(v=>({...v})),inspect:()=>({...state,nh1:{...info},sites:allSites.length,groups:P.groups.length,lines:lines.length,near:last,sitesShown:[...siteModels.values()].filter(x=>x.visible).length})}
}
globalThis.A21Freeway={install};
})();
