/* A21 map-first preview; presentation does not change the underlying sources. */
(() => {
 const byId=id=>document.getElementById(id);
 const savedKey='a21-ux-live-20261218-pose-v1';
 const q=new URLSearchParams(location.search);
 const narrow=matchMedia('(max-width: 760px)');
 const national=byId('native-national-panel');
 const trigger=byId('nation-window-launch');
 const message=byId('a21-ux-notice');
 const recovery=byId('a21-ux-recovery');
 byId('a21-ux-reload').onclick=()=>location.reload();
 const context=byId('a21-view-context');
 const sceneState=byId('a21-view-state');
 const quality=byId('a21-view-quality');
 const modeButtons=[...context.querySelectorAll('[data-a21-scene]')];
 let requested=q.has('tpntu100');
 let lastDrawer=null, environment=null, userOpened=false, mapReady=false;
 let loadedStatus='', warningTimer=0;
 let pose=null;
 try{
  const p=JSON.parse(sessionStorage.getItem(savedKey)||'null');
  if(p?.url===location.href && Date.now()-p.timestamp<120000){
   sessionStorage.removeItem(savedKey);
   pose=p;
  }
 }catch{}
 function note(t,busy=false,canRecover=false){
  byId('a21-ux-notice-text').textContent=t;
  recovery.hidden=!canRecover;
  message.hidden=!t;
  message.dataset.busy=String(busy);
 }
 function setStatus(t){
  if(loadedStatus===t)return;
  loadedStatus=t; quality.textContent=t;
 }
 function readLegacy(){
  const b=byId('drawer-body'),t=byId('btn-collapse-drawer');
  return b&&t?{b,t}:null;
 }
 function collapseLegacy(){
  const ctl=readLegacy(); if(!ctl)return;
  ctl.b.classList.add('collapsed');
  ctl.t.textContent='▸';
  ctl.t.setAttribute('aria-expanded','false');
 }
 function syncLegacy(){
  const ctl=readLegacy();
  if(!ctl||environment?.b===ctl.b)return;
  environment=ctl;
  if(narrow.matches)collapseLegacy();
  const refresh=()=>{
   const open=!ctl.b.classList.contains('collapsed');
   ctl.t.setAttribute('aria-expanded',String(open));
   if(!narrow.matches||!open)return;
   if(lastDrawer==='county'&&national.open)collapseLegacy();
   else if(lastDrawer==='environment')national.open=false;
  };
  ctl.t.addEventListener('click',()=>{lastDrawer='environment';userOpened=true;queueMicrotask(refresh)},true);
  new MutationObserver(refresh).observe(ctl.b,{attributes:true,attributeFilter:['class']});
  refresh();
 }
 syncLegacy();
 if(!environment){
  const hudWatch=new MutationObserver(()=>{syncLegacy();if(environment)hudWatch.disconnect()});
  hudWatch.observe(document.body,{childList:true,subtree:true});
 }
 trigger.addEventListener('click',()=>{lastDrawer='county';userOpened=true});
 national.addEventListener('toggle',()=>{
  if(national.open&&narrow.matches){
   lastDrawer='county';collapseLegacy();
  }
 });
 narrow.addEventListener('change',()=>{if(narrow.matches)collapseLegacy()});
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||e.isComposing||e.defaultPrevented||document.querySelector('dialog[open]'))return;
  if(e.target instanceof HTMLElement&&e.target.matches('select,input[type=search],input[type=text],textarea,[contenteditable]'))return;
  let active=document.activeElement;
  const legacy=readLegacy(), legacyOpen=legacy&&!legacy.b.classList.contains('collapsed');
  const focus=(b)=>{e.preventDefault();e.stopImmediatePropagation();b.focus({preventScroll:true})};
  if(national.open&&(narrow.matches||lastDrawer==='county'||national.contains(active))){national.open=false;focus(trigger);return}
  if(legacyOpen&&(narrow.matches||lastDrawer==='environment'||legacy.b.contains(active))){collapseLegacy();focus(legacy.t)}
 },true);
 function validTriplet(t){return Array.isArray(t)&&t.length===3&&t.every(v=>Number.isFinite(v)&&Math.abs(v)<2000000)}
 function savePose(url,selected){
  const nation=window.a21Nation,m=nation?.manager;
  let p={url:url.href,timestamp:Date.now(),preserve:true,selected};
  const eye=m?.camera?.position?.toArray?.(),target=m?.controls?.target?.toArray?.();
  const scene=nation?.tpntu100?.stats?.();
  if(validTriplet(eye)&&validTriplet(target)&&!m.route?.activeCamera&&!m.studio?.tracking){
   p={...p,eye,target,polar:m.controls.maxPolarAngle,campusDetail:byId('tpntu100-film-detail')?.checked,campusLayer:byId('tpntu100-show')?.checked};
  }
  if(scene?.selected&&requested&&url.searchParams.has('tpntu100'))url.searchParams.set('tpntu100',scene.selected);
  p.url=url.href;
  try{sessionStorage.setItem(savedKey,JSON.stringify(p))}catch{url.searchParams.set('a21uxrestore','unavailable');return false}
  note('正在套用圖層並重新載入…',true);
  return true;
 }
 // Xinyi deep links only. No queue and no changes to the native layer flow.
 const xinyiNotice=byId('a21-xinyi-notice');
 const xinyiMessage=byId('a21-xinyi-message');
 const xinyiPanel=byId('xinyi-panel');
 const xinyiLive=byId('a21-xinyi-live');
 const xinyiKeys=new Set(['site','skyline','xy-101','xy-ns','sky-links','r03']);
 if(q.has('xinyi')&&!q.has('tpntu100')&&q.get('xyfeedback')!=='0'&&xinyiPanel&&xinyiNotice&&xinyiMessage&&xinyiLive){
  const clearXinyi=()=>{xinyiNotice.hidden=true;xinyiMessage.textContent='';xinyiLive.textContent=''};
  xinyiPanel.addEventListener('click',e=>{
   const btn=e.target instanceof Element?e.target.closest('button[data-scene]'):null;
   if(!btn||!xinyiKeys.has(btn.dataset.scene))return;
   if(mapReady&&typeof window.a21Nation?.xinyi?.focus==='function'){clearXinyi();return}
   e.preventDefault();
   e.stopImmediatePropagation();
   xinyiNotice.hidden=false;
   const t='嘗試開啟「'+btn.textContent.trim()+'」：3D 尚未就緒，鏡位未移動。';
   xinyiMessage.textContent=t;
   xinyiLive.textContent=t;
  },true);
 }
 function ready(nation){
  if(mapReady)return;
  mapReady=true;
  if(typeof nation.xinyi?.focus==='function'&&xinyiNotice){xinyiNotice.hidden=true;xinyiMessage.textContent='';if(xinyiLive)xinyiLive.textContent=''}
  clearTimeout(warningTimer);
  if(!userOpened&&(requested||q.has('detail3d')||pose||narrow.matches)){
   national.open=false;
   if(narrow.matches||requested)collapseLegacy();
  }
  if(pose){
   const m=nation.manager;
   if(validTriplet(pose.eye)&&validTriplet(pose.target)){
    m.cameraRig?.cancelTransition?.();
    if(Number.isFinite(pose.polar))m.controls.maxPolarAngle=pose.polar;
    m.camera.position.fromArray(pose.eye);
    m.controls.target.fromArray(pose.target);
    m.camera.lookAt(m.controls.target);
    m.controls.update();
    const viewHidden=requested&&!nation.tpntu100;
    note(viewHidden?'已保留鏡位。百歲館所在臺北西城區未顯示；可從圖層重新勾選。':'已套用圖層，保留原鏡位。');
   }else note('已套用圖層。先前鏡位無法保存，已使用連結預設視角。');
   for(const [id,value] of [['tpntu100-film-detail',pose.campusDetail],['tpntu100-show',pose.campusLayer]]){
    const b=byId(id);
    if(typeof value==='boolean'&&b&&b.checked!==value){b.checked=value;b.dispatchEvent(new Event('change'))}
   }
  }else if(q.get('a21uxrestore')==='unavailable'){
   const u=new URL(location.href);u.searchParams.delete('a21uxrestore');history.replaceState(history.state,'',u);
   note('已套用圖層，但瀏覽器無法暫存完整鏡位；已盡量保留原位置。');
  }else note('');
  syncContext();
 }
 function syncContext(){
  const api=window.a21Nation?.tpntu100;
  const stats=api?.stats?.(),high=byId('tpntu100-film-detail');
  const cam=window.a21Nation?.comparisonCamera?.();
  const near=cam&&Math.hypot(cam.lng-121.53764,cam.lat-25.01270)<.009;
  const enabled=byId('tpntu100-show')?.checked;
  const show=requested&&(!mapReady||!cam||near)||!!stats?.active;
  context.hidden=!show;
  if(!show)return;
  const design=stats?stats.mode==='proposal':['film','facade','terrace','ramp','proposal'].includes(q.get('tpntu100'));
  sceneState.textContent=design?'設計示意，非完工現況':'現況參考';
  for(const b of modeButtons){b.disabled=!api;b.setAttribute('aria-pressed',String((b.dataset.a21Scene==='proposal')===design))}
  if(!api){setStatus(mapReady?'此圖層未啟用':'圖台啟動中');return}
  if(enabled===false){setStatus('周邊 3D 已關閉');return}
  if(stats.loading||stats.waiting){setStatus(stats.waiting?'等候地形':'場景載入中');return}
  if(!design){setStatus('公開圖資');return}
  if(stats.filmVisible){setStatus('影片精模已就緒');return}
  if(!high?.checked){setStatus('已簡化（省流量）');return}
  if(stats.film==='error'){setStatus('精模未載入，顯示簡模');return}
  if(stats.film==='loading'){setStatus('先顯示簡模，精模載入中');return}
  setStatus('簡模・靠近可看精模');
 }
 for(const b of modeButtons)b.addEventListener('click',()=>{
  const mode=b.dataset.a21Scene;
  const api=window.a21Nation?.tpntu100;
  if(!api)return;
  requested=true;
  if(api.focus(mode)){
   const u=new URL(location.href);u.searchParams.set('tpntu100',mode);history.replaceState(history.state,'',u);
   if(!national.contains(document.activeElement))national.open=false;
  }
  syncContext();
 });
 byId('a21-view-retry').addEventListener('click',()=>{
  const b=byId('tpntu100-film-detail');
  if(b){b.checked=true;b.dispatchEvent(new Event('change'));syncContext()}
 });
 const timer=setInterval(()=>{syncContext();byId('a21-view-retry').hidden=window.a21Nation?.tpntu100?.stats?.().film!=='error'},420);
 window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});
 if(pose)note('正在重新載入選定圖層，準備還原鏡位…',true);
 warningTimer=setTimeout(()=>{if(!mapReady)note('3D 啟動較慢或暫時無法顯示。',false,true)},10000);
 if(requested)syncContext();
 window.A21MapUX={savePose,ready,note};
})();
