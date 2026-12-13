/* Native national extension. Uses the original A21 renderer/camera/HUD. */
window.installA21Nation=(api)=>{
 const {manager:m,Group,Vector3,Mesh}=api;
 const controls=m.controls, nation=document.getElementById('native-national-panel'), label=document.getElementById('native-status');
 const limits=[117.95,21.82,122.4,26.48];
 const tiles=new Map(), bRoot=new Group();bRoot.name='A21 外區建物 OpenStreetMap';m.scene.add(bRoot);
 let terrain=null, transit=null, buildings=true, poll=0, lastLabel='', oneBusy=false,pendingZoom=null,openTile='',fetchRoot=null,retry=0,first=false;
 function say(s){if(s!==lastLabel){lastLabel=s;label.textContent=s}}
 function region(x,z){
   const [lo,la]=api.worldToGeo(x,z);
   if(lo<limits[0]||lo>limits[2]||la<limits[1]||la>limits[3])return false;
   // Preserve authored Taipei/Taoyuan detail and its terrain in the already built area.
   const [tx,tz]=api.geoToWorld(121.29,24.97);
   return Math.hypot(x,z)>21400&&Math.hypot(x-tx,z-tz)>29500;
 }
 function h(x,z){return terrain?.heightAt(x,z)??0}
 function remove(b){if(b.obj){b.obj.removeFromParent();b.obj.geometry.dispose()}tiles.delete(b.key)}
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
   const rows=original.filter(v=>region(v.x,v.z)&&Array.isArray(v.pts)&&v.pts.length>=3&&v.pts.length<400);
   rows.sort((a,b)=>b.area-a.area);
   b.rows=rows.slice(0,m.quality==='low'?1600:3000);
   b.count=b.rows.length;
   rebuild(b);
  }catch(e){b.retry=performance.now()+35000;console.warn('A21 national building tile',e.message)}
  finally{oneBusy=false}
 }
 function rebuild(b){
   if(!b.rows?.length)return;
   try{
    if(b.obj){b.obj.removeFromParent();b.obj.geometry.dispose()}
    const g=api.buildGeometry(b.rows,h);
    const src=m.district?.nearMat;
    if(!src){g.dispose();return}
    b.obj=new Mesh(g,src);b.obj.receiveShadow=true;b.obj.castShadow=false;b.obj.matrixAutoUpdate=false;
    bRoot.add(b.obj);b.rebuildAfter=Number.POSITIVE_INFINITY
   }catch(e){b.rebuildAfter=Number.POSITIVE_INFINITY;console.warn('National building geometry',e.message)}
 }
 function updateBuildings(){
   const p=controls.target, distance=m.camera.position.distanceTo(p), outside=region(p.x,p.z);
   bRoot.visible=buildings&&outside&&distance<8600&&!m.studio?.rail?.isolated;
   if(!bRoot.visible){for(const b of tiles.values())remove(b);return}
   const [lo,la]=api.worldToGeo(p.x,p.z), tx=16384*(lo+180)/360, ty=8192*(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI);
   const cells=[];
   const reach=distance>5000?1.19:1.39;
   for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const x=Math.floor(tx)+dx,y=Math.floor(ty)+dy,d=Math.hypot(x+.5-tx,y+.5-ty);if(d<reach)cells.push({tx:x,ty:y,key:x+'/'+y,d})}
   for(const [k,v] of tiles)if(!cells.some(c=>c.key===k)||v.retry&&performance.now()>v.retry)remove(v);
   const fresh=cells.sort((a,b)=>a.d-b.d).find(c=>!tiles.has(c.key));if(fresh&&!oneBusy)void build(fresh);
   for(const b of tiles.values())if(b.rows?.length&&!b.resampled&&performance.now()>((b.builtAt??=performance.now())+4500)&&Number.isFinite(terrain?.heightAt(b.rows[0].x,b.rows[0].z))){
       b.resampled=true;rebuild(b);break
   }
 }
 const buttons={roads:'native-roads',rail:'native-rail',ports:'native-ports',buildings:'native-buildings'};
 const state={roads:false,rail:false,ports:false,buildings:true};
 function button(k){document.getElementById(buttons[k])?.setAttribute('aria-pressed',String(state[k]))}
 function stopOtherFlights(){
   m.route?.toggle?.(false);m.cameraRig.setAutoOrbit(false);m.studio?.stopTracking?.();m.cameraRig.districtFitActive=false;
   controls.maxDistance=950000;controls.maxTargetRadius=880000
 }
 function go({lon,lat,height=1060,national=false}){
   stopOtherFlights();const [x,z]=api.geoToWorld(lon,lat);
   const ground=national?0:h(x,z);
   const p=new Vector3(x,ground,z);const pos=new Vector3(x+height*(national?0:.58),ground+height,z+height*(national?.09:.72));
   m.cameraRig.flyTo(pos,p,1.5);
 }
 function goNation(){go({lon:120.33,lat:24.13,height:735000,national:true});nation.open=true}
 function openEarth(){
   const p=controls.target,[lon,lat]=api.worldToGeo(p.x,p.z),d=Math.min(900000,Math.max(180,m.camera.position.distanceTo(p)*1.4));
   window.open('https://earth.google.com/web/@'+lat.toFixed(6)+','+lon.toFixed(6)+',0a,'+Math.round(d)+'d,35y,0h,45t,0r','_blank','noopener,noreferrer')
 }
 document.getElementById('native-overview').onclick=goNation;
 document.getElementById('native-earth').onclick=openEarth;
 document.getElementById('native-bridge').onclick=()=>{if(!transit){say('淡江大橋圖資仍在準備');return}stopOtherFlights();transit.focusBridge();nation.open=true};
 document.getElementById('native-counties').onchange=e=>{const v=e.target.value;if(!v)return;const [lon,lat]=v.split(',').map(Number);go({lon,lat})};
 for(const [k,id] of Object.entries(buttons))document.getElementById(id).onclick=async()=>{state[k]=!state[k];button(k);
  if(k==='buildings'){buildings=state[k];return}
  try{
   if(k==='roads'&&terrain?.setRoads)terrain.setRoads(state[k]);
   if(k==='rail'&&transit?.toggleRail)await transit.toggleRail(state[k]);
   if(k==='ports'&&transit?.togglePorts)transit.togglePorts(state[k]);
  }catch(e){state[k]=false;button(k);say('此圖層暫時無法載入');console.warn(e)}
 };
 const originalGround=m.terrain.heightAt?.bind(m.terrain);
 terrain=window.installA21NationTerrain?.({...api,originalHeightAt:(x,z)=>region(x,z)?undefined:originalGround?.(x,z)})||null;
 m.nationalTerrain=terrain;
 transit=window.installA21NationTransport?.(api)||null;
 let showBase;
 function attachHeight(){
  if(!m.terrain.heightAt||m.terrain.heightAt===pendingZoom)return;
  const old=m.terrain.heightAt.bind(m.terrain);
  pendingZoom=(x,z)=>region(x,z)?(terrain?.heightAt(x,z)??old(x,z)):old(x,z);
  m.terrain.heightAt=pendingZoom
 }
 globalThis.a21Nation={manager:m,terrain,transit,bRoot,state,goNation,go,tick(){
    try{
     const now=performance.now();if(!first&&m.running){first=true;
       const q=new URLSearchParams(location.search);
       if(q.get('bridge')==='danjiang'&&transit){stopOtherFlights();transit.focusBridge();nation.open=true}
       else if(q.get('view')==='taiwan'){
         const lon=Number(q.get('x')),lat=Number(q.get('y'));
         if(q.has('x')&&q.has('y')&&lon>=limits[0]&&lon<=limits[2]&&lat>=limits[1]&&lat<=limits[3])go({lon,lat});
         else goNation();
       }
     }
     controls.maxDistance=Math.max(controls.maxDistance,950000);
     controls.maxTargetRadius=Math.max(controls.maxTargetRadius,880000);
     const target=controls.target,distance=m.camera.position.distanceTo(target);
     const newBase=region(target.x,target.z)||distance>24000;
     if(newBase!==showBase){showBase=newBase;terrain?.setBaseVisible?.(showBase)}
     terrain?.update?.();transit?.update?.();
     if(now<poll)return;poll=now+520;attachHeight();updateBuildings();
     const [lon,lat]=api.worldToGeo(controls.target.x,controls.target.z),n=[...tiles.values()].reduce((n,t)=>n+(t.count||0),0);
     const info=Math.hypot(controls.target.x,controls.target.z)<21000?'保留 A21／台北原場景':'全台串流 '+lat.toFixed(3)+'°N '+lon.toFixed(3)+'°E';
     const loaded=terrain?.stats?.().active;
     say(info+(showBase&&!loaded?'｜地形圖塊載入中':'')+(n?'｜附近建物 '+n+' 棟（依資料來源）':''));
    }catch(e){console.warn('A21 national tick',e.message)}
 }};
 say('原場景可直接拉遠到全台');
};
