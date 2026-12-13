/* Three.js visualization of licensed Google Photorealistic 3D Tiles.
 * No persistent key, tile storage, conversion or model export.
 * Routing, overlays and authored A21 data stay in the original map. */
(()=>{
'use strict';
const el=(x)=>document.getElementById('g3-'+x), d=el('panel'), launch=document.getElementById('native-google3d');
if(!d||!launch)return;
const form=el('form'), inKey=el('key'), host=el('host'), status=el('status'), earth=el('earth'), copyright=el('copyright'), credits=el('credits'), note=el('coords');
const TAIPEI={lat:25.0477,lng:121.5171,range:720,heading:0,tilt:55};
const THREE_VER='0.185.0', TILES_VER='0.5.4';
const esm='https://esm.sh/';
let center=TAIPEI, serving=null, token=0, busy=false, modules=null, explicitLink=false;
const q=new URLSearchParams(location.search);
const valid=c=>Number.isFinite(c.lat)&&Number.isFinite(c.lng)&&Math.abs(c.lat)<=90&&Math.abs(c.lng)<=180;
function current(){
 const p={...TAIPEI,lat:Number(q.get('y')),lng:Number(q.get('x'))};
 if(explicitLink&&q.has('x')&&q.has('y')&&valid(p))return p;
 try{const c=globalThis.a21Nation?.comparisonCamera?.();if(c&&valid(c))return c}catch{}
 return q.has('x')&&q.has('y')&&valid(p)?p:TAIPEI;
}
function earthURL(p){
 return 'https://earth.google.com/web/@'+p.lat.toFixed(6)+','+p.lng.toFixed(6)+',0a,'+Math.round(p.range)+'d,35y,'+Math.round(p.heading)+'h,'+Math.round(p.tilt)+'t,0r';
}
function setCenter(){center=current();note.textContent=center.lat.toFixed(5)+'°，'+center.lng.toFixed(5)+'°';earth.href=earthURL(center);serving?.aim(center)}
function say(s,error=false){status.textContent=s;status.dataset.error=String(error)}
function stop(){token++;serving?.dispose();serving=null;host.hidden=true;credits.hidden=true;copyright.textContent='';busy=false;el('load').disabled=false;}
function library(){
 if(!modules){
  const deps='?deps=three@'+THREE_VER;
  modules=Promise.all([
   import(esm+'three@'+THREE_VER),
   import(esm+'three@'+THREE_VER+'/examples/jsm/controls/OrbitControls.js'+deps),
   import(esm+'three@'+THREE_VER+'/examples/jsm/loaders/DRACOLoader.js'+deps),
   import(esm+'3d-tiles-renderer@'+TILES_VER+'/three'+deps),
   import(esm+'3d-tiles-renderer@'+TILES_VER+'/core/plugins'+deps),
   import(esm+'3d-tiles-renderer@'+TILES_VER+'/three/plugins'+deps)
  ]).then(([THREE,orb,draco,tiles,auth,gltf])=>({THREE,OrbitControls:orb.OrbitControls,DRACOLoader:draco.DRACOLoader,TilesRenderer:tiles.TilesRenderer,GoogleCloudAuthPlugin:auth.GoogleCloudAuthPlugin,GLTFExtensionsPlugin:gltf.GLTFExtensionsPlugin}))
   .catch(e=>{modules=null;throw e});
 }
 return modules
}
function start({THREE,OrbitControls,DRACOLoader,TilesRenderer,GoogleCloudAuthPlugin,GLTFExtensionsPlugin},key,p,serial){
 const {WebGLRenderer,PerspectiveCamera,Scene,Vector3,Color,AmbientLight}=THREE;
 const renderer=new WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:'default'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
 renderer.domElement.setAttribute('aria-label','Google 3D 實景檢視');
 renderer.domElement.tabIndex=0;
 const scene=new Scene();scene.background=new Color(0x23344a);scene.add(new AmbientLight(0xffffff,2.5));
 const camera=new PerspectiveCamera(55,1,1,180000);
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.minDistance=45;controls.maxDistance=17000;controls.maxPolarAngle=Math.PI*.463;
 const abort=new AbortController(), tiles=new TilesRenderer('https://tile.googleapis.com/v1/3dtiles/root.json');
 const draco=new DRACOLoader();
 draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');draco.setWorkerLimit(2);
 tiles.fetchOptions={signal:abort.signal,cache:'no-store',credentials:'omit',referrerPolicy:'strict-origin-when-cross-origin'};
 tiles.registerPlugin(new GoogleCloudAuthPlugin({apiToken:key,autoRefreshToken:false,logoUrl:null,useRecommendedSettings:true}));
 tiles.registerPlugin(new GLTFExtensionsPlugin({dracoLoader:draco,autoDispose:false}));
 tiles.loadSiblings=false;tiles.errorTarget=23;
 tiles.setCamera(camera);scene.add(tiles.group);
 let raf=0,closed=false,first=false,prior,warning='',timeout=0;
 function aim(a){
  const t=Math.PI/180,ph=a.lat*t,la=a.lng*t,c=Math.cos(ph),s=Math.sin(ph);
  const re=6378137/Math.sqrt(1-0.0066943799901413165*s*s);
  const o=new Vector3((re+20)*c*Math.cos(la),(re+20)*c*Math.sin(la),(re*(1-0.0066943799901413165)+20)*s);
  const up=new Vector3(c*Math.cos(la),c*Math.sin(la),s), east=new Vector3(-Math.sin(la),Math.cos(la),0);
  const north=new Vector3(-s*Math.cos(la),-s*Math.sin(la),c), theta=a.heading*t, tilt=a.tilt*t;
  const x=north.multiplyScalar(Math.cos(theta)).add(east.multiplyScalar(Math.sin(theta)));
  camera.up.copy(up);tiles.group.position.copy(o).multiplyScalar(-1);
  controls.target.set(0,0,0);camera.position.copy(up).multiplyScalar(a.range*Math.cos(tilt)).addScaledVector(x,-a.range*Math.sin(tilt));camera.lookAt(controls.target);controls.update();
 }
 function resize(){
  const w=Math.max(host.clientWidth,1),h=Math.max(host.clientHeight,1);
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();tiles.setResolutionFromRenderer(camera,renderer);
 }
 function fail(){
  if(closed||serial!==token)return;
  stop();say('Google 圖磚無法顯示。請核對 Map Tiles API、網站限制與計費；原圖仍可使用。',true);
 }
 tiles.addEventListener('load-error',e=>{
   if(e.tile===null||!first)warning='尚未載入實景圖磚；若持續失敗，請確認金鑰和計費設定。';
   // Do not surface request URLs; those may contain the browser key.
 });
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
 host.replaceChildren(renderer.domElement);host.hidden=false;credits.hidden=false;
 const observer=new ResizeObserver(resize);observer.observe(host);
 aim(p);resize();
 function tick(){
  if(closed)return;
  raf=requestAnimationFrame(tick);controls.update();camera.updateMatrixWorld(true);tiles.group.updateMatrixWorld(true);
  tiles.update();
  const names=Array.from(new Set(tiles.getAttributions().filter(x=>x.type==='string').map(x=>String(x.value||'').trim()).filter(Boolean)));
  const text=names.join(' · ');
  if(prior!==text){copyright.textContent=text;prior=text}
  if(!first&&tiles.visibleTiles.size&&text){
   first=true;clearTimeout(timeout);say('Google 3D 實景已顯示。可旋轉、縮放；原圖資維持不變。')
  }else if(!first&&warning&&status.textContent!==warning)say(warning);
  // Do not show tiles until their attribution is available in this viewer.
  tiles.group.visible=!!text;
  renderer.render(scene,camera);
 }
 timeout=setTimeout(()=>{if(!first)fail()},25000);raf=requestAnimationFrame(tick);
 return {aim,dispose(){
  if(closed)return;closed=true;
  clearTimeout(timeout);cancelAnimationFrame(raf);observer.disconnect();abort.abort();
  controls.dispose();tiles.dispose();draco.dispose();renderer.dispose();renderer.domElement.remove();
 }};
}
launch.onclick=()=>{setCenter();if(!d.open)d.showModal();el('dismiss').focus()};
el('dismiss').onclick=()=>d.close();
el('take').onclick=()=>{explicitLink=false;setCenter();say(serving?'Google 3D 已對準原圖目前視角。':'已更新位置；也可直接開 Google Earth 對照。')};
d.addEventListener('close',()=>{explicitLink=false;stop();inKey.value='';say('啟用前不會向 Google 載入圖磚。');launch.focus()});
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;
 const key=inKey.value.trim();
 if(!/^AIza[0-9A-Za-z_-]{25,60}$/.test(key)){say('請輸入限制給本站的 Map Tiles API 瀏覽器金鑰，不要使用伺服器金鑰。',true);return;}
 inKey.value='';stop();setCenter();busy=true;el('load').disabled=true;const serial=++token;
 say('正在啟用 Three.js 的 Google 3D 檢視。');
 try{
  const tools=await Promise.race([library(),new Promise((_,reject)=>setTimeout(reject,14000))]);
  if(serial!==token||!d.open)return;
  serving=start(tools,key,center,serial);say('等待 Google 授權圖磚與資料來源標示。');
 }catch{if(serial===token){stop();say('Three.js 無法啟用 Google 3D。請確認網路及瀏覽器 WebGL 支援；原圖仍可操作。',true)}}
 finally{if(serial===token){busy=false;el('load').disabled=false}}
});
if(q.get('google3d')==='1'){explicitLink=true;launch.click();}
})();
