/* A21 county layer entry; uses the original renderer and URL. */
const codes='tpe ntp kl ty hc hs yl ml tc ch nt yn cy cc tn kh pt hl tt ph km mt'.split(' ');
const counties=['臺北市','新北市','基隆市','桃園市','新竹市','新竹縣','宜蘭縣','苗栗縣','臺中市','彰化縣','南投縣','雲林縣','嘉義市','嘉義縣','臺南市','高雄市','屏東縣','花蓮縣','臺東縣','澎湖縣','金門縣','連江縣'];
const choices=document.getElementById('native-counties'),status=document.getElementById('county-layer-status');
const home=new Map();
[...choices.options].slice(1).forEach((option,i)=>{home.set(codes[i],option.value.split(',').map(Number));option.value=codes[i]});
const q=new URLSearchParams(location.search);
document.getElementById('county-a21-home').addEventListener('click',()=>{
 const u=new URL('./',location.href);u.search='county=tpe&detail3d=1&xinyi=site&v=county-layer1';location.assign(u);
});
const regionGroups={
 tpe:'taipei tpcore pres xinyi dome daan north nccu miramar minsheng wanhua zsphoto maishuai',
 ntp:'shenao danjiang',kl:'klhub yokohama zhongshan xinfeng barcelona zhongchuan fuxing keelung keelung-community community ships',
 ty:'taoyuan taocity chpt longtan apple sakura alila yuemu oxford',hc:'hsinchu',hs:'hsr zhubei',ml:'miaoli sanyi',
 tc:'taichung sci tc7 tcmetro',ch:'changhua bagua',cy:'chiayi',cc:'chiayi-hsr alishan',tn:'tainan tainan-temple',
 kh:'kaohsiung kpmc kaohsiung-harbor khmetro dagang',pt:'pingtung donggang',tt:'taitung fugang',hl:'hualien hualien-town',yl:'yilan'
};
const byScene=Object.fromEntries(Object.entries(regionGroups).flatMap(([k,v])=>v.split(' ').map(s=>[s,k])));
const railCounty={'0990':'tpe','1000':'tpe','1010':'ntp','1020':'ty','1030':'hs','1035':'ml','1040':'tc','1043':'ch','1047':'yn','1050':'cc','1060':'tn','1070':'kh'};
function navigate(k,xy){
 if(!home.has(k)&&k!=='all')return;
 const url=new URL('./',location.href);
 url.searchParams.set('county',k);
 if(k==='all')url.searchParams.set('view','taiwan');
 else{
  const [lo,la]=xy||home.get(k);
  url.searchParams.set('detail3d','1');url.searchParams.set('view','taiwan');
  url.searchParams.set('x',lo.toFixed(6));url.searchParams.set('y',la.toFixed(6));
 }
 url.searchParams.set('v','county-layer1');
 location.assign(url);
}
const overview=document.getElementById('native-overview');
choices.addEventListener('change',()=>{if(home.has(choices.value))navigate(choices.value)});
overview.addEventListener('click',e=>{if(!globalThis.A21CountyLayers||globalThis.A21CountyLayers.id!=='all'){e.stopImmediatePropagation();navigate('all')}},true);
const read=async file=>{
 const r=await fetch(new URL('./data/county/'+file+'?v=county-layer1',import.meta.url));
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
 const [bounds,mass,scripts]=await Promise.all([read('boundaries.json'),read('mass-index.json'),read('scripts.json')]);
 const contains=(k,x,y)=>{const d=bounds[k];return !!d&&inBox(x,y,d.bounds)&&d.polygons.some(([b,r,holes])=>inBox(x,y,b)&&insideRing(x,y,r)&&!holes.some(h=>insideRing(x,y,h)))};
 const match=(x,y)=>codes.find(k=>contains(k,x,y));
 const nearest=(x,y)=>[...home].sort((a,b)=>(x-a[1][0])**2+(y-a[1][1])**2-(x-b[1][0])**2-(y-b[1][1])**2)[0]?.[0];
 let id=q.get('county');
 if(!home.has(id)&&id!=='all'){
  const chosen=Object.keys(byScene).find(k=>k!=='hsr'&&q.has(k));
  const x=Number(q.get('x')),y=Number(q.get('y'));
  if(chosen)id=byScene[chosen];
  else if(byScene[q.get('area')]||byScene[q.get('bridge')])id=byScene[q.get('area')]||byScene[q.get('bridge')];
  else if(q.has('hsr'))id=railCounty[q.get('hsr')]||'tpe';
  else if(q.has('x')&&q.has('y')&&x>=117.95&&x<=122.4&&y>=21.82&&y<=26.48)id=match(x,y)||nearest(x,y);
  else if(![...q.keys()].some(k=>k!=='v'))id='all';
  else if(q.get('view')==='taiwan'&&!q.has('fwy')&&!q.has('venue')&&!q.has('tsmc'))id='all';
  // Shared route deep links retain their zoom and original operating panels.
  else if(q.has('fwy')||q.has('venue')||q.has('tsmc'))id='shared';
  else if(q.get('audit')?.startsWith('kl'))id='kl';
  else id='tpe';
 }
 const legacy=['tpe','ntp','kl','ty','hs'].includes(id)||id==='shared';
 const isHome=id==='tpe'||id==='shared';
 const allowed=(x,y)=>id==='shared'||(id!=='all'&&contains(id,x,y));
 // Bridges and port approaches can legitimately extend offshore or over a county line.
 const activeViewport=(x,y)=>allowed(x,y)||id!=='all'&&[[-.012,0],[.012,0],[0,-.012],[0,.012]].some(([a,b])=>allowed(x+a,y+b));
 const name=counties[codes.indexOf(id)]||(id==='all'?'全臺輕量總覽':'跨縣市專題');
 const enabled=(g,src)=>g==='*'||g==='!all'&&id!=='all'||g.split(' ').includes(id)||(id==='shared'&&!src.includes('-county-'));
 const terrainNearby=(x,y)=>{const b=bounds[id]?.bounds;if(!b||id==='ty'||id==='ntp')return true;return x>b[0]-.065&&x<b[2]+.065&&y>b[1]-.065&&y<b[3]+.065};
 const gates=Object.freeze({id,name,center:home.get(id),legacy,isHome,allowed,activeViewport,terrainNearby,match,navigate,shared:id==='shared',mass:mass[id]||[],hasDetail:id!=='all'});
 globalThis.A21CountyLayers=gates;
 choices.value=home.has(id)?id:'';
 status.textContent=id==='all'?'只載入全臺地形底圖。選縣市後才開始載入近景 3D。':id==='shared'?'目前顯示跨縣市交通或景點專題。可切換單一縣市減少載入。':'已選擇 '+name+'。只載入本縣市附近的細部圖資；切換縣市會釋放上一個場景。';
 document.getElementById('nation-window-launch').textContent=home.has(id)?'縣市圖層｜'+name:'縣市圖層';
 const cityPanels={tpe:'dome xinyi wanhua zsphoto minsheng miramar north nccu daan pres tpc',ty:'taocity chp ltn apl skr ala ymc',ntp:'sha',kl:'zch klhub yk zs xf bcn klc kl-ship fx',tc:'sci tc7 tcm',kh:'kpmc khm dag'};
 for(const [k,p] of Object.entries(cityPanels))if(k!==id&&id!=='shared')for(const panel of p.split(' '))document.getElementById(panel+'-panel')?.setAttribute('data-county-hidden','');
 if(id==='all'){
  for(const panel of ['detail3d','fwy','hsr','tsmc','venue'])document.getElementById(panel+'-panel')?.setAttribute('data-county-hidden','');
  for(const key of ['buildings','rail','ports'])document.getElementById('native-'+key)?.setAttribute('data-county-hidden','');
 }
 const places=document.getElementById('detail3d-place');
 for(const option of [...places.options])if(option.value&&byScene[option.value]&&id!=='shared'&&byScene[option.value]!==id&&!(id==='tpe'&&option.value==='north'))option.remove();
 const bridge=document.getElementById('native-bridge');
 if(id!=='ntp'&&id!=='shared')bridge.addEventListener('click',e=>{e.stopImmediatePropagation();const url=new URL('./',location.href);url.search='county=ntp&detail3d=1&bridge=danjiang&v=county-layer1';location.assign(url)},true);
 // Dynamically inserted classic scripts retain exact order and can download in parallel.
 const failures=[];
 await Promise.all(scripts.filter(([src,g])=>enabled(g,src)&&!(g==='shared'&&id!=='shared')).map(([src])=>new Promise(done=>{
  const tag=document.createElement('script');tag.async=false;tag.src=new URL(src,import.meta.url).href;
  tag.onload=done;tag.onerror=()=>{failures.push(src);done()};document.head.append(tag);
 })));
 if(failures.length){status.textContent+=' 部分細部檔案暫無法載入，可重新整理再試。';console.warn('A21 county assets:',failures)}
 await import('./a21-national-launch.js?v=county-layer1');
}catch(e){
 status.textContent='縣市圖層暫時無法啟動，請重新整理再試。';
 console.error('A21 county layers',e);
}
