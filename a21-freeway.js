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
   const line={name,k,path,s,length:s.at(-1),bounds};lines.push(line);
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
  const paths=[],drives=[];
  const lim=1450;let min=Infinity;
  for(const l of inCell(x,z)){
   if(state.routeFilter&&l.name!==state.routeFilter||l.k===3||l.length<.5)continue;
   const [a,b,c,d]=l.bounds;if(a>x+lim||b>z+lim||c<x-lim||d<z-lim)continue;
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
  if(paths.length){
   const g=api.buildRoads(paths,(x,z)=>h(x,z)??h(x+.6,z)??h(x,z+.6)??0);
   if(g.getAttribute('position')?.count){const o=new Mesh(g,matsRoad);o.name='官方線形的國道 3D 路面';local.add(o)}
  }
  drives.sort((a,b)=>a.d-b.d);const bins=new Set,chosen=[];
  for(const q of drives){
    const p=roadSample(q.l,q.s),i=Math.floor(p.x/37)+'/'+Math.floor(p.z/37);
    if(!bins.has(i)){bins.add(i);chosen.push(q)}if(chosen.length>=27)break
  }
  if(!moving.length)for(let i=0;i<24;i++){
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
  return {paths:paths.length,vehicles:chosen.length}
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
   rPick.onchange=()=>{state.routeFilter=rPick.value;lastTile='';for(const o of wide.children)o.visible=!state.routeFilter||o.userData.ref===state.routeFilter}
  }
 }
 function focus(tag){
  let r=allSites.find(x=>x.id===tag||x.name===tag||x.aliases?.includes(tag));
  if(!r&&tag==='overview'){state.enabled=true;ensureNetwork();goNation();sync();return true}
  r||=allSites.find(x=>x.name.includes('南投'))||allSites[0];
  if(!r)return false;
  state.enabled=true;ensureNetwork();state.picked=r.name;chosen=r;lastTile='';if(picker)picker.value=r.id;
  go({lon:r.lon,lat:r.lat,height:177,approach:[.35,.45]});sync();return true
 }
 listSites();
 for(const n of ['roads','facilities','vehicles','interchanges'])if($(n))$(n).onclick=()=>{state[n]=!state[n];lastTile='';sync()};
 if($('on'))$('on').onclick=()=>{state.enabled=!state.enabled;if(state.enabled)ensureNetwork();sync()};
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
  const p=m.controls.target,d=m.camera.position.distanceTo(p),far=d>3900, k=key(p.x,p.z);
  if($('qname'))$('qname').textContent=chosen?.name||'國道近景';
  wide.visible=state.roads&&far;local.visible=state.roads&&!far;fac.visible=state.facilities&&!far;traffic.visible=state.vehicles&&!far;pins.visible=state.facilities||state.interchanges;
  if(now>activity){
   activity=now+850;
   const epoch=m.nationalTerrain?.stats?.().surfaceRevision||0,
         gate=[Math.floor(p.x/200),Math.floor(p.z/200),far,far?0:epoch,state.routeFilter].join('/');
   if(gate!==lastTile){lastTile=gate;if(!far)last=nearGeometry(p);drawPins(p,far)}
   for(const r of allSites){
    const [x,z]=r.xy,out=Math.hypot(x-p.x,z-p.z)>1550||far;
    let o=siteModels.get(r.id);
    if(!out&&!o){o=modelSite(r);siteModels.set(r.id,o)}
    if(o){
     const y=h(x,z);o.visible=!out&&y!=null;if(y!=null)o.position.y=y
    }
   }
   if(text){
    const count=Object.keys(P.records).length, selected=chosen?chosen.name+'｜'+(chosen.dir||'')+'　':'';
    const msg=selected+(far?count+' 條國道及支線：隧道只在總覽標記':(last?.paths||0)+' 段附近道路／'+Math.min(last?.vehicles||0,24)+' 輛示範車');
    if(text.textContent!==msg)text.textContent=msg
   }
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
    if(l.k===3||state.routeFilter&&l.name!==state.routeFilter)return false;
    return l.path.some((q,i)=>{
      if(!i)return false;const r=l.path[i-1],X=q[0]-r[0],Z=q[1]-r[1],L=Math.hypot(X,Z);
      if(L<.1||Math.abs(dx*X+dz*Z)<.92*d*L)return false;
      const t=clamp(((x-r[0])*X+(z-r[1])*Z)/(L*L));
      return Math.hypot(x-r[0]-X*t,z-r[1]-Z*t)<8;
    })
  });
 }
 return {root:net,wide,local,fac,traffic,focus,update,covers,inspect:()=>({...state,sites:allSites.length,groups:P.groups.length,lines:lines.length,near:last,sitesShown:[...siteModels.values()].filter(x=>x.visible).length})}
}
globalThis.A21Freeway={install};
})();
