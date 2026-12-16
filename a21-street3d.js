/* Supplement original A21 study area with OpenMapTiles geometry on the same renderer.
   Widths/deck heights and facility profiles are schematic, not engineering survey. */
(()=>{
'use strict';
const names=new Set(['transportation','aeroway','park','landuse','landcover','poi']);
const roadClasses={
 motorway:[0,17],trunk:[1,13],primary:[2,11],secondary:[3,8.6],tertiary:[4,7.2],
 minor:[5,5.9],service:[6,4],track:[7,3.6],path:[8,2.1],pedestrian:[8,3.1],raceway:[6,6],busway:[6,3.6]
};
const facilityClasses=new Map(Object.entries({park:0x718653,playground:0x92775e,pitch:0x658656,stadium:0x6c8b5b,sports_centre:0x768360,parking:0x888d92,platform:0xa5a9aa,apron:0x969b9b,pier:0x989a93,track:0x9a7466,bus_station:0x8c999f,garden:0x758a56,recreation_ground:0x70895d,pedestrian:0xa5a098,footway:0xa5a098,village_green:0x778b62}));
const facilityPoints=new Map(Object.entries({bus_stop:0x6fa5c6,bus_station:0x4d96bb,subway_entrance:0x5b7eb8,charging_station:0x71a28a,station:0x8177a2,bicycle_rental:0x648d8c,bicycle_parking:0x72858a,motorcycle_parking:0x73828c,parking:0x89949b,toilets:0x819caa,ferry_terminal:0x297e9c,marina:0x418596,dock:0x678fa1,drinking_water:0x649fb1}));
const coverKinds=new Set(['park','garden','recreation_ground','village_green']);
const railway=(c,s)=>c==='rail'&&['rail','narrow_gauge'].includes(s)||c==='transit'&&s==='light_rail';
const facilityLift={park:.055,garden:.075,recreation_ground:.09,track:.13,pitch:.12,playground:.125,pedestrian:.115,footway:.115};
const M=Math, glost=()=>performance.now(), N=16384;
function decode(raw){
 const a=raw instanceof Uint8Array?raw:new Uint8Array(raw),dv=new DataView(a.buffer,a.byteOffset,a.byteLength),td=new TextDecoder;let p=0;
 const varint=()=>{let n=0,k=1;for(let i=0;i<10&&p<a.length;i++){const b=a[p++];n+=(b&127)*k;if(b<128)return n;k*=128}throw Error('圖磚整數不完整')};
 function fields(lo,hi,fn){
  p=lo;
  while(p<hi){const h=varint(),k=h>>>3,w=h&7;if(w===0){const v=varint();if(p>hi)throw Error('圖磚整數越界');fn(k,w,v,p)}
   else{const l=w===2?varint():w===1?8:w===5?4:-1,u=p,e=u+l;if(l<0||e>hi)throw Error('圖磚欄位越界');fn(k,w,u,e);p=e}}
 }
 const str=(x,y)=>td.decode(a.subarray(x,y)),zz=v=>(v>>>1)^-(v&1),layers={};
 fields(0,a.length,(k,w,l,h)=>{
  if(k!==3||w!==2)return;
  let name='',extent=4096;const features=[],keys=[],values=[];
  fields(l,h,(k,w,u,e)=>{
   if(k===1)name=str(u,e);
   if(name&&!names.has(name))return;
   if(k===2)features.push([u,e]);
   if(k===3)keys.push(str(u,e));
   if(k===4){let val;fields(u,e,(i,t,s,j)=>{if(t===0)val=i===6?zz(s):i===7?Boolean(s):s;else if(t===1)val=dv.getFloat64(s,true);else if(t===5)val=dv.getFloat32(s,true);else if(i===1)val=str(s,j)});values.push(val)}
   if(k===5)extent=u;
  });
  if(!names.has(name)||!(extent>0&&extent<=1<<20))return;
  const output=layers[name]={extent,items:[]};
  for(const [begin,end] of features){
   let geo=null,type=0;const prop=Object.create(null);
   fields(begin,end,(k,w,u,e)=>{
    if(k===2&&w===2){while(p<e){const name=keys[varint()],val=values[varint()];if(name)prop[name]=val}}
    if(k===3)type=u;
    if(k===4&&w===2)geo=[u,e]
   });
   if(!geo||!type)continue;
   const c=prop.class||'',sc=prop.subclass||'';
   if(name==='transportation'&&!(Object.hasOwn(roadClasses,c)||facilityClasses.has(c)||facilityClasses.has(sc)||railway(c,sc)))continue;
   if(name==='landcover'&&!coverKinds.has(sc)&&!coverKinds.has(c))continue;
   if(name==='landuse'&&!facilityClasses.has(c)&&!facilityClasses.has(sc))continue;
   if(name==='poi'&&(!facilityPoints.has(c)&&!facilityPoints.has(sc)||sc==='station'&&c!=='railway'))continue;
   p=geo[0];let x=0,y=0,ring,parts=[];
   while(p<geo[1]){const h=varint(),k=h&7,n=h>>>3;if(k===7){ring=null;continue}if((k!==1&&k!==2)||n>250000)throw Error('圖磚幾何命令錯誤');
    for(let i=0;i<n;i++){x+=zz(varint());y+=zz(varint());if(k===1||!ring){ring=[];parts.push(ring)}ring.push([x,y])}
   }
   if(parts.length)output.items.push({prop,type,parts});
  }
 });
 return layers
}
function coords(lon,lat){return [N*(lon+180)/360,N/2*(1-M.asinh(M.tan(lat*M.PI/180))/M.PI)]}
function project(api,t,x,z,e){
 const lon=(t.tx+x/e)/N*360-180,lat=M.atan(M.sinh(M.PI*(1-2*(t.ty+z/e)/N)))*180/M.PI;
 return api.geoToWorld(lon,lat)
}
function clipSeg(a,b,e){
 let u=0,v=1;const dx=b[0]-a[0],dy=b[1]-a[1];
 for(const [p,q] of [[-dx,a[0]],[dx,e-a[0]],[-dy,a[1]],[dy,e-a[1]]]){
  if(!p){if(q<0)return null;continue}
  const r=q/p;if(p<0){if(r>v)return null;u=M.max(u,r)}else{if(r<u)return null;v=M.min(v,r)}
 }
 if(v-u<1e-8)return null;
 return [[a[0]+u*dx,a[1]+u*dy],[a[0]+v*dx,a[1]+v*dy]]
}
function clipRing(r,e){
 for(const [axis,limit,sign] of [[0,0,1],[0,e,-1],[1,0,1],[1,e,-1]]){
  const out=[];if(!r.length)return out;let a=r.at(-1),inc=(a[axis]-limit)*sign>=0;
  for(const b of r){
   const pick=(b[axis]-limit)*sign>=0;
   if(inc!==pick){let t=(limit-a[axis])/(b[axis]-a[axis]);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
   if(pick)out.push(b);a=b;inc=pick
  }
  r=out
 }
 return r.filter((x,i)=>M.hypot(x[0]-r[(i+r.length-1)%r.length][0],x[1]-r[(i+r.length-1)%r.length][1])>.00001)
}
function signed(r){let a=0;for(let i=0;i<r.length;i++){const p=r[i],b=r[(i+1)%r.length];a+=p[0]*b[1]-p[1]*b[0]}return a*.5}
function airportModel(x,z,api){
 // Preserve authored Songshan and Taoyuan airport scenes; their own strips, aprons and gates remain authoritative.
 const [a,b]=api.geoToWorld(121.5527,25.0695),[c,d]=api.geoToWorld(121.232,25.080);
 return M.hypot(x-a,z-b)<1650||M.hypot(x-c,z-d)<2700
}
function roadIndex(lines){
 const map=new Map,s=48,at=(x,z)=>M.floor(x/s)+','+M.floor(z/s);
 for(const line of lines){
  const p=line.pts;if(!p?.length)continue;
  const raised=!!(line.flags&7);
  for(let j=1;j<p.length;j++){
   const a=p[j-1],b=p[j],d=M.hypot(a[0]-b[0],a[1]-b[1]);if(d<.15||d>2500)continue;
   const item={a,b,d,raised,w:line.width||3};
   const minx=M.floor((M.min(a[0],b[0])-16)/s),maxx=M.floor((M.max(a[0],b[0])+16)/s),minz=M.floor((M.min(a[1],b[1])-16)/s),maxz=M.floor((M.max(a[1],b[1])+16)/s);
   for(let x=minx;x<=maxx;x++)for(let z=minz;z<=maxz;z++){
    const k=x+','+z;if(!map.has(k))map.set(k,[]);map.get(k).push(item)
   }
  }
 }
 return (a,b,raised,width)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],d=M.hypot(dx,dz);if(d<.02)return true;
  return [.17,.5,.83].every(t=>{
   const x=a[0]+dx*t,z=a[1]+dz*t;
   return (map.get(at(x,z))||[]).some(q=>{
    if(raised!==q.raised)return false;
    const X=q.b[0]-q.a[0],Z=q.b[1]-q.a[1];
    if(M.abs(dx*X+dz*Z)<.92*d*q.d)return false;
    const k=M.max(0,M.min(1,((x-q.a[0])*X+(z-q.a[1])*Z)/(q.d*q.d)));
    return M.hypot(x-q.a[0]-k*X,z-q.a[1]-k*Z)<=M.min(5.8,M.max(1.7,Math.min(q.w,width)*.37))
   })
  })
 }
}
function prepare(layers,t,api,hasOld,ground){
 const roads=[],facilities=[],hidden={tunnels:0,duplicate:0,grade:0,outside:0};
 const allowed=(x,z)=>(api.inDetailScope||api.insideLegacy)?.(x,z)===true;
 const cover=(x,z)=>allowed(x,z)&&Number.isFinite(ground(x,z));
 for(const [name,layer] of Object.entries(layers)){
  const {items,extent:e}=layer;
  for(const item of items){
   const p=item.prop,c=p.class||'',sub=p.subclass||'',structure=p.brunnel||'';
   if(p.indoor===1||p.indoor===true||p.indoor==='yes'||Number(p.layer)<0||Number(p.level)<0||structure==='tunnel'){if(name==='transportation'||name==='aeroway')hidden.tunnels++;continue}
   if(name==='poi'){
    const tint=facilityPoints.get(sub)??facilityPoints.get(c);if(tint==null)continue;
    for(const [v] of item.parts){if(!v||v[0]<0||v[0]>=e||v[1]<0||v[1]>=e)continue;
     const [x,z]=project(api,t,...v,e);if(!cover(x,z))continue;
     const type=facilityPoints.has(sub)?sub:c;if(api.omitAuthoredFacility?.(x,z,type))continue;
     facilities.push({point:[x,z],name:String(p.name||''),type,tint})
    }continue
   }
   if(item.type===2){
    const track=name==='transportation'&&railway(c,sub), light=track&&c==='transit';
    const road=name==='transportation'&&Object.hasOwn(roadClasses,c)&&!['platform','pier'].includes(c)&&!['platform','pier'].includes(sub)?roadClasses[c]:null;
    if(track&&Number(p.layer)>0&&structure!=='bridge')continue;
    const facility=[c,sub].includes('platform')?'platform':[c,sub].includes('pier')?'pier':null;
    const air=name==='aeroway'&&['runway','taxiway'].includes(c);
    if(!road&&!air&&!facility&&!track)continue;
    const kind=track?9:road?.[0]??(air?6:8),width=track?(sub==='narrow_gauge'?2.35:3.2):(p.ramp===1&&road?M.min(road[1],6.0):road?.[1])??(air?(c==='runway'?42:18):facility==='pier'?4.8:3.1);
    const flags=structure==='bridge'?(Number(p.layer)>1?4:1):0;
    for(const line of item.parts){
     let cur=[];
     const flush=()=>{if(cur.length>=2)roads.push({kind,width,flags,pts:cur,type:track?(light?'lightrail':'rail'):air?c:facility||'road'});cur=[]};
     for(let k=1;k<line.length;k++){
      const seg=clipSeg(line[k-1],line[k],e);if(!seg){flush();continue}
      const [a,b]=seg.map(v=>project(api,t,...v,e));
      const dx=b[0]-a[0],dz=b[1]-a[1],len=M.hypot(dx,dz);if(len<.05)continue;
      const n=M.ceil(len/15);if(n>250){flush();continue}
      for(let j=0;j<n;j++){
       const A=[a[0]+dx*j/n,a[1]+dz*j/n],B=[a[0]+dx*(j+1)/n,a[1]+dz*(j+1)/n];
       const x=(A[0]+B[0])*.5,z=(A[1]+B[1])*.5;
       if(!allowed(x,z)||!allowed(...A)||!allowed(...B)||air&&airportModel(x,z,api)||track&&[A,B,[x,z]].some(v=>api.insideLegacy(...v))){hidden.outside++;flush();continue}
       if(!cover(...A)||!cover(...B)||!cover(x,z)){hidden.grade++;flush();continue}
       if((track||facility||road?.[0]===4||structure==='bridge'&&road?.[0]===8)&&api.omitStationLine?.(A,B,track?'rail':facility||(road?.[0]===4?'tertiary':'path'),structure)){hidden.duplicate++;flush();continue}
       if(road&&(hasOld(A,B,!!flags,width)||api.omitAuthoredRoad?.(A,B,c,sub,structure))){hidden.duplicate++;flush();continue}
       if(!cur.length)cur.push(A);
       else if(M.hypot(cur.at(-1)[0]-A[0],cur.at(-1)[1]-A[1])>.18){flush();cur.push(A)}
       cur.push(B);
      }
     }flush()
    }
   }else if(item.type===3){
    const type=facilityClasses.has(sub)?sub:facilityClasses.has(c)?c:name==='park'?'park':name==='aeroway'&&c==='apron'?'apron':'';
    if(!type||name==='transportation'&&(!['pedestrian','footway','platform','pier'].includes(type)||structure==='bridge'||Number(p.layer)>0||Number(p.level)>0))continue;
    let f=null;
    for(const r of item.parts){
     if(r.length<3)continue;const outer=signed(r)>0;
     const clipped=clipRing(r,e),clip=clipped.map(v=>project(api,t,...v,e));
     const boundary=clipped.map((v,i)=>{const w=clipped[(i+1)%clipped.length];return [[0,0],[0,e],[1,0],[1,e]].map(([a,k])=>Math.abs(v[a]-k)<1e-5&&Math.abs(w[a]-k)<1e-5).some(Boolean)});
     if(!outer){if(f&&clip.length>=3&&clip.every(v=>cover(...v))){f.holes.push(clip);f.tileEdges.push(boundary)}continue}
     f=null;if(clip.length<3||clip.length>300||!clip.every(v=>cover(...v)))continue;
     const area=M.abs(signed(clip));if(area<8||area>260000)continue;
     // Named underground Formosa Boulevard platform samples sometimes lack
     // negative layer tags in the source. Never render these as surface plazas.
     if(type==='platform'){
      const x=clip.reduce((s,p)=>s+p[0],0)/clip.length,z=clip.reduce((s,p)=>s+p[1],0)/clip.length;
      if([[120.302983,22.631249],[120.301841,22.631196],[120.3029966,22.6313987]].some(ll=>{
        const [X,Z]=api.geoToWorld(...ll);return Math.hypot(X-x,Z-z)<44;
      }))continue;
     }
     if(api.omitStationArea?.(clip,type))continue;
     if(type==='apron'&&clip.some(v=>airportModel(...v,api)))continue;
     f={ring:clip,holes:[],tileEdges:[boundary],type,tint:facilityClasses.get(type)};facilities.push(f);
    }
   }
  }
 }
 // Providers can expose the same polygon in landcover and park. Only drop
 // exact matches after clipping (orientation and first vertex irrelevant).
 const surfaces=new Set(),named=new Map();
 return {roads,facilities:facilities.filter(f=>{
    if(!f.ring){
      const n=f.name?.normalize('NFKC').trim();if(!n||!['ferry_terminal','dock','marina','drinking_water'].includes(f.type))return true;
      const k=f.type+':'+n,list=named.get(k)||[];
      if(list.some(p=>Math.hypot(p[0]-f.point[0],p[1]-f.point[1])<12))return false;
      list.push(f.point);named.set(k,list);return true;
    }
    const sig=r=>r.map(p=>p.map(x=>Math.round(x*2)).join(',')).sort().join(';');
    const k=sig(f.ring)+'|'+f.holes.map(sig).sort().join('|');
    if(surfaces.has(k))return false;surfaces.add(k);return true;
 }),hidden}
}
// Exact an open exterior up to index rotation and orientation (2 cm display
// precision). Keep the courtyard-bearing record only when it is the sole detailed
// shell of the same height/base. Do not merge parts, different heights or conflicting holes.
function dedupCourts(rows,eligible){
 const seen=new Map();
 const rotation=a=>{
  let at=0;
  for(let i=1;i<a.length;i++)if(a[i]<a[at])at=i;
  return a.slice(at).concat(a.slice(0,at)).join(';');
 };
 for(const b of rows){
  if(!eligible(b)||!b.pts?.length)continue;
  const x=b.pts.map(([x,z])=>Math.round(x*50)+','+Math.round(z*50)),a=rotation(x),z=rotation([...x].reverse());
  const k=(b.baseH||0)+'|'+(b.rawHeight??'')+'|'+b.h+'|'+(a<z?a:z);
  if(!seen.has(k))seen.set(k,[]);
  seen.get(k).push(b);
 }
 const drop=new Set();
 for(const group of seen.values()){
  if(group.length<2||group.filter(x=>x.holes?.length).length!==1)continue;
  for(const b of group)if(!b.holes?.length)drop.add(b);
 }
 return rows.filter(x=>!drop.has(x))
}
function install(api,{grade,scope,openTiles,officialRailOn,omitStationLine,omitStationArea,omitAuthoredRoad,specialRoads,omitAuthoredFacility,facilityRevision}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 if(!api.buildRoads||!api.insideLegacy||!api.triangulate)return null;
 const detailAPI={...api,inDetailScope:scope?.contains||api.insideLegacy,omitStationLine,omitStationArea,omitAuthoredRoad,omitAuthoredFacility};
 const root=new Group;root.name='全區近景｜3D 道路及設施補充';m.scene.add(root);
 const rm=new MeshStandardMaterial({vertexColors:true,roughness:.92,side:2,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const fm=new MeshStandardMaterial({vertexColors:true,roughness:.88,side:2});
 const roadBtn=document.getElementById('detail3d-roads'),facBtn=document.getElementById('detail3d-facilities'),railBtn=document.getElementById('detail3d-rail'),text=document.getElementById('detail3d-status');
 const store=new Map, q=new URLSearchParams(location.search);
 let roads=q.has('detail3d'),facilities=roads,rail=roads,last=0,busy=0,rank=[],previousText='';
 const releaseMesh=(o)=>{if(o){o.removeFromParent();o.geometry.dispose()}};
 const roadToggle=()=>{roadBtn?.setAttribute('aria-pressed',String(roads));facBtn?.setAttribute('aria-pressed',String(facilities));railBtn?.setAttribute('aria-pressed',String(rail));last=0};
 const applyVisibility=(rec)=>{if(rec.r)rec.r.visible=roads;if(rec.f)rec.f.visible=facilities;if(rec.fl)rec.fl.visible=facilities;if(rec.rl)rec.rl.visible=rail&&!m.studio?.rail?.active;
   if(rec.lr)rec.lr.visible=rail&&!m.studio?.rail?.active&&!officialRailOn?.()};

 const toggle=()=>{for(const rec of store.values())applyVisibility(rec);roadToggle();update()};
 if(roadBtn)roadBtn.onclick=()=>{roads=!roads;toggle()};
 if(facBtn)facBtn.onclick=()=>{facilities=!facilities;toggle()};
 if(railBtn)railBtn.onclick=()=>{rail=!rail;toggle()};
 roadToggle();
 const say=(s)=>{if(text&&s!==previousText){text.textContent=s;previousText=s}};
 function sample(x,z){
  const g=grade(x,z);
  if(g&&!g.key.endsWith(':flat')&&Number.isFinite(g.y))return g.y;
  if(api.insideLegacy(x,z)&&m.region?.dem&&m.region.surface.visible&&m.region.root.visible){
   const y=m.region.ground(x,z);if(Number.isFinite(y))return y
  }
  return undefined
 }
 function buildFacility(rows){
  const pos=[],cols=[],idx=[],palette=new Map;
  function col(hex){if(!palette.has(hex))palette.set(hex,[16,8,0].map(i=>(((hex>>i)&255)/255)**2.15));return palette.get(hex)}
  function vert(x,y,z,t){const n=pos.length/3;pos.push(x,y,z);cols.push(...col(t));return n}
  function quad(a,b,c,d,t){const i=[a,b,c,d].map(v=>vert(...v,t));idx.push(i[0],i[1],i[2],i[0],i[2],i[3])}
  function box(x,z,y,w,l,depth,t){
   const poly=[[x-w/2,z-l/2],[x+w/2,z-l/2],[x+w/2,z+l/2],[x-w/2,z+l/2]];
   const h=(a,yy)=>[a[0],yy,a[1]];
   quad(...poly.map(p=>h(p,y)),t);
   for(let i=0;i<4;i++){const a=poly[i],b=poly[(i+1)%4];quad(h(a,y),h(b,y),h(b,y-depth),h(a,y-depth),t)}
  }
  for(const f of rows){
   if(f.point){
    const [x,z]=f.point,y=sample(x,z);if(!Number.isFinite(y))continue;
    // Point-only locations get a small 3D marker, not an invented building envelope.
    box(x,z,y+.18,1.1,1.1,.22,0x6a716d);box(x,z,y+2.45,.16,.16,2.5,0x7b8585);box(x,z,y+2.55,.68,.24,.58,f.tint);continue
   }
   const ring=f.ring,holes=f.holes,poly=[ring,...holes].flat(),edge=facilityLift[f.type]??.33;
   const y=poly.map(([x,z])=>sample(x,z));
   if(y.some(v=>!Number.isFinite(v)))continue;
   const outlineOnly=coverKinds.has(f.type);
   const tri=outlineOnly?[]:api.triangulate(ring,holes);if(!outlineOnly&&!tri.length)continue;
   // Terrain-following subdivision prevents a wide park surface from becoming one flat plane.
   function patch(a,b,c,n=0){
    if(pos.length>660000)return;
    const longest=M.max(M.hypot(a[0]-b[0],a[1]-b[1]),M.hypot(b[0]-c[0],b[1]-c[1]),M.hypot(c[0]-a[0],c[1]-a[1]));
    if(n<5&&longest>24){const ab=[(a[0]+b[0])*.5,(a[1]+b[1])*.5],bc=[(b[0]+c[0])*.5,(b[1]+c[1])*.5],ca=[(c[0]+a[0])*.5,(c[1]+a[1])*.5];
     patch(a,ab,ca,n+1);patch(ab,b,bc,n+1);patch(ca,bc,c,n+1);patch(ab,bc,ca,n+1);return}
    const heights=[a,b,c].map(v=>sample(...v));
    if(heights.some(v=>!Number.isFinite(v)))return;
    idx.push(...[a,b,c].map((v,i)=>vert(v[0],heights[i]+edge,v[1],f.tint)));
   }
   for(const [a,b,c] of tri)patch(poly[a],poly[b],poly[c]);
   for(const [k,r] of [ring,...holes].entries())for(let i=0;i<r.length;i++){
    if(f.tileEdges?.[k]?.[i])continue;
    const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],n=M.min(140,M.max(1,M.ceil(M.hypot(dx,dz)/12)));
    for(let j=0;j<n;j++){
     const ax=a[0]+dx*j/n,az=a[1]+dz*j/n,bx=a[0]+dx*(j+1)/n,bz=a[1]+dz*(j+1)/n,ya=sample(ax,az),yb=sample(bx,bz);
     if(!Number.isFinite(ya)||!Number.isFinite(yb))continue;
     if(outlineOnly){
      const length=M.hypot(dx,dz);if(length<.1)continue;
      const ox=-dz/length*.47,oz=dx/length*.47;
      const at=(x,z,base)=>[x,(sample(x,z)??base)+edge,z];
      quad(at(ax+ox,az+oz,ya),at(bx+ox,bz+oz,yb),at(bx-ox,bz-oz,yb),at(ax-ox,az-oz,ya),f.tint);
     }else quad([ax,ya+edge,az],[bx,yb+edge,bz],[bx,yb-.12,bz],[ax,ya-.12,az],0x797b6e)
    }
   }
  }
  if(!idx.length)return null;
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('color',new Float32BufferAttribute(cols,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
  return g
 }
 function legacyPaths(ix,iy){
  const visible=[];
  if(m.region?.root.visible&&m.region.road?.visible)for(const o of m.region.road.children)if(o.visible&&o.userData?.detailRoadPaths)visible.push(o);
  if(m.district?.root.visible&&m.district.streets?.visible)for(const row of m.district.rows||[])if(row.road?.visible&&row.road.userData?.detailRoadPaths)visible.push(row.road);
  // The native viaduct is rendered from regional structures, not the street meshes.
  // Include the two active Civic Boulevard carriageways in the raised-level index.
  if(m.region?.crossings?.visible)for(const c of m.region.struct||[]){
   const ways=c.ways?.filter(w=>w.deckActive&&(Number(w.flags)&7)!==0&&String(w.name).includes('市民大道')&&String(w.name).includes('高架'));
   if(ways?.length)visible.push({id:'civic:'+c.id+':'+ways.map(w=>w.id||w.pts?.length).join(','),roads:ways})
  }
  const ids=ix+','+iy+'|'+visible.map(o=>o.id??(o.x+','+o.z)).join('|');
  return {ids,index:()=>roadIndex(visible.flatMap(o=>o.userData?.detailRoadPaths||o.roads||[]))}
 }
 let previousLegacy='',matching=()=>false;
 const mesh=(g,mat,name)=>{if(!g||!g.getAttribute('position')?.count)return;if(!Number.isFinite(g.boundingSphere?.radius)){g.dispose();return;}const o=new Mesh(g,mat);o.name=name;o.receiveShadow=true;o.matrixAutoUpdate=false;root.add(o);return o};
 function refresh(rec,sig){
  const parsed=prepare(rec.layers,rec,detailAPI,matching,sample),l=parsed.roads,f=parsed.facilities;
  releaseMesh(rec.r);releaseMesh(rec.f);releaseMesh(rec.fl);releaseMesh(rec.rl);releaseMesh(rec.lr);rec.r=rec.f=rec.fl=rec.rl=rec.lr=null;
  const rr=l.filter(o=>o.type==='road'),ff=l.filter(o=>!['road','rail','lightrail'].includes(o.type)),tt=l.filter(o=>o.type==='rail'),ll=l.filter(o=>o.type==='lightrail');
  // Centre lines were preflighted; for a strip edge just over the visible DEM
  // border, use the immediately adjacent sampled surface, never a distant tile centre.
  const h=(x,z)=>{
    const y=sample(x,z);if(Number.isFinite(y))return y;
    for(const d of [2,4,8,14,22])for(const [dx,dz] of [[d,0],[-d,0],[0,d],[0,-d],[d,d],[d,-d],[-d,d],[-d,-d]]){
      const q=sample(x+dx,z+dz);if(Number.isFinite(q))return q
    }
    return NaN
  };
  if(rr.length)rec.r=mesh(api.buildRoads(rr,h),rm,'3D 道路與高架補線');
  if(ff.length)rec.fl=mesh(api.buildRoads(ff,h),rm,'3D 設施｜碼頭、月台與滑行道');
  if(tt.length)rec.rl=mesh(api.buildRoads(tt,h),rm,'3D 鐵路補線｜地面及高架路基（示意）');
  if(ll.length)rec.lr=mesh(api.buildRoads(ll,h),rm,'3D 鐵路補線｜輕軌路基（示意）');
  if(f.length)rec.f=mesh(buildFacility(f),fm,'3D 設施｜場地、月台與站點');
  // Share the live street overlay's currently drawn features, not a second copy.
  if(globalThis.A21CountyLayers?.ids.some(k=>['kl','ntp','ty','hc','hs','ml','tc','tn','kh'].includes(k))){
   if(rec.r)rec.r.userData.detailRoadPaths=rr;
   if(rec.f)rec.f.userData.klFacilityRows=f;
  }
  rec.count={ports:rec.f?f.filter(o=>['ferry_terminal','dock','marina'].includes(o.type)).length:0,roads:rec.r?rr.length:0,bridges:rec.r?rr.filter(o=>o.flags).length:0,rail:rec.rl?tt.length:0,lightRail:rec.lr?ll.length:0,railBridges:(rec.rl?tt.filter(o=>o.flags).length:0)+(rec.lr?ll.filter(o=>o.flags).length:0),facility:(rec.f?f.length:0)+(rec.fl?ff.length:0),tunnels:parsed.hidden.tunnels,matched:parsed.hidden.duplicate,pendingGrade:parsed.hidden.grade};
  rec.sig=sig;
 }
 async function request(t){
  busy++;store.set(t.id,t);
  try{
   const tpl=await openTiles();const r=await fetch(tpl.replace('{z}','14').replace('{x}',t.tx).replace('{y}',t.ty),{credentials:'omit',signal:AbortSignal.timeout(16000)});
   if(!r.ok)throw Error('圖磚 '+r.status);
   const layers=decode(await r.arrayBuffer());if(store.get(t.id)===t)t.layers=layers;
  }catch(e){t.retry=glost()+35000;console.warn('A21 street tile:',e.message)}
  finally{busy--}
 }
 function update(){
  const now=glost();if(now<last)return;last=now+460;
  const target=m.controls.target,range=m.camera.position.distanceTo(target);
  const active=(roads||facilities||rail)&&range<6100&&detailAPI.inDetailScope(target.x,target.z)&&!m.studio?.rail?.isolated;
  root.visible=!!active;
  if(!active){for(const r of store.values()){releaseMesh(r.r);releaseMesh(r.f);releaseMesh(r.fl);releaseMesh(r.rl);releaseMesh(r.lr)}store.clear();if(roads||facilities||rail)say('請拉近至有近景圖層的區域，或使用上方快速定位；未納入區域保留原圖層。');else say('開啟圖層，再拉近看道路及設施。');return}
  const [tx,ty]=coords(...api.worldToGeo(target.x,target.z)),ix=M.floor(tx),iy=M.floor(ty);
  rank=[];
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
   const x=ix+a,y=iy+b,d=M.hypot(x+.5-tx,y+.5-ty);
   if(d>1.28)continue;
   const [X,Z]=project(api,{tx:x,ty:y},2048,2048,4096);
   rank.push({id:x+'/'+y,tx:x,ty:y,d,x:X,z:Z})
  }
  rank.sort((a,b)=>a.d-b.d);rank=rank.slice(0,m.quality==='low'?4:7);
  for(const [id,r] of store)if(!rank.some(k=>k.id===id)||r.retry&&now>r.retry){releaseMesh(r.r);releaseMesh(r.f);releaseMesh(r.fl);releaseMesh(r.rl);releaseMesh(r.lr);store.delete(id)}
  for(const t of rank)if(busy<2&&!store.has(t.id))void request(t);
  const old=legacyPaths(ix,iy);if(old.ids!==previousLegacy){matching=old.index();previousLegacy=old.ids}
  const revision=m.nationalTerrain?.stats?.().surfaceRevision??0;
  const ordered=rank.map(k=>store.get(k.id)).filter(Boolean);
  const signatures=new Map();
  for(const r of ordered){
   if(r.retry||!r.layers)continue;
   const points=[[0,0],[.3,.3],[.7,.7],[.3,.7],[.7,.3],[.5,.5]].map(([x,z])=>project(api,r,x,z,1));
   const keys=points.map(([x,z])=>grade(x,z)?.key??'');
   const native=keys.some(k=>k&&!k.startsWith('regional')&&!k.startsWith('keelung-regional'));
   signatures.set(r,[old.ids,!!specialRoads?.(),facilityRevision?.()||0,native?revision:0,...keys,...points.map(([x,z])=>sample(x,z)?.toFixed(1)??'')].join('|'));
  }
  // New tiles nearest to the camera are never starved by old tiles refreshing
  // their coverage as the user crosses a district or terrain LOD boundary.
  const changed=ordered.find(r=>signatures.has(r)&&r.sig===undefined)||
    ordered.find(r=>signatures.has(r)&&signatures.get(r)!==r.sig);
  if(changed)try{refresh(changed,signatures.get(changed))}catch(err){changed.retry=now+35000;console.warn('A21 3D 街區:',err.message)}
  let total={ports:0,roads:0,bridges:0,rail:0,lightRail:0,railBridges:0,facility:0,tunnels:0,matched:0,pendingGrade:0},loaded=0,errors=0;
  for(const rec of ordered){
   if(rec.retry){errors++;continue}if(!rec.layers)continue;
   applyVisibility(rec);
   if(!rec.count)continue;loaded++;
   for(const k of Object.keys(total))total[k]+=rec.count[k];
  }
  lastStats={...total,loaded,errors,tileIds:[...store.values()].filter(o=>o.count).map(o=>o.id)};
  say((loaded?((scope?.name(target.x,target.z)||'')+'｜附近補充：'+total.roads+' 段道路（'+total.bridges+' 段高架）／'+total.facility+' 筆設施／'+total.rail+' 段鐵路／'+total.lightRail+' 段輕軌（'+total.railBridges+' 段高架）'):('等待附近圖資／貼地高程…'))+(total.matched?'｜沿用原道路 '+total.matched+' 段': '')+(errors?'｜'+errors+' 個圖磚暫未載入':''));
 }
 let lastStats={};
 return {root,update,stats:()=>({...lastStats,roadsOn:roads,facilitiesOn:facilities,railOn:rail,visible:root.visible,railSceneActive:!!m.studio?.rail?.active})}
}
globalThis.A21Street3D={install,decode,prepare,roadIndex,clipSeg,clipRing,coords,dedupCourts};
})();
