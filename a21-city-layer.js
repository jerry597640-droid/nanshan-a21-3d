/* Native county detail layer. Each instance owns a scoped manifest, cache,
 * scene group & controls. Positions in A21 metres × 10. See data/<id>/README.md. */
(()=>{
'use strict';
const base=document.currentScript.src;
globalThis.A21CityLayer=({id:prefix,city,counties,districts,version,official=false,decode,describe,radii=[495,710]})=>{
const names=Object.keys(districts),total=names.length;
const dir=new URL('./data/'+prefix+'/',base);
const $=id=>document.getElementById(prefix+'-'+id);
const URLof=path=>new URL(path+'?v='+encodeURIComponent(version),dir);
const meters=([x,z])=>[x/10,z/10], sq=x=>x*x, len=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const mix=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
function inside([x,z],pts){
 let k=false;
 for(let i=0,j=pts.length-1;i<pts.length;j=i++){
  const [a,b]=pts[i],[c,d]=pts[j];
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))k=!k;
 }
 return k;
}
function bounds(pts){
 let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
 for(const [x,z] of pts){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
 return [l,t,r,b]
}
const nearby=([l,t,r,b],x,z,s)=>sq(Math.max(0,l-x,x-r))+sq(Math.max(0,t-z,z-b))<=s*s;
const overlap=([l,t,r,b],[x,z,u,v])=>r>x&&l<u&&b>z&&t<v;
const signed=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function intersects(a,b){
 if(!overlap(a.box,b.box))return false;
 for(const [p,q] of [[a,b],[b,a]]){
  if(p.pts.some(u=>inside(u,q.pts)&&!(q.holes||[]).some(h=>inside(u,h))))return true;
 }
 for(let j=0;j<a.pts.length;j++){
  const p=a.pts[j],q=a.pts[(j+1)%a.pts.length];
  for(let i=0;i<b.pts.length;i++){
   const r=b.pts[i],s=b.pts[(i+1)%b.pts.length];
   if(signed(p,q,r)*signed(p,q,s)<-.001&&signed(r,s,p)*signed(r,s,q)<-.001)return true;
  }
 }
 return false;
}
function spatial(rows){
 const grid=new Map();
 function each([l,t,r,b],fn){for(let i=Math.floor(l/75);i<=Math.floor(r/75);i++)for(let j=Math.floor(t/75);j<=Math.floor(b/75);j++)fn(i*10000+j)}
 for(const r of rows)each(r.box,k=>{if(!grid.has(k))grid.set(k,[]);grid.get(k).push(r)});
 return box=>{const set=new Set();each(box,k=>{for(const a of grid.get(k)||[])if(overlap(a.box,box))set.add(a)});return set}
}
const finish=['面磚／粉刷','玻璃帷幕','金屬板','石材／塗裝','赭紅飾帶','停車樓格柵'];
const accents=[0xd7cdba,0x83a6b3,0x90a1a7,0xdabf9b,0xad5030,0x92a9b4];
function install(api,{go,grade,state,street3d,bRoot,terrain,override}){
 if(!counties.some(k=>globalThis.A21CountyLayers?.ids.includes(k)))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const root=new Group();root.visible=false;root.name=city+'｜地上街廓補充';m.scene.add(root);
 const shell=new Group(),road=new Group(),parking=new Group(),fixtures=new Group();
 shell.name='近景外牆及補缺';road.name='地面道路及步道';parking.name='停車外框';fixtures.name='街道設施';
 root.add(shell,road,parking,fixtures);
 const enabled={buildings:true,roads:true,parking:true,facilities:true};
 const panel=document.createElement('details');panel.id=prefix+'-panel';panel.className='county-audit';
 panel.innerHTML=`<summary>${city}｜${total} ${city.endsWith('縣')?'鄉鎮市':'區'}街廓與停車場</summary>
 <div style="display:flex;align-items:center;gap:.35rem">
  <select id="${prefix}-select" aria-label="${city}行政區定位" style="width:auto;flex:1;min-width:0"></select>
  <button id="${prefix}-go" type="button" style="min-height:36px">前往</button>
  <button id="${prefix}-google" type="button" style="min-height:36px">Google 3D 對照</button>
 </div>
 <div id="${prefix}-layers" style="display:grid;grid-template-columns:1fr 1fr;gap:.15rem"></div>
 <select id="${prefix}-parking" style="width:100%;min-width:0;max-width:100%" aria-label="本區停車場定位"><option value="">本區停車場定位…</option></select>
 <div role="status" id="${prefix}-status" style="font-size:12px;line-height:1.55;color:#a5e4e1">準備分區圖資…</div>
 <small id="${prefix}-info" style="display:block;line-height:1.55;color:#ffdb98">點選近景建物查看資料來源。</small>
 <small style="display:block;line-height:1.5;margin-top:.3rem">高程、外牆材質與色彩多為分類推估。道路及設施為示意，不含即時車位。Google 對照需自備已啟用的金鑰及當地圖磚支援。</small>
 <small><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:#a0d7f2">© OpenStreetMap 貢獻者</a>・
 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener" style="color:#a0d7f2">Overture</a>・
 <a href="https://zenodo.org/records/8174931" target="_blank" rel="noopener" style="color:#a0d7f2">Shi 等</a>・
 <a href="./data/${prefix}/README.md" target="_blank" rel="noopener" style="color:#a0d7f2">來源與限制</a></small>`;
 document.getElementById('county-layer-status').after(panel);
 for(const [k,[name]]of Object.entries(districts))$('select').add(new Option(name,k));
 for(const [key,label]of Object.entries({buildings:'建物補強',roads:'道路補線',parking:'停車範圍',facilities:'街道設施'})){
  const l=document.createElement('label');l.style='display:flex;align-items:center;min-height:36px;font-size:13px;color:#d8f3fa;cursor:pointer';
  const c=document.createElement('input');c.type='checkbox';c.style='width:16px;height:16px;accent-color:#6ee7d0;margin:0 .4rem 0 .2rem';c.checked=true;c.dataset[prefix]=key;
  c.onchange=()=>{enabled[key]=c.checked;sync();next=0;stamp='';if(key==='buildings')$('info').textContent='點選近景建物查看資料來源。'};
  l.append(c,label);$('layers').append(l);
 }
 function focus(k){
  const id=Object.hasOwn(districts,k)?k:names[0];$('select').value=id;refreshParking();
  const [,lon,lat,terrainHint]=districts[id];panel.open=true;go({lon,lat,terrainHint,height:320,approach:[-.43,1.19],targetAbove:8});
 }
 $('select').onchange=()=>focus($('select').value);
 $('go').onclick=() => focus($('select').value);
 $('google').onclick=()=>document.getElementById('native-google3d')?.click();
 let publicRows=[];
 const parkingTypes={surface:'平面',multistorey:'立體',underground:'地下',bridge:'橋下',unknown:'類型未註明'};
 function refreshParking(){
  const place=$('parking'),district=districts[$('select').value]?.[0],options=[];
  if(!district)return;
  publicRows.forEach(([,name,title,,,type],i)=>{
   if(name===district)options.push(new Option('公示點｜'+title+'（'+(parkingTypes[type]||'位置')+'）','g'+i))
  });
  manifest?.parking?.forEach(([name,title],i)=>{
   if(name===district)options.push(new Option('地面範圍｜'+title,'p'+i))
  });
  const prev=place.value;
  place.replaceChildren(new Option(options.length?district+'停車場定位（'+options.length+' 筆）':district+'：暫無具名停車資料',''),...options);
  if(options.some(o=>o.value===prev))place.value=prev;
  place.disabled=!options.length
 }
 $('parking').onchange=()=>{
  const k=$('parking').value;if(!k)return;
  const point=k[0]==='g',i=Number(k.slice(1));
  const [,place,lon,lat,type]=point?publicRows[i].slice(1):manifest.parking[i];
  $('info').textContent=place+'｜'+(point?'政府資料定位點（'+(parkingTypes[type]||'位置')+'），不是實測外框或入口。':'公開圖資地面範圍，不代表對外開放。');
  go({lon,lat,height:135,approach:[-.27,1.05]})
 };
 let manifest=null,failed=false,stamp='',next=0,last='',counts={},picked=[],currentTargets=[];
 const store=new Map(),errors=new Map(),activeLoads=new Map();
 const status=s=>{if(last!==s){last=s;$('status').textContent=s}};
 async function fetchJSON(file,controller){
  const resp=await fetch(URLof(file),{signal:controller?.signal});
  if(!resp.ok)throw Error('HTTP '+resp.status);
  if(!file.endsWith('.gz'))return resp.json();
  const a=new Uint8Array(await resp.arrayBuffer());
  if(a[0]!==31||a[1]!==139)return JSON.parse(new TextDecoder().decode(a));
  const stream=new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).json()
 }
 // Each pack contains adjacent independent gzip members. Read a single member
 // on 206 servers. On a non-Range host share one full response among waiters.
 const members=new Map(),fullPacks=new Map(),probes=new Map(),ranged=new Set();
 async function tileJSON(id,controller){
  const member=members.get(id);
  if(!member||!member[3])return fetchJSON(id+'.json.gz',controller);
  const [,,size,file,start]=member,end=start+size-1;
  async function read(){
   const response=await fetch(URLof(file+'.pack'),{headers:{Range:'bytes='+start+'-'+end},signal:controller.signal});
   if(![200,206].includes(response.status))throw Error('HTTP '+response.status);
   const raw=new Uint8Array(await response.arrayBuffer());
   if(response.status===206){
    const cr=response.headers.get('Content-Range');
    if(raw.length!==size||cr&&!cr.startsWith('bytes '+start+'-'+end+'/'))throw Error('range');
    ranged.add(file);return raw
   }
   if(raw.byteLength<start+size)throw Error('truncated pack');
   fullPacks.set(file,raw);
   if(fullPacks.size>6)fullPacks.delete(fullPacks.keys().next().value);
   return raw.subarray(start,start+size)
  }
  while(probes.has(file)){
   await probes.get(file).catch(()=>{});
   if(controller.signal.aborted)throw Error('aborted')
  }
  let a;
  if(fullPacks.has(file))a=fullPacks.get(file).subarray(start,start+size);
  else if(ranged.has(file))a=await read();
  else{
   const p=read();probes.set(file,p);
   try{a=await p}finally{probes.delete(file)}
  }
  if(a.length!==size||a[0]!==31||a[1]!==139)throw Error('bad member');
  const stream=new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).json()
 }
 async function load(id){
  const ac=new AbortController();activeLoads.set(id,ac);
  const timer=setTimeout(()=>ac.abort(),18000);
  try{
   const data=await tileJSON(id,ac);
   if(activeLoads.get(id)!==ac)return;
   if(decode)decode(data);
   if(!['p','r','b','f'].every(k=>Array.isArray(data[k])))throw Error('schema');
   store.set(id,data);stamp='';errors.delete(id)
  }catch(e){if(activeLoads.get(id)===ac)errors.set(id,Date.now()+30000)}
  finally{clearTimeout(timer);if(activeLoads.get(id)===ac)activeLoads.delete(id);next=0}
 }
 function release(id){
  const ac=activeLoads.get(id);
  if(ac){activeLoads.delete(id);ac.abort()}
  store.delete(id);
 }
 if(official)fetchJSON('parking.json').then(data=>{
  publicRows=data.rows;refreshParking();
 }).catch(()=>{$('info').textContent='政府停車定位點暫無法載入，仍可使用公開地面範圍。'});
 fetchJSON('index.json').then(data=>{
  manifest=data;
  for(const tile of data.tiles)members.set(tile[0],tile);
  refreshParking();
  if(!('DecompressionStream' in globalThis))throw Error('gzip');
  next=0
 }).catch(e=>{failed=true;status(e.message==='gzip'?'此瀏覽器不支援解壓縮，請更新後再試。':'無法取得分區索引，請重新整理。')});
 const baseMaterial=new MeshStandardMaterial({vertexColors:true,side:2,roughness:.84,metalness:.04});
 const roadMaterial=new MeshStandardMaterial({vertexColors:true,side:2,roughness:.94,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const ground=(x,z)=>{
  const g=grade(x,z);return g&&!g.key.endsWith(':flat')&&Number.isFinite(g.y)?g.y:NaN;
 };
 const roof=api.LocalRoofDetails?new api.LocalRoofDetails(shell,ground):null;
 function sync(){
  shell.visible=enabled.buildings&&state.buildings;
  road.visible=enabled.roads;parking.visible=enabled.parking;fixtures.visible=enabled.facilities;
 }
 function clear(){
  for(const group of [shell,road,parking,fixtures])for(const mesh of [...group.children]){
   if(mesh===roof?.root)continue;group.remove(mesh);mesh.geometry?.dispose()
  }
  roof?.unregister(prefix);picked=[];currentTargets=[];counts={};
 }
 function attach(parent,g,mat,name){
  if(!g?.attributes?.position.count||!Number.isFinite(g.boundingSphere?.radius)){g?.dispose();return null}
  const mesh=new Mesh(g,mat);mesh.name=name;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;parent.add(mesh);
  return mesh
 }
 // A static batch per category keeps draw calls independent of the object count.
 function batch(){
  const pos=[],rgb=[],idx=[],colors=new Map();
  function vertex([x,y,z],c){
   if(!colors.has(c))colors.set(c,[16,8,0].map(k=>(((c>>k)&255)/255)**2.2));
   pos.push(x,y,z);rgb.push(...colors.get(c));return pos.length/3-1
  }
  const quad=(c,a,b,d,e)=>{
   if(![a,b,d,e].every(p=>p.every(Number.isFinite)))return;
   const i=vertex(a,c);vertex(b,c);vertex(d,c);vertex(e,c);idx.push(i,i+1,i+2,i,i+2,i+3)
  };
  function box(c,x,y,z,w,h,d,angle=0){
   const u=Math.cos(angle),v=Math.sin(angle);
   const p=(i,j,k)=>[x+i*w*u-j*d*v,y+k*h,z+i*w*v+j*d*u];
   const top=[p(-.5,-.5,1),p(.5,-.5,1),p(.5,.5,1),p(-.5,.5,1)],bottom=top.map(([x,,z])=>[x,y,z]);
   quad(c,...top);for(let i=0;i<4;i++){const j=(i+1)%4;quad(c,top[i],top[j],bottom[j],bottom[i])}
  }
  function patch(c,a,b,d,dy,depth=0){
   if(depth<7&&Math.max(len(a,b),len(b,d),len(d,a))>14){
    const ab=mix(a,b,.5),bd=mix(b,d,.5),da=mix(d,a,.5);
    patch(c,a,ab,da,dy,depth+1);patch(c,ab,b,bd,dy,depth+1);patch(c,da,bd,d,dy,depth+1);patch(c,ab,bd,da,dy,depth+1);return
   }
   const p=[a,b,d].map(([x,z])=>[x,ground(x,z)+dy,z]);if(p.some(v=>!Number.isFinite(v[1])))return;
   idx.push(...p.map(q=>vertex(q,c)))
  }
  function flush(parent,name){
   if(!idx.length)return;
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('color',new Float32BufferAttribute(rgb,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
   return attach(parent,g,baseMaterial,name)
  }
  return {box,quad,patch,flush}
 }
 // Sills, eave flashing and reveals hug the as-rendered wall, including when an
 // older source supplies its height. No second full building is drawn here.
 function detail(out,row,appearance){
  const p=row.pts,y=p.map(pt=>ground(...pt));if(!y.every(Number.isFinite))return false;
  // Use the same elevation samples as the actual extrusion so the eaves
  // do not separate from sloped, long or irregular footprints.
  const sample=row.outlineHeights||y;
  const floor=sample.reduce((a,b)=>a+b,0)/sample.length,top=Math.max(floor+row.h,Math.max(...sample)+1.7);
  if(!(top-floor>2.6)||row.baseH>0)return false;
  const type=appearance[4],tint=accents[type];
  const orient=Math.sign(p.reduce((sum,[x,z],i)=>sum+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))||1;
  const floors=Math.max(1,Math.min(30,Math.round((top-floor)/[3.2,4,5.8,3.7,4,3.15][type])));
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],l=len(a,b);if(l<2.4)continue;
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l;
   const pt=(s,y,o=.074)=>[a[0]+s*u+o*v*orient,y,a[1]+s*v-o*u*orient];
   const ledge=(h,t,c)=>{
    if(h<Math.max(y[i],y[(i+1)%p.length])+.5)return;
    out.quad(c,pt(.02,h),pt(l-.02,h),pt(l-.02,h-t),pt(.02,h-t));
    out.quad(c,pt(.02,h),pt(l-.02,h),pt(l-.02,h,.005),pt(.02,h,.005))
   };
   ledge(top-.026,.24,tint);
   if(l>4)for(let j=1;j<floors;j++)ledge(floor+(top-floor)*j/floors,.115,type===5?0x435960:tint);
   if(type===1||type===2||type===5){
    const n=Math.min(32,Math.round(l/(type===1?2.8:4.2)));
    const base=Math.max(y[i],y[(i+1)%p.length],floor)+.18;
    for(let k=1;k<n;k++){
     const s=l*k/n;out.quad(0x87959b,pt(s-.075,base),pt(s+.075,base),pt(s+.075,top-.27),pt(s-.075,top-.27))
    }
   }
  }
  return true
 }
 function fixture(out,kind,x,z,angle,w){
  const y=ground(x,z);if(!Number.isFinite(y))return false;
  const u=Math.cos(angle),v=Math.sin(angle);
  const box=(c,a,b,h,W,H,D)=>out.box(c,x+u*a-v*b,y+h,z+v*a+u*b,W,H,D,angle);
  const post=(top,width=.115,c=0x65747b)=>box(c,0,0,-.34,width,top+.34,width);
  if(kind==='crossing'){
   if(w<2.6)return false;
   const n=Math.min(17,Math.floor(w/.78));
   function at(t,s){const a=x+t*u-s*v,b=z+t*v+s*u;return [a,ground(a,b)+.315,b]}
   for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.72;
    out.quad(0xe7e6d8,at(-1.18,o-.18),at(1.18,o-.18),at(1.18,o+.18),at(-1.18,o+.18))}
  }else if(kind==='signal'){
   post(3.95,.16);box(0x334144,0,0,2.95,.42,1.2,.46);
   [0xa14836,0xb3995c,0x3b9778].forEach((c,i)=>box(c,0,0,3.84-i*.33,.445,.22,.23));
  }else if(kind==='bus'){
   post(2.9);box(0x287e83,0,0,2.2,.21,.82,.67);box(0xeaf0df,0,0,2.38,.24,.33,.49);box(0x294557,0,0,1.1,.20,.95,.54);box(0xdfdfcc,0,0,1.2,.215,.65,.46);
  }else if(kind==='tree'){
   post(2.8,.21,0x77654b);box(0x526f45,0,0,2.14,2.1,1.9,2.1);box(0x71884c,0,0,3.82,1.36,.81,1.36);
  }else if(kind==='lamp'){
   post(5.3);box(0x566068,0,.43,5.15,.12,.15,.98);box(0xefdfb1,0,.95,5,.41,.23,.58)
  }else if(kind==='shelter'){
   for(const a of [-1,1])for(const b of [-.58,.58])box(0x55666a,a,b,-.42,.12,2.7,.12);
   box(0x839ea3,0,0,2.25,2.6,.21,1.68);box(0x7a6955,0,.33,.51,1.87,.1,.41)
  }else if(kind==='bench'){
   box(0x996a43,0,0,.48,1.52,.11,.45);for(const a of [-.56,.56])box(0x50595a,a,0,-.28,.12,.76,.31)
  }else if(kind==='P'){
   post(2.56);box(0x18638d,0,0,1.85,.97,1.04,.11);
   for(const [x,h,w,d]of [[-.18,2.05,.09,.66],[.02,2.62,.36,.09],[.02,2.32,.36,.09],[.19,2.32,.09,.36]])box(0xf7f8ee,x,0,h,w,d,.13)
  }else{
   box(kind==='ev'?0x307c6c:0x456f81,0,0,-.2,.51,1.47,.39);box(0xe0e7d8,0,0,.89,.52,.25,.41);
  }
  return true
 }
 function lot(out,rec,covered){
  const [,x,z,rings]=rec,[p,...holes]=rings.map(r=>r.map(meters)),poly=[p,...holes].flat();
  if(!poly.every(v=>Number.isFinite(ground(...v))))return false;
  if(!covered)for(const [a,b,c]of api.triangulate(p,holes))out.patch(0x707a7e,poly[a],poly[b],poly[c],.14);
  // Curbs are tessellated to local grade. They neither imply marked spaces nor assert capacity.
  for(const r of [p,...holes])for(let i=0;i<r.length;i++){
   const a=r[i],b=r[(i+1)%r.length],n=Math.max(1,Math.ceil(len(a,b)/6));
   for(let j=0;j<n;j++){
    const [u,v]=mix(a,b,j/n),[s,t]=mix(a,b,(j+1)/n),h=ground(u,v),k=ground(s,t);
    out.quad(0xcfcabe,[u,h-.25,v],[u,h+.4,v],[s,k+.4,t],[s,k-.25,t]);
   }
  }
  return fixture(out,'P',x/10,z/10,0,0)
 }
 // Collect visible meshes by identity. Re-index only after a streamed tile,
 // its geometry or the terrain changes, or after the camera leaves its cell.
 function sources(t,radius){
  const bodies=[],paths=[],sites=[],ids=[],mass=m.studio?.mass;
  function take(o,rows){
   if(!o?.visible||!rows?.length)return;
   const s=o.geometry?.boundingSphere;
   if(s&&Math.hypot(s.center.x-t.x,s.center.z-t.z)>s.radius+radius+550)return;
   ids.push(o.id+':'+o.geometry?.id+':'+(o.count||''));
   bodies.push([o,rows])
  }
  function street(o){
   if(!o?.visible)return;
   const s=o.geometry?.boundingSphere;if(s&&Math.hypot(s.center.x-t.x,s.center.z-t.z)>s.radius+radius+550)return;
   const d=o.userData;if(d.detailRoadPaths){paths.push(d.detailRoadPaths);ids.push(o.id)}
   if(d.klFacilityRows){sites.push(d.klFacilityRows);ids.push(o.id)}
  }
  if(m.region?.root?.visible){
   if(m.region.urban?.visible)for(const o of m.region.urban.children)take(o,o.userData?.survey?.rows);
   if(m.region.road?.visible)for(const o of m.region.road.children)street(o)
  }
  if(m.district?.root?.visible)for(const row of m.district.rows||[]){
   if(m.district.blocks?.visible)take(row.buildings,row.domeSourceRows);
   if(m.district.streets?.visible)street(row.road)
  }
  if(m.studio?.live?.root?.visible)for(const c of m.studio.live.cells.values())take(c.obj,c.domeSourceRows);
  if(mass?.root?.visible)for(const p of mass.parts){
   if(Math.hypot(p.x-t.x,p.z-t.z)>radius+1900)continue;
   take(p.mesh,p.mesh?.userData.domeRows);take(p.detail,p.detail?.userData.domeRows)
  }
  if(bRoot.visible)for(const o of bRoot.children)take(o,o.userData?.nativeFootprints);
  if(street3d?.root.visible)for(const o of street3d.root.children)street(o);
  return {bodies,paths,sites,ids}
 }
 function build(t,radius,source,tiles,close){
  clear();sync();
  const start=performance.now(),pos=[t.x,t.z],existing=[],ready=[],roadRows=[];
  const info={source:0,missing:0,matched:0,relief:0,road:0,roadMerged:0,parking:0,facilities:0,waiting:0,ignored:0};
  const shellDetail=batch(),lotDetail=batch(),streetDetail=batch();
  const near=([x,z],extra=0)=>sq(x-t.x)+sq(z-t.z)<sq(radius+extra);
  for(const [mesh,rows]of source.bodies)for(const row of rows){
   let r=row;
   if(row.rec){
    if(row.slot>=mesh.count||row.rec.skip||!near(row.rec,250))continue;
    const [x,z,w,d,c,s]=row.rec;
    r={h:row.rec.h,pts:row.rec.ring?m.studio.mass.points(row.rec):[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+c*u-s*v,z+s*u+c*v]),instance:true}
   }
   if(!r.pts?.length||!near(r.pts[0],410))continue;
   existing.push({row:r,pts:r.pts,box:bounds(r.pts),holes:r.holes})
  }
  const query=spatial(existing),oldRoads=source.paths.flat().filter(r=>r.pts?.some(p=>near(p,500)));
  const nearbyRoad=globalThis.A21Street3D.roadIndex(oldRoads);
  const known=source.sites.flat(),parkSurfaces=known.filter(o=>o.type==='parking'&&o.ring),poi=known.filter(o=>o.point);
  const protectedCenter=new Set();
  const roadShields=[];
  for(const r of oldRoads){
   if(r.flags&7)continue;
   for(let i=1;i<r.pts.length;i++){
    const a=r.pts[i-1],b=r.pts[i];if(!near(a,160)&&!near(b,160))continue;
    const box=bounds([a,b]);box[0]-=.01;box[1]-=.01;box[2]+=.01;box[3]+=.01;
    roadShields.push({pts:[a,b],box})
   }
  }
  const roadQuery=spatial(roadShields);
  const toWorld=r=>r.map(meters);
  if(shell.visible)for(const data of tiles)for(const rec of data.b){
   const [,xx,zz,h,kind,colour,code,rings]=rec,x=xx/10,z=zz/10;
   if(!near([x,z]))continue;
   info.source++;
   const [pts,...holes]=rings.map(toWorld),box=bounds(pts);
   const row={id:rec[0],x,z,pts,holes,box,h:h/10,colour,meta:(kind<<2)|(code===2?0:2)};
   if(override?.maskRow?.(row)){info.matched++;continue}
   const found=[...query(box)].find(old=>intersects(row,old));
   if(found){
    info.matched++;
    const old=found.row;
    if(!old.instance&&Number.isFinite(old.h)&&!protectedCenter.has(old)&&inside([x,z],old.pts)&&!(old.holes||[]).some(r=>inside([x,z],r))){
     protectedCenter.add(old);
     if(close&&len([x,z],pos)<410&&detail(shellDetail,old,rec))info.relief++;
     picked.push({rec,pts:old.pts,holes:old.holes,h:old.h,matched:true})
    }
    continue;
   }
   if([...roadQuery(box)].some(line=>intersects(row,line))){info.ignored++;continue}
   if(!pts.every(v=>Number.isFinite(ground(...v)))){info.waiting++;continue}
   // Bound the skirt sample spacing without changing the public footprint.
   const outline=[];
   for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length],n=Math.max(1,Math.ceil(len(a,b)/9));
    for(let j=0;j<n;j++)outline.push(mix(a,b,j/n))
   }
   const outlineHeights=outline.map(v=>ground(...v));
   if(!outlineHeights.every(Number.isFinite)){info.waiting++;continue}
   row.pts=outline;ready.push(row);picked.push({rec,pts,holes,h:row.h,matched:false});
   if(close&&len([x,z],pos)<410&&detail(shellDetail,{...row,pts,outlineHeights},rec))info.relief++;
  }
  if(ready.length){
   const g=api.buildGeometry(ready,ground);
   const mesh=attach(shell,g,m.district.nearMat,city+'近景｜去重後地上量體');
   if(mesh){info.missing=g.userData.roofs;roof?.register(prefix,ready.filter(r=>!r.holes.length))}
  }
  if(shell.visible)shellDetail.flush(shell,city+'｜外牆腰帶、窗框分格與簷口');
  // The legacy and live road builders already provide asphalt and lane paint.
  // Render missing segments only. No tunnel or bridge gets a ground duplicate.
  if(road.visible)for(const data of tiles)for(const [,kind,w,points]of data.r){
   const path=toWorld(points),width=w/10;
   if(!nearby(bounds(path),t.x,t.z,radius))continue;
   let run=[];
   const flush=()=>{if(run.length>1){roadRows.push({pts:run,width,flags:0,kind});info.road++}run=[]};
   for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    if(!near(a,60)&&!near(b,60)||len(a,b)<.15){flush();continue}
    if(nearbyRoad(a,b,false,width)){info.roadMerged++;flush();continue}
    const box=bounds([a,b]);box[0]-=.1;box[1]-=.1;box[2]+=.1;box[3]+=.1;
    if([...query(box)].some(r=>intersects({pts:[a,b],box},r))){flush();continue}
    if(![a,b,mix(a,b,.5)].every(v=>Number.isFinite(ground(...v)))){info.waiting++;flush();continue}
    if(!run.length)run.push(a);run.push(b)
   }
   flush()
  }
  if(roadRows.length){
   const sample=(x,z)=>{
    const y=ground(x,z);if(Number.isFinite(y))return y;
    for(const d of [2,5,10,16])for(const [dx,dz]of [[d,0],[-d,0],[0,d],[0,-d]]){
     const alt=ground(x+dx,z+dz);if(Number.isFinite(alt))return alt
    }
    return NaN
   };
   if(!attach(road,api.buildRoads(roadRows,sample),roadMaterial,city+'｜缺口道路及步道'))info.road=0
  }
  if(parking.visible)for(const data of tiles)for(const rec of data.p){
   const p=[rec[1]/10,rec[2]/10];if(!near(p))continue;
   if(lot(lotDetail,rec,parkSurfaces.some(f=>inside(p,f.ring))))info.parking++
  }
  lotDetail.flush(parking,city+'｜地面停車輪廓與 P 標誌');
  const oldKinds={bus:'bus_stop',bike:'bicycle_parking',rental:'bicycle_rental',moto:'motorcycle_parking',ev:'charging_station',P:'parking'};
  if(fixtures.visible)for(const data of tiles)for(const [,kind,X,Z,a,w]of data.f){
   const x=X/10,z=Z/10;if(!near([x,z]))continue;
   if(oldKinds[kind]&&poi.some(v=>v.type===oldKinds[kind]&&len(v.point,[x,z])<6))continue;
   if([...query([x-.5,z-.5,x+.5,z+.5])].some(r=>inside([x,z],r.pts)))continue;
   if(fixture(streetDetail,kind,x,z,a/1000,w/10))info.facilities++
  }
  streetDetail.flush(fixtures,city+'｜公車站牌、行穿線、號誌、候車與休憩設施');
  currentTargets=source.bodies.map(([o])=>o).concat(shell.children.filter(o=>o.isMesh));
  counts={...info,center:api.worldToGeo(t.x,t.z),buildMs:Math.round(performance.now()-start)}
 }
 const ray=new api.Raycaster(),canvas=m.renderer.domElement;let pin;
 canvas.addEventListener('pointerdown',e=>{pin=e.isPrimary!==false?[e.clientX,e.clientY]:null});
 canvas.addEventListener('pointerup',e=>{
  if(!pin||!root.visible||!shell.visible||!picked.length||len(pin,[e.clientX,e.clientY])>5)return;
  pin=null;const r=canvas.getBoundingClientRect();
  ray.setFromCamera(new api.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),m.camera);
  const h=ray.intersectObjects(currentTargets.filter(o=>o.visible&&o.parent),false)[0];
  if(!h)return;
  const p=[h.point.x,h.point.z],item=picked.find(b=>(inside(p,b.pts)||b.pts.some((a,i)=>{
   const c=b.pts[(i+1)%b.pts.length],d=len(a,c);if(d<.001)return false;
   const k=((p[0]-a[0])*(c[0]-a[0])+(p[1]-a[1])*(c[1]-a[1]))/d**2;
   return k>=0&&k<=1&&Math.abs(signed(a,c,p))/d<.21
  }))&&!(b.holes||[]).some(r=>inside(p,r)));
  if(!item)return;
  const [id,,,height,kind,,code,,name,material,color]=item.rec;
  const src=describe?.(id)|| (String(id).includes('-')?'東亞建築屋頂推估':('OSM '+id));
  const type=item.matched?'沿用既有量體':(['分類估高','圖資樓層換算','圖資標註高度'][code]);
  $('info').textContent=(name?name+'｜':'')+src+'｜'+type+' '+item.h.toFixed(1)+' m｜'+(material?'材質標註 '+material:finish[kind]+'推估')+'，'+(color?'色彩標註 '+color:'配色推估');
  panel.open=true
 });
 function update(){
  if(failed||!manifest||!m.running)return;
  const now=performance.now(),t=m.controls.target;
  if(root.visible)roof?.update(m.camera,t,m.quality,shell.visible,m.theme==='digital-twin');
  if(now<next)return;next=now+320;
  sync();const range=m.camera.position.distanceTo(t),small=m.quality==='low'||innerWidth<650;
  const radius=radii[small?0:1],close=range<1020;
  const entries=manifest.tiles.filter(([,b])=>nearby(b,t.x,t.z,radius+230));
  root.visible=range<3100&&entries.length>0&&!m.studio?.rail?.isolated&&[shell,road,parking,fixtures].some(o=>o.visible);
  if(!root.visible){
   for(const id of [...store.keys(),...activeLoads.keys()])release(id);
   if(stamp||counts.source!=null)clear();stamp='';fullPacks.clear();
   status(!Object.values(enabled).some(Boolean)?'分區補充圖層已關閉。':'請選擇行政區或拉近至'+city+'街區。');return
  }
  const ids=entries.map(r=>r[0]);
  for(const id of [...store.keys(),...activeLoads.keys()])if(!ids.includes(id))release(id);
  for(const id of ids)if(!store.has(id)&&!activeLoads.has(id)&&(errors.get(id)||0)<Date.now()&&activeLoads.size<3)load(id);
  const loaded=ids.filter(k=>store.has(k)),nErr=ids.filter(k=>errors.has(k)).length;
  if(!loaded.length){if(stamp||counts.source!=null)clear();stamp='';status(nErr?'圖資暫時無法載入，稍後將重試。':'載入附近圖資…');return}
  if(activeLoads.size&&loaded.length<ids.length){status('載入附近圖資 '+loaded.length+'/'+ids.length+'…');return}
  const src=sources(t,radius),dem=terrain?.stats?.().surfaceRevision??0;
  const key=[Math.round(t.x/120),Math.round(t.z/120),close,radius,shell.visible,loaded.join(),src.ids.join(),dem,override?.revision()||0,grade(t.x,t.z)?.key,!!m.region?.dem].join('|');
  if(stamp!==key){
   build(t,radius,src,loaded.map(k=>store.get(k)),close);
   stamp=key
  }
  const a=counts;
  status((loaded.length<ids.length?'分區 '+loaded.length+'/'+ids.length+'　':'')+
   (shell.visible?'補建 '+a.missing+'・比對重合 '+a.matched+'・立面細節 '+a.relief+'　':'')+
   (road.visible?'道路補線 '+a.road+'　':'')+(parking.visible?'停車範圍 '+a.parking+'　':'')+
   (fixtures.visible?'設施 '+a.facilities:'')+(a.waiting?'｜等候地形':'')+(nErr?'｜部分圖資載入失敗，將重試':''))
 }
 function safeUpdate(){
  try{update()}catch(e){failed=true;root.visible=false;status(city+'補充圖層未載入，請重新整理。');console.warn('A21 '+city,e)}
 }
 return {root,focus,update:safeUpdate,stats:()=>({visible:root.visible,active:[...store.keys()],officialPoints:publicRows.length,fetching:activeLoads.size,errors:[...errors.keys()],enabled:{...enabled},failed,...counts})}
}
return {install};
};
})();

