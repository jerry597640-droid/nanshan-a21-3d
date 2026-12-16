/* Taipei station–Zhongshan corridor. Original A21 scene; publicly sourced geometry. */
(()=>{
'use strict';
const clean=p=>{const a=(p||[]).filter(q=>q?.length>=2&&q.slice(0,2).every(Number.isFinite));return a.length>2&&a[0].join()===a.at(-1).join()?a.slice(0,-1):a};
const box=p=>[Math.min(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[0])),Math.max(...p.map(v=>v[1]))];
const overlap=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const center=p=>p.reduce(([x,z],[a,b])=>[x+a/p.length,z+b/p.length],[0,0]);
const area=p=>p.reduce((s,[a,b],i)=>{const [x,z]=p[(i+1)%p.length];return s+(a-p[0][0])*(z-p[0][1])-(x-p[0][0])*(b-p[0][1])},0)*.5;
function has(p,x,z){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
const [a,b]=p[i],[u,v]=p[j];if((z<b)!==(z<v)&&x<(u-a)*(z-b)/(v-b)+a)c=!c;
}return c}
function coverage(p,q){const b=box(p);let a=0,t=0;for(let i=0;i<11;i++)for(let j=0;j<11;j++){
const x=b[0]+(b[2]-b[0])*(i+.5)/11,z=b[1]+(b[3]-b[1])*(j+.5)/11;
if(has(p,x,z)){t++;if(has(q,x,z))a++}
}return t?a/t:0}
const fixed={station:[0xc7b9ad,0x925044,0x29393d,0x6d6059,0xe1d4c6],bus:[0xabb0b0,0x79878e,0x32464e,0x757e82,0xced1ce],office:[0xc4bab0,0xa49e95,0x405861,0x777b78,0xd3c9bc],historic:[0xc4b19a,0x975b47,0x464f4c,0x665b55,0xe2cead],shop:[0xc8bfad,0xb39f85,0x4f5552,0x77736b,0xdcd0bc],canopy:[0xc8c9c4,0x949f9f,0x54717d,0x747d80,0xd8dad4]};
function install(api,{go,grade,terrainEpoch=()=>0,streets,regionID='tpc',owns=()=>true}){
 const isNccu=regionID==='nccu',isPres=regionID==='pres',isStation=regionID==='tpc',isXinyi=regionID==='xinyi',isDaan=regionID==='daan',isNorth=regionID==='north',isTaocity=regionID==='taocity',isWanhua=regionID==='wanhua',isMiramar=regionID==='miramar',isMinsheng=regionID==='minsheng',isSci=regionID==='sci',isTcSeven=regionID==='tc7',outRegion=isSci||isTcSeven,isZsPhoto=regionID==='zsphoto',isDome=regionID==='dome',el=k=>document.getElementById(regionID+'-'+k);
 const D=({pres:globalThis.A21Ximen?.adapt(globalThis.A21PresData)||globalThis.A21PresData,tpc:globalThis.A21Yixian?.adapt(globalThis.A21TpCoreData)||globalThis.A21TpCoreData,nccu:globalThis.A21NccuData,xinyi:isXinyi?(globalThis.A21XyPrecinct?.adapt(globalThis.A21XinyiData)||globalThis.A21XinyiData):null,daan:globalThis.A21Huashan?.adapt(globalThis.A21DaanData)||globalThis.A21DaanData,dome:globalThis.A21DomeData,north:globalThis.A21NorthPhotoData,taocity:globalThis.A21TaocityPhotoData,wanhua:globalThis.A21MengjiaClassic?.adapt(globalThis.A21WanhuaPhotoData)||globalThis.A21WanhuaPhotoData,zsphoto:globalThis.A21ZsPhotoData,sci:globalThis.A21SciPhotoData,tc7:globalThis.A21TcSevenPhotoData,miramar:globalThis.A21MiramarPhotoData,minsheng:globalThis.A21Minsheng51Data})[regionID];if(!D||!el('panel'))return null;
 const yixian=isStation?globalThis.A21Yixian:null;
 const SHOT=isStation?globalThis.A21TpShot:null, apron=isStation?globalThis.A21TpStationApron:null;
 const twins=isStation?globalThis.A21TaipeiTwins:null,banks=isZsPhoto?globalThis.A21MinquanBanks:null,a21Hero=isXinyi?globalThis.A21GreenRing:null, campus=isDome?globalThis.A21DomeCampus:null;
 const m=api.manager,{Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api, pr=p=>api.geoToWorld(...p), root=new Group(), fac=new Group(), context=new Group(), buildings=new Group(), roads=new Group();
 root.name=D.rootName||(isPres?'總統府｜凱達格蘭大道':'臺北車站｜中山北路 × 市民大道');context.name='臺北沿線｜周邊公開外框';buildings.name='臺北沿線｜詳模';fac.name='臺北沿線｜停車與交通設施';roads.name='臺北沿線｜道路設施與立體分層';const scenery=new Group();scenery.name='逸仙公園與市民大道｜景觀與鋪面';root.add(buildings,context,roads,fac,scenery);m.scene.add(root);root.visible=false;
 const miramarDrive=isMiramar?globalThis.A21Miramar?.installDrive(api,{root,buildings}):null;
 const twinBuilding=new Group(),twinStreet=new Group(),twinLots=new Group();
 twinBuilding.name='台北雙星｜完工設計示意';twinStreet.name='雙星周邊｜既有街道定位';twinLots.name='雙星｜公開基地輪廓';
 if(twins)root.add(twinBuilding,twinStreet,twinLots);
 let twinKey='',twinCount=0,twinRoadCount=0,twinLotCount=0;
 const height=(x,z)=>!outRegion&&(!isNccu||api.insideLegacy(x,z))&&m.region?.dem&&m.region?.ready&&m.region.surface?.visible&&m.region.root?.visible?m.region.ground(x,z):(()=>{const v=grade(x,z);return v&&Number.isFinite(v.y)&&!v.key?.endsWith(':flat')?v.y:undefined})();
 const sign=(x,z)=>{const h=height(x,z);return Number.isFinite(h)?h.toFixed(2):'-'};
 const yuan=isNorth?globalThis.A21Yuanshan:null,yuanViews=yuan?.views||[];
 const local=pr(D.site.point), src=[...(D.sources||[]),...(yuan?.sources||[])].filter(a=>a.url?.startsWith('https://'));
 const proj=r=>{const p=clean(r.ring).map(pr);return p.length>=3&&Math.abs(area(p))>3?{...r,p,holes:(r.holes||[]).map(clean).filter(x=>x.length>=3).map(r=>r.map(pr)),b:box(p),c:center(p),a:Math.abs(area(p))}:null};
 const rows=[...(D.buildings||[]).map(b=>campus?.decorate(b)||banks?.decorate(b)||b),...(SHOT?.buildings||[]),...(yuan?.rows||[]),...(globalThis.A21TpWestLandmarks?.extraRows(regionID)||[])].map(proj).filter(Boolean), ctx=(D.context||[]).map(proj).filter(Boolean), fs=D.facilities||[], routes=D.roads||[];
 const markers=fs.filter(f=>f.kind==='bus'||(['parking','garage'].includes(f.kind)&&(f.surface===true||f.entrance===true))).flatMap(f=>[f.point,...(f.accessPts||[])].filter(v=>v?.length===2).map(v=>({p:pr(v),bus:f.kind==='bus'})));
 const masks=new Map(), courtMasks=new Map(), mat=new Map(), authoredMasks=new Map();
 const allowAuthored=/^Landmark_(taipei_101(?:_Ornament)?|nanshan_plaza_a20(?:_Canopy|_Detail)?|twtc_hall_1(?:_RoofTruss)?|att_4_fun|grand_hyatt|skm_a[589]|skm_a11|taipei_city_hall|sky_taipei_a7(?:_Detail|_Ornament)?|vieshow_a16_a17)$/;
 function releaseAuthored(){
  for(const [obj,mask] of authoredMasks)obj.layers.mask=mask;
  authoredMasks.clear();
 }
 function syncAuthored(){
  if(!isXinyi)return;
  if(!siteOK||!buildOn){if(authoredMasks.size)releaseAuthored();return}
  const liveIDs=new Set(shownIDs), wants=new Set();
  const requested=new Map();
  for(const b of rows)for(const name of b.legacyNames||[])if(allowAuthored.test(name))requested.set(name,(requested.get(name)??true)&&liveIDs.has(b.id));
  for(const [name,ready] of requested)if(ready)wants.add(name);
  for(const [obj,mask] of authoredMasks)if(!wants.has(obj.name)){obj.layers.mask=mask;authoredMasks.delete(obj)}
  for(const name of wants){
   const obj=m.scene.getObjectByName(name);
   if(obj?.layers&&!authoredMasks.has(obj)){authoredMasks.set(obj,obj.layers.mask);obj.layers.mask=0}
  }
 }
 let courtPoll=0;
 const hero=rows.find(r=>r.variant==='pres-main');let last=0,lastG='',csig='',focusID='site',buildOn=true,facOn=true,roadsOn=true,lookOn=true,lookStats={paths:0,areas:0,points:0},profilesDrawn=0,roofPartsDrawn=0,inside=false,siteOK=false,total=0,extra=0,retained=0,pending=0,basePending=0,facCount=0,roadCount=0,fit=0,seen=false,shownIDs=[];
 const C=(color,i=0)=>{const key=color+'-'+i;if(!mat.has(key))mat.set(key,new MeshStandardMaterial({color,side:2,emissive:i===93?color:0,emissiveIntensity:.68,roughness:i===91?.19:i===2?.48:.87,metalness:i===2?.19:i===91?.04:.02,transparent:i===91,opacity:i===91?.42:1,depthWrite:i!==91,polygonOffset:true,polygonOffsetFactor:i===2?-1:0}));return mat.get(key)};
 function clear(g){for(const v of [...g.children]){v.removeFromParent();v.traverse(o=>o.geometry?.dispose())}}
 function batch(g){
  const bag=new Map();
  const tri=(col,a,b,c,i=0)=>{if(![...a,...b,...c].every(Number.isFinite))return;const k=col+'-'+i;if(!bag.has(k))bag.set(k,[col,i,[]]);bag.get(k)[2].push(...a,...b,...c)};
  const quad=(col,a,b,c,d,i=0)=>{tri(col,a,b,c,i);tri(col,a,c,d,i)};
  const polygon=(col,r,holes,y,i=0)=>{const p=[r,...holes].flat();for(const [a,b,c] of api.triangulate(r,holes))tri(col,...[a,b,c].map(k=>{const u=p[k];return [u[0],y(u),u[1]]}),i)};
  const solid=(col,p,top,bottom)=>{polygon(col,p,[],top);for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];quad(col,[a[0],bottom(a),a[1]],[b[0],bottom(b),b[1]],[b[0],top(b),b[1]],[a[0],top(a),a[1]])}};
  function finish(){for(const [col,i,pos] of bag.values()){if(!pos.length)continue;const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.computeVertexNormals();geo.computeBoundingSphere();const mesh=new Mesh(geo,C(col,i));mesh.receiveShadow=i!==91;if(i===91)mesh.renderOrder=12;g.add(mesh)}}
  return {tri,quad,polygon,solid,finish}
 }
 function rect(c,w,l,a=0){const dx=Math.cos(a),dz=Math.sin(a);return [[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]].map(([x,z])=>[c[0]+dx*x-dz*z,c[1]+dz*x+dx*z])}
 const roofStyles=new Set(['station','historic']);
 function make(b,g,mode){
  const landmark=isNorth&&['yu-grand','yu-art'].includes(b.variant);
  const fallback=(x,z)=>yuan?.seed(b,api.worldToGeo(x,z));
  const genuine=(x,z)=>{
   const f=fallback(x,z),native=height(x,z),dem=m.nationalTerrain?.heightAt?.(x,z);
   if(!Number.isFinite(f))return Number.isFinite(dem)?dem:native;
   // Legacy terrain contains rare tile-edge spikes. Keep nearby credible original
   // grade; otherwise use source DEM. Never snap a public footprint to 0.
   if(Number.isFinite(native)&&Math.abs(native-f)<=12)return native;
   if(Number.isFinite(dem)&&Math.abs(dem-f)<=8)return dem;
   return f;
  };
  const baseHeight=landmark?genuine:height;
  const ground=b.p.map(p=>baseHeight(...p)),hg=baseHeight(...b.c);if(!ground.every(Number.isFinite)||!Number.isFinite(hg))return false;
  const type=b.style||'office', P=lookOn?SHOT?.profile(b):null;
  const palette=[...(b.colors||fixed[type]||fixed.office)];
  if(P&&Number.isFinite(P.albedo))palette[0]=P.albedo;
  if(P&&Number.isFinite(P.edge))palette[4]=P.edge;
  const [wall,roof,glass,base,trim]=palette;
  const lvl=Math.max(1,Math.min(50,Number(P?.baseLevels??b.levels)||Math.round((Number(P?.baseHeight??b.height)||10)/3.35))), h=Math.min(170,Math.max(2.9,Number(P?.baseHeight??b.height)||lvl*3.25)), top=Math.max(hg,...ground)+h;
  const q=g, topY=()=>top, y0=()=>hg;
  // Distant fill uses source silhouettes and classified colors; window grids
  // are reserved for surrounding focus rows rather than every filled tile.
  if(mode==='context'&&(isNccu||isWanhua||isZsPhoto||isMiramar||isMinsheng||outRegion)&&type!=='canopy'){
   q.polygon(roof,b.p,b.holes,topY);
   for(const ring of [b.p,...b.holes])for(let i=0;i<ring.length;i++){
    const a=ring[i],v=ring[(i+1)%ring.length];
    q.quad(wall,[a[0],(height(...a)??hg)-.22,a[1]],[v[0],(height(...v)??hg)-.22,v[1]],[v[0],top,v[1]],[a[0],top,a[1]]);
   }
   return true;
  }
  if(type==='canopy'){
   q.solid(roof,b.p,topY,()=>top-.25);
   for(const p of b.p.filter((_,i)=>i%Math.max(1,Math.floor(b.p.length/4))===0).slice(0,8)){
    const t=[p[0]*.88+b.c[0]*.12,p[1]*.88+b.c[1]*.12];q.solid(trim,rect(t,.22,.22),topY,v=>height(...v)??hg)
   }return true
  }
  if((isDome||(isXinyi&&b.sharedPrevious))&&mode==='focus'){const h={b,q,ground:hg,groundAt:height,top,height,project:pr,rect,mode};if(globalThis.A21DomeHero?.(api,h)||globalThis.A21SysHero?.(api,h)||globalThis.A21DomeBlocks?.draw?.(api,h))return true;}
  if(isXinyi&&mode==='focus'&&globalThis.A21XinyiTowers?.(api,{b,q,ground:hg,groundAt:height,project:pr,rect,mode}))return true;
  if(isXinyi&&mode==='focus'){const options={b,q,ground:hg,groundAt:height,top,height,project:pr,rect,mode};
    if(globalThis.A21XY25Heroes?.(api,options)||globalThis.A21XYCivicHero?.(api,options)||globalThis.A21XyFoothill?.draw?.(api,options))return true;
  }
  if((isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||outRegion)&&mode==='focus'){
   const opts={b,q,ground:hg,groundAt:height,top,height,project:pr,rect,mode};
   if(isNorth&&(globalThis.A21Yuanshan?.draw?.(api,landmark?{...opts,height:baseHeight,groundAt:baseHeight}:opts)||globalThis.A21JianRiver?.draw?.(api,opts)||globalThis.A21TamsuiWest?.draw?.(api,opts)))return true;
   if(isTaocity&&globalThis.A21TaoStation?.draw?.(api,opts))return true;
   if(isMiramar&&globalThis.A21Miramar?.draw?.(api,{...opts,drive:miramarDrive}))return true;
   if(isMinsheng&&globalThis.A21Minsheng51?.draw?.(api,opts))return true;
   if(isWanhua&&(globalThis.A21MengjiaClassic?.draw?.(api,opts)||globalThis.A21WanhuaHeroes?.draw?.(api,opts)||globalThis.A21WanhuaSite?.draw?.(api,opts)||globalThis.A21WanhuaGarage?.draw?.(api,opts)))return true;
   if(isSci&&globalThis.A21ScienceMuseum?.draw?.(api,opts))return true;
   if(isTcSeven&&globalThis.A21TcSeven?.draw?.(api,opts))return true;
   if(isZsPhoto&&(banks?.draw(api,opts)||globalThis.A21ZhongshanSchools?.draw?.(api,opts)||globalThis.A21ZhongshanNorth?.draw?.(api,opts)))return true;
  }
  if(isNccu&&mode==='focus'){const opts={b,q,ground:hg,groundAt:height,top,height,project:pr,rect,mode};if(globalThis.A21Nccu?.draw?.(api,opts)||globalThis.A21Zoo67?.draw?.(api,opts)||globalThis.A21Muzha68?.draw?.(api,opts))return true;}
  if(isDaan&&mode==='focus'){const options={b,q,ground:hg,groundAt:height,top,height,project:pr,rect,mode};
    if(globalThis.A21Park77?.draw?.(api,options))return true;
    if(globalThis.A21Park69?.draw?.(api,options))return true;
    if(globalThis.A21Park70?.draw?.(api,options))return true;
    if(globalThis.A21Park71?.draw?.(api,options))return true;
    if(globalThis.A21Guanghua72?.draw?.(api,options))return true;
    if(globalThis.A21Jut74?.draw?.(api,options))return true;
    if(globalThis.A21Heping56?.draw?.(api,options))return true;
    if(globalThis.A21Wolong61?.draw?.(api,options))return true;
    if(globalThis.A21Jingmei52?.draw?.(api,options))return true;
    if(globalThis.A21Rongjin?.draw?.(api,options)||globalThis.A21NtnuSouth?.draw?.(api,options)||globalThis.A21FuheBridge?.draw?.(api,options)||globalThis.A21TaipeiArena?.draw?.(api,options))return true;
    if(globalThis.A21Huashan?.draw?.(api,options))return true;
    if(globalThis.A21CkHero?.draw?.(api,options)||globalThis.A21CkNtnu?.draw?.(api,options)||globalThis.A21CkEast?.draw?.(api,options))return true;
    if(globalThis.A21DaCulture?.draw?.(api,options)||globalThis.A21DaRenai?.draw?.(api,options)||globalThis.A21DaSuccess?.draw?.(api,options))return true;
  }
  if(isXinyi&&mode==='focus'&&globalThis.A21XinyiNeighbors?.draw?.(api,{b,q,ground:hg,top,height,project:pr,rect,mode}))return true;
  if(mode==='focus'&&globalThis.A21TpWestLandmarks?.draw(api,{b,q,ground:hg,top,height,project:pr,rect}))return true;
  if(mode==='focus'&&isPres&&globalThis.A21TpWestLandmarks?.drawNtm(api,{b,q,ground:hg,top,height,project:pr,rect}))return true;
  if(isPres&&mode==='focus'&&globalThis.A21Ximen?.draw(api,{b,q,ground:hg,top,height}))return true;
  if(isPres&&globalThis.A21PresExterior?.(api,{b,q,ground:hg,top,height,project:pr,rect,mode}))return true;
  if(mode==='focus'&&yixian?.draw(api,{b,q,ground:hg,top,height,project:pr}))return true;
  if(P&&SHOT?.roof(q,b,top,{mode}))profilesDrawn++;else q.polygon(roof,b.p,b.holes,topY);
  if(lookOn)roofPartsDrawn+=SHOT?.roofParts(q,b,top,pr)||0;
  for(const ring of [b.p,...b.holes]){
   const s=Math.sign(area(ring))||1,ext=ring===b.p?s:-s;
   for(let i=0;i<ring.length;i++){
    const a=ring[i],z=ring[(i+1)%ring.length],dx=z[0]-a[0],dz=z[1]-a[1],L=Math.hypot(dx,dz);if(L<.05)continue;
    const pt=(t,y,k=0)=>[a[0]+t*dx+ext*k*dz/L,y,a[1]+t*dz-ext*k*dx/L];
    const low=Math.max(hg+Math.min(3.25,.27*h),...ground);
    q.quad(base,pt(0,(height(...a)??hg)-.24),pt(1,(height(...z)??hg)-.24),pt(1,low),pt(0,low));
    q.quad(wall,pt(0,low),pt(1,low),pt(1,top),pt(0,top));
    const regional=b.photoFacade?globalThis.A21XYPhotoBlocks:isXinyi?globalThis.A21XinyiNeighbors:isPres?globalThis.A21PresNeighbors:isDaan?globalThis.A21DaanStyle:isDome?globalThis.A21DomeBlocks:null;
    if(mode!=='context'&&regional?.face(b,q,pt,L,top,hg,low,ring===b.p))continue;
    if(mode!=='context'&&globalThis.A21TpFace?.(b,q,pt,L,top,hg,low,ring===b.p,{lookOn}))continue;
    if(L<2.4||ring!==b.p&&mode==='context')continue;
    q.quad(trim,pt(0,top-.32,.11),pt(1,top-.32,.11),pt(1,top+.05,.11),pt(0,top+.05,.11));
    const cols=Math.min(mode==='context'?13:32,Math.max(1,Math.round(L/(type==='station'?4.9:type==='bus'?4.1:3.75))));
    const floors=Math.min(mode==='context'?12:34,lvl), step=(top-hg)/floors;
    for(let j=0;j<floors;j++){
     const B=hg+(j+.28)*step,T=hg+(j+(type==='bus'?.83:.72))*step;
     if(mode!=='context'&&(j===0||type==='bus'||type==='station'))q.quad(trim,pt(0,B-.27,.09),pt(1,B-.27,.09),pt(1,B-.17,.09),pt(0,B-.17,.09));
     for(let i=0;i<cols;i++){
      const l=(i+(type==='station'?.28:.15))/cols,u=(i+(type==='station'?.72:.86))/cols;
      q.quad(glass,pt(l,B,.035),pt(u,B,.035),pt(u,T,.035),pt(l,T,.035),2);
      if(mode!=='context'&&L/cols>2.8){const t=(l+u)*.5,e=.045/L;q.quad(trim,pt(t-e,B,.06),pt(t+e,B,.06),pt(t+e,T,.06),pt(t-e,T,.06));}
     }
    }
   }
  }
  if(mode!=='context'&&(b.photoFacade?globalThis.A21XYPhotoBlocks:isXinyi?globalThis.A21XinyiNeighbors:isPres?globalThis.A21PresNeighbors:isDaan?globalThis.A21DaanStyle:isDome?globalThis.A21DomeBlocks:null)?.roof(b,q,top,hg))return true;
  if(mode!=='context'&&globalThis.A21TpRoof?.(b,q,top,hg,pr,{lookOn}))return true;
  if(mode!=='context'&&roofStyles.has(type)){
   const best=b.p.reduce((s,p,i)=>{const r=b.p[(i+1)%b.p.length],v=Math.hypot(p[0]-r[0],p[1]-r[1]);return v>s[0]?[v,Math.atan2(r[1]-p[1],r[0]-p[0])]:s},[0,0]);
   const A=best[1], cs=Math.cos(A),sn=Math.sin(A),local=p=>[(p[0]-b.c[0])*cs+(p[1]-b.c[1])*sn,-(p[0]-b.c[0])*sn+(p[1]-b.c[1])*cs];
   const bounds=box(b.p.map(local)),W=(bounds[2]-bounds[0])*(type==='station'?.76:.61),L=(bounds[3]-bounds[1])*(type==='station'?.66:.64),rise=type==='station'?Math.min(7.4,h*.26):Math.min(2.8,h*.25);
   const on=(x,z,y)=>[b.c[0]+x*cs-z*sn,y,b.c[1]+x*sn+z*cs];
   const loop=(s,y)=>[on(-W*s/2,-L*s/2,y),on(W*s/2,-L*s/2,y),on(W*s/2,L*s/2,y),on(-W*s/2,L*s/2,y)];
   const a=loop(1,top-.05), c=loop(.74,top+rise*.78);
   if(a.every(p=>has(b.p,p[0],p[2]))){
    const ridge=[on(-W*.30,0,top+rise),on(W*.30,0,top+rise)];
    for(let i=0;i<4;i++){const j=(i+1)%4;q.quad(roof,a[i],a[j],c[j],c[i]);q.quad(trim,a[i].map((v,k)=>k===1?v-.12:v),a[j].map((v,k)=>k===1?v-.12:v),a[j],a[i])}
    q.quad(roof,c[0],c[1],ridge[1],ridge[0]);q.quad(roof,c[3],c[2],ridge[1],ridge[0]);q.tri(roof,c[0],c[3],ridge[0]);q.tri(roof,c[1],c[2],ridge[1]);
   }
  }
  return true
 }
 const nearbyMesh=()=>{
  const k=[];for(const o of m.region?.urban?.children||[])if(o.visible&&o.userData?.survey?.rows?.length)k.push([o,o.userData.survey.rows]);
  if(m.district?.root?.visible&&m.district?.blocks?.visible)for(const r of m.district.rows||[])if(r.buildings?.visible){const rows=(isNccu||isDome||isXinyi||isDaan||isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||isPres&&globalThis.A21TpWestLandmarks)?r.domeSourceRows:r.buildingRows;if(rows?.length)k.push([r.buildings,rows]);}
  if(isNccu||isDome||isXinyi||isDaan||isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||isPres&&globalThis.A21TpWestLandmarks)for(const c of m.studio?.live?.cells?.values()||[])if(c.obj?.visible&&c.domeSourceRows?.length)k.push([c.obj,c.domeSourceRows]);
  return k
 };
 const legacySources=()=>[
  ...(m.region?.road?.visible?(m.region.road.children||[]).filter(o=>o.visible).flatMap(o=>o.userData?.detailRoadPaths||[]):[]),
  ...(m.district?.streets?.visible?(m.district.rows||[]).filter(o=>o.road?.visible).flatMap(o=>o.road.userData?.detailRoadPaths||[]):[])
 ];
 function restore(){
  for(const [o,v] of masks){
   if(o.geometry===v.current){o.geometry=v.original;if(!o.parent)v.original.dispose()}
   v.current.dispose()
  }masks.clear()
 }
 function queryIndex(items){
  const grid=new Map(),n=48;
  const cells=(a,f)=>{for(let i=Math.floor(a[0]/n);i<=Math.floor(a[2]/n);i++)for(let j=Math.floor(a[1]/n);j<=Math.floor(a[3]/n);j++)f(i+','+j)};
  for(const i of items)cells(i.b,k=>{if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i)});
  return b=>{const s=new Set();cells(b,k=>{for(const i of grid.get(k)||[])if(overlap(i.b,b))s.add(i)});return s}
 }
 function releaseCourt(){
  for(const [o,v] of courtMasks){
   if(v.matrix){if(o.parent){o.setMatrixAt(v.i,v.matrix);o.instanceMatrix.needsUpdate=true}}
   else{if(o.geometry===v.g){o.geometry=v.original;if(!o.parent)v.original.dispose()}v.g.dispose()}
  }courtMasks.clear();
 }
 // Dunhua Elementary: the renovated campus plan is not a 1:1 replacement.
 // Superseded OSM ways 278136698/281745645/281745646/832122536 only, not a campus-wide deletion.
 const thpsOld=isDaan?[[[121.5475382,25.0496683],[121.548539,25.0496631],[121.5485384,25.0495684],[121.5479632,25.0495715],[121.5479629,25.0495359],[121.547855,25.0495365],[121.5478541,25.0493977],[121.5478988,25.0493975],[121.5478989,25.0494151],[121.5484967,25.049412],[121.5484966,25.0493926],[121.548536,25.0493924],[121.5485354,25.0492932],[121.5479692,25.0492962],[121.547969,25.0492599],[121.5478559,25.0492605],[121.5478537,25.0489299],[121.548533,25.0489263],[121.5485322,25.0488105],[121.5476474,25.0488152],[121.5476484,25.048978],[121.5476923,25.0489778],[121.547692,25.0489317],[121.5478262,25.048931],[121.5478263,25.0489402],[121.5477473,25.0489406],[121.5477495,25.0492798],[121.5477137,25.04928],[121.5477136,25.049261],[121.5476521,25.0492613],[121.5476521,25.0492489],[121.5476197,25.0492491],[121.5476199,25.0492786],[121.5475663,25.0492789],[121.5475664,25.049281],[121.5475356,25.0492812],[121.5475364,25.0493966],[121.5477006,25.0493957],[121.5477006,25.0493942],[121.5477045,25.0493942],[121.5477045,25.0493916],[121.5477213,25.0493915],[121.5477216,25.049443],[121.547722,25.0495013],[121.5477223,25.0495532],[121.547706,25.0495533],[121.547706,25.049552],[121.5477019,25.049552],[121.5477019,25.0495487],[121.5475788,25.0495493],[121.5475785,25.0495004],[121.5475488,25.0495006],[121.5475492,25.0495516],[121.5475375,25.0495517]],[[121.5475547,25.0500323],[121.5475875,25.0500318],[121.5475874,25.0500279],[121.5477178,25.0500258],[121.5477183,25.0500491],[121.5477773,25.0500481],[121.5477768,25.0500233],[121.5480379,25.0500191],[121.5480336,25.0498021],[121.548036,25.0498021],[121.5480353,25.0497664],[121.5479405,25.049768],[121.5479406,25.0497733],[121.5478655,25.0497745],[121.5478634,25.0496684],[121.5478205,25.0496691],[121.5478226,25.0497754],[121.5477687,25.0497763],[121.5477682,25.0497524],[121.5477105,25.0497533],[121.5477109,25.0497774],[121.5475833,25.0497794],[121.547585,25.0498652],[121.5475755,25.0498653],[121.5475767,25.0499266],[121.547585,25.0499264],[121.5475851,25.0499291],[121.5475527,25.0499297]],[[121.5480742,25.050023],[121.5485481,25.050012],[121.5485445,25.0498852],[121.5481779,25.0498937],[121.5481775,25.0498792],[121.5481414,25.04988],[121.5481418,25.0498944],[121.5480706,25.049896]],[[121.5484113,25.0483909],[121.5484113,25.0484834],[121.5482443,25.0484835],[121.5482444,25.0485083],[121.5481203,25.0485084],[121.5481203,25.0484876],[121.5478916,25.0484877],[121.5478917,25.0485083],[121.5477696,25.0485084],[121.5477696,25.0484907],[121.5476918,25.0484907],[121.5476918,25.0485636],[121.5477119,25.0485636],[121.547712,25.0487677],[121.5475665,25.0487678],[121.5475663,25.048464],[121.5475316,25.048464],[121.5475315,25.0483913]]].map(r=>proj({ring:r})).filter(Boolean):[];
 const thpsReady=()=>isDaan&&[0,1,2,3,4].every(i=>shownIDs.includes('tpa-thps-'+i));
 const sameOld=(v,p,b)=>overlap(v.b,b)&&coverage(p,v.p)>.85&&coverage(v.p,p)>.85;
 const domeLegacyMass=new Map();let domeMaskPoll=0;
 function releaseDomeMass(){
  for(const [obj,rec] of domeLegacyMass){
   if(rec.geometry){if(obj.geometry===rec.out){obj.geometry=rec.geometry;if(!obj.parent)rec.geometry.dispose()}rec.out.dispose()}
   else if(obj.parent){for(const [i,mat] of rec.originals)obj.setMatrixAt(i,mat);obj.instanceMatrix.needsUpdate=true}
  }
  domeLegacyMass.clear();domeMaskPoll=0
 }
 function syncDomeMass(now){
  if(!isDome&&!isXinyi&&!isDaan&&!isNorth&&!isTaocity&&!isWanhua&&!isZsPhoto&&!isMiramar&&!isMinsheng&&!(isPres&&globalThis.A21TpWestLandmarks))return;
  if(!siteOK||!buildOn){if(domeLegacyMass.size)releaseDomeMass();return}
  if(now<domeMaskPoll)return;domeMaskPoll=now+1350;
  const mL=m.studio?.mass;
  const heroes=rows.filter(r=>(isDome?r.heroModule:r.photoMassMask)&&shownIDs.includes(r.id));
  if(!heroes.length||!mL?.root?.visible)return;
  const close=queryIndex(heroes), renovated=thpsReady();
  const match=(p)=>{if(p.length<3)return false;const b=box(p),c=center(p);
   if(renovated&&thpsOld.some(v=>sameOld(v,p,b)))return true;
   return [...close(b)].some(v=>has(v.p,c[0],c[1])&&coverage(p,v.p)>.74&&coverage(v.p,p)>.64);
  };
  for(const [obj,rec] of domeLegacyMass)if(!obj.parent){if(rec.out)rec.out.dispose();domeLegacyMass.delete(obj)}
  for(const part of mL.parts.filter(p=>Math.hypot(p.x-local[0],p.z-local[1])<3800)){
   const mesh=part.mesh, candidates=mesh?.userData?.domeRows;
   if(mesh?.visible&&candidates?.length&&!domeLegacyMass.has(mesh)&&api.Vector3){
    const matrix=new Map();
    for(const item of candidates){
     const [x,z,w,d,c,s]=item.rec,ring=item.rec.ring?mL.points(item.rec):[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+c*u-s*v,z+s*u+c*v]);
     if(!match(ring))continue;
     const mat=mesh.matrix.clone();mesh.getMatrixAt(item.slot,mat);matrix.set(item.slot,mat);
     mesh.setMatrixAt(item.slot,mat.clone().scale(new api.Vector3(.0001,.0001,.0001)));
    }
    if(matrix.size){mesh.instanceMatrix.needsUpdate=true;domeLegacyMass.set(mesh,{originals:matrix})}
   }
   const obj=part.detail,source=obj?.userData?.domeRows;
   if(obj?.visible&&source?.length&&!domeLegacyMass.has(obj)){
    const remain=source.filter(b=>!match(b.pts));if(remain.length===source.length)continue;
    const geometry=obj.geometry,out=api.buildGeometry(remain,(x,z)=>m.region.ground(x,z));obj.geometry=out;
    domeLegacyMass.set(obj,{geometry,out});
   }
  }
 }
 function protectCourts(now){
  if(!isPres||!hero||!siteOK||!buildOn||!shownIDs.includes('pres-main')){if(courtMasks.size)releaseCourt();return}
  if(now<courtPoll||!api.Raycaster||!api.Vector3)return;courtPoll=now+1700;
  const mass=m.studio?.mass;
  if(!mass?.root?.visible)return;
  mass.root.updateWorldMatrix(true,true);
  const cast=new api.Raycaster(),test=hero.holes.map(center);
  const candidates=mass.parts.filter(part=>Math.hypot(part.x-hero.c[0],part.z-hero.c[1])<3800)
   .flatMap(part=>[part.mesh,part.detail]).filter(o=>o?.visible&&o.parent&&!courtMasks.has(o));
  if(candidates.length===0)return;
  const g=height(...hero.c);if(!Number.isFinite(g))return;
  const hits=[];
  for(const [x,z] of test){
   cast.set(new api.Vector3(x,g+94,z),new api.Vector3(0,-1,0));
   const a=cast.intersectObjects(candidates,false).find(a=>a.point.y>g+2.5&&a.point.y<g+34);
   if(a)hits.push(a)
  }
  if(hits.length!==2||hits[0].object!==hits[1].object)return;
  const first=hits[0],o=first.object;
  if(o.isInstancedMesh&&Number.isInteger(first.instanceId)&&first.instanceId===hits[1].instanceId){
   const orig=o.matrix.clone();o.getMatrixAt(first.instanceId,orig);const E=orig.elements;
   const W=hero.b[2]-hero.b[0],D=hero.b[3]-hero.b[1];
   if(!has(hero.p,E[12],E[14])||Math.abs(E[0])+Math.abs(E[8])>W*1.35||Math.abs(E[2])+Math.abs(E[10])>D*1.35)return;
   const q=orig.clone().scale(new api.Vector3(.0001,.0001,.0001));
   o.setMatrixAt(first.instanceId,q);o.instanceMatrix.needsUpdate=true;
   courtMasks.set(o,{i:first.instanceId,matrix:orig});
  }else if(!o.isInstancedMesh&&o.name.startsWith('Regional_Polygon_')&&o.geometry?.index){
   const orig=o.geometry,raw=orig.index.array,p=orig.attributes.position,skip=v=>has(hero.p,v[0],v[1]);
   const a=[];
   const op=(a)=>[p.getX(a),p.getZ(a)];
   for(let j=0;j<raw.length;j+=3){
    const a0=op(raw[j]),a1=op(raw[j+1]),a2=op(raw[j+2]),x=(a0[0]+a1[0]+a2[0])/3,z=(a0[1]+a1[1]+a2[1])/3;
    if(x>=hero.b[0]&&x<=hero.b[2]&&z>=hero.b[1]&&z<=hero.b[3]&&skip([x,z])&&[a0,a1,a2].every(a=>a[0]>=hero.b[0]-3&&a[0]<=hero.b[2]+3&&a[1]>=hero.b[1]-3&&a[1]<=hero.b[3]+3))continue;
    a.push(raw[j],raw[j+1],raw[j+2]);
   }
   if(a.length===raw.length)return;
   const view=orig.clone();view.setIndex(new orig.index.constructor(new raw.constructor(a),1));
   courtMasks.set(o,{original:orig,g:view});o.geometry=view;
  }
 }
 function rebuildB(){
  restore();miramarDrive?.reset();clear(buildings);clear(context);total=extra=retained=pending=basePending=fit=profilesDrawn=roofPartsDrawn=0;shownIDs=[];
  const original=nearbyMesh(), preserve=[...(D.preserve||[]),...(globalThis.A21TaipeiData?.sites||[]).map(x=>x.outline)].map(p=>clean(p).map(pr)).filter(p=>p.length>2);
  const preserved=queryIndex(preserve.map(p=>({p,b:box(p)})));
  const old=[], possible=[];
  for(const [mesh,r] of original)for(const row of r){
   if(row.pts?.length>=3&&Math.hypot((row.x??row.pts[0][0])-local[0],(row.z??row.pts[0][1])-local[1])<(isNccu?4200:isNorth?4900:isTaocity?2100:isWanhua?2130:isZsPhoto?2600:isDaan?3860:isXinyi?2020:1450))old.push({p:row.pts,b:box(row.pts),row,mesh})
  }
  const lookup=queryIndex(old),hide=new Map(), chosen=[];
  if(isXinyi)for(const v of old)if(globalThis.A21XyPrecinct?.shelter(v.b)){
   if(!hide.has(v.mesh))hide.set(v.mesh,new Set());hide.get(v.mesh).add(v.row)
  }
  const zoo=isNccu?globalThis.a21Nation?.tpzoo:null;
  if(zoo?.root.visible)for(const v of old){if(zoo.maskRow(v.row)){if(!hide.has(v.mesh))hide.set(v.mesh,new Set());hide.get(v.mesh).add(v.row)}}
  const mass=m.studio?.mass;const activeMass=(mass?.parts||[]).filter(a=>a.show&&a.mesh.visible&&Math.hypot(a.x-local[0],a.z-local[1])<5200);
  function staticOccupancy(b){
   const box0=b.b,p=b.p;
   let hits=0,valid=0;
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const x=box0[0]+(box0[2]-box0[0])*(i+.5)/4,z=box0[1]+(box0[3]-box0[1])*(j+.5)/4;
    if(!has(p,x,z))continue;valid++;const found=mass?.hit?.(x,z);if(found&&activeMass.some(a=>Math.hypot(found[0]-a.x,found[1]-a.z)<3700))hits++;
   }
   return hits>=Math.max(2,Math.ceil(valid*.38));
  }
  const overlaps=(p,threshold=.34)=>[...preserved(p.b)].some(r=>coverage(p.p,r.p)>threshold||coverage(r.p,p.p)>.74);
  const group=batch(buildings);
  for(const b of rows){
   if(zoo?.omitId(b.id))continue;
   if(b.tpWestKey&&!globalThis.A21TpWestLandmarks?.localEligible(b,m))continue;
   if(outRegion&&globalThis.a21Nation?.tcLegacy?.mask(b.id))continue;
   if(isXinyi&&['xy-101','xy-ns','xy-breeze'].includes(b.variant)&&typeof globalThis.A21XinyiTowers!=='function')continue;
   if((isDome||(isXinyi&&b.sharedPrevious))&&((b.heroModule==='dome'&&typeof globalThis.A21DomeHero!=='function')||(b.heroModule==='sys'&&typeof globalThis.A21SysHero!=='function')))continue;
   const xyHero=((isNccu||isDaan||isDome||isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||outRegion)&&b.replace===true)||isXinyi&&(b.replace===true||['xy-101','xy-ns','xy-breeze'].includes(b.variant));
   if(!xyHero&&overlaps(b,b.style==='canopy'?.75:.22))continue;
   const hits=[...lookup(b.b)].filter(r=>coverage(r.p,b.p)>.39||coverage(b.p,r.p)>.44);
   const main=yixian?.hero.has(b.id)||isPres&&(b.variant==='pres-main'||b.variant?.startsWith('ximen-'))||xyHero||!!b.tpWestKey||isPres&&b.variant==='pres-ntm'&&!!globalThis.A21TpWestLandmarks;
   const usable=main?hits.filter(r=>coverage(r.p,b.p)>.59):hits;
   if(usable.some(r=>(!main&&coverage(r.p,b.p)<.66)||r.mesh.userData?.survey?.pending)||!main&&!hits.length&&staticOccupancy(b))continue;
   const individual=main&&(!(isDaan||isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||outRegion)||(b.name&&!b.photoFacade))?new Group():null;
   const writer=individual?batch(individual):group;
   if(!make(b,writer,'focus')){pending++;continue}
   if(individual){individual.name=xyHero?(isNccu?'政大與景美溪公開外觀｜':isXinyi?'信義地標公開外觀｜':isDome?'雙地標街廓｜':isNorth?'北臺北公開外觀｜':isTaocity?'桃園站區公開外觀｜':isWanhua?'艋舺街廓｜':isZsPhoto?'中山街廓｜':isMiramar?'美麗華街廓｜':isMinsheng?'民生街廓｜':isSci?'臺中科博館｜':isTcSeven?'臺中七期｜':'大安地標公開外觀｜')+String(b.name||b.id):yixian?.hero.has(b.id)?'逸仙公園外觀｜'+b.name:'總統府公開外觀｜中央塔樓與雙天井';individual.userData.a21FocusId=b.id;writer.finish();buildings.add(individual)}
   total++;chosen.push(b);shownIDs.push(b.id);
   for(const r of usable){if(!hide.has(r.mesh))hide.set(r.mesh,new Set());hide.get(r.mesh).add(r.row)}
  }
  if(thpsReady()){
   for(const v of thpsOld)for(const r of lookup(v.b)){
    if(r.mesh.userData?.survey?.pending||!sameOld(v,r.p,r.b))continue;
    if(!hide.has(r.mesh))hide.set(r.mesh,new Set());
    hide.get(r.mesh).add(r.row);
   }
  } else if(isDaan&&domeLegacyMass.size)releaseDomeMass();
  group.finish();
  for(const [o,raw] of original){
   const h=hide.get(o);if(!h||!o.parent||o.userData?.survey?.pending)continue;
   const rest=raw.filter(r=>!h.has(r));const current=api.buildGeometry(rest,(x,z)=>height(x,z)??m.region.ground(x,z));
   masks.set(o,{current,original:o.geometry});o.geometry=current;fit+=h.size;
  }
  if(!m.studio?.mass?.ready&&!isNccu){basePending=ctx.length;return;}
  const added=queryIndex(chosen), live=[...(m.studio?.live?.cells?.values()||[])].filter(v=>v.obj?.visible).flatMap(v=>v.homes||[]).filter(v=>v.pts?.length>=3).map(v=>({p:v.pts,b:box(v.pts)}));
  const liveIndex=queryIndex(live),paint=batch(context),legacyRoofs=batch(context),modified=new Set(),roofVertices=new Map();
  function legacyY(r){
   if(!r.mesh?.geometry?.attributes?.position||r.mesh.userData?.survey?.pending)return NaN;
   let M=roofVertices.get(r.mesh);
   if(!M){
    M=new Map();roofVertices.set(r.mesh,M);
    const raw=r.mesh.geometry.attributes.position.array;
    for(let j=0;j<raw.length;j+=3){
     if(Math.hypot(raw[j]-local[0],raw[j+2]-local[1])>1140)continue;
     const k=Math.round(raw[j]*20)+','+Math.round(raw[j+2]*20);M.set(k,Math.max(raw[j+1],M.get(k)??-Infinity));
    }
   }
   const h=r.p.map(([x,z])=>M.get(Math.round(x*20)+','+Math.round(z*20))).filter(Number.isFinite);
   if(h.length<Math.max(3,r.p.length*.68)||Math.max(...h)-Math.min(...h)>.15)return NaN;
   return h.reduce((a,b)=>a+b,0)/h.length
  }
  function repaintLegacy(b,candidates){
   if(!lookOn||!SHOT?.profile(b)||overlaps(b)||[...added(b.b)].some(v=>coverage(b.p,v.p)>.14))return;
   for(const r of candidates){
    if(modified.has(r.row)||hide.get(r.mesh)?.has(r.row)||coverage(r.p,b.p)<.76||coverage(b.p,r.p)<.74)continue;
    const y=legacyY(r);if(!Number.isFinite(y))continue;
    const v={...b,p:r.p,c:center(r.p),holes:r.row.holes||[]};
    if(SHOT.roof(legacyRoofs,v,y+.027,{mode:'legacy'})){
     modified.add(r.row);profilesDrawn++;
     roofPartsDrawn+=SHOT.roofParts(legacyRoofs,v,y,pr);
    }
    break
   }
  }
  for(const b of ctx){
   if(zoo?.omitId(b.id))continue;
   const candidates=[...lookup(b.b)];
   if(overlaps(b)||[...added(b.b)].some(v=>coverage(b.p,v.p)>.14||coverage(v.p,b.p)>.37)||[...candidates,...liveIndex(b.b)].some(v=>coverage(b.p,v.p)>.23||coverage(v.p,b.p)>.59)||staticOccupancy(b)){retained++;repaintLegacy(b,candidates);continue;}
   if(!make(b,paint,'context')){pending++;continue}extra++;
  }
  paint.finish();legacyRoofs.finish()
 }
 function rebuildF(){
  facCount=0;clear(fac);clear(scenery);if(lookOn&&SHOT)lookStats=SHOT.landscape(api,{root:scenery,height,project:pr,batch});
  const q=batch(fac);let apronWalks=0,apronAreas=0;
  if(isPres)globalThis.A21Ximen?.landscape?.(api,{q,height,project:pr});
  if(apron){
   const walk=(p,width,tone,y,close=false,edgeOnly=false)=>{
    const qpts=clean(p).map(pr);if(qpts.length<2)return false;
    if(close)qpts.push(qpts[0]);
    let drawn=false;
    for(let j=1;j<qpts.length;j++){
     const a=qpts[j-1],b=qpts[j],dx=b[0]-a[0],dz=b[1]-a[1],D=Math.hypot(dx,dz);
     if(D<.12||D>165)continue;
     const n=Math.ceil(D/4);
     for(let k=0;k<n;k++){
      const pt=(r,side)=>[a[0]+dx*r/n-side*dz/D*width*.5,a[1]+dz*r/n+side*dx/D*width*.5];
      const corners=[pt(k,-1),pt(k+1,-1),pt(k+1,1),pt(k,1)];
      const hs=corners.map(p=>height(...p));
      if(!hs.every(Number.isFinite))continue;
      q.quad(tone,...corners.map(([x,z],i)=>[x,hs[i]+y,z]));drawn=true;
     }
    }
    return drawn;
   };
   for(const route of apron.walks||[])if(walk(route.points,Math.min(1.55,Math.max(.36,route.width||1)),0xcac0ab,.156,false,true))apronWalks++;
   // Outline only: no second surface, road deck, furniture or assumed ramps.
   for(const area of apron.surfaces||[])if(walk(area.ring,.105,0xd1c6b3,.149,true))apronAreas++;
   root.userData.tpApron={walks:apronWalks,areas:apronAreas};
  }
  if(isNccu){const y={q,height,project:pr,D};globalThis.A21Nccu?.landscape?.(api,y);globalThis.A21Zoo67?.landscape?.(api,y);globalThis.A21Muzha68?.landscape?.(api,y);}
  if(isNorth){const y={q,height,project:pr,D};globalThis.A21Yuanshan?.landscape?.(api,y);globalThis.A21JianRiver?.landscape?.(api,y);globalThis.A21TamsuiWest?.landscape?.(api,y);}
  if(isTaocity)globalThis.A21TaoStation?.landscape?.(api,{q,height,project:pr,D});
  if(isSci)globalThis.A21ScienceMuseum?.landscape?.(api,{q,height,project:pr,D});
  if(isTcSeven)globalThis.A21TcSeven?.landscape?.(api,{q,height,project:pr,D});
  if(isDome)globalThis.A21SysHero?.landscape?.(api,{q,height,project:pr,D});
  if(isMiramar)globalThis.A21Miramar?.landscape?.(api,{q,height,project:pr,D});
  if(isMinsheng)globalThis.A21Minsheng51?.landscape?.(api,{q,height,project:pr,D});
  if(isWanhua){const t={q,height,project:pr,D};globalThis.A21WanhuaSite?.landscape?.(api,t);globalThis.A21WanhuaHeroes?.landscape?.(api,t);}
  if(isZsPhoto){const t={q,height,project:pr,D};globalThis.A21ZhongshanSchools?.landscape?.(api,t);globalThis.A21ZhongshanNorth?.landscape?.(api,t);}
  if(isDaan){const y={q,height,project:pr,D};globalThis.A21Park69?.landscape?.(api,y);globalThis.A21Park77?.landscape?.(api,y);globalThis.A21Park70?.landscape?.(api,y);globalThis.A21Park71?.landscape?.(api,y);globalThis.A21Guanghua72?.landscape?.(api,y);globalThis.A21Jut74?.landscape?.(api,y);globalThis.A21Heping56?.landscape?.(api,y);globalThis.A21Wolong61?.landscape?.(api,y);globalThis.A21Jingmei52?.landscape?.(api,y);globalThis.A21Rongjin?.landscape?.(api,y);globalThis.A21NtnuSouth?.landscape?.(api,y);globalThis.A21FuheBridge?.landscape?.(api,y);globalThis.A21TaipeiArena?.landscape?.(api,y);globalThis.A21CkHero?.landscape?.(api,y);globalThis.A21CkNtnu?.landscape?.(api,y);globalThis.A21CkEast?.landscape?.(api,y);globalThis.A21DaCulture?.landscape?.(api,y);globalThis.A21DaRenai?.landscape?.(api,y);globalThis.A21DaSuccess?.landscape?.(api,y);}
  if(isXinyi)globalThis.A21XyPrecinct?.landscape(api,{q,height,project:pr,D,root,batch,rect});
  if(isXinyi)globalThis.A21XyFoothill?.landscape?.(api,{q,height,project:pr,D});
  if(!isStation)for(const v of D.paths||[]){
   const p=clean(v.pts||v.points).map(pr),half=Math.min(2.4,Math.max(.42,(Number(v.width)||1.7)*.5));
   if(renai?.paving({q,height,p,v,half,project:pr}))continue;
   for(let i=1;i<p.length;i++){
    const A=p[i-1],B=p[i],dx=B[0]-A[0],dz=B[1]-A[1],d=Math.hypot(dx,dz);
    if(d<.18||d>280)continue;const n=Math.ceil(d/5);
    for(let j=0;j<n;j++){
     const a=(t,k)=>[A[0]+dx*t-dz/d*half*k,A[1]+dz*t+dx/d*half*k];
     const v0=[a(j/n,-1),a((j+1)/n,-1),a((j+1)/n,1),a(j/n,1)];
     if(!v0.every(v=>Number.isFinite(height(...v))))continue;
     q.quad(v.kind==='sidewalk'?0xa8a49d:0xb1a898,...v0.map(t=>[t[0],height(...t)+(v.kind==='sidewalk'?.243:.155),t[1]]));
    }
   }
  }
  if(!isStation)for(const v of D.surfaces||[]){
   const p=clean(v.ring).map(pr),holes=(v.holes||[]).map(clean).filter(r=>r.length>2).map(r=>r.map(pr));if(p.length<3||p.some(a=>!Number.isFinite(height(...a))))continue;
   if(v.kind==='park')continue; // retain the site's original park and street pavement
   if(v.kind==='pond'||v.kind==='water'||v.kind==='paving')q.polygon(v.kind==='paving'?(v.tone??0xa5a192):(isDome?0x527e8a:0x5d736a),p,holes,a=>height(...a)+(isDome&&v.kind!=='paving'?.19:.11));
  }
  const pond=clean(D.park?.pond).map(pr),walk=clean(D.park?.bridge).map(pr);
  const yixianWater=yixian?.waterwork({q,height,pond,walk});
  if(yixian)root.userData.yixian={water:!!yixianWater,gate:yixian.entrance(api,{q,height,project:pr})};
  if(!yixianWater&&pond.length>2&&pond.every(p=>Number.isFinite(height(...p)))){
   q.polygon(0x546e62,pond,[],p=>height(...p)+.095,2);
   for(let i=0;i<pond.length;i++){
    const a=pond[i],b=pond[(i+1)%pond.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.2)continue;
    const dx=(b[1]-a[1])*.27/l,dz=(a[0]-b[0])*.27/l;
    q.quad(0x777d6e,[a[0]+dx,height(...a)+.135,a[1]+dz],[b[0]+dx,height(...b)+.135,b[1]+dz],[b[0]-dx,height(...b)+.15,b[1]-dz],[a[0]-dx,height(...a)+.15,a[1]-dz]);
   }
   if(walk.length>1&&walk.every(p=>Number.isFinite(height(...p))))for(let j=1;j<walk.length;j++){
    const a=walk[j-1],b=walk[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.2)continue;
    const d=[(b[1]-a[1])*.91/l,(a[0]-b[0])*.91/l],e=j===1?.22:.62,f=j===walk.length-1?.22:.62;
    const pos=(p,s,y)=>[p[0]+d[0]*s,height(...p)+y,p[1]+d[1]*s];
    q.quad(0x9e8e77,pos(a,-1,e),pos(b,-1,f),pos(b,1,f),pos(a,1,e));
    for(const k of [-1,1])q.quad(0x605f58,pos(a,k,e+.65),pos(b,k,f+.65),pos(b,k,f+.76),pos(a,k,e+.76));
   }
  }
  for(const f of fs){
   if(!f.point||f.point.length!==2)continue;
   const p=pr(f.point),g=height(...p);if(!Number.isFinite(g))continue;
   const polygon=clean(f.ring).map(pr), park=['parking','garage'].includes(f.kind),x=p[0],z=p[1];
   // A verified surface parking boundary can get outline and indicative striping.
   // Underground lots and uncertain locations are usefully found via the selector only.
   if(polygon.length>2&&f.kind==='parking'&&f.surface===true&&polygon.every(a=>Number.isFinite(height(...a)))){
    for(let i=0;i<polygon.length;i++){
     const a=polygon[i],b=polygon[(i+1)%polygon.length],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.1)continue;
     const u=dz/l*.15,v=-dx/l*.15,Y=t=>height(...t)+.31;
     q.quad(0xe6d294,[a[0]+u,Y(a),a[1]+v],[b[0]+u,Y(b),b[1]+v],[b[0]-u,Y(b),b[1]-v],[a[0]-u,Y(a),a[1]-v])
    }
   }
   // Xinyi: the survey points are public; dimensions, trim and inactive lenses are illustrative.
   // A YouBike sign at a registered station point, not a dock count or live availability.
   if((isNccu||isDome||isXinyi||isDaan||isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||outRegion)&&f.kind==='bike'&&f.render!==false){
    const post=(dx,dz,w,l,lo,hi,c)=>q.solid(c,rect([x+dx,z+dz],w,l),()=>g+hi,()=>g+lo);
    post(0,0,.12,.12,-.1,2.12,0x394f53);post(0,0,.68,.13,1.69,2.23,0xe9802a);
    post(0,0,.68,.135,1.69,1.75,0x9cba3f);
    for(const s of [-1,1]){
     const a=(dx,h)=>[x+dx*s,g+h,z+s*.070];
     function beam(b,c,w){
      const dx=c[0]-b[0],dy=c[1]-b[1],f=w*.5/Math.hypot(dx,dy),k=h=>a(h[0]-dy*f,h[1]+dx*f),l=h=>a(h[0]+dy*f,h[1]-dx*f);
      q.quad(0xfff8e9,l(b),l(c),k(c),k(b));
     }
     for(const dx of [-.145,.145])for(let j=0;j<10;j++){
      const pt=i=>[dx+.094*Math.cos(Math.PI*i/5),1.91+.094*Math.sin(Math.PI*i/5)];
      beam(pt(j),pt(j+1),.023);
     }
     const A=[-.145,1.91],B=[-.04,2.055],C=[.015,1.91],D=[.09,2.04],E=[.145,1.91];
     for(const [b,c] of [[A,B],[A,C],[B,C],[C,D],[B,D],[D,E],[D,[.06,2.115]],[[.06,2.115],[.12,2.115]],[[-.11,2.07],[-.015,2.07]]])beam(b,c,.021);
    }
    facCount++;continue;
   }
   if((isXinyi||isDome||isDaan||isNorth||isTaocity||isWanhua||isZsPhoto||isMiramar||isMinsheng||outRegion)&&((park&&(f.entrance||f.surface)&&f.render!==false)||f.kind==='signal'||(f.kind==='bus'&&!f.shelter))){
    const sign=(pt)=>{
     const y=height(...pt);if(!Number.isFinite(y))return;
     const [a,b]=pt;
     const post=(dx,dz,w,l,lo,hi,c)=>q.solid(c,rect([a+dx,b+dz],w,l),()=>y+hi,()=>y+lo);
     const steel=0x626e72,pale=0xe6e4d9;
     post(0,0,.28,.28,-.15,.17,steel);
     post(0,0,.105,.105,.09,2.27,steel);
     if(park){
      post(0,0,.78,.10,1.64,2.45,pale);
      post(0,0,.71,.116,1.68,2.41,0x26639a);
      // P on both faces. No directional arrow or live vacancy count.
      for(const s of [-1,1]){
       const stroke=(x0,x1,y0,y1)=>q.quad(pale,...[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([u,h])=>[a+u*s,y+h,b+.061*s]));
       stroke(-.153,-.075,1.79,2.29);stroke(-.075,.11,2.22,2.29);stroke(-.075,.11,2.02,2.09);stroke(.10,.17,2.05,2.25);
      }
     }else if(f.kind==='signal'){
      post(0,0,.31,.21,1.82,2.53,0x343e40);
      for(const s of [-1,1]){
       for(const [h,c] of [[2.33,0x91574a],[2.03,0x4d776e]]){
        post(0,.119*s,.178,.04,h-.095,h+.095,c);post(0,.153*s,.24,.12,h+.097,h+.132,0x343e40);
       }
      }
     }else{
      post(0,0,.46,.105,.65,1.83,pale);
      post(0,0,.5,.13,1.84,2.31,0x548a6f);
      for(const s of [-1,1])for(let n=0;n<5;n++)post(0,.056*s,.33,.012,.84+.17*n,.875+.17*n,steel);
     }
    };
    {
     for(const v of park&&f.entrance&&f.accessPts?.length?f.accessPts.map(pr):[p])sign(v);
     facCount++;continue;
    }
   }

   if(f.kind==='bus'&&f.shelter){
    const relevant=[];for(const r of routes)if(r.kind==='ground')for(let i=1;i<r.pts.length;i++){
     const A=pr(r.pts[i-1]),B=pr(r.pts[i]),dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz);if(l<1)continue;
     const u=Math.max(0,Math.min(1,((x-A[0])*dx+(z-A[1])*dz)/(l*l)));
     relevant.push([Math.hypot(x-A[0]-u*dx,z-A[1]-u*dz),Math.atan2(dz,dx)]);
    }
    const theta=relevant.sort((a,b)=>a[0]-b[0])[0]?.[1]??0,dim=rect(p,3.25,1.28,theta);
    q.solid(0xaeb9b9,dim,()=>g+2.45,()=>g+2.30);
    dim.forEach((a,i)=>{if(i%2===0)q.solid(0x636d6a,rect(a,.11,.11),()=>g+2.35,v=>height(...v)??g);});
    if(f.bench){q.solid(0x71665b,rect(p,1.65,.36,theta),()=>g+.48,()=>g+.39);
     for(const a of [-.58,.58])q.solid(0x666764,rect([x+Math.cos(theta)*a,z+Math.sin(theta)*a],.075,.084,theta),()=>g+.42,v=>height(...v)??g);
    }
    facCount++;continue;
   }
   if(!isStation&&f.kind==='tree'){
    if(renai?.chooseTree(f,D)){renai.islandTree(f,{q,x,z,g});facCount++;continue;}
    const h=Math.min(20,Math.max(2.5,Number(f.height)||5.6)),r=Math.min(3.1,Math.max(.8,h*.25)),n=9;
    for(let j=0;j<n;j++){
     const a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n;
     const v=(u,R,y)=>[x+Math.cos(u)*R,g+y,z+Math.sin(u)*R];
     q.quad(0x68624d,v(a,.12,-.08),v(b,.12,-.08),v(b,.12,h*.69),v(a,.12,h*.69));
     q.tri(j%3===0?0x557052:0x647e5c,v(a,r,h*.67),v(b,r,h*.67),[x,g+h,z]);
     q.tri(0x4b654d,v(a,r,h*.67),v(b,r,h*.67),[x,g+h*.38,z]);
    }
    facCount++;continue;
   }
   if(f.render===false||(!f.entrance&&park&&!f.surface)||['station','community','park','plaza','pond','tree'].includes(f.kind))continue;
   if(f.kind==='light'){
    const h=Math.max(2.4,Math.min(10,Number(f.height)||6.1));q.solid(0x777b79,rect(p,.16,.16),()=>g+h,()=>g-.1);
    q.solid(0x777b79,rect([x+.33,z],.70,.11),()=>g+h,()=>g+h-.08);q.solid(0xddd9ae,rect([x+.70,z],.30,.23),()=>g+h,()=>g+h-.10);facCount++;continue;
   }
   let col=park?0x337b9d:f.kind==='bus'?0x548a6f:f.kind==='signal'?0x68533b:0x729398;
   q.solid(0x727675,rect(p,.11,.11),()=>g+1.65,()=>g-.14);
   q.solid(col,rect(p,.44,.13),()=>g+1.92,()=>g+1.53);
   if(park&&f.entrance)for(const t of (f.accessPts||[]).slice(1)){
    const a=pr(t),y=height(...a);if(!Number.isFinite(y))continue;
    q.solid(0x727675,rect(a,.10,.10),()=>y+1.64,()=>y-.12);q.solid(col,rect(a,.42,.13),()=>y+1.90,()=>y+1.53);
   }
   q.quad(0xece9d0,[x-.12,g+1.63,z+.069],[x+.12,g+1.63,z+.069],[x+.12,g+1.72,z+.069],[x-.12,g+1.72,z+.069]);
   facCount++;
  }
  q.finish()
 }
 function rebuildR(){
  clear(roads);roadCount=0;
  const old=legacySources(), tested=globalThis.A21Street3D?.roadIndex?.(old);
  const q=batch(roads);
  if(isXinyi)roadCount+=globalThis.A21XyPrecinct?.streets({q,height,project:pr,D,tested,home:!!m.scene.getObjectByName("Roads_RealWidth_Roadbeds")})||0;
  minquanStreets=banks?.street(q,pr,height)||null;
  if(isNccu){const y={q,height,project:pr,D,old};roadCount+=(globalThis.A21Nccu?.roads?.(api,y)||0)+(globalThis.A21Zoo67?.roads?.(api,y)||0)+(globalThis.A21Muzha68?.roads?.(api,y)||0);}
  if(isDaan){const y={q,height,project:pr,D,old};roadCount+=globalThis.A21Park69?.roads?.(api,y)||0;roadCount+=globalThis.A21Park70?.roads?.(api,y)||0;roadCount+=globalThis.A21Park71?.roads?.(api,y)||0;}
  if(isDaan){const y={q,height,project:pr,D,old};roadCount+=globalThis.A21Guanghua72?.roads?.(api,y)||0;roadCount+=globalThis.A21Jut74?.roads?.(api,y)||0;}
  if(isDaan)roadCount+=globalThis.A21Heping56?.roads?.(api,{q,height,project:pr,D})||0;
  for(const r of routes){
   if(!['bridge','ground','crossing','road'].includes(r.kind)||r.kind==='bridge'||r.underground||Number(r.layer)<0||r.render===false)continue;
   const p=clean(r.pts||r.points).map(pr);if(p.length<2)continue;
   let any=false;
   for(let j=1;j<p.length;j++){
    const a=p[j-1],b=p[j],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<.4)continue;
    const ats=(t,side=0)=>[a[0]+t*dx-side*dz/L,a[1]+t*dz+side*dx/L];
    const n=Math.max(1,Math.ceil(L/9));
    for(let i=0;i<n;i++){
     const t=i/n,u=Math.min(1,t+Math.min(.63/n,3.6/L)),v=(i+1)/n,v0=ats(t),v1=ats(v);
     const w=Number(r.width)||7;
     // Never pave a second deck. Show lane-edge dots only where a matching legacy level exists.
     if(r.kind!=='crossing'&&!tested?.(v0,v1,false,w))continue;
  
     // This layer only paints ground-level crosswalks/lanes. The existing viaduct
     // carries its own lane markings at the actual native deck height.
     const mk=(a)=>{const d=height(...a);return [a[0],d+.352,a[1]]};
     if(!Number.isFinite(height(...v0))||!Number.isFinite(height(...v1)))continue;
     if(r.kind==='crossing'){
      const count=Math.max(1,Math.floor(L/1.15));
      for(let t0=0;t0<count;t0++){const e=t0/count+.11/count, g=e+.32/count;q.quad(0xe6e4d9,...[ats(e,-1.19),ats(g,-1.19),ats(g,1.19),ats(e,1.19)].map(mk))}
      any=true;break
     }
     const x=Math.max(.60,w*.22);
     for(const d of [-x,x])q.quad(0xe0d9c2,...[ats(t,d-.075),ats(u,d-.075),ats(u,d+.075),ats(t,d+.075)].map(mk));
     any=true
    }
   }
   if(any)roadCount++
  }
  q.finish()
 }
 const shots=!isStation?[]:[
  {id:'photo-49',name:'照片 49｜臺北車站南面、紅瓦與採光頂',point:[121.51704,25.04719],d:149,approach:[-.303,1.48],targetAbove:13,note:'從站前廣場望向臺北車站與市民大道。紅色斜屋面、淺色斜脊、中央橫帶採光頂依照片與交通部公開外觀資料重整。保留原高架、廣場與站體。屋頂尺寸與色調為視覺近似。',source:'https://www.motc.gov.tw/201409050001/app/data/doc?detailNo=1440945455801307136&id=1374&module=daownload&serno=9f210c1d-78b9-470f-90cb-6c27369188d1&type=s#page=10'},
  {id:'r5',name:'中山地下街 R5｜長安西路電梯',point:[121.5201907,25.0508086],d:84,approach:[-.19,1.08],targetAbove:1.7,note:'捷運官方導覽將 R5 標在長安西路。此處定位公開電梯點，不重建立體出入口或地下通道。',source:'https://web.metro.taipei/c/img/ZhongshanMetroMall.pdf#page=1'},

  {id:'shot',name:'截圖視角｜市民高架、逸仙公園與街廓',point:[121.52095,25.04834],d:217,approach:[-1.24,-.55],note:'同一張原 A21 地圖。截圖用於定位和觀感比對；屋頂配色及近景細節依公開輪廓與材質分類示意。'},
  {id:'towers',name:'截圖近景｜中山北路雙塔與行一停車場',point:[121.52120,25.04849],d:143,approach:[-1.23,-.56],note:'兩棟大樓保留各自輪廓與外牆。行一大客車場車輛與標線是場景示意，不代表即時停車。'},
  {id:'park',name:'逸仙公園｜步道、植栽與市民大道',point:[121.52016,25.04779],d:76,approach:[-.78,-.68],note:'既有入口保留。梅屋敷、迴廊、水池曲橋可由四個逸仙公園專用視角切換；圖資與尺寸為公開資料外觀示意。',source:'https://pkl.gov.taipei/News_Content.aspx?n=43E05059FCC72525&s=589D48A27524811A'}
 ];
 const renai=isDaan?globalThis.A21DaRenai:null,renaiViews=renai?.views||[];
 const mrHero=isMiramar?globalThis.A21Miramar:null,mrViews=mrHero?.views||[];
 const huashan=isDaan?globalThis.A21Huashan:null,hsViews=huashan?.views||[];
 const ximen=isPres?globalThis.A21Ximen:null,ximenViews=ximen?.views||[];
 const ckViews=isDaan?(globalThis.A21CkHero?.views||[]):[];
 const ysViews=yixian?.views||[];
 const mj=isWanhua?globalThis.A21MengjiaClassic:null,mjViews=mj?.views||[];
 const places=[...mjViews,...ysViews,...shots,...ximenViews,...hsViews,...yuanViews,...mrViews,...renaiViews,...ckViews,...(apron?.views||[]),...(twins?.views||[]),...(banks?.views||[]),...(a21Hero?.views(api)||[]),...(campus?.views||[]),{id:'site',name:D.site.label||'車站到中山北路｜全景',point:D.site.point,d:D.site.height||440,note:D.site.note,approach:D.site.approach,targetAbove:D.site.targetAbove,source:D.site.source},...(D.places||[]),...rows.filter(b=>b.name).map(b=>({id:b.id,name:b.name,point:b.point||api.worldToGeo(...b.c),d:b.cameraHeight||132,approach:b.approach,targetAbove:b.targetAbove,note:b.note||'近景材質依建築分類估計。'+(b.heightMethod?' 高度來源：'+b.heightMethod+'。':''),source:b.source})),...fs.filter(f=>f.id&&f.point&&f.name&&!['signal','light','bus','tree'].includes(f.kind))];
 const unique=new Map();for(const c of places)if(c.point?.length>=2&&!unique.has(c.id))unique.set(c.id,c);
 const opt={area:document.createElement('optgroup'),building:document.createElement('optgroup'),parking:document.createElement('optgroup')};
 opt.area.label=D.itemLabel||(isPres?'府前大道與古蹟':'車站與街區');opt.building.label='建物與地標';opt.parking.label='停車場與出入口';
 const buildingIDs=new Set(rows.map(r=>r.id));
 for(const p of unique.values())opt[['parking','garage'].includes(p.kind)?'parking':buildingIDs.has(p.id)?'building':'area'].append(new Option(p.name,p.id));
 el('select').append(...Object.values(opt));
 if(mjViews.length||ysViews.length||ximenViews.length||hsViews.length||yuanViews.length||mrViews.length||renaiViews.length||ckViews.length||apron||banks||a21Hero||campus){
  const buttons=document.createElement('div');buttons.className='nation-buttons';
  for(const v of [...mjViews,...ysViews,...ximenViews,...hsViews,...yuanViews,...mrViews,...renaiViews,...ckViews,...(apron?.views||[]),...(twins?.views||[]),...(banks?.views||[]),...(a21Hero?.views(api)||[]),...(campus?.views||[])]){
   if(!v.button)continue;
   const b=document.createElement('button');b.type='button';b.dataset.scene=v.id;b.textContent=v.button;buttons.append(b);
  }
  el('panel').insertBefore(buttons,el('status'));
 }
 function writes(){
  const chosen=unique.get(focusID),t=m.controls.target;
  const chosenPt=chosen?.point&&pr(chosen.point);
  const arrived=chosen?.render===false&&['parking','garage'].includes(chosen.kind)&&!(chosen.entrance||chosen.surface)&&chosenPt&&Math.hypot(t.x-chosenPt[0],t.z-chosenPt[1])<35&&m.camera.position.distanceTo(t)<460;
  for(const [id,v] of [['buildings',buildOn],['facilities',facOn],['roads',roadsOn],['look',lookOn]])el(id)?.setAttribute('aria-pressed',String(v));
  const twinText=focusID.startsWith('twins-')&&siteOK?(focusID==='twins-street'?'基地與既有街道｜不顯示完工量體':'完工設計示意｜非目前工地')+'｜':'';
  const s=twinText+(arrived?'已定位到登記點；未確認出入口或場區。':!inside?(D.outside||(isPres?'選擇府前正面或移近凱達格蘭大道。':'移近臺北車站、中山北路和市民大道即可查看。')):!siteOK?'等待原地圖地形，暫不放置模型。':'周邊詳模 '+total+' 棟｜補入輪廓 '+extra+' 棟、保留既有輪廓 '+retained+' 筆'+(pending?'、等待地形 '+pending+' 筆':'')+(basePending?'｜原街廓載入中，暫不疊加周邊量體':'')+'｜道路標線 '+roadCount+' 段｜交通與停車設施 '+fs.length+' 筆'+(lookOn&&profilesDrawn?'｜屋頂補強 '+profilesDrawn+' 筆':''));
  if(el('status').textContent!==s)el('status').textContent=s;
 }
 function focus(id='site'){
  const v=unique.get(id)||unique.get('site');focusID=v.id;
  el('select').value=v.id;el('panel').open=true;
  document.getElementById('native-national-panel').open=true;
  el('note').textContent=v.note||D.site.note;
  const links=el('links');links.replaceChildren();
  const pose=v.id.startsWith('photo-')&&v.approach?{bearing:(Math.atan2(-v.approach[0],v.approach[1])*180/Math.PI+360)%360,tilt:Math.atan(Math.hypot(...v.approach))*180/Math.PI,d:Math.round(v.d*Math.hypot(1,...v.approach))}:null;
  const earth='https://earth.google.com/web/@'+v.point[1].toFixed(6)+','+v.point[0].toFixed(6)+',0a,'+(pose?.d??(v.id==='site'?640:280))+'d,35y,'+(pose?.bearing.toFixed(1)??0)+'h,'+(pose?.tilt.toFixed(1)??53)+'t,0r';
  for(const [i,url,label] of [[0,v.source,'圖資／外觀來源'],[1,earth,'Google Earth 同點']]){
   if(typeof url!=='string'||!url.startsWith('https://'))continue;
   const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';if(links.children.length)links.append(' · ');links.append(a)
  }
  go({lon:v.point[0],lat:v.point[1],height:v.d||v.cameraHeight||118,terrainHint:outRegion?100:undefined,approach:v.approach||[.47,.78],targetAbove:v.targetAbove||0,cameraPoint:v.cameraPoint,eyeAboveGround:v.eyeAboveGround});
  // The native startup preset can still be fitting the A21 tile when an
  // A21 detail URL opens. Place only these four named views atomically.
  if((a21Hero&&['a21-design','a21-ring','a21-hill','a21-roof'].includes(v.id))||campus?.views.some(p=>p.id===v.id)){
   const [x,z]=pr(v.point),g=height(x,z)??0,e=g+v.targetAbove,d=v.d;
   if([x,z,e,d].every(Number.isFinite)){
    m.cameraRig.cancelTransition();m.controls.target.set(x,e,z);
    m.camera.position.set(x+d*v.approach[0],e+d,z+d*v.approach[1]);m.controls.update();
   }
  }
  if((isXinyi&&v.precinct)||ckViews.some(p=>p.id===v.id)||renaiViews.some(p=>p.id===v.id)||mrViews.some(p=>p.id===v.id)||hsViews.some(p=>p.id===v.id)||ximenViews.some(p=>p.id===v.id)||ysViews.some(p=>p.id===v.id)||mjViews.some(p=>p.id===v.id)){
   const [x,z]=pr(v.point),e=(height(x,z)??0)+v.targetAbove,d=v.d;
   if([x,z,e,d].every(Number.isFinite)){
    m.cameraRig.cancelTransition();m.controls.target.set(x,e,z);
    m.camera.position.set(x+d*v.approach[0],e+d,z+d*v.approach[1]);m.controls.update();
   }
  }
  writes();return true
 }
 el('select').onchange=()=>focus(el('select').value);
 el('buildings').onclick=()=>{buildOn=!buildOn;update(true)};
 el('facilities').onclick=()=>{facOn=!facOn;update(true)};
 el('roads').onclick=()=>{roadsOn=!roadsOn;update(true)};
 if(el('look'))el('look').onclick=()=>{lookOn=!lookOn;csig='';lastG='';update(true)};
 for(const [name,key] of (isPres?[['site','site'],['overview','overview'],['court','court'],['park','park'],['parking','parking']]:[['site','site'],['shot','shot'],['towers','towers'],['park','park'],['main','main'],['bus','terminal'],['junction','junction'],['parking','parking']]))if(el(name))el(name).onclick=()=>focus(key);
 for(const e of el('panel').querySelectorAll('[data-scene]'))e.onclick=()=>focus(e.dataset.scene);
 el('google').onclick=()=>document.getElementById('native-google3d').click();
 for(const x of [...src,...(mj?.sources||[]),...(yixian?.sources||[]),...(ximen?.sources||[]),...(huashan?.sources||[]),...(mrHero?.sources||[]),...(renai?.sources||[]),...(SHOT?.sources||[]),...(apron?.sources||[]),...(twins?.sources||[]),...(banks?.sources||[]),...(a21Hero?.sources||[]),...(campus?.sources||[])].filter((v,i,a)=>v.url?.startsWith('https://')&&a.findIndex(b=>b.url===v.url)===i)){const a=document.createElement('a');a.textContent=x.name||x.label||'圖資來源';a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';if(el('sources').children.length)el('sources').append(' · ');el('sources').append(a)}
 function update(force=false){
  const now=performance.now();if(!force&&now<last)return;last=now+530;
  const t=m.controls.target,d=m.camera.position.distanceTo(t);
  inside=owns(t.x,t.z)&&Math.hypot(t.x-local[0],t.z-local[1])<(isNccu?4250:isNorth?4160:isTaocity?1720:isWanhua?1570:isZsPhoto?2150:(isMiramar||isMinsheng)?2150:outRegion?2900:isDaan?3520:isXinyi?1820:1120)&&d<2400&&!m.studio?.rail?.isolated&&!(isTaocity&&m.studio?.rail?.active&&m.studio.rail.line?.line?.id==='TRA');
  siteOK=inside&&Number.isFinite(height(...local));root.visible=siteOK;
  buildings.visible=context.visible=siteOK&&buildOn;
  roads.visible=siteOK&&roadsOn;fac.visible=siteOK&&facOn;scenery.visible=siteOK&&facOn&&lookOn;
  if(isDaan&&!roads.visible)globalThis.A21Heping56?.sync?.(false);
  if(isStation)globalThis.A21TpStationExtras?.(api,sitesOn(),lookOn&&d<640);
  if(isDome)globalThis.A21SysHero?.sync?.(api,siteOK&&facOn);
  if(a21Hero)a21Hero.sync(api,siteOK&&buildOn);
  if(twins){
   const active=siteOK&&focusID.startsWith('twins-')&&d<1300;
   const plan=active&&focusID!=='twins-street';
   twinBuilding.visible=plan&&buildOn;
   twinStreet.visible=active&&roadsOn&&!plan;
   twinLots.visible=active&&facOn&&!plan;
   if(active){
    const key=[plan,lookOn,...twins.data.towers.flatMap(t=>[t.center,...t.lot]).map(p=>sign(...pr(p)))].join('|');
    if(twinKey!==key){
     twinKey=key;
     clear(twinBuilding);clear(twinStreet);clear(twinLots);
     twinCount=twinRoadCount=twinLotCount=0;
     if(plan){const q=batch(twinBuilding);
      for(const t of twins.data.towers)if(twins.drawTower(q,t,pr,height,lookOn))twinCount++;
      q.finish();
     }else{
      const r=batch(twinStreet),l=batch(twinLots);
      twinRoadCount=twins.drawRoads(r,pr,height);twinLotCount=twins.drawSites(l,pr,height);
      r.finish();l.finish();
     }
    }
   }
  }
  if(!siteOK){if(isXinyi)globalThis.A21XyPrecinct?.hide(root);if(outRegion)(isSci?globalThis.A21ScienceMuseum:globalThis.A21TcSeven)?.sync?.(api,false,rows,shownIDs);if(domeLegacyMass.size)releaseDomeMass();if(authoredMasks.size)releaseAuthored();if(masks.size)restore();if(courtMasks.size)releaseCourt();seen=false;lastG='';csig='';writes();return;}
  const ss=[...new Set([D.site.point,...(D.terrainProbes||[])])].map(pr).map(p=>sign(...p)).join('|')+(isNorth&&yuan?'|yuan:'+(m.nationalTerrain?.stats?.().surfaceRevision??0):'')+(outRegion||isNccu?'|'+terrainEpoch():'');
  if(ss!==lastG||!seen){lastG=ss;seen=true;rebuildF();}
  if(isXinyi)globalThis.A21XyPrecinct?.sync(root,focusID,siteOK&&facOn,d,t);

  if(buildOn){
   const old=nearbyMesh().filter(x=>x[0]?.id!==undefined);
   const facadeRevision=[outRegion?globalThis.a21Nation?.tcLegacy?.revision()||0:0,globalThis.A21TpWestLandmarks?.key(m,api,regionID)||'',isNccu?globalThis.a21Nation?.tpzoo?.revision?.()||0:0].join('|');
   const key=[ss,facadeRevision,...old.map(([o,r])=>o.id+':'+r.length+':'+(o.userData?.survey?.pending?1:0)+':'+(masks.get(o)?.current===o.geometry?'ours':o.geometry.id)),m.studio?.mass?.parts?.length,m.studio?.mass?.ready,m.studio?.live?.revision,[...(m.studio?.live?.cells?.values()||[])].filter(v=>v.obj?.visible).length].join('|');
   if(key!==csig){
    rebuildB();
    csig=[ss,facadeRevision,...old.map(([o,r])=>o.id+':'+r.length+':'+(o.userData?.survey?.pending?1:0)+':'+(masks.get(o)?.current===o.geometry?'ours':o.geometry.id)),m.studio?.mass?.parts?.length,m.studio?.mass?.ready,m.studio?.live?.revision,[...(m.studio?.live?.cells?.values()||[])].filter(v=>v.obj?.visible).length].join('|')
   }
  }else if(masks.size||csig){restore();csig=''}
  if(roadsOn){
   const k=[ss,legacySources().length,...(m.region?.road?.children||[]).filter(o=>o.visible).map(o=>o.id),...((m.district?.rows||[]).filter(r=>r.road?.visible).map(r=>r.road.id))].join('|');
   if(k!==roadKey){roadKey=k;rebuildR()}
  }
  if(outRegion)(isSci?globalThis.A21ScienceMuseum:globalThis.A21TcSeven)?.sync?.(api,siteOK&&buildOn,rows,shownIDs);
  if(isStation&&m.studio?.stationBuildings)api.syncStationEnvelopes?.();
  if(isDaan)globalThis.A21Heping56?.sync?.(roads.visible);
  syncAuthored();syncDomeMass(now);protectCourts(now);
  writes()
 }
 function deactivate(){
  if(!inside&&!siteOK&&!masks.size){if(focusID!=='site')writes();return}
  if(isXinyi)globalThis.A21XyPrecinct?.hide(root);
  inside=siteOK=false;root.visible=false;restore();releaseCourt();releaseAuthored();releaseDomeMass();seen=false;lastG='';csig='';last=0;
  if(isDaan)globalThis.A21Heping56?.sync?.(false);
  if(isStation)globalThis.A21TpStationExtras?.(api,false);
  if(a21Hero)a21Hero.sync(api,false);
  if(twins)twinBuilding.visible=twinStreet.visible=twinLots.visible=false;
  if(isDome)globalThis.A21SysHero?.sync?.(api,false);
  if(outRegion)(isSci?globalThis.A21ScienceMuseum:globalThis.A21TcSeven)?.sync?.(api,false,rows,shownIDs);
  writes();
 }
 let roadKey='', minquanStreets=null;
 const sitesOn=()=>siteOK&&buildOn;
 el('note').textContent=D.site.note;writes();
 return {root,focus,update,deactivate,wheel:miramarDrive,facilityRevision:()=>Number(siteOK&&facOn),omitFacility:(x,z,k)=>siteOK&&facOn&&['bus_stop','parking','parking_entrance'].includes(k)&&markers.some(({p,bus})=>bus===(k==='bus_stop')&&Math.hypot(p[0]-x,p[1]-z)<2.2),inspect:()=>({selected:focusID,inside,ground:height(...local),models:total,shownIDs:[...shownIDs],added:extra,retained,pending,basePending,legacyMasked:fit,domeLegacyMass:domeLegacyMass.size,authoredMasked:[...authoredMasks.keys()].map(x=>x.name),courtMasks:courtMasks.size,facilities:fs.length,facCount,roadCount,minquanStreets,a21Hero:a21Hero?.inspect(api)||null,buildOn,facOn,roadsOn,lookOn,profilesDrawn,roofPartsDrawn,lookStats,twins:twins?{plan:twinBuilding.visible&&root.visible,street:twinStreet.visible&&root.visible,sites:twinLots.visible&&root.visible,towers:twinCount,streetWays:twinRoadCount,siteDashes:twinLotCount}:null,apron:siteOK&&facOn?root.userData.tpApron||null:null,groups:{buildings:buildings.children.length,context:context.children.length,roads:roads.children.length,facilities:fac.children.length}})}
}
globalThis.A21TpCore={install};
})();
