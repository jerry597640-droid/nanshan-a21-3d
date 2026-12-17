/* Native national extension. Uses the original A21 renderer/camera/HUD. */
window.installA21Nation=(api)=>{
 const {manager:m,Group,Vector3,Vector2,Raycaster,Mesh,MeshBasicMaterial}=api;
 const rules=globalThis.TaiwanBuildingRules, county=globalThis.A21CountyLayers;
 const allows=(x,z)=>!county||county.allowed(...api.worldToGeo(x,z));
 const viewAllowed=(x,z)=>!county||county.activeViewport(...api.worldToGeo(x,z));
 const estimateTint=new MeshBasicMaterial({color:0xffbd54,vertexColors:false,polygonOffset:true,polygonOffsetFactor:-1});
 let showEstimated=false,picked=null,pickStart=null,taoSolo=null,countyBooting=false;
 const controls=m.controls, nation=document.getElementById('native-national-panel'), label=document.getElementById('native-status');
 // Nangang's eastern edge lies outside the visible authored city ground.
 // Only this parcel feathers into the displayed national DEM; do not use a
 // guessed building base while its DEM is unavailable.
 const leSpot=globalThis.A21TpEastLandmarks?.profiles?.le?.p;
 const leAnchor=leSpot&&county?.taipeiZones?.includes('east')?api.geoToWorld(...leSpot):null;
 function siteTerrain(x,z){
   const river=Math.max(globalThis.A21NtpRiverLandmarks?.terrainWeight(api,x,z)??0,globalThis.A21TyModernLandmarks?.terrainWeight(api,x,z)??0);
   if(!leAnchor)return river;
   const r=Math.hypot(x-leAnchor[0],z-leAnchor[1]),v=Math.max(0,Math.min(1,(530-r)/280));
   return Math.max(river,v*v*(3-2*v));
 }
 const limits=[117.95,21.82,122.4,26.48];
 const tiles=new Map(), bRoot=new Group();bRoot.name='A21 外區建物 OpenStreetMap';m.scene.add(bRoot);
 const scope=window.A21DetailExtent?.install?.(api)||{contains:api.insideLegacy,added:()=>false,name:()=>'大台北＋桃園原區'};
 let terrain=null, transit=null, audit=null, buildings=true, poll=0, lastLabel='', oneBusy=false,pendingZoom=null,openTile='',fetchRoot=null,retry=0,first=false;
 function say(s){if(s!==lastLabel){lastLabel=s;label.textContent=s}}
 function region(x,z){
   const [lo,la]=api.worldToGeo(x,z);
   if(lo<limits[0]||lo>limits[2]||la<limits[1]||la>limits[3])return false;
   // Preserve authored Taipei/Taoyuan detail and its terrain in the already built area.
   if(county&&!county.legacy)return true;
   if(api.insideLegacy)return !api.insideLegacy(x,z);
   const [tx,tz]=api.geoToWorld(121.29,24.97);
   return Math.hypot(x,z)>21400&&Math.hypot(x-tx,z-tz)>29500;
 }
 const KL=[5000,-16000,22500,-5000];
 const inKL=(x,z)=>x>=KL[0]&&x<=KL[2]&&z>=KL[1]&&z<=KL[3];
 function legacyKL(){return !!m.region?.dem&&m.region.root.visible&&m.region.surface.visible&&m.camera.position.distanceTo(controls.target)<30000}
 function grade(x,z){
   if(legacyKL()&&inKL(x,z))return {key:'keelung-regional',y:m.region.ground(x,z)};
   const a=terrain?.surfaceAt?.(x,z);
   if(a)return a;
   if(!region(x,z)&&siteTerrain(x,z)<.005&&m.region?.dem)return {key:'regional',y:m.region.ground(x,z)};
   return null
 }
 function h(x,z){return grade(x,z)?.y??0}
 const reliable=(x,z)=>{const g=grade(x,z);return g&&Number.isFinite(g.y)&&!g.key.endsWith(':flat')?g:undefined};
 const nearDetails=api.LocalRoofDetails?new api.LocalRoofDetails(bRoot,h):null;
 if(nearDetails)nearDetails.root.name='外區輪廓｜近景屋頂、入口與陽台';
 const buildingsButton=document.getElementById('detail3d-buildings');
 let extraBuildingDetails=new URLSearchParams(location.search).has('detail3d');
 function syncBuildingsButton(){buildingsButton?.setAttribute('aria-pressed',String(extraBuildingDetails))}
 if(buildingsButton)buildingsButton.onclick=()=>{extraBuildingDetails=!extraBuildingDetails;syncBuildingsButton();updateNearDetails()};
 syncBuildingsButton();
 function updateNearDetails(){
  const p=controls.target;
  nearDetails?.update(m.camera,p,m.quality,extraBuildingDetails&&bRoot.visible&&scope.added(p.x,p.z)&&m.studio?.facade!==false,m.theme==='digital-twin');
 }
 function extentAt(x,z){return !!scope.added(x,z)||!!county&&!county.shared&&allows(x,z)&&region(x,z)}
 function yKey(p){
  const g=extentAt(p.x,p.z)?reliable(p.x,p.z):grade(p.x,p.z);
  return g?.key??'-'
 }
 function activeKmrStation(){const s=kmr?.inspect?.();return s?.visible&&s?.showStations?s.station:''}
 function signature(b){
   const r=b.gradeProbes??(b.gradeProbes=b.rows.filter((_,i)=>i%Math.max(1,Math.floor(b.rows.length/24))===0).slice(0,28));
   const terrainEpoch=b.added?':'+(terrain?.stats?.().surfaceRevision??0):'';
   return r.map(yKey).join('|')+terrainEpoch+(b.kmrAudit?'|'+activeKmrStation():'')+(b.tcmAudit?'|'+(tcm?.replacementCodes()||[]).join(','):'')+(b.hsrAudit?'|'+(hsr?.replacementCodes()||[]).join(','):'')+(b.kpmcAudit?'|'+(kpmc?.maskVersion()||0):'')+(b.tsmcAudit?'|t'+(tsmc?.revision()||0)+'/'+Number(buildings):'|b'+Number(buildings))+(b.communityAudit?'|c'+(community?.revision()||0):'')+'|ltn'+Number(longtan?.maskActive())+'|klstreet'+Number(zhongchuan?.maskActive())+Number(barcelona?.maskActive())+Number(shenao?.maskActive())+Number(ruifang?.maskActive())+Number(jiufen?.maskActive())+Number(chpt?.maskActive())+Number(xinfeng?.maskActive())+(zhongshan?.maskVersion()||0)+Number(yokohama?.maskActive())+Number(klhub?.maskActive())+'|khdetail'+khOverride.revision()+'|tcdetail'+tcOverride.revision()+'|tndetail'+tnOverride.revision()+'|ntpdetail'+ntpOverride.revision()+'|tpdetail'+tpOverride.revision()+'|tydetail'+tyOverride.revision()+'|hsland'+hsLandOverride.revision()+'|mlland'+mlLandOverride.revision()+'|kldetail'+klOverride.revision()+'|sci'+(globalThis.A21ScienceMuseum?.revision?.()||0)+'|tc7'+(globalThis.A21TcSeven?.revision?.()||0)
 }
 function removeMeshes(b){nearDetails?.unregister(b.key);for(const o of b.meshes||[]){o.removeFromParent();o.geometry.dispose()}b.meshes=[]}
 function remove(b){removeMeshes(b);tiles.delete(b.key)}
 async function prepareTiles(){
  if(openTile)return openTile;if(fetchRoot)return fetchRoot;
  fetchRoot=fetch('https://tiles.openfreemap.org/planet',{credentials:'omit',signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw Error('TileJSON '+r.status);return r.json()}).then(j=>{
    openTile=j.tiles.find(v=>v.startsWith('https://tiles.openfreemap.org/')&&v.includes('{x}'))||'';if(!openTile)throw Error('No tile endpoint');return openTile
  }).finally(()=>{fetchRoot=null}); return fetchRoot
 }
 async function build(b){
  oneBusy=true;tiles.set(b.key,b);
  try{
   const url=(await prepareTiles()).replace('{z}','14').replace('{x}',String(b.tx)).replace('{y}',String(b.ty));
   const r=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Building tile '+r.status);
   const original=api.decodeBuildings(await r.arrayBuffer(),b.tx,b.ty);
   if(tiles.get(b.key)!==b)return;
   let rows=original.filter(v=>allows(v.x,v.z)&&region(v.x,v.z)&&Array.isArray(v.pts)&&v.pts.length>=3&&v.pts.length<400&&!globalThis.A21CountyAudit?.omitAboveGround?.(v,b.tx,b.ty,api.worldToGeo)&&!globalThis.A21KeelungUrban?.maskLive?.(v,b.tx,b.ty));
   if(window.A21Street3D?.dedupCourts)rows=window.A21Street3D.dedupCourts(rows,r=>extentAt(r.x,r.z));
   if(community?.affected(b.tx,b.ty))rows=community.fillRows(rows,b.tx,b.ty);
   if(globalThis.A21TaichungAudit)rows=globalThis.A21TaichungAudit.fill(rows,b.tx,b.ty,api,scope);
   rows.sort((a,b)=>b.area-a.area);
   // In detail counties retain every eligible source footprint, not just the
   // largest 1,600 / 3,000 per tile. The legacy budget is unchanged elsewhere.
   const ordinaryBudget=m.quality==='low'?1600:3000;
   let ordinary=0;
   b.rows=rows.filter(row=>allows(row.x,row.z)&&(extentAt(row.x,row.z)||tsmc?.hasPossibleSite(row.x,row.z)||ordinary++<ordinaryBudget)).map(row=>{
     const current=rules?rules.classify(row):row;
     if(row.klcSnapshot&&current.profile){current.h=row.h;current.profile={...current.profile,heightStatus:row.klcHeightKind+'｜補入公開建物外框',estimated:row.klcHeightKind!=='OSM 高度'}}
     if(row.officialTaichung&&current.profile){current.h=row.h;current.profile={...current.profile,heightStatus:'臺中市公開樓層 '+row.officialTaichung.levels+' 層 × 3.2 m 推估；非實測',estimated:true}}
     return current
   });
   b.count=b.rows.length;b.added=b.rows.some(r=>extentAt(r.x,r.z));
   b.hsrAudit=b.tx<=13710&&b.tx>=13660;
   b.tcmAudit=b.ty>=7056&&b.ty<=7061&&b.tx>=13680&&b.tx<=13686;
   b.communityAudit=!!community?.affected(b.tx,b.ty);
   b.tsmcAudit=b.rows.some(row=>tsmc?.hasPossibleSite(row.x,row.z));
   b.kpmcAudit=b.ty>=7131&&b.ty<=7136&&b.tx>=13665&&b.tx<=13668;
   b.kmrAudit=b.ty>=7132&&b.ty<=7134&&b.tx>=13665&&b.tx<=13668;
   rebuild(b);
  }catch(e){b.retry=performance.now()+35000;console.warn('A21 national building tile',e.message)}
  finally{oneBusy=false}
 }
 function rebuild(b){
   if(!b.rows?.length)return;
   const current=signature(b);
   if(!/[^|\-]/.test(current))return;
   b.gradeKey=current;
   try{
    removeMeshes(b);
    const src=m.district?.nearMat;
    if(!src)return;
    // In the new area never extrude across an unloaded / flat DEM tile.
    // Once real terrain is visible, every footprint and courtyard vertex uses that same surface.
    const metro=b.kmrAudit?activeKmrStation():'';
    const taichung=b.tcmAudit?tcm?.replacementCodes()||[]:[],hsSites=b.hsrAudit?hsr?.replacementCodes()||[]:[];
    const ready=b.rows.filter(row=>{
      if(khOverride.maskRow(row))return false;
      if(tnOverride.maskRow(row))return false;
      if(ntpOverride.maskRow(row))return false;
      if(tpOverride.maskRow(row))return false;
      if(tyOverride.maskRow(row))return false;
      if(hsLandOverride.maskRow(row))return false;
      if(mlLandOverride.maskRow(row))return false;
      if(klOverride.maskRow(row))return false;
      if(tcOverride.maskRow(row))return false;
      if(globalThis.A21ScienceMuseum?.maskRow?.(row)||globalThis.A21TcSeven?.maskRow?.(row))return false;
      if(longtan?.maskRow(row)||zhongchuan?.maskRow(row)||barcelona?.maskRow(row)||shenao?.maskRow(row)||ruifang?.maskRow(row)||jiufen?.maskRow(row)||chpt?.maskRow(row)||xinfeng?.maskRow(row)||zhongshan?.maskRow(row)||yokohama?.maskRow(row)||klhub?.maskRow(row))return false;
      if(b.kpmcAudit&&kpmc?.maskRow(row))return false;
      if(b.communityAudit&&community?.maskRow(row))return false;
      if(b.kmrAudit&&globalThis.A21KMR?.maskBuilding?.(row,api.worldToGeo,metro))return false;
      if(taichung.length&&globalThis.A21KMR?.maskTC?.(row,api.worldToGeo,taichung))return false;
      if(hsSites.length&&globalThis.A21KMR?.maskHSR?.(row,api.worldToGeo,hsSites))return false;
      if(!extentAt(row.x,row.z))return true;
      if(!reliable(row.x,row.z))return false;
      return [row.pts,...(row.holes||[])].every(r=>r.every(v=>reliable(v[0],v[1])));
    });
    const own=b.tsmcAudit&&tsmc?ready.reduce((p,row)=>{const s=tsmc.category(row);if(s)p.push({...row,tsmcSite:s,tsmcConstruction:tsmc.isConstruction(row,s)});return p},[]):[];
    b.tsmcRows=own;
    b.readyRows=b.communityAudit?ready:[];
   const ownKeys=new Set(own.map(row=>row.pts));
    const standard=buildings?ready.filter(row=>!ownKeys.has(row.pts)):[];
    b.modelCount=standard.length+own.length;
    for(const raw of [own.filter(r=>!r.tsmcConstruction),own.filter(r=>r.tsmcConstruction)]){
      for(let at=0;at<raw.length;at+=650){
        const group=raw.slice(at,at+650),pending=group[0].tsmcConstruction;
        const geometry=api.buildGeometry(group,h),mesh=new Mesh(geometry,pending?tsmc.underConstruction:tsmc.neutral);
        mesh.userData.nativeFootprints=group;mesh.name=pending?'台積電外框｜開放圖資註記施工':'台積電廠區內公開地上建築';mesh.receiveShadow=true;
        b.meshes.push(mesh);bRoot.add(mesh);
      }
    }
    const groups=rules?[standard.filter(r=>!r.profile.estimated),standard.filter(r=>r.profile.estimated)]:[standard];
    if(nearDetails){
      const eligible=standard.filter(r=>extentAt(r.x,r.z)&&!r.baseH&&!r.holes?.length&&r.h>=4&&r.h<=100);
      if(eligible.length)nearDetails.register(b.key,eligible);
    }
    for(const [k,rows] of groups.entries()){if(!rows.length)continue;
       // Bound an individual GPU upload without silently dropping smaller buildings.
       for(let start=0;start<rows.length;start+=1400){
       const batch=rows.slice(start,start+1400);
       const g=api.buildGeometry(batch,h), mesh=new Mesh(g,k===1&&showEstimated?estimateTint:src);
       mesh.name=k===1?'公開建物量體（高度推估）':'公開建物量體（圖資高度）';
       mesh.userData.nativeFootprints=batch;mesh.userData.estimate=k===1;
       mesh.receiveShadow=true;mesh.castShadow=false;mesh.matrixAutoUpdate=false;
       b.meshes.push(mesh);bRoot.add(mesh)
       }
    }
    b.rebuildAfter=Number.POSITIVE_INFINITY
   }catch(e){b.rebuildAfter=Number.POSITIVE_INFINITY;console.warn('National building geometry',e.message)}
 }
 function updateBuildings(){
   const p=controls.target, distance=m.camera.position.distanceTo(p), outside=region(p.x,p.z)||[[-1850,0],[1850,0],[0,-1850],[0,1850]].some(([x,z])=>region(p.x+x,p.z+z));
   bRoot.visible=viewAllowed(p.x,p.z)&&(buildings||tsmc?.near(p.x,p.z))&&outside&&distance<8600&&!m.studio?.rail?.isolated;
   if(!bRoot.visible){for(const b of tiles.values())remove(b);return}
   const [lo,la]=api.worldToGeo(p.x,p.z), tx=16384*(lo+180)/360, ty=8192*(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI);
   let cells=[];
   const reach=distance>5000?1.19:1.39;
   for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const x=Math.floor(tx)+dx,y=Math.floor(ty)+dy,d=Math.hypot(x+.5-tx,y+.5-ty);if(d<reach)cells.push({tx:x,ty:y,key:x+'/'+y,d})}
   if(county&&!county.shared)cells=cells.sort((a,b)=>a.d-b.d).slice(0,m.quality==='high'?7:4);
   for(const [k,v] of tiles)if(!cells.some(c=>c.key===k)||v.retry&&performance.now()>v.retry)remove(v);
   const fresh=cells.sort((a,b)=>a.d-b.d).find(c=>!tiles.has(c.key));if(fresh&&!oneBusy)void build(fresh);
   for(const b of tiles.values())if(b.rows?.length&&b.gradeKey!==signature(b)&&/[^|\-]/.test(signature(b))){rebuild(b);break}
 }
 const buttons={roads:'native-roads',rail:'native-rail',ports:'native-ports',buildings:'native-buildings'};
 const state={roads:false,rail:false,ports:false,buildings:true};
 function button(k){document.getElementById(buttons[k])?.setAttribute('aria-pressed',String(state[k]))}
 function stopOtherFlights(){
   m.route?.toggle?.(false);m.cameraRig.setAutoOrbit(false);if(m.studio?.tracking)m.studio.close?.(false);m.cameraRig.districtFitActive=false;
   controls.maxDistance=950000;controls.maxTargetRadius=880000
 }
 const usualPolarLimit=controls.maxPolarAngle;
 function go({lon,lat,height=1060,national=false,approach,terrainHint,targetAbove=0,cameraPoint,eyeAboveGround=6,keepTaoSolo=false}){
   if(!keepTaoSolo)taoSolo?.exit?.();
   picked=null;document.getElementById('native-building-info').textContent='';stopOtherFlights();const [x,z]=api.geoToWorld(lon,lat);
   const ground=national?0:(reliable(x,z)?.y??terrainHint??h(x,z));
   const p=new Vector3(x,ground+targetAbove,z);let pos=new Vector3(x+height*(national?0:approach?.[0]??.58),p.y+height,z+height*(national?.09:approach?.[1]??.72));
   controls.maxPolarAngle=usualPolarLimit;
   if(!national&&Array.isArray(cameraPoint)&&cameraPoint.length===2&&cameraPoint.every(Number.isFinite)){
     const [cx,cz]=api.geoToWorld(...cameraPoint),base=reliable(cx,cz)?.y??ground;
     pos=new Vector3(cx,base+Math.max(2,Math.min(16,eyeAboveGround)),cz);
     controls.maxPolarAngle=Math.max(usualPolarLimit,Math.atan2(Math.hypot(cx-x,cz-z),pos.y-p.y)+.01);
   }
   if(countyBooting&&county&&!county.shared&&Math.hypot(controls.target.x-x,controls.target.z-z)>5800){
     m.cameraRig.cancelTransition();m.camera.position.copy(pos);controls.target.copy(p);controls.update();
   }else m.cameraRig.flyTo(pos,p,1.5);
 }
 window.a21NativeGo=go;
 function goNation(){go({lon:120.33,lat:24.13,height:735000,national:true});nation.open=true}
 function comparisonCamera(){
   const p=controls.target,c=m.camera.position;
   const [lng,lat]=api.worldToGeo(p.x,p.z);
   const horizontal=Math.hypot(c.x-p.x,c.z-p.z),dist=Math.hypot(horizontal,c.y-p.y);
   return {lng,lat,range:Math.max(160,Math.min(9000,dist)),heading:(360+Math.atan2(p.x-c.x,c.z-p.z)*180/Math.PI)%360,tilt:Math.max(20,Math.min(80,Math.atan2(horizontal,Math.max(.5,c.y-p.y))*180/Math.PI))};
 }
 function openEarth(){
   const p=controls.target,[lon,lat]=picked?api.worldToGeo(picked.x,picked.z):api.worldToGeo(p.x,p.z),d=Math.min(900000,Math.max(180,m.camera.position.distanceTo(p)*1.4));
   window.open('https://earth.google.com/web/@'+lat.toFixed(6)+','+lon.toFixed(6)+',0a,'+Math.round(d)+'d,35y,0h,45t,0r','_blank','noopener,noreferrer')
 }
 const signed=document.getElementById('native-estimates'), inspect=document.getElementById('native-building-info');
 if(signed)signed.onclick=()=>{showEstimated=!showEstimated;signed.setAttribute('aria-pressed',String(showEstimated));
   for(const mesh of bRoot.children)if(mesh.userData.estimate)mesh.material=showEstimated?estimateTint:m.district.nearMat
 };
 if(rules&&Vector2&&Raycaster){
   const canvas=m.renderer.domElement, ray=new Raycaster();
   canvas.addEventListener('pointerdown',e=>{if(e.isPrimary!==false)pickStart=[e.clientX,e.clientY]});
   canvas.addEventListener('pointerup',e=>{
      if(taoSolo?.active()||!pickStart||e.isPrimary===false||!bRoot.visible||!bRoot.children.length)return;
      const d=Math.hypot(e.clientX-pickStart[0],e.clientY-pickStart[1]);pickStart=null;if(d>6)return;
      const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
      ray.setFromCamera(new Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),m.camera);
      for(const hit of ray.intersectObjects(bRoot.children,false)){
        const row=rules.hit(hit.point.x,hit.point.z,hit.object.userData.nativeFootprints||[]);
        if(!row)continue;const a=row.profile; picked=row;
        inspect.textContent=(row.tsmcSite?row.tsmcSite.name+'｜公開外框'+(row.tsmcConstruction?'（圖資註記施工）':'')+'｜':'')+a.category+'｜模型 '+row.h.toFixed(1)+' m｜'+a.heightStatus+'；外牆：'+a.facade+'（示意）'+(a.sourceColor?'，保留圖資顏色。':'。');
        break
      }
   })
 }
 document.getElementById('native-overview').onclick=goNation;
 document.getElementById('native-earth').onclick=openEarth;
 document.getElementById('native-bridge').onclick=()=>{picked=null;if(inspect)inspect.textContent='';if(!transit){say('淡江大橋圖資仍在準備');return}if(ntpriver)ntpriver.focus('bridge');else{stopOtherFlights();transit.focusBridge()}nation.open=true};
 if(!county)document.getElementById('native-counties').onchange=e=>{const v=e.target.value;if(!v)return;const [lon,lat]=v.split(',').map(Number);go({lon,lat})};
 for(const [k,id] of Object.entries(buttons))document.getElementById(id).onclick=async()=>{state[k]=!state[k];button(k);
  if(k==='buildings'){buildings=state[k];return}
  try{
   if(k==='roads'&&terrain?.setRoads)terrain.setRoads(state[k]);
   if(k==='rail'&&transit?.toggleRail)await transit.toggleRail(state[k]);
   if(k==='ports'&&transit?.togglePorts)transit.togglePorts(state[k]);
  }catch(e){state[k]=false;button(k);say('此圖層暫時無法載入');console.warn(e)}
 };
 const originalGround=m.terrain.heightAt?.bind(m.terrain);
 terrain=window.installA21NationTerrain?.({...api,legacyKeelungBounds:KL,legacyKeelungHeight:(x,z)=>m.region.ground(x,z),
   blendOriginalHeight:(x,z)=>{const w=siteTerrain(x,z);return w>.005&&w<.995},
   originalHeightAt:(x,z,raw)=>{
    if(region(x,z))return undefined;
    const wt=siteTerrain(x,z),original=m.region?.ground?.(x,z)??originalGround?.(x,z);
    return wt>.995&&Number.isFinite(raw)?raw:wt>.005&&Number.isFinite(raw)&&Number.isFinite(original)?original+(raw-original)*wt:original;
   }})||null;
 m.nationalTerrain=terrain;
 transit=window.installA21NationTransport?.(api)||null;
 audit=window.A21CountyAudit?.install?.(api,{go,ground:h})||null;
 const taipei=window.A21TaipeiDetail?.install?.(api,go)||null;
 const keelung=window.A21KeelungUrban?.install?.(api,{go,ground:(x,z)=>grade(x,z)?.y})||null;
 const ships=window.A21KeelungShips?.install?.(api,{go})||null;
 const fuxing=window.A21Fuxing?.install?.(api,{go,grade})||null;
 const dagang=window.A21Dagang?.install?.(api,{go})||null;
 const kmr=window.A21KMR?.install?.(api,{go,grade})||null;
 const tcm=window.A21KMR?.install?.(api,{go,grade,system:"taichung"})||null;
 const hsr=window.A21KMR?.install?.(api,{go,grade,system:'hsr'})||null;
 const fwy=window.A21Freeway?.install?.(api,{go,goNation,grade})||null;
 const venues=window.A21Venues?.install?.(api,{go,goNation,grade})||null;
 const kpmc=window.A21Kpmc?.install?.(api,{go,grade,kmr})||null;
 const tsmc=window.A21Tsmc?.install?.(api,{go,goNation,grade})||null;
 const shenaoStreetCenter=window.A21ShenaoComplex?.site;
 const shenaoStreetPoint=shenaoStreetCenter?api.geoToWorld(shenaoStreetCenter.lon,shenaoStreetCenter.lat):null;
 const extraRuiStreets=Object.fromEntries(Object.entries(window.A21RuifangAudits||{}).map(([key,v])=>[key,api.geoToWorld(v.complex.site.lon,v.complex.site.lat)]));
 const ruiStreetScope=(x,z)=>{const p=extraRuiStreets[globalThis.a21YangmeiSelected];return !!p&&Math.hypot(x-p[0],z-p[1])<=1050};
 const shenaoStreetScope=(x,z)=>!!shenaoStreetPoint&&globalThis.a21YangmeiSelected==='shenao'&&Math.hypot(x-shenaoStreetPoint[0],z-shenaoStreetPoint[1])<=1950;
 const fNew=window.A21XinfengComplex?.site;
 const fNewWorld=fNew?api.geoToWorld(fNew.lon,fNew.lat):null;
 const xinfengSelected=()=>globalThis.a21YangmeiSelected==='xinfeng';
 const withinXinfeng=(x,z)=>xinfengSelected()&&!!fNewWorld&&Math.hypot(x-fNewWorld[0],z-fNewWorld[1])<1000;
 const avoidLines=(window.A21XinfengData?.rejectRoadSections||[]).map(v=>({pts:(v.points||[]).map(p=>api.geoToWorld(...p)),width:5,flags:0})).filter(v=>v.pts.length>1);
 const avoidIndex=avoidLines.length?window.A21Street3D?.roadIndex?.(avoidLines):null;
 const dengRows=(window.A21XinfengComplex?.buildings||[]).filter(x=>x.community==='denghui').map(x=>x.ring.map(p=>api.geoToWorld(...p)));
 const inSurface=(x,y,r)=>{let b=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [u,v]=r[i],[w,z]=r[j];if((v>y)!==(z>y)&&x<(w-u)*(y-v)/(z-v)+u)b=!b}return b};
 const omitXinfengRoad=(a,b,c,sub)=>xinfengSelected()&&!!avoidIndex&&['service','minor','path'].includes(c)&&avoidIndex(a,b,false,4)&&dengRows.some(r=>inSurface((a[0]+b[0])*.5,(a[1]+b[1])*.5,r));
 const streetScope={...scope,contains:(x,z)=>viewAllowed(x,z)&&(scope.contains(x,z)||extentAt(x,z)||shenaoStreetScope(x,z)||ruiStreetScope(x,z)||withinXinfeng(x,z)),name:(x,z)=>withinXinfeng(x,z)?'基隆新豐街':shenaoStreetScope(x,z)?'瑞芳建基路與深澳':scope.name(x,z)};
 const street3d=window.A21Street3D?.install?.(api,{grade,scope:streetScope,openTiles:prepareTiles,officialRailOn:()=>transit?.state?.rail===true||!!kmr?.root.visible,omitStationLine:(a,b,k,s)=>tcstation?.omitLine(a,b,k,s),omitStationArea:(p,k)=>tcstation?.omitArea(p,k),omitAuthoredRoad:(a,b,c,sub,structure)=>ntpriver?.omitRoad(a,b,c,sub,structure)||oldtown?.omitRoad(a,b,c,structure)||dagang?.omitRoad(a,b,c,sub)||fwy?.covers(a,b,c)||omitXinfengRoad(a,b,c,sub),specialRoads:()=>fwy?.local.visible&&fwy?.root.visible||xinfengSelected(),omitAuthoredFacility:(x,z,k)=>tpskh?.omitFacility(x,z,k)||tpcore?.omitFacility(x,z,k)||pres?.omitFacility(x,z,k)||xinyi?.omitFacility(x,z,k)||daan?.omitFacility(x,z,k)||dome?.omitFacility(x,z,k)||nccu?.omitFacility(x,z,k),facilityRevision:()=>(tcstation?.revision()||0)*1048576+(tpskh?.revision()||0)*4096+(tpcore?.facilityRevision()||0)+(pres?.facilityRevision()||0)*2+(xinyi?.facilityRevision()||0)*4+(daan?.facilityRevision()||0)*8+(dome?.facilityRevision()||0)*16+(nccu?.facilityRevision()||0)*32+(oldtown?.bridge()?64:0)+(ntpriver?.bridgeActive()?128:0)})||null;
 const community=window.A21KeelungCommunities?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const yuemu=window.A21Yuemu?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const alila=window.A21Alila?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const sakura=window.A21Sakura?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const oxford=window.A21Oxford3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const apple=window.A21Apple3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const longtan=window.A21Longtan3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const zhongchuan=window.A21Zhongchuan3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const barcelona=window.A21Barcelona3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const shenao=window.A21Shenao3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const ruifang=window.A21Ruifang3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const jiufen=window.A21Jiufen3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const chpt=window.A21Chpt3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const xinfeng=window.A21Xinfeng3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const zhongshan=window.A21ZhongshanCommunities3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const yokohama=window.A21Yokohama3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const klhub=window.A21KlHub3D?.install?.(api,{go,grade,streets:()=>street3d})||null;
 const tpDist=api.geoToWorld(121.5192,25.04835),prDist=api.geoToWorld(121.51342,25.03983);
 const xyDist=api.geoToWorld(121.56522,25.03481), daDist=api.geoToWorld(121.53854,25.03261);
 const dmDist=api.geoToWorld(121.5599,25.0414);
 const districtOwner=(x,z)=>{
  const xy=Math.hypot(x-xyDist[0],z-xyDist[1]),da=Math.hypot(x-daDist[0],z-daDist[1]),dm=Math.hypot(x-dmDist[0],z-dmDist[1]);
  const [lo,la]=api.worldToGeo(x,z);
  const xinyiCivic=lo>121.56045&&lo<121.5801&&la<25.0466&&la>25.0377;
  if(lo>=121.563&&lo<121.610&&la>=24.977&&la<25.014)return 'nccu';
  if(lo>=120.620&&lo<120.653&&la>=24.154&&la<=24.178)return 'tc7';
  if(lo>=120.653&&lo<120.675&&la>=24.146&&la<=24.1665)return 'sci';
  if(lo>=121.5605&&lo<121.583&&la>=25.0509&&la<25.0649)return 'minsheng';
  if(lo>=121.542&&lo<121.578&&la>=25.0685&&la<25.098)return 'miramar';
  if(lo>=121.4928&&lo<121.5089&&la>=25.025&&la<25.0415)return 'wanhua';
  if(lo>=121.53025&&lo<121.53285&&la>=25.04415&&la<25.04675)return 'daan';
  if(lo>=121.52732&&lo<121.53020&&la>=25.04358&&la<25.04565)return 'daan'; // Huashan 1914 grounds, not the surrounding Zhongshan district
  if(lo>=121.5257&&lo<121.53315&&la>=25.0435&&la<25.049)return 'zsphoto';
  if(lo>=121.516&&lo<121.5373&&la>=25.0490&&la<25.0658)return 'zsphoto';
  if(lo>=121.482&&lo<121.5395&&la>=25.0592&&la<25.095)return 'north';
  if(lo>=121.300&&lo<121.327&&la>=24.975&&la<25.005)return 'taocity';
  if(lo>=121.5478&&lo<121.5550&&la>=25.0119&&la<25.0173)return 'daan';
  if(lo>=121.5428&&lo<121.5512&&la>=25.0161&&la<25.0254)return 'daan';
  if(lo>=121.5140&&lo<121.5428&&la>=25.0070&&la<25.0254)return 'daan';
  if(lo>=121.5348&&lo<121.5588&&la>=25.04695&&la<25.059)return 'daan';
  if(lo>=121.5112&&lo<121.5372&&la>=25.0200&&la<25.03715)return 'daan';
  if(lo>=121.5201&&lo<121.55730&&la>=25.0348&&la<25.04725)return 'daan';
  return !xinyiCivic&&dm<1110&&dm+14<Math.min(xy,da)?'dome':xy<1820?'xinyi':da<1090?'daan':Math.hypot(x-prDist[0],z-prDist[1])+5<Math.hypot(x-tpDist[0],z-tpDist[1])?'pres':'tpc';
 };
 const tpcore=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,owns:(x,z)=>districtOwner(x,z)==='tpc'})||null;
 const pres=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'pres',owns:(x,z)=>districtOwner(x,z)==='pres'})||null;
 const xinyi=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'xinyi',owns:(x,z)=>districtOwner(x,z)==='xinyi'})||null;
 const daan=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'daan',owns:(x,z)=>districtOwner(x,z)==='daan'})||null;
 const dome=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'dome',owns:(x,z)=>districtOwner(x,z)==='dome'})||null;
 const north=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'north',owns:(x,z)=>districtOwner(x,z)==='north'})||null;
 const taocity=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'taocity',owns:(x,z)=>districtOwner(x,z)==='taocity'})||null;
 const jianRiver=globalThis.A21JianRiver?.install?.(api,{go})||null;
 const wanhua=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'wanhua',owns:(x,z)=>districtOwner(x,z)==='wanhua'})||null;
 const zsphoto=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'zsphoto',owns:(x,z)=>districtOwner(x,z)==='zsphoto'})||null;
 const sci=window.A21TpCore?.install?.(api,{go,grade,terrainEpoch:()=>terrain?.stats?.().surfaceRevision??0,streets:()=>street3d,regionID:'sci',owns:(x,z)=>districtOwner(x,z)==='sci'})||null;
 const tc7=window.A21TpCore?.install?.(api,{go,grade,terrainEpoch:()=>terrain?.stats?.().surfaceRevision??0,streets:()=>street3d,regionID:'tc7',owns:(x,z)=>districtOwner(x,z)==='tc7'})||null;
 const miramar=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'miramar',owns:(x,z)=>districtOwner(x,z)==='miramar'})||null;
 const minsheng=window.A21TpCore?.install?.(api,{go,grade,streets:()=>street3d,regionID:'minsheng',owns:(x,z)=>districtOwner(x,z)==='minsheng'})||null;
 const nccu=window.A21TpCore?.install?.(api,{go,grade,terrainEpoch:()=>terrain?.stats?.().surfaceRevision??0,streets:()=>street3d,regionID:'nccu',owns:(x,z)=>districtOwner(x,z)==='nccu'})||null;
 const tpmetro=globalThis.A21TpMetro?.attach(api,{go,core:tpcore})||null;
 const tpexits=globalThis.A21TpExits?.attach(api,{go,grade,metro:()=>tpmetro})||null;
 const districts={nccu,tpc:tpcore,pres,xinyi,daan,dome,north,taocity,wanhua,zsphoto,sci,tc7,miramar,minsheng};
 taoSolo=globalThis.A21TaoIsolate?.install?.(api,{xinyi,go})||null;
 const legacyComponents=globalThis.A21LegacyComponents?.install?.(api,{xinyi})||null;
 const river=window.A21RiverDetail?.install?.(api,{go})||null;
 const fuhe=globalThis.A21FuheBridge?.install?.(api,{go})||null;
 function focusMaishuai(id="site"){
   const p=window.A21MaishuaiView||{lon:121.57204,lat:25.05449,height:418,approach:[-.14,-1.35],targetAbove:8};
   if(river)river.focus(id);else go(p);nation.open=true;
   const note=document.getElementById('a21-maishuai-note');if(note)note.hidden=false;
   const pane=document.getElementById('detail3d-panel');if(pane)pane.open=true;
 }
 function updateTaipeiDistrict(){
   const t=controls.target,owner=viewAllowed(t.x,t.z)?districtOwner(t.x,t.z):null;
   for(const [key,site] of Object.entries(districts))if(key!==owner)site?.deactivate?.();
   districts[owner]?.update?.();
 }
 function openExistingCruise(){
   if(!ships)return false;
   ships.open('west');document.getElementById('kl-ship-play')?.click();return true;
 }
 const detailPlaces=Object.freeze({
   oxford:{lon:121.17313,lat:24.90155,height:120,approach:[-.85,.76]},
   taipei:{lon:121.5171,lat:25.0477,height:430},keelung:{lon:121.7398,lat:25.1295,height:430},
   fuxing:{lon:121.7258799,lat:25.1487798,height:395},taoyuan:{lon:121.3133,lat:24.989,height:430},
   hsinchu:{lon:120.9717,lat:24.8016,height:405},zhubei:{lon:121.009228,lat:24.839127,height:430},
   hsr:{lon:121.04015,lat:24.80764,height:430},
   miaoli:{lon:120.822267,lat:24.569231,height:425},
   sanyi:{lon:120.7733,lat:24.4149,height:485},
   taichung:{lon:120.686869,lat:24.137066,height:435},
   changhua:{lon:120.538205,lat:24.081672,height:425},
   bagua:{lon:120.552,lat:24.078,height:480},
   "chiayi":{lon:120.441586,lat:23.479902,height:415},
   "chiayi-hsr":{lon:120.323789,lat:23.459236,height:445},
   "tainan":{lon:120.213325,lat:22.997138,height:425},
   "kaohsiung":{lon:120.302557,lat:22.639531,height:425},
   "kaohsiung-harbor":{lon:120.2735,lat:22.6198,height:490},
   "pingtung":{lon:120.486127,lat:22.668853,height:425},
   "donggang":{lon:120.444263,lat:22.468623,height:450},
   "taitung":{lon:121.122433,lat:22.793462,height:425},
   "hualien":{lon:121.60095,lat:23.992639,height:425},
   "yilan":{lon:121.75831,lat:24.754558,height:425},
   "alishan":{lon:120.804344,lat:23.510001,height:445,terrainHint:2225},
   "tainan-temple":{lon:120.20453945,lat:22.99064683,height:430},
   "hualien-town":{lon:121.60832047,lat:23.97625139,height:430},
   "fugang":{lon:121.19165,lat:22.790925,height:470}
 });
 const place=document.getElementById('detail3d-place');if(place)place.onchange=()=>{if(place.value==='taichung'&&tcstation)tcstation.focus('overview');else if(place.value==='maishuai')focusMaishuai();else if(place.value==='north'&&north)north.focus();else if(place.value==='nccu'&&nccu)nccu.focus('photo-64');else if(place.value==='minsheng'&&minsheng)minsheng.focus();else if(place.value==='miramar'&&miramar)miramar.focus();else if(place.value==='tc7'&&tc7)tc7.focus();else if(place.value==='sci'&&sci)sci.focus();else if(place.value==='wanhua'&&wanhua)wanhua.focus();else if(place.value==='zsphoto'&&zsphoto)zsphoto.focus();else if(place.value==='taocity'&&taocity)taocity.focus();else if(place.value==='dome'&&dome)dome.focus();else if(place.value==='xinyi'&&xinyi)xinyi.focus();else if(place.value==='daan'&&daan)daan.focus();else if(place.value==='pres'&&pres)pres.focus();else if(place.value==='kpmc'&&kpmc)kpmc.focus();else if((place.value==='tpcore'||place.value==='taipei')&&tpcore)tpcore.focus(place.value==='taipei'?'main':'site');else if(place.value==='klhub'&&klhub)klhub.focus();else if(place.value==='yokohama'&&yokohama)yokohama.focus();else if(place.value==='zhongshan'&&zhongshan)zhongshan.focus();else if(place.value==='xinfeng'&&xinfeng)xinfeng.focus();else if(place.value==='chpt'&&chpt)chpt.focus();else if(place.value==='shenao'&&shenao)shenao.focus();else if(place.value==='zhongchuan'&&zhongchuan)zhongchuan.focus();else if(place.value==='barcelona'&&barcelona)barcelona.focus();else if(place.value==='longtan'&&longtan)longtan.focus();else if(place.value==='apple'&&apple)apple.focus();else if(place.value==='sakura'&&sakura)sakura.focus();else if(place.value==='alila'&&alila)alila.focus();else if(place.value==='yuemu'&&yuemu)yuemu.focus();else if(place.value==='keelung-community'&&community)community.focus('xinyi');else if(detailPlaces[place.value])go(detailPlaces[place.value])};
 const maishuaiClose=document.getElementById('a21-maishuai-junction');if(maishuaiClose)maishuaiClose.onclick=()=>focusMaishuai('junction');
 let showBase;
 function attachHeight(){
  if(!m.terrain.heightAt||m.terrain.heightAt===pendingZoom)return;
  const old=m.terrain.heightAt.bind(m.terrain);
  pendingZoom=(x,z)=>legacyKL()&&inKL(x,z)?m.region.ground(x,z):region(x,z)||siteTerrain(x,z)>.005?(grade(x,z)?.y??old(x,z)):old(x,z);
  m.terrain.heightAt=pendingZoom
 }
 const klwest=globalThis.A21KlWestLandmarks?.install(api,{go,grade,state,existing:()=>keelung})||null;
 const kleast=globalThis.A21KlEastLandmarks?.install(api,{go,grade,state,keelung})||null;
 const klnmmst=globalThis.A21KlNmmst?.install(api,{go,grade,state})||null;
 const klOverrides=[kleast,klwest,klnmmst].filter(Boolean);
 const klOverride={maskRow:r=>klOverrides.some(o=>o.maskRow(r)),revision:()=>klOverrides.map(o=>o.revision()).join("/")};
 const klcity=globalThis.A21KlCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:klOverride})||null;
 const taiwantower=globalThis.A21TaiwanTower?.install(api,{go,grade,state})||null;
 const tcplaces=globalThis.A21TcPlaces?.install(api,{go,grade,state})||null;
 const oldtown=globalThis.A21TcOldTown?.install(api,{go,grade,state})||null;
 const tcres=globalThis.A21TcResidential?.install(api,{go,grade,state})||null;
 const tcstation=globalThis.A21TcStation?.install(api,{go,grade,state,street3d})||null;
 const tcarch=globalThis.A21TcArchitecture?.install(api,{go,grade,state})||null;
 const smarttower=globalThis.A21TcSmartTower?.install(api,{go,grade,state})||null;
 const tcOverrides=[taiwantower,smarttower,tcstation,tcarch,tcres,oldtown,tcplaces].filter(Boolean);
 const tcOverride={maskRow:r=>tcOverrides.some(o=>o.maskRow(r)),revision:()=>tcOverrides.map(o=>o.revision()).join("/")};
 const weiwuying=globalThis.A21Weiwuying?.install(api,{go,grade,state,kmr})||null;
 const khwaterfront=globalThis.A21KhWaterfront?.install(api,{go,grade,state,kmr})||null;
 const khcivic=globalThis.A21KhCivic?.install(api,{go,grade,state,kmr,kpmc,transit})||null;
 const khheritage=globalThis.A21KhHeritage?.install(api,{go,grade,state})||null;
 const khOverrides=[weiwuying,khheritage,khcivic,khwaterfront].filter(Boolean);
 const khOverride={maskRow:r=>khOverrides.some(o=>o.maskRow(r)),revision:()=>khOverrides.map(o=>o.revision()).join('/')};
 const tnlandmarks=globalThis.A21TnLandmarks?.install(api,{go,grade,state})||null;
 const tnoldcity=globalThis.A21TnOldCity?.install(api,{go,grade,state})||null;
 const tnOverrides=[tnoldcity,tnlandmarks].filter(Boolean);
 const tnOverride={maskRow:r=>tnOverrides.some(o=>o.maskRow(r)),revision:()=>tnOverrides.map(o=>o.revision()).join("/")};
 const ntpriver=globalThis.A21NtpRiverLandmarks?.install(api,{go,grade,state})||null;
 const ntpculture=globalThis.A21NtpCultureLandmarks?.install(api,{go,grade,state})||null;
 const ntptphosp=globalThis.A21NtpTaipeiHospital?.install(api,{go,grade,state})||null;
 const ntpzxhosp=globalThis.A21NtpZxHosp?.install(api,{go,grade,state})||null;
 const ntpOverrides=[ntpzxhosp,ntpculture,ntpriver,ntptphosp].filter(Boolean);
 const ntpOverride={maskRow:r=>ntpOverrides.some(o=>o.maskRow(r))||[ruifang,jiufen].some(o=>o?.maskRow(r)),revision:()=>ntpOverrides.map(o=>o.revision()).join('/')+':'+Number(ruifang?.maskActive())+':'+Number(jiufen?.maskActive())};
 const tpnorthland=globalThis.A21TpNorthLandmarks?.install(api,{go,grade,state})||null;
 const tpwestland=globalThis.A21TpWestLandmarks?.install(api,{go,grade,state,pres,daan})||null;
 const tpeastland=globalThis.A21TpEastLandmarks?.install(api,{go,grade,state,existing:{xinyi,dome}})||null;
 const ntuh=globalThis.A21Ntuh?.install(api,{go,grade,state})||null;
 const tpcompal=globalThis.A21TpCompal?.install(api,{go,grade,state})||null;
 const tpnvidia=globalThis.A21TpNvidia?.install(api,{go,grade,state})||null;
 const tpnscience=globalThis.A21TpnScience?.install(api,{go,grade,state,venues})||null;
 const tpnpalace=globalThis.A21TpnPalace?.install(api,{go,grade,state,venues})||null;
 const tpntu100=globalThis.A21TpNtu100?.install(api,{go,grade,state})||null;
 const tpzoo=globalThis.A21TpZoo?.install(api,{go,grade,state,nccu})||null;
 const zooanimals=globalThis.A21ZooAnimals?.install(api,{go,grade,zoo:tpzoo})||null;
 const tpshipai=globalThis.A21TpShipai?.install(api,{go,grade,state})||null;
 const tpskh=globalThis.A21Tpskh?.install(api,{go,grade,state})||null;
 const tprecent=globalThis.A21TpRecent?.install(api,{go,grade,state})||null;
 const ssnorth=globalThis.A21SsNorth?.install(api,{go,grade,state})||null;
 const tpsongshan=globalThis.A21TpSongshan?.install(api,{go,grade,state})||null;
 const tpnangang=globalThis.A21TpNangang?.install(api,{go,grade,state})||null;
 const tplalaport=globalThis.A21TpLalaport?.install(api,{go,grade,state})||null;
 const tplalaprec=globalThis.A21TpLalaprec?.install(api,{go,grade,state})||null;
 const tpOverrides=[tplalaport,tplalaprec,tpnangang,tpsongshan,ssnorth,tprecent,tpskh,tpshipai,ntuh,tpzoo,tpntu100,tpcompal,tpnpalace,tpnscience,tpnorthland,tpwestland,tpeastland].filter(Boolean);
 const tpOverride={maskRow:r=>tpOverrides.some(o=>o.maskRow?.(r)),revision:()=>tpOverrides.map(o=>o.revision?.()||0).join('/')};
 const tymodern=globalThis.A21TyModernLandmarks?.install(api,{go,grade,state})||null;
 const tycivic=globalThis.A21TyCivicLandmarks?.install(api,{go,grade,state})||null;
 const tyheritage=globalThis.A21TyHeritageLandmarks?.install(api,{go,grade,state})||null;
 const tyOverrides=[tymodern,tycivic,tyheritage].filter(Boolean);
 const tyOverride={maskRow:r=>tyOverrides.some(o=>o.maskRow?.(r)),revision:()=>tyOverrides.map(o=>o.revision?.()||0).join('/')};
 const hcland=globalThis.A21HcLandmarks?.install(api,{go,grade,state,hsr})||null;
 const hsculture=globalThis.A21HsCultureLandmarks?.install(api,{go,grade,state})||null;
 const hsLandOverrides=[hcland,hsculture].filter(Boolean);
 const hsLandOverride={maskRow:r=>hsLandOverrides.some(o=>o.maskRow?.(r)),revision:()=>hsLandOverrides.map(o=>o.revision?.()||0).join('/')};
 const mlland=globalThis.A21MlLandmarks?.install(api,{go,grade,state})||null;
 const mlheritage=globalThis.A21MlHeritageLandmarks?.install(api,{go,grade,state})||null;
 const mlLandOverrides=[mlland,mlheritage].filter(Boolean);
 const mlLandOverride={maskRow:r=>mlLandOverrides.some(o=>o.maskRow?.(r)),revision:()=>mlLandOverrides.map(o=>o.revision?.()||0).join('/')};
 const regionCities={ntpcity:globalThis.A21NtpCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:ntpOverride})||null,tycity:globalThis.A21TyCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:tyOverride})||null,hccity:globalThis.A21HcCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:hsLandOverride})||null,hscounty:globalThis.A21HsCounty?.install(api,{go,grade,state,street3d,bRoot,terrain,override:hsLandOverride})||null,mlcity:globalThis.A21MlCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:mlLandOverride})||null,tccity:globalThis.A21TcCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:tcOverride})||null,tncity:globalThis.A21TnCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:tnOverride})||null,khcity:globalThis.A21KhCity?.install(api,{go,grade,state,street3d,bRoot,terrain,override:khOverride})||null};
 globalThis.a21Nation={klLegacy:{mask:id=>klOverrides.some(o=>o.maskLegacy?.(id)),maskRow:r=>klOverride.maskRow(r),revision:()=>klOverride.revision()},tcLegacy:{mask:id=>tcOverrides.some(o=>o.maskLegacy?.(id)),revision:()=>tcOverrides.filter(o=>o.maskLegacy).map(o=>o.revision()).join('/')},manager:m,grade,tpskh,tpmetro,tpexits,ntuh,klcity,klnmmst,mlland,mlheritage,hcland,hsculture,tymodern,tycivic,tyheritage,tpcompal,tpnvidia,tpnscience,tpnpalace,tpnorthland,tpwestland,tpeastland,tplalaport,tplalaprec,tpnangang,tpsongshan,ssnorth,tprecent,tpshipai,tpzoo,zooanimals,tpntu100,kleast,klwest,ntpculture,ntpriver,ntptphosp,ntpzxhosp,tnoldcity,tnlandmarks,taiwantower,smarttower,tcstation,tcarch,tcres,oldtown,tcplaces,weiwuying,khwaterfront,khheritage,khcivic,...regionCities,keelungBounds:KL,usesKeelungGround:legacyKL,terrain,transit,audit,taipei,keelung,ships,fuxing,dagang,kmr,tcm,hsr,fwy,venues,kpmc,tsmc,community,yuemu,alila,sakura,oxford,apple,longtan,zhongchuan,barcelona,shenao,ruifang,jiufen,chpt,xinfeng,zhongshan,yokohama,klhub,tpcore,pres,xinyi,daan,dome,north,taocity,wanhua,zsphoto,sci,tc7,miramar,minsheng,nccu,jianRiver,taoSolo,legacyComponents,river,fuhe,openExistingCruise,street3d,scope,nearDetails,bRoot,state,goNation,go,comparisonCamera,tick(){
    try{
     const now=performance.now();if(!first&&m.running&&(!new URLSearchParams(location.search).has('xinyi')&&!new URLSearchParams(location.search).has('daan')&&!new URLSearchParams(location.search).has('nccu')&&!new URLSearchParams(location.search).has('north')&&!new URLSearchParams(location.search).has('taocity')&&!new URLSearchParams(location.search).has('wanhua')&&!new URLSearchParams(location.search).has('zsphoto')||m.region?.dem&&m.region?.ready||county&&!county.legacy)){first=true;countyBooting=true;
       const q=new URLSearchParams(location.search);
       if(q.has('detail3d')){nation.open=true;const p=document.getElementById('detail3d-panel');if(p)p.open=true;}
       if(q.has('audit')&&audit){audit.select(q.get('audit'));nation.open=true}
       else if(q.has('tpcompal')&&tpcompal){tpcompal.focus(q.get('tpcompal'));nation.open=false}
       else if(q.has('tpnvidia')&&tpnvidia){tpnvidia.focus(q.get('tpnvidia'));nation.open=false}
       else if(q.has('tpnpalace')&&tpnpalace){tpnpalace.focus(q.get('tpnpalace'));nation.open=true}
       else if(q.has('tpntu100')&&tpntu100){tpntu100.focus(q.get('tpntu100'));nation.open=true}
       else if(q.has('tpshipai')&&tpshipai){tpshipai.focus(q.get('tpshipai'));nation.open=true}
       else if(q.has('tpskh')&&tpskh){tpskh.focus(q.get('tpskh'));nation.open=false}
       else if(q.has('tprecent')&&tprecent){tprecent.focus(q.get('tprecent'));nation.open=true}
       else if(q.has('ssnorth')&&ssnorth){ssnorth.focus(q.get('ssnorth'));nation.open=false}
       else if(q.has('tplalaprec')&&tplalaprec){tplalaprec.focus(q.get('tplalaprec'));nation.open=false}
       else if(q.has('tplalaport')&&tplalaport){tplalaport.focus(q.get('tplalaport'));nation.open=false}
       else if(q.has('tpnangang')&&tpnangang){tpnangang.focus(q.get('tpnangang'));nation.open=false}
       else if(q.has('tpsongshan')&&tpsongshan){tpsongshan.focus(q.get('tpsongshan'));nation.open=false}
       else if(q.has('tpnscience')&&tpnscience){tpnscience.focus(q.get('tpnscience'));nation.open=true}
       else if(q.has('tpnorthland')&&tpnorthland){tpnorthland.focus(q.get('tpnorthland'));nation.open=false}
       else if(q.has('tpwestland')&&tpwestland){tpwestland.focus(q.get('tpwestland'),true);nation.open=false}
       else if(q.has('tpeastland')&&tpeastland){tpeastland.focus(q.get('tpeastland'));nation.open=false}
       else if(q.has('tymodern')&&tymodern){tymodern.focus(q.get('tymodern'));nation.open=false}
       else if(q.has('tycivic')&&tycivic){tycivic.focus(q.get('tycivic'));nation.open=false}
       else if(q.has('tyheritage')&&tyheritage){tyheritage.focus(q.get('tyheritage'));nation.open=false}
       else if(q.has('hcland')&&hcland){hcland.focus(q.get('hcland'),true);nation.open=false}
       else if(q.has('hsculture')&&hsculture){hsculture.focus(q.get('hsculture'),true);nation.open=false}
       else if(q.has('mlland')&&mlland){mlland.focus(q.get('mlland'),true);nation.open=false}
       else if(q.has('mlheritage')&&mlheritage){mlheritage.focus(q.get('mlheritage'),true);nation.open=false}
       else if(q.has('klnmmst')&&klnmmst){klnmmst.focus(q.get('klnmmst'));nation.open=false}
       else if(q.has('klwest')&&klwest){klwest.focus(q.get('klwest'));nation.open=false}
       else if(q.has('kleast')&&kleast){kleast.focus(q.get('kleast'));nation.open=false}
       else if(q.has('klcity')&&klcity){klcity.focus(q.get('klcity'));nation.open=true}
       else if(q.has('weiwuying')&&weiwuying){weiwuying.focus(q.get('weiwuying'));nation.open=true}
       else if(q.has('khcivic')&&khcivic){khcivic.focus(q.get('khcivic'));nation.open=true}
       else if(q.has('khheritage')&&khheritage){khheritage.focus(q.get('khheritage'));nation.open=false}
       else if(q.has('khwaterfront')&&khwaterfront){khwaterfront.focus(q.get('khwaterfront'));nation.open=false}
       else if(q.has('tcplaces')&&tcplaces){tcplaces.focus(q.get('tcplaces'));nation.open=false}
       else if(q.has('oldtown')&&oldtown){oldtown.focus(q.get('oldtown'));nation.open=true}
       else if(q.has('tcres')&&tcres){tcres.focus(q.get('tcres'));nation.open=false}
       else if(q.has('tcstation')&&tcstation){tcstation.focus(q.get('tcstation'));nation.open=false}
       else if(q.has('tcarch')&&tcarch){tcarch.focus(q.get('tcarch'));nation.open=false}
       else if(q.has('smarttower')&&smarttower){smarttower.focus(q.get('smarttower'));nation.open=false}
       else if(q.has('tnlandmarks')&&tnlandmarks){tnlandmarks.focus(q.get('tnlandmarks'));nation.open=false}
       else if(q.has('tnoldcity')&&tnoldcity){tnoldcity.focus(q.get('tnoldcity'));nation.open=false}
       else if(q.has('ntpriver')&&ntpriver){ntpriver.focus(q.get('ntpriver'));nation.open=false}
       else if(q.has('ntpzxhosp')&&ntpzxhosp){ntpzxhosp.focus(q.get('ntpzxhosp'));nation.open=true}
       else if(q.has('ntptphosp')&&ntptphosp){ntptphosp.focus(q.get('ntptphosp'));nation.open=false}
       else if(q.has('ntpculture')&&ntpculture){ntpculture.focus(q.get('ntpculture'));nation.open=false}
       else if(q.has('taiwantower')&&taiwantower){taiwantower.focusRoute(q.get('taiwantower'));nation.open=true}
       else if(Object.entries(regionCities).some(([key,city])=>{if(!city||!q.has(key))return false;city.focus(q.get(key));nation.open=true;return true})){}
       else if(q.has('maishuai')){focusMaishuai(q.get('maishuai'))}
       else if(q.has('dome')&&dome){dome.focus(q.get('dome'))}
       else if(q.has('xinyi')&&xinyi){if(q.get('taozhu')==='solo'&&taoSolo)taoSolo.start('taozhu');else if(q.get('a20')==='solo'&&taoSolo)taoSolo.start('a20');else xinyi.focus(q.get('xinyi'));nation.open=false}
       else if(q.has('north')&&north){north.focus(q.get('north'));nation.open=false}
       else if(zooanimals&&(q.has('za')||q.get('zooanimals')==='1'&&!q.has('tpzoo'))){zooanimals.focus(q.get('za')||'panda');nation.open=true}
       else if(q.has('tpzoo')&&tpzoo){tpzoo.focus(q.get('tpzoo'));nation.open=true}
       else if(q.has('nccu')&&nccu){nccu.focus(q.get('nccu'));nation.open=false}
       else if(q.has('minsheng')&&minsheng){minsheng.focus(q.get('minsheng'));nation.open=false}
       else if(q.has('miramar')&&miramar){const id=q.get('miramar');miramar.focus(id);if(!id.startsWith('miramar-'))nation.open=false}
       else if(q.has('tc7')&&tc7){tc7.focus(q.get('tc7'));nation.open=false}
       else if(q.has('sci')&&sci){sci.focus(q.get('sci'));nation.open=false}
       else if(q.has('wanhua')&&wanhua){wanhua.focus(q.get('wanhua'));nation.open=false}
       else if(q.has('zsphoto')&&zsphoto){zsphoto.focus(q.get('zsphoto'));nation.open=false}
       else if(q.has('taocity')&&taocity){taocity.focus(q.get('taocity'));nation.open=false}
       else if(q.has('daan')&&daan){daan.focus(q.get('daan'));if(q.get('daan')?.startsWith('photo-'))nation.open=false}
       else if(q.has('pres')&&pres){pres.focus(q.get('pres'))}
       else if(q.has('ntuh')&&ntuh){ntuh.focus(q.get('ntuh'),true);nation.open=false}
       else if(q.has('tpexit')&&tpexits){tpexits.focus(q.get('tpexit'));nation.open=false}
       else if(q.has('tpmetro')&&tpmetro){tpmetro.focus(q.get('tpmetro'));nation.open=false}
       else if(q.has('tpcore')&&tpcore){tpcore.focus(q.get('tpcore'))}
       else if(tpcore&&q.has('detail3d')&&q.get('view')==='taiwan'&&Math.abs(Number(q.get('x'))-121.5171)<.000025&&Math.abs(Number(q.get('y'))-25.0477)<.000025){tpcore.focus('main')}
       else if(q.has('klhub')&&klhub){if(q.get('klhub')==='cruise'){klhub.focus('site');openExistingCruise()}else klhub.focus(q.get('klhub'))}
       else if(q.has('yokohama')&&yokohama){yokohama.focus(q.get('yokohama'))}
       else if(q.has('zhongshan')&&zhongshan){zhongshan.focus(q.get('zhongshan'))}
       else if(q.has('xinfeng')&&xinfeng){xinfeng.focus(q.get('xinfeng'))}
       else if(q.has('chpt')&&chpt){chpt.focus(q.get('chpt'))}
       else if(q.has('ruifang')&&ruifang){ruifang.focus(q.get('ruifang'))}
       else if(q.has('jiufen')&&jiufen){jiufen.focus(q.get('jiufen'))}
       else if(q.has('shenao')&&shenao){shenao.focus(q.get('shenao'))}
       else if(q.has('zhongchuan')&&zhongchuan){zhongchuan.focus(q.get('zhongchuan'))}
       else if(q.has('barcelona')&&barcelona){barcelona.focus(q.get('barcelona'))}
       else if(q.has('longtan')&&longtan){longtan.focus(q.get('longtan'))}
       else if(q.has('apple')&&apple){apple.focus(q.get('apple'))}
       else if(q.has('sakura')&&sakura){sakura.focus(q.get('sakura'))}
       else if(q.has('alila')&&alila){alila.focus(q.get('alila'))}
       else if(q.has('yuemu')&&yuemu){yuemu.focus(q.get('yuemu'))}
       else if(q.has('community')&&community){community.focus(q.get('community'))}
       else if(q.has('tsmc')&&tsmc){tsmc.focus(q.get('tsmc'))}
       else if(q.has('kpmc')&&kpmc){kpmc.focus(q.get('kpmc'))}
       else if(q.get('area')==='kpmc'&&kpmc){if(place)place.value='kpmc';kpmc.focus()}
       else if(q.has('detail3d')&&detailPlaces[q.get('area')]){if(place)place.value=q.get('area');go(detailPlaces[q.get('area')])}
       else if(q.has('fuxing')&&fuxing){fuxing.focus(q.get('fuxing'))}
       else if(q.has('ships')&&ships){ships.open(q.get('ships'))}
       else if(q.has('keelung')&&keelung){keelung.focus(q.get('keelung'))}
       else if(q.has('taipei')&&taipei){taipei.focus(q.get('taipei'))}
       else if(q.has('hsr')&&hsr){hsr.focus(q.get('hsr'),q.get('view')==='section');}
       else if(q.has('fwy')&&fwy){fwy.focus(q.get('fwy'));}
       else if(q.has('venue')&&venues){venues.focus(q.get('venue'));}
       else if(q.has('tcmetro')&&tcm){tcm.focus(q.get('tcmetro').toUpperCase(),q.get('view')==='train');}
       else if(q.has('khmetro')&&kmr){kmr.focus(q.get('khmetro').toUpperCase(),q.get('view')==='section')}
       else if(q.get('bridge')==='dagang'&&dagang){dagang.focus(q.get('view'));if(q.get('demo')==='open')dagang.to(1)}
       else if(q.get('bridge')==='danjiang'&&transit){if(ntpriver)ntpriver.focus('bridge');else{stopOtherFlights();transit.focusBridge()}nation.open=true}
       else if(county?.id==='all')goNation();
       else if(q.has('county')&&county?.center&&!q.has('x')){const [lon,lat]=county.center;go({lon,lat})}
       else if(q.get('view')==='taiwan'){
         const lon=Number(q.get('x')),lat=Number(q.get('y'));
         if(q.has('x')&&q.has('y')&&lon>=limits[0]&&lon<=limits[2]&&lat>=limits[1]&&lat<=limits[3])go({lon,lat});
         else goNation();
       }
       globalThis.A21MapUX?.ready(globalThis.a21Nation);
     }
     countyBooting=false;
     controls.maxDistance=Math.max(controls.maxDistance,950000);
     controls.maxTargetRadius=Math.max(controls.maxTargetRadius,880000);
     const target=controls.target,distance=m.camera.position.distanceTo(target);
     const newBase=region(target.x,target.z)||siteTerrain(target.x,target.z)>.005||distance>24000||!!county&&!county.terrainNearby(...api.worldToGeo(target.x,target.z));
     if(newBase!==showBase){showBase=newBase;terrain?.setBaseVisible?.(showBase)}
     terrain?.setLegacyKeelung?.(legacyKL());terrain?.update?.();transit?.update?.();audit?.update?.();taipei?.update?.();keelung?.update?.();kleast?.update();klwest?.update();klnmmst?.update();ships?.update?.();fuxing?.update?.();
     dagang?.update?.();kmr?.update?.();tcm?.update?.();hsr?.update?.();fwy?.update?.();venues?.update?.();kpmc?.update?.();transit?.localRailOverride?.(!!kmr?.root.visible||!!tcm?.root.visible);street3d?.update?.();yuemu?.update?.();alila?.update?.();sakura?.update?.();oxford?.update?.();apple?.update?.();longtan?.update?.();zhongchuan?.update?.();barcelona?.update?.();shenao?.update?.();ruifang?.update?.();jiufen?.update?.();chpt?.update?.();xinfeng?.update?.();zhongshan?.update?.();yokohama?.update?.();klhub?.update?.();updateTaipeiDistrict();legacyComponents?.update?.();taoSolo?.update?.();river?.update?.();fuhe?.update?.();jianRiver?.update?.();updateNearDetails();
     ntuh?.update?.();tpexits?.update?.();tpcompal?.update?.();tpnvidia?.update?.();tpnscience?.update?.();tpskh?.update?.();tpnpalace?.update?.();tpnorthland?.update?.();tplalaport?.update?.();tplalaprec?.update?.();tpnangang?.update?.();tpsongshan?.update?.();ssnorth?.update?.();tprecent?.update?.();tpshipai?.update?.();tpzoo?.update?.();zooanimals?.update?.();tpntu100?.update?.();
     tpwestland?.update?.();
     tpeastland?.update?.();
     tymodern?.update?.();
     tycivic?.update?.();
     tyheritage?.update?.();
     hcland?.update?.();
     hsculture?.update?.();
     mlland?.update?.();
     mlheritage?.update?.();
     klcity?.update();
     taiwantower?.update();
     ntpculture?.update();ntptphosp?.update();ntpzxhosp?.update?.();
     ntpriver?.update();
     tnoldcity?.update();
     tnlandmarks?.update();
     smarttower?.update();
     tcstation?.update();
     tcarch?.update();
     tcres?.update();
     oldtown?.update();
     tcplaces?.update();
     weiwuying?.update();
     khwaterfront?.update();
     khheritage?.update();
     khcivic?.update();
     for(const city of Object.values(regionCities))city?.update();
     if(now<poll)return;poll=now+520;attachHeight();updateBuildings();community?.update(false,[...tiles.values()].flatMap(t=>t.readyRows||[]));tsmc?.update([...tiles.values()].flatMap(t=>t.tsmcRows||[]));if(longtan?.maskActive()&&tsmc?.root)tsmc.root.visible=false;
     const [lon,lat]=api.worldToGeo(controls.target.x,controls.target.z),n=[...tiles.values()].reduce((n,t)=>n+(t.count||0),0),shown=[...tiles.values()].reduce((n,t)=>n+(t.modelCount||0),0);
     const info=county&&!county.shared?county.name+(viewAllowed(target.x,target.z)?'｜近景按需載入':'｜縣市外只顯示底圖'):Math.hypot(controls.target.x,controls.target.z)<21000?'保留 A21／台北原場景':'全台串流 '+lat.toFixed(3)+'°N '+lon.toFixed(3)+'°E';
     const estimated=[...tiles.values()].reduce((n,t)=>n+(t.rows||[]).reduce((a,b)=>a+(b.profile?.estimated?1:0),0),0);
     const loaded=terrain?.stats?.().active;
     say(info+(showBase&&!loaded?'｜地形圖塊載入中':'')+(n?'｜附近建物 '+n+' 筆輪廓；高度推估 '+estimated+' 筆'+(scope.added(target.x,target.z)?'；已貼地 '+shown+' 筆':''):''));
    }catch(e){console.warn('A21 national tick',e.message)}
 }};
 say(county?.name||'原場景可直接拉遠到全台');
};
