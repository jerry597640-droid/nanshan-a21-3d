/* A21 county layer entry; uses the original renderer and URL. */
const codes='tpe ntp kl ty hc hs yl ml tc ch nt yn cy cc tn kh pt hl tt ph km mt'.split(' ');
const counties=['臺北市','新北市','基隆市','桃園市','新竹市','新竹縣','宜蘭縣','苗栗縣','臺中市','彰化縣','南投縣','雲林縣','嘉義市','嘉義縣','臺南市','高雄市','屏東縣','花蓮縣','臺東縣','澎湖縣','金門縣','連江縣'];
const choices=document.getElementById('native-counties'),status=document.getElementById('county-layer-status');
const home=new Map();
[...choices.options].slice(1).forEach((option,i)=>{home.set(codes[i],option.value.split(',').map(Number));option.value=codes[i]});
const q=new URLSearchParams(location.search);
const version='nmmst2';
const labels={east:'東南區',west:'西城區',north:'北區'};
const zoneKeys=Object.keys(labels);
const sortZones=items=>zoneKeys.filter(k=>items.includes(k));
const encodeZones=items=>items.join(',')||'none';
const zoneCenters={east:[121.56522,25.03481],west:[121.5171,25.0477],north:[121.52531,25.08096]};
const menu=document.getElementById('county-layer-picker'), list=document.getElementById('county-checklist');
const checkCount=document.getElementById('county-count'),apply=document.getElementById('county-apply');
const sortCodes=(items)=>codes.filter(k=>items.includes(k));
const urlFor=(k,ids,extra={})=>{
 const url=new URL('./',location.href);
 url.searchParams.set('county',k);
 if(ids?.length>1)url.searchParams.set('layers',sortCodes(ids).join(','));
 if(ids?.includes('tpe')&&globalThis.A21CountyLayers?.ids.includes('tpe'))url.searchParams.set('tpzone',encodeZones(globalThis.A21CountyLayers.taipeiZones));
 for(const [key,value] of Object.entries(extra))url.searchParams.set(key,value);
 url.searchParams.set('v',version);
 return url;
};
document.getElementById('county-a21-home').addEventListener('click',()=>{
 const ids=[...new Set(['tpe',...(globalThis.A21CountyLayers?.ids||[])])];
 location.assign(urlFor('tpe',ids,{detail3d:'1',xinyi:'site',tpzone:encodeZones(sortZones(['east',...(globalThis.A21CountyLayers?.taipeiZones||[])]))}));
});
const regionGroups={
 tpe:'tplalaport tplalaprec tpnangang tpsongshan ssnorth tprecent tpshipai ntuh tpexit tpmetro zooanimals za tpzoo tpntu100 tpcompal tpskh tpnvidia tpnscience tpnorthland tpwestland tpeastland taipei tpcore pres xinyi dome daan north nccu miramar minsheng wanhua zsphoto maishuai',
 ntp:'ntpzxhosp ntptphosp ntpculture ntpriver ntpcity shenao danjiang',kl:'klnmmst kleast klwest klcity klhub yokohama zhongshan xinfeng barcelona zhongchuan fuxing keelung keelung-community community ships',
 ty:'tymodern tycivic tyheritage tycity taoyuan taocity chpt longtan apple sakura alila yuemu oxford',hc:'hcland hccity hsinchu',hs:'hsculture hscounty hsr zhubei',ml:'mlland mlheritage mlcity miaoli sanyi',
 tc:'tcstation smarttower tcarch tcres oldtown tcplaces taiwantower tccity taichung sci tc7 tcmetro',ch:'changhua bagua',cy:'chiayi',cc:'chiayi-hsr alishan',tn:'tnoldcity tnlandmarks tncity tainan tainan-temple',
 kh:'khheritage khcivic weiwuying khwaterfront khcity kaohsiung kpmc kaohsiung-harbor khmetro dagang',pt:'pingtung donggang',tt:'taitung fugang',hl:'hualien hualien-town',yl:'yilan'
};
const byScene=Object.fromEntries(Object.entries(regionGroups).flatMap(([k,v])=>v.split(' ').map(s=>[s,k])));
const railCounty={'0990':'tpe','1000':'tpe','1010':'ntp','1020':'ty','1030':'hs','1035':'ml','1040':'tc','1043':'ch','1047':'yn','1050':'cc','1060':'tn','1070':'kh'};
function navigate(k,xy,ids=globalThis.A21CountyLayers?.ids||[],zones){
 if(!home.has(k)&&k!=='all')return;
 if(k==='all')return location.assign(urlFor(k,[],{view:'taiwan'}));
 const [lo,la]=xy||(k==='tpe'?zoneCenters[zones?zones[0]||'east':globalThis.A21CountyLayers?.taipeiZone||'east']:null)||home.get(k);
 const ready=[...new Set([...ids,k])];
 location.assign(urlFor(k,ready,{detail3d:'1',view:'taiwan',x:lo.toFixed(6),y:la.toFixed(6),...(zones&&ready.includes('tpe')?{tpzone:encodeZones(zones)}:{})}));
}
const overview=document.getElementById('native-overview');
choices.addEventListener('change',()=>{if(home.has(choices.value))navigate(choices.value)});
overview.addEventListener('click',e=>{if(globalThis.A21CountyLayers?.id!=='all'){e.stopImmediatePropagation();navigate('all')}},true);
const read=async file=>{
 const r=await fetch(new URL('./data/county/'+file+(file==='scripts.json'?'?v=ux6live1':'?v=nmmst2'),import.meta.url));
 if(!r.ok)throw new Error(file+' '+r.status);
 return r.json();
};
const inBox=(x,y,b)=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3];
const ringIndex=new WeakMap();
function insideRing(x,y,r){
 let index=ringIndex.get(r);
 if(!index){
  let lo=Infinity,hi=-Infinity;
  for(const [,v] of r){lo=Math.min(lo,v);hi=Math.max(hi,v)}
  const bins=Array.from({length:64},()=>[]),scale=63/Math.max(1e-9,hi-lo);
  const bucket=v=>Math.min(63,Math.max(0,Math.floor((v-lo)*scale)));
  for(let i=0,j=r.length-1;i<r.length;j=i++){
   const [a,v]=r[i],[u,w]=r[j];
   if(v===w)continue;
   const edge=[a,v,u,w];
   for(let f=bucket(Math.min(v,w));f<=bucket(Math.max(v,w));f++)bins[f].push(edge);
  }
  index={lo,hi,bins,bucket};ringIndex.set(r,index);
 }
 if(y<index.lo||y>index.hi)return false;
 let b=false;
 for(const [a,v,u,w] of index.bins[index.bucket(y)]){
  if((v>y)!==(w>y)&&x<(u-a)*(y-v)/(w-v)+a)b=!b;
 }
 return b;
}
try{
 const [bounds,mass,scripts,taipei]=await Promise.all([read('boundaries.json'),read('mass-index.json'),read('scripts.json'),read('taipei-zones.json')]);
 const inShape=(d,x,y)=>!!d&&inBox(x,y,d.bounds)&&d.polygons.some(([b,r,holes])=>inBox(x,y,b)&&insideRing(x,y,r)&&!holes.some(h=>insideRing(x,y,h)));
 const contains=(k,x,y)=>inShape(bounds[k],x,y);
 const match=(x,y)=>codes.find(k=>contains(k,x,y));
 const nearest=(x,y)=>[...home].sort((a,b)=>(x-a[1][0])**2+(y-a[1][1])**2-(x-b[1][0])**2-(y-b[1][1])**2)[0]?.[0];
 let id=q.get('county');
 if(!home.has(id)&&id!=='all'){
  const chosen=Object.keys(byScene).find(k=>k!=='hsr'&&q.has(k));
  const x=Number(q.get('x')),y=Number(q.get('y'));
  if(chosen==='hcland'&&q.get('hcland')==='hsr')id='hs';
  else if(chosen==='hsculture'&&['fire','xin','li','cloud','waldorf'].includes(q.get('hsculture')))id='hc';
  else if(chosen)id=byScene[chosen];
  else if(byScene[q.get('area')]||byScene[q.get('bridge')])id=byScene[q.get('area')]||byScene[q.get('bridge')];
  else if(q.has('hsr'))id=railCounty[q.get('hsr')]||'tpe';
  else if(q.has('x')&&q.has('y')&&x>=117.95&&x<=122.4&&y>=21.82&&y<=26.48)id=match(x,y)||nearest(x,y);
  else if(![...q.keys()].some(k=>k!=='v'))id='tpe';
  else if(q.get('view')==='taiwan'&&!q.has('fwy')&&!q.has('venue')&&!q.has('tsmc'))id='all';
  // Shared route deep links retain their zoom and original operating panels.
  else if(q.has('fwy')||q.has('venue')||q.has('tsmc'))id='shared';
  else if(q.get('audit')?.startsWith('kl'))id='kl';
  else id='tpe';
 }
 const requested=sortCodes((q.get('layers')||'').split(','));
 const ids=Object.freeze(home.has(id)?sortCodes([...requested,id]):[]);
 const has=k=>ids.includes(k);
 const scopeGroup={tplalaport:'east',tplalaprec:'east',tpnangang:'east',tpsongshan:'east',ssnorth:'east',ntuh:'west',tpexit:'west',tpmetro:'west',tpntu100:'west',tpshipai:'north',tpcompal:'north',tpskh:'north',tpnvidia:'north',tpnscience:'north',tpnorthland:'north',tpwestland:'west',tpeastland:'east',daan:'west',tpcore:'west',pres:'west',wanhua:'west',taipei:'west',zsphoto:'north',north:'north',miramar:'north',xinyi:'east',nccu:'east',dome:'east',minsheng:'east',maishuai:'east',tpzoo:'east',zooanimals:'east',za:'east'};
 const linkedScope=Object.keys(scopeGroup).find(k=>q.has(k));
 const jingmei=q.get('daan')==='photo-52';
 const gx=Number(q.get('x')),gy=Number(q.get('y'));
 const explicit=q.get('tpzone');
 const matched=q.has('x')&&q.has('y')&&Object.keys(labels).find(k=>inShape(taipei[k],gx,gy));
 const expectedStation=q.get('view')==='taiwan'&&q.has('x')&&Math.abs(gx-121.5171)<.000025&&Math.abs(gy-25.0477)<.000025;
 const linkedZone=q.has('tprecent')?(q.get('tprecent')==='xinsheng'?'north':'east'):jingmei?'east':scopeGroup[linkedScope]||scopeGroup[q.get('area')]||(expectedStation?'west':matched);
 const explicitZones=sortZones((explicit||'').split(','));
 const taipeiZones=Object.freeze(!has('tpe')||explicit==='none'?[]:explicitZones.length?explicitZones:[linkedZone||'east']);
 const inZone=k=>taipeiZones.includes(k);
 const taipeiZone=inZone(linkedZone)?linkedZone:taipeiZones[0]||'east';
 const currentTaipei=taipeiZones.map(k=>taipei[k]);
 const legacy=ids.some(k=>['tpe','ntp','kl','ty','hs'].includes(k))||id==='shared';
 const isHome=has('tpe')&&inZone('east')||id==='shared';
 const allowed=(x,y)=>id==='shared'||ids.some(k=>k==='tpe'?currentTaipei.some(d=>inShape(d,x,y)):contains(k,x,y));
 // Allow the active camera to straddle edges; the packed solid building scope is stricter.
 const activeViewport=(x,y)=>allowed(x,y)||id!=='all'&&[[-.012,0],[.012,0],[0,-.012]].some(([a,b])=>allowed(x+a,y+b));
 const name=ids.length>1?'已開啟 '+ids.length+' 個縣市':id==='tpe'?'臺北市・'+(taipeiZones.map(k=>labels[k]).join('＋')||'底圖'):counties[codes.indexOf(id)]||(id==='all'?'全臺輕量總覽':'跨縣市專題');
 const enabled=(g,src,zone)=>id==='shared'?(!src.includes('-county-')&&!/a21-wanhua-data-tpe-(west|north)/.test(src)&&!/a21-(city-layer|ntpcity|tycity|hccity|hscounty|mlcity|tccity|tncity|khcity|taiwan-tower|weiwuying|tc-places|tc-oldtown|tc-residential|tc-architecture|tc-smart-tower|kh-civic|kh-heritage|tn-landmarks|tn-oldcity|ntptphosp|ntpzxhosp|ntp-river-landmarks|ntp-culture-landmarks|kl-west-landmarks|kl-east-landmarks|kl-nmmst|tpzoo|zooanimals|ntuh|tpexits|tpmetro|tpntu100|tpcompal|tpskh|tpnvidia|tpnscience|tplalaport|tplalaprec|tpnangang|tpsongshan|ssnorth|tprecent|tpshipai|tp-north-landmarks|tp-west-landmarks|tp-east-landmarks|ty-modern-landmarks|ty-civic-landmarks|ty-heritage-landmarks|hc-landmarks|hs-culture-landmarks|ml-landmarks|ml-heritage-landmarks|kh-waterfront)\.js/.test(src)):g==='*'||g==='!all'&&id!=='all'||g.split(' ').some(has)&&(!zone||zone.split(' ').some(k=>inZone(k)||k==='jingmei'&&jingmei&&inZone('east')));
 const terrainNearby=(x,y)=>!ids.length||ids.some(k=>(k==='tpe'&&currentTaipei.length?currentTaipei.map(d=>d.bounds):[bounds[k]?.bounds]).some(b=>!b||x>b[0]-.065&&x<b[2]+.065&&y>b[1]-.065&&y<b[3]+.065));
 const districtFiles=has('tpe')&&!has('ntp')?currentTaipei.flatMap(d=>d.district):null;
 const gates=Object.freeze({id,ids,name,taipeiZone,taipeiZones,center:id==='tpe'?zoneCenters[taipeiZone]:home.get(id),legacy,isHome,allowed,activeViewport,terrainNearby,match,navigate,shared:id==='shared',mass:ids.flatMap(k=>k==='tpe'?currentTaipei.flatMap(d=>d.mass):mass[k]||[]),districtFiles,hasDetail:id!=='all'});
 globalThis.A21CountyLayers=gates;
 const zonePanel=document.getElementById('taipei-zone-panel');
 const zoneInputs=[...zonePanel.querySelectorAll('[data-taipei-zone]')];
 const pendingZones=()=>sortZones(zoneInputs.filter(input=>input.checked).map(input=>input.value));
 const chooseZone=(k,extra={})=>{
  const [x,y]=zoneCenters[k];
  location.assign(urlFor('tpe',ids,{detail3d:'1',view:'taiwan',x,y,tpzone:encodeZones(sortZones([...taipeiZones,k])),...extra}));
 };
 for(const input of zoneInputs)input.checked=inZone(input.value)||!has('tpe')&&input.value==='east';
 choices.value='';
 // Direct navigation is a camera destination; switching checkboxes changes loading scope.
 for(const option of [...choices.options])if(option.value&&!has(option.value))option.remove();
 for(const group of [...choices.querySelectorAll('optgroup')])if(!group.children.length)group.remove();
 const taipeiDestination=[...choices.options].find(option=>option.value==='tpe');
 if(taipeiDestination)taipeiDestination.textContent='臺北市・'+labels[taipeiZone]+'中心';

 choices.disabled=!ids.length;
 status.textContent=id==='all'?'目前為全臺輕量總覽。勾選縣市並套用，即可開啟近景 3D。':id==='shared'?'目前顯示跨縣市專題。勾選縣市並套用可改成區域圖層。':name+'｜只載入勾選區域的細部圖資。';
 document.getElementById('nation-window-launch').textContent=ids.length?'縣市圖層｜'+name:'縣市圖層';
 const stableMobileLayers=()=>matchMedia('(max-width: 760px)').matches && q.get('ux6pose')!=='1';
 let lastOn=null;
 const boxes=new Map(), chosen=()=>codes.filter(k=>boxes.get(k)?.checked);
 const updateCheckState=()=>{
  const next=chosen(),hasTaipei=next.includes('tpe');
  zonePanel.hidden=!hasTaipei;
  const different=next.join()!==ids.join()||hasTaipei&&pendingZones().join()!==taipeiZones.join();
  checkCount.textContent=different?'（待套用 '+next.length+'）':'（'+ids.length+'）';
  apply.disabled=!different;apply.textContent=next.length?'套用（重新載入）':'套用底圖（重新載入）';
 };
 for(const [i,k] of codes.entries()){
  const label=document.createElement('label'),input=document.createElement('input');
  input.type='checkbox';input.value=k;input.checked=has(k);input.dataset.county=k;
  label.append(input,document.createTextNode(counties[i]));list.append(label);boxes.set(k,input);
  input.addEventListener('change',()=>{if(input.checked&&!has(k))lastOn=k;updateCheckState()});
 }
 for(const input of zoneInputs)input.addEventListener('change',updateCheckState);
 document.getElementById('county-taipei-only').onclick=()=>{for(const [k,input] of boxes)input.checked=k==='tpe';if(!has('tpe'))for(const input of zoneInputs)input.checked=input.value==='east';lastOn=has('tpe')?null:'tpe';updateCheckState()};
 const mobileApplyHint=()=>{
  const tip=document.getElementById('a21-county-apply-tip');
  if(tip)tip.textContent=stableMobileLayers()
    ? '手機套用會重新載入，鏡位可能移動。'
    : '勾選只變更載入範圍。套用會重新載入並嘗試保留鏡位；要移動視角，請使用下方「前往」。';
 };
 mobileApplyHint();matchMedia('(max-width: 760px)').addEventListener('change',mobileApplyHint);
 const search=document.getElementById('a21-county-filter');
 const noMatch=document.getElementById('a21-county-no-match');
 const norm=t=>t.trim().replace(/台/g,'臺');
 const filterCounties=()=>{
  let visible=0;
  for(const [i,k] of codes.entries()){
   const match=norm(counties[i]).includes(norm(search.value));
   boxes.get(k).parentElement.hidden=!match;
   if(match)visible++;
  }
  if(noMatch)noMatch.hidden=visible>0;
 };
 for(const ev of ['input','change','compositionend','search'])search?.addEventListener(ev,filterCounties);
 apply.onclick=()=>{
  if(stableMobileLayers()){
  const next=chosen();
  if(!next.length)return navigate('all');
  const cam=globalThis.a21Nation?.comparisonCamera?.(),current=cam&&match(cam.lng,cam.lat);
  const added=next.filter(k=>!has(k)),dest=added.includes(lastOn)?lastOn:added[0];
  const zones=pendingZones(),addedZone=zones.find(k=>!inZone(k));
  if(dest)return navigate(dest,undefined,next,zones);
  if(next.includes(current)&&(current!=='tpe'||!zones.length||zones.some(k=>inShape(taipei[k],cam.lng,cam.lat))))return navigate(current,[cam.lng,cam.lat],next,zones);
  if(next.includes('tpe'))return navigate('tpe',zoneCenters[addedZone||zones[0]||'east'],next,zones);
  return navigate(next[0],undefined,next,zones);
  }
  const next=chosen(),zones=pendingZones(),url=new URL(location.href);
  const active=next.includes(id)?id:next[0]||'all';
  // Selection scopes data only. Preserve the original scene key, camera and other query parameters.
  url.searchParams.set('county',active);
  if(next.length>1)url.searchParams.set('layers',sortCodes(next).join(','));
  else url.searchParams.delete('layers');
  if(next.includes('tpe'))url.searchParams.set('tpzone',encodeZones(zones));
  else url.searchParams.delete('tpzone');
  // Browsers blocked from using sessionStorage still preserve the current target as a fallback.
  if(!globalThis.A21MapUX?.savePose(url,next)){
   const cam=globalThis.a21Nation?.comparisonCamera?.();
   if(cam&&Number.isFinite(cam.lng)&&Number.isFinite(cam.lat)&&!Object.keys(byScene).some(k=>url.searchParams.has(k))){
    url.searchParams.set('view','taiwan');url.searchParams.set('x',String(cam.lng));url.searchParams.set('y',String(cam.lat));
   }
  }
  location.assign(url);
 };
 updateCheckState();
 // A full-screen checklist must remain responsive even if a dense mobile 3D frame is expensive.
 // Pause the draw loop only while the expanded menu actually covers the map.
 const outer=document.getElementById('native-national-panel'),body=document.getElementById('nation-window-body');
 let pausedByMenu=false;
 const syncPickerRender=()=>{
  const cover=outer.open&&menu.open&&!body.hidden;
  globalThis.A21CountyPickerOpen=cover;
  const m=globalThis.a21Nation?.manager;
  if(!m)return;
  if(cover&&m.running){m.stopLoop();pausedByMenu=true}
  else if(!cover&&pausedByMenu&&!document.hidden){pausedByMenu=false;m.clock.getDelta();m.startLoop()}
 };
 menu.addEventListener('toggle',syncPickerRender);
 outer.addEventListener('toggle',syncPickerRender);
 document.addEventListener('visibilitychange',syncPickerRender);
 new MutationObserver(syncPickerRender).observe(body,{attributes:true,attributeFilter:['hidden']});
 const cityPanels={tpe:'dome xinyi wanhua zsphoto minsheng miramar north nccu daan pres tpc',ty:'taocity chp ltn apl skr ala ymc',ntp:'sha rui jiu ntptphosp',kl:'zch klhub yk zs xf bcn klc kl-ship fx',tc:'sci tc7 tcm',kh:'kpmc khm dag'};
 const panelZone={tpc:'west',...scopeGroup};
 for(const [k,p] of Object.entries(cityPanels))if(id!=='shared')for(const panel of p.split(' ')){
  if(!has(k)||k==='tpe'&&panelZone[panel]&&!inZone(panelZone[panel])&&!(jingmei&&inZone('east')&&panel==='daan'))document.getElementById(panel+'-panel')?.setAttribute('data-county-hidden','');
 }
 if(id==='all'){
  for(const panel of ['detail3d','fwy','hsr','tsmc','venue'])document.getElementById(panel+'-panel')?.setAttribute('data-county-hidden','');
  for(const key of ['buildings','rail','ports'])document.getElementById('native-'+key)?.setAttribute('data-county-hidden','');
 }
 const places=document.getElementById('detail3d-place');
 for(const option of [...places.options])if(option.value&&byScene[option.value]&&id!=='shared'&&!has(byScene[option.value]))option.remove();
 if(has('tpe'))places.addEventListener('change',e=>{
  const scene=places.value,k=scopeGroup[scene];
  if(k&&!inZone(k)){
   e.stopImmediatePropagation();
   if(scene==='taipei')chooseZone(k,{tpcore:'main'});
   else chooseZone(k,{[scene]:'site'});
  }
 },true);
 const bridge=document.getElementById('native-bridge');
 if(!has('ntp')&&id!=='shared')bridge.addEventListener('click',e=>{
  e.stopImmediatePropagation();location.assign(urlFor('ntp',[...ids,'ntp'],{detail3d:'1',bridge:'danjiang'}))
 },true);
 // Dynamically inserted classic scripts retain exact order and can download in parallel.
 const failures=[],splitReady=[];
 await Promise.all(scripts.filter(([src,g,zone])=>enabled(g,src,zone)&&!(g==='shared'&&id!=='shared')).map(([src])=>new Promise(done=>{
  const tag=document.createElement('script');tag.async=false;tag.src=new URL(src.startsWith('./a21-national.js?')?'./a21-national.js?v=ux6live1':src,import.meta.url).href;
  tag.onload=()=>{
   if(src.includes('a21-yuan-tao-data-county-'))splitReady.push(globalThis.A21LocalPhotoDataReady);
   if(src.includes('a21-wanhua-data-county-')||src.includes('a21-wanhua-data-tpe-'))splitReady.push(globalThis.A21WanhuaPhotoDataReady);
   done();
  };tag.onerror=()=>{failures.push(src);done()};document.head.append(tag);
 })));
 await Promise.all(splitReady);
 if(failures.length){status.textContent+=' 部分細部檔案暫無法載入，可重新整理再試。';console.warn('A21 county assets:',failures)}
 await import('./a21-national-launch.js?v=xydeck1');
}catch(e){
 status.textContent='縣市圖層暫時無法啟動，請重新整理再試。';
 globalThis.A21MapUX?.note('縣市圖層暫時無法啟動。',false,true);
 console.error('A21 county layers',e);
}
