/*
 * TSMC Taiwan public-campus context layer. Only exterior polygons from publicly attributed datasets.
 * No Google tiles are embedded as editable geometry. The optional Google comparison is a licensed live display.
 */
(()=>{
'use strict';
const data=globalThis.A21TsmcData;
if(!data?.sites?.length)return;
const DEFAULT=Object.freeze({lon:120.89,lat:23.95});
const isCoord=v=>Array.isArray(v)&&v.length>=2&&v.slice(0,2).every(Number.isFinite);
function ring(p){
 if(!Array.isArray(p)||p.length<3||!p.every(isCoord))return null;
 return p;
}
function inside(x,y,p){
 let c=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c
 }
 return c;
}
function limits(p){
 let west=Infinity,south=Infinity,east=-Infinity,north=-Infinity;
 for(const [x,y] of p){west=Math.min(west,x);south=Math.min(south,y);east=Math.max(east,x);north=Math.max(north,y)}
 return [west,south,east,north];
}
const inBounds=(x,y,b)=>!!b&&b[0]<=x&&x<=b[2]&&b[1]<=y&&y<=b[3];
const taggedRing=p=>({p,b:limits(p)});
const sites=data.sites.filter(s=>s.id&&s.name&&Number.isFinite(s.lon)&&Number.isFinite(s.lat)).map(s=>{
 const boundary=ring(s.boundary),fp=(Array.isArray(s.footprints)?s.footprints:[]).map((p,i)=>ring(p)?{...taggedRing(p),height:s.heights?.[i],levels:s.levels?.[i],construction:!!s.construction?.[i]}:null).filter(Boolean);
 return {...s,outline:boundary&&taggedRing(boundary),verified:fp}
});
const get=id=>sites.find(s=>s.id===id);
function sources(s){
 const url=s.source||data.sources?.official;
 return typeof url==='string'&&url.startsWith('https://')?url:'https://www.tsmc.com/chinese/aboutTSMC/TSMC_Fabs';
}
function polyHit(x,y,item){return inBounds(x,y,item.b)&&inside(x,y,item.p)}
function owner(row,worldToGeo){
 if(!row||!Number.isFinite(row.x)||!Number.isFinite(row.z))return null;
 const [x,y]=worldToGeo(row.x,row.z),pts=row.pts||[];
 const matches=sites.filter(s=>{
  if(Math.abs(s.lon-x)>.065||Math.abs(s.lat-y)>.065)return false;
  if(s.verified.some(p=>polyHit(x,y,p)))return true;
  if(!s.verified.length||!s.outline||!polyHit(x,y,s.outline))return false;
  if(pts.length<3)return false;
  const n=Math.ceil(pts.length/12),probe=pts.filter((_,i)=>i%n===0).map(([X,Z])=>worldToGeo(X,Z));
  return probe.filter(([X,Y])=>polyHit(X,Y,s.outline)).length>=Math.ceil(probe.length*.64)
 });
 if(matches.length===1)return matches[0];
 if(matches.length>1){
  const v=matches.filter(s=>s.verified.some(p=>polyHit(x,y,p)));
  return v.length===1?v[0]:null; // no arbitrary assignment between overlapping campus map polygons
 }
 return null
}
function lightGeometry(api, v, grade){
 const pts=v.p.map(v=>api.geoToWorld(...v));if(pts.length>3&&Math.hypot(...pts[0].map((v,i)=>v-pts.at(-1)[i]))<.01)pts.pop();
 const z=pts.map(a=>grade(...a));if(pts.length<3||z.some(y=>!Number.isFinite(y)))return null;
 let x=0,y=0; for(const a of pts){x+=a[0]/pts.length;y+=a[1]/pts.length}
 let area=0;for(let i=0,j=pts.length-1;i<pts.length;j=i++)area+=(pts[j][0]-x)*(pts[i][1]-y)-(pts[i][0]-x)*(pts[j][1]-y);
 // A display-only height for specific public exterior outlines absent from the live vector tiles.
 const h=Number.isFinite(v.height)&&v.height>0?v.height:Number.isFinite(v.levels)&&v.levels>0?v.levels*4.1:Math.min(22,Math.max(6,4+Math.sqrt(Math.abs(area)*.5)*.085));
 return {x,z:y,pts,area:Math.abs(area)/2,h,baseH:0,colour:0x9bbac3,nativeEstimate:!v.height,construction:!!v.construction};
}
function install(api,{go,goNation,grade}){
 const m=api.manager,root=new api.Group();
 root.name='台積電全台公開廠區｜地上建築輪廓';m.scene.add(root);
 const el=k=>document.getElementById('tsmc-'+k);
 const panel=el('panel'), select=el('site'), filter=el('city'), status=el('status'), note=el('note'), link=el('source');
 const nation=document.getElementById('native-national-panel');
 let active=false,show=true,selected='',lastTick=0,revision=0,time=0,infoKey='';
 const markers=new api.Group();markers.name='台積電公開廠區點位（非建物輪廓）';m.scene.add(markers);markers.visible=false;
 const icon=new api.BufferGeometry();
 icon.setAttribute('position',new api.Float32BufferAttribute([0,1,0,1,0,0,0,-1,0,-1,0,0,0,0,1,0,0,-1],3));
 icon.setIndex([0,4,1,0,1,5,0,5,3,0,3,4,2,1,4,2,5,1,2,3,5,2,4,3]);icon.computeBoundingSphere();
 const pointMat=new api.MeshBasicMaterial({color:0x42e6e0,depthTest:false});
 const futureMat=new api.MeshBasicMaterial({color:0xffa74f,depthTest:false});
 const pointMeshes=sites.map(s=>{
  const o=new api.Mesh(icon,/(施工|建置|擴建|待確認)/.test(s.state||'')?futureMat:pointMat),[x,z]=api.geoToWorld(s.lon,s.lat);
  o.name=s.name;o.renderOrder=10;markers.add(o);return {o,x,z};
 });
 const neutral=new api.MeshStandardMaterial({color:0xabc6cd,roughness:.81,metalness:.10});
 const underConstruction=new api.MeshStandardMaterial({color:0xc59b67,roughness:.87});
 const boundaryMat=new api.LineBasicMaterial({color:0x4fd8cc,transparent:true,opacity:.88,depthWrite:false});
 const estimate=new api.MeshStandardMaterial({color:0x8daebc,roughness:.84,metalness:.1});
 let counts=new Map(),suppBySite=new Map(),suppSignature='';
 function change(){revision++;sync()}
 function noFlat(x,z){const d=grade(x,z);return d&&!d.key?.endsWith(':flat')?d.y:undefined}
 function sync(){
  el('on')?.setAttribute('aria-pressed',String(active));el('buildings')?.setAttribute('aria-pressed',String(show));
  if(select)select.value=selected;
  const s=get(selected);
  if(note){
   const construction=s?.verified.filter(p=>p.construction).length;
   const meta=[s?.state,s?.kind,s?.address,s?.accuracy,s?.notes,construction?'開放圖資標註施工 '+construction+' 筆（非即時狀態）':''].filter(Boolean).join('｜');
   note.textContent=s?meta:'依官方公開清冊定位；選擇廠區可查來源及建物覆蓋。';
  }
  if(link){link.hidden=!s;if(s)link.href=sources(s)}
 }
 function setOptions(){
  if(!select)return;const rv=filter?.value;
  select.replaceChildren(new Option('選擇廠區或先進封裝廠',''));
  for(const s of sites){if(rv&&rv!==s.city)continue;select.append(new Option(s.city+'｜'+s.name,s.id))}
  if(get(selected)&&(!rv||get(selected).city===rv))select.value=selected;
 }
 function focus(id){
  const s=get(id);if(!s){if(id==='all'){overview();return}return}
  selected=s.id;active=true;show=true;
  if(nation)nation.open=true;if(panel)panel.open=true;
  if(filter?.value&&filter.value!==s.city){filter.value='';setOptions()}
  const b=s.outline?.b, range=b?Math.max(165,Math.min(980,Math.max((b[2]-b[0])*102000,(b[3]-b[1])*111000)*.9)):320;
  go({lon:s.lon,lat:s.lat,height:range});change()
 }
 function overview(){
  selected='';active=true;if(nation)nation.open=true;if(panel)panel.open=true;goNation();change()
 }
 if(filter){
  for(const c of new Set(sites.map(s=>s.city)))if(c)filter.append(new Option(c,c));
  filter.onchange=()=>setOptions();
 }
 setOptions();
 if(select)select.onchange=()=>{if(select.value)focus(select.value)};
 if(el('on'))el('on').onclick=()=>{active=!active;change()};
 if(el('buildings'))el('buildings').onclick=()=>{show=!show;change()};
 if(el('overview'))el('overview').onclick=overview;
 if(el('google'))el('google').onclick=()=>{
  if(!get(selected)){document.getElementById('native-google3d')?.click();return}
  const s=get(selected), q=new URLSearchParams({detail3d:'1',tsmc:s.id,x:String(s.lon),y:String(s.lat),google3d:'1',v:'tsmc1'});
  window.open(location.pathname+'?'+q,'_blank','noopener,noreferrer');
 };
 sync();
 function hasPossibleSite(x,z,max=.026){
  const [a,b]=api.worldToGeo(x,z);
  return sites.some(s=>Math.abs(a-s.lon)<max&&Math.abs(b-s.lat)<max)
 }
 function near(x,z,max=.032){return active&&show&&hasPossibleSite(x,z,max)}
 function category(row){
  if(!active||!show||row.baseH>1.2||!Number.isFinite(row.h)||row.h<1.05)return null;
  return owner(row,api.worldToGeo)
 }
 function supplement(site,raw){
  if(!site?.verified.length)return [];
  return site.verified.filter(v=>!raw.some(r=>{
   const [x,y]=api.worldToGeo(r.x,r.z);
   if(polyHit(x,y,v))return true;
   const [w,s,e,n]=v.b;
   return r.pts&&r.pts.length>=3&&inside(...api.geoToWorld((w+e)*.5,(s+n)*.5),r.pts)
  })).map(v=>lightGeometry(api,v,noFlat)).filter(Boolean)
 }
 function isConstruction(row,s){
  const [x,y]=api.worldToGeo(row.x,row.z);
  return s.verified.some(p=>p.construction&&polyHit(x,y,p));
 }
 function update(rows){
  const now=performance.now();if(now<lastTick)return;lastTick=now+650;
  const p=m.controls.target,dist=m.camera.position.distanceTo(p);markers.visible=active&&dist>=1900;
  if(markers.visible){
   const size=Math.min(4000,Math.max(23,dist*.0082));
   for(const {o,x,z} of pointMeshes){o.position.set(x,Math.max(0,noFlat(x,z)??0)+2*size,z);o.scale.setScalar(size)}
  }
  root.visible=active&&show&&dist<9000&&!m.studio?.rail?.isolated;
  const s=get(selected);const loaded=rows||[];
  counts=new Map();
  for(const r of root.visible?loaded:[])counts.set(r.tsmcSite?.id,(counts.get(r.tsmcSite?.id)||0)+1);
  const picked=root.visible&&dist<3000&&s&&near(p.x,p.z,.017)?s:null;
  const key=picked?[picked.id,loaded.filter(r=>r.tsmcSite?.id===picked.id).length,m.nationalTerrain?.stats()?.cached,m.nationalTerrain?.stats()?.dem,m.nationalTerrain?.stats()?.active,revision].join('/'):'';
  if(key!==suppSignature){
   suppSignature=key;for(const g of [...root.children]){g.geometry?.dispose();g.removeFromParent()}
   suppBySite.clear();
   if(picked){
    const fresh=supplement(picked,loaded.filter(r=>r.tsmcSite?.id===picked.id));
    for(const construction of [false,true]){
     const rr=fresh.filter(r=>r.construction===construction);if(!rr.length)continue;
     const g=new api.Mesh(api.buildGeometry(rr,(x,z)=>noFlat(x,z)??0),construction?underConstruction:estimate);
     g.name=construction?'OSM 標註建置中｜公開外框量體示意':'公開外框｜依資料高度或外觀推估';g.receiveShadow=true;root.add(g);
    }
    if(fresh.length)suppBySite.set(picked.id,fresh.length);
    if(picked.outline){
     const loop=[...picked.outline.p,picked.outline.p[0]].map(v=>api.geoToWorld(...v));
     const xyz=loop.flatMap(([x,z])=>[x,(noFlat(x,z)??NaN)+.22,z]);
     if(xyz.every(Number.isFinite)){
      const g=new api.BufferGeometry();g.setAttribute('position',new api.Float32BufferAttribute(xyz,3));
      const edge=new api.Line(g,boundaryMat);edge.name='公開廠區參考邊界';edge.renderOrder=11;root.add(edge)
     }
    }
   }
  }
  const n=s?(counts.get(s.id)||0)+(suppBySite.get(s.id)||0):0;
  const k=[active,show,selected,n].join('/');
  if(status&&k!==infoKey){infoKey=k;status.textContent=(!active?'廠區圖層已關閉；':!show?'廠區量體已關閉；':'')+sites.length+' 筆公開據點'+(s?(n?'｜目前顯示 '+n+' 筆公開建物輪廓':(s.verified.length?'｜拉近或等待公開輪廓與地形載入':s.outline?'｜公開園區範圍；尚無可核對的建物外框':'｜已定位；沒有可歸屬的廠區或建物外框')):'｜選擇一處查看 3D 與資料精度')}
 }
 return {root,sites,focus,overview,near,hasPossibleSite,category,isConstruction,update,revision:()=>revision,neutral,underConstruction,inspect:()=>({selected,active,show,sites:sites.length,markers:markers.visible?pointMeshes.length:0,footprints:[...counts.values()].reduce((a,b)=>a+b,0),supplement:[...suppBySite.values()].reduce((a,b)=>a+b,0)})}
}
globalThis.A21Tsmc={install,owner,sites};
})();
