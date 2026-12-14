/* Native Three.js addition for three public-facing Keelung residential neighborhoods. */
(()=>{
'use strict';
const catalog=globalThis.A21KeelungCommunitiesData, around=globalThis.A21KeelungNeighborhood;
if(!catalog?.sites?.length||!around)return;
const source='https://www.klcg.gov.tw/wSite/public/Attachment/01904/f1773978301753.pdf#page=2';
const inPoly=(x,z,p)=>{
 let on=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)on=!on;
 }
 return on
};
function area(p){
 let t=0;const [x,y]=p[0];for(let i=0,j=p.length-1;i<p.length;j=i++)t+=(p[j][0]-x)*(p[i][1]-y)-(p[i][0]-x)*(p[j][1]-y);
 return Math.abs(t*.5)
}
const mean=r=>r.reduce(([x,y],[a,b])=>[x+a/r.length,y+b/r.length],[0,0]);
const tileXY=(lon,lat)=>[Math.floor(16384*(lon+180)/360),Math.floor(8192*(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI))];
function install(api,{go,grade,streets}){
 const m=api.manager,root=new api.Group(),fac=new api.Group();root.name='基隆三社區｜Three.js 社區與街區';fac.name='基隆三社區｜可定位公共設施';root.add(fac);m.scene.add(root);
 root.visible=false;
 const el=id=>document.getElementById('klc-'+id),panel=el('panel'),select=el('site'),facility=el('facility'),status=el('status'),detail=el('detail'),ref=el('source'),nation=document.getElementById('native-national-panel');
 const local=catalog.sites.map(s=>({...s,xy:api.geoToWorld(s.lon,s.lat)})), nearby=(x,z,max=400)=>local.some(s=>Math.hypot(x-s.xy[0],z-s.xy[1])<=max);
 const publicItems=around.publicFeatures.map(([id,kind,name,poly])=>({id:String(id),kind,name,geo:mean(poly),poly})).map(a=>({...a,xy:api.geoToWorld(...a.geo)}));
 const tiles=new Map();
 for(const [id,poly,exact,levels,type] of around.footprints){
  const geo=mean(poly),[tx,ty]=tileXY(...geo),[x,z]=api.geoToWorld(...geo);
  if(!nearby(x,z,425))continue;
  const pts=poly.map(p=>api.geoToWorld(...p)),a=area(pts);
  if(a<12)continue;
  const guessed=exact??(levels?3.16*levels:Math.min(18,Math.max(3.25,2.6+Math.sqrt(a)*.32)));
  if(!Number.isFinite(guessed))continue;
  const item={x,z,pts,area:a,h:Math.max(2,guessed),baseH:0,colour:0xccc0ac,id,klcSnapshot:true,klcTrackedHeight:exact||levels||null,klcHeightKind:exact?'OSM 高度':levels?'OSM 樓層推估':'輪廓分類推估',klcType:type};
  const k=tx+'/'+ty;if(!tiles.has(k))tiles.set(k,[]);tiles.get(k).push(item)
 }
 let child=null,last=0,on=true,structures=true,spots=true,stage=0,displayMask=false;
 let selected=local[0].id,chosen='';
 const roadState=()=>streets()?.stats?.()||{};
 function sync(){
  const s=local.find(q=>q.id===selected)||local[0];
  if(select)select.value=s.id;
  if(detail)detail.textContent=chosen?publicItems.find(f=>f.id===chosen)?.name||s.name:(s.notes||s.address||s.name)+'｜周邊以 400 m 取樣。';
  if(ref){const u=s.source||s.official||source;ref.href=typeof u==='string'&&u.startsWith('https://')?u:source}
  for(const [k,v] of [['on',on],['buildings',structures],['facilities',spots],['roads',roadState().roadsOn]])el(k)?.setAttribute('aria-pressed',String(!!v))
 }
 function fillRows(rows,tx,ty){
  const add=tiles.get(tx+'/'+ty)||[], extra=[];
  for(const c of add){
   const p=c.pts;
   const exists=rows.some(r=>{
    if(Math.hypot(c.x-r.x,c.z-r.z)>Math.max(35,Math.sqrt(c.area+r.area))||r.pts?.length<3)return false;
    return (inPoly(c.x,c.z,r.pts)||inPoly(r.x,r.z,p))&&Math.max(c.area,r.area)/Math.max(1,Math.min(c.area,r.area))<10;
   });
   if(!exists)extra.push(c)
  }
  return extra.length?rows.concat(extra):rows
 }
 const btns={roads:'detail3d-roads',facilities:'detail3d-facilities'};
 function enable(k,v){
  const b=document.getElementById(btns[k]);if(b&&((b.getAttribute('aria-pressed')==='true')!==v))b.click();
 }
 function focus(id=selected){
  const s=local.find(s=>s.id===id)||local[0];
  selected=s.id;chosen='';on=true;structures=true;spots=true;
  if(nation)nation.open=true;if(panel)panel.open=true;
  if(facility)facility.value='';
  enable('roads',true);enable('facilities',true);
  go({lon:s.lon,lat:s.lat,height:295,approach:[-.55,.64]});stage++;sync();
 }
 function focusFacility(f){
  if(!f)return;
  on=true;spots=true;chosen=f.id;enable('facilities',true);sync();
  go({lon:f.geo[0],lat:f.geo[1],height:f.kind==='school'?145:86,approach:[-.38,.58]});
 }
 if(select){for(const s of local)select.append(new Option(s.name,s.id));select.onchange=()=>focus(select.value)}
 if(facility){
  const kinds=Object.freeze({school:'學校',pitch:'球場',bus_stop:'站牌',platform:'站牌',supermarket:'商場',community_centre:'活動中心'});
  for(const f of publicItems)facility.append(new Option((kinds[f.kind]||'公共設施')+'｜'+f.name,f.id));
  facility.onchange=()=>focusFacility(publicItems.find(f=>f.id===facility.value));
 }
 if(el('quick'))el('quick').onclick=()=>focus();
 if(el('on'))el('on').onclick=()=>{on=!on;stage++;sync();update(true)};
 if(el('buildings'))el('buildings').onclick=()=>{structures=!structures;stage++;sync();update(true)};
 if(el('facilities'))el('facilities').onclick=()=>{spots=!spots;enable('facilities',spots);sync();update(true)};
 if(el('roads'))el('roads').onclick=()=>{enable('roads',!roadState().roadsOn);sync()};
 if(el('google'))el('google').onclick=()=>{
  const s=local.find(v=>v.id===selected)||local[0], f=publicItems.find(v=>v.id===chosen), [x,y]=f?.geo??[s.lon,s.lat];
  const q=new URLSearchParams({detail3d:'1',community:s.id,x:String(x),y:String(y),google3d:'1',v:'klc1'});
  window.open(location.pathname+'?'+q,'_blank','noopener,noreferrer')
 };
 const usable=(x,z)=>{const g=grade(x,z);return g&&!g.key?.endsWith(':flat')&&Number.isFinite(g.y)?g.y:undefined};
 const markers=[];
 const rv=(x,y,z)=>[x,y,z], col=new api.MeshStandardMaterial({color:0x58bdc8,side:2,roughness:.7,metalness:.09});
 const stone=new api.MeshStandardMaterial({color:0x706f68,side:2,roughness:.87});
 function column(a,b,c){
  const G=new api.BufferGeometry(),x=a/2,z=c/2;
  G.setAttribute('position',new api.Float32BufferAttribute([ -x,0,-z,x,0,-z,x,0,z,-x,0,z,-x,b,-z,x,b,-z,x,b,z,-x,b,z],3));
  G.setIndex([4,7,6,4,6,5,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]);G.computeVertexNormals();G.computeBoundingSphere();
  return G
 }
 function addPins(){
  const pole=column(.14,2.5,.14),plate=column(.76,.64,.13), block=column(.38,.23,.38);
  for(const f of publicItems){
   const g=new api.Group();g.name=f.name+'｜公開設施定位';
   const P=new api.Mesh(pole,stone),S=new api.Mesh(plate,col),B=new api.Mesh(block,stone);
   S.position.y=2.18;g.add(P,S,B);fac.add(g);markers.push({g,f})
  }
 }
 function update(force=false,records=[]){
  const now=performance.now();if(!force&&now<last)return;last=now+420;
  const p=m.controls.target,range=m.camera.position.distanceTo(p),near=nearby(p.x,p.z,830)&&range<1800&&!m.studio?.rail?.isolated;
  root.visible=on&&near;
  const s=local.find(q=>q.id===selected)||local[0];
  const grounded=Number.isFinite(usable(...s.xy));
  if(root.visible&&!child){child=catalog.create(api,{grade});root.add(child.root);addPins()}
  if(child){
   child.root.visible=on&&near&&structures&&grounded;
   if(child.root.visible)child.update()
  }
  fac.visible=on&&near&&spots&&grounded;
  const surrounding=roadState(),dedup=surrounding.visible&&surrounding.facilitiesOn&&surrounding.loaded>0;
  if(fac.visible)for(const {g,f} of markers){
   const y=usable(...f.xy);
   // Existing street 3D already renders transit markers; keep only the named selected pin as locator.
   const bus=f.kind==='platform'||f.kind==='bus_stop';
   g.visible=Number.isFinite(y)&&nearby(...f.xy,415)&&(!dedup||!bus||f.id===chosen);
   if(g.visible)g.position.set(f.xy[0],y+.03,f.xy[1])
  }
  const masked=!!child?.root.visible;if(masked!==displayMask){displayMask=masked;stage++}
  if(status){
   const total=records.filter(r=>nearby(r.x,r.z)).length;
   const line=!on?'三社區圖層已關閉':!near?'選擇社區以打開附近建築及道路':!grounded?'等待原地圖地形；先不把模型浮在空中':(child?.entries?.length||0)+' 個社區建物量體｜'+around.footprints.length+' 筆周邊公開外框｜'+around.publicFeatures.length+' 筆設施定位'+(total?'｜當前貼地建物 '+total+' 筆':'');
   if(status.textContent!==line)status.textContent=line
  }
  if(el('roads'))el('roads').setAttribute('aria-pressed',String(!!surrounding.roadsOn));
 }
 sync();
 return {root,focus,update,nearby,fillRows,affected:(tx,ty)=>tiles.has(tx+'/'+ty),revision:()=>stage,maskRow(row){return displayMask&&!!catalog.contains(...api.worldToGeo(row.x,row.z))},inspect:()=>({active:root.visible,selected,models:child?.entries?.length||0,nearbyFootprints:around.footprints.length,facilities:publicItems.length,roads:roadState().roadsOn,drawFacilities:fac.visible})};
}
globalThis.A21KeelungCommunities={install};
})();
