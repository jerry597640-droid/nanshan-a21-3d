/* A21 | Taipei T1718. Official plan Fig 7, registered to OSM way 1309916527.
 * This overlay is not a cadastral survey. Optional study is not the approved design. */
(()=>{
'use strict';
const site=[121.5161096,25.1007945], boundary=[[121.5148916,25.101401],[121.5148964,25.1014359],[121.5149156,25.1014621],[121.5149444,25.1014796],[121.514978,25.1014883],[121.5172282,25.1016544],[121.5172666,25.10165],[121.5173002,25.1016325],[121.5173194,25.1016063],[121.5173242,25.1015714],[121.5173098,25.101532],[121.5172666,25.1014316],[121.5172378,25.1013485],[121.5172186,25.1012393],[121.5172138,25.1011476],[121.5172186,25.1010471],[121.517233,25.1009466],[121.517257,25.100833],[121.5172906,25.1007413],[121.517353,25.100584],[121.5173674,25.1005315],[121.5173626,25.1004835],[121.5173386,25.1004354],[121.5171515,25.1001383],[121.5171179,25.1001077],[121.5170651,25.1000903],[121.5164126,25.1000422],[121.5159376,25.0999898],[121.5155729,25.0999374],[121.5152323,25.0998718],[121.5151555,25.09985],[121.5151219,25.09985],[121.5150931,25.0998631],[121.5150739,25.0998893],[121.5150643,25.0999243]];
const sources={
 land:'https://bstp.gov.taipei/development_municipal',
 status:'https://bstp.gov.taipei/development_map',
 plan:'https://udd.gov.taipei/assets/tq4hC9zxeu6EqQJXgFiciX/attachs/%E7%B4%B0%E9%83%A8%E8%A8%88%E7%95%AB%E6%9B%B8.pdf#page=22',
 news:'https://blogs.nvidia.com/blog/nvidia-gtc-taipei-computex-2026-news/#:~:text=NVIDIA%20Constellation',
 geometry:'https://www.openstreetmap.org/way/1309916527'
};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const point=([x,z],y)=>[x,y,z], turn=(x,z)=>[.9968*x+.08*z,-.08*x+.9968*z];
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('north'))return null;
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshBasicMaterial}=api;
 const root=new Group(),[X,Z]=api.geoToWorld(...site);root.name='輝達臺灣總部｜北士科 T1718 基地示意';root.position.set(X,0,Z);root.visible=false;m.scene.add(root);
 const ring=boundary.map(p=>{const [x,z]=api.geoToWorld(...p);return [x-X,z-Z]});
 const panel=document.createElement('details');panel.className='county-audit';panel.id='tpnvidia-panel';
 panel.innerHTML='<summary>北士科｜輝達臺灣總部 Constellation</summary><div class="nation-buttons"><button type="button" id="tpnvidia-locate">定位基地</button><button type="button" id="tpnvidia-google">Google 3D 對照</button></div><div style="display:grid;gap:4px;margin:.4rem 0"><label><input type="checkbox" id="tpnvidia-boundary" checked> 基地範圍示意</label><label><input type="checkbox" id="tpnvidia-model"> 星艦概念量體（非現況、非定稿）</label></div><small style="display:block;line-height:1.65">北投區軟橋段 88 地號，約 4.03 公頃。市府已設定地上權，未確認主體完工。基地線不是地籍界址。概念圖僅示意低量體、底部內縮及外挑遮簷。</small><small id="tpnvidia-status" role="status" style="display:block;color:#d1f2a1;margin:.3rem 0"></small>';
 const links=document.createElement('small');
 for(const [text,url] of [['市府進度',sources.status],['細部計畫',sources.plan],['NVIDIA',sources.news],['圖資說明','./data/tpnvidia/README.md']]){
  const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.style.color='#aadbf1';if(links.childElementCount)links.append(' · ');links.append(a)
 }
 panel.append(links);document.getElementById('county-layer-status')?.after(panel);
 const area=panel.querySelector('#tpnvidia-boundary'),model=panel.querySelector('#tpnvidia-model'),status=panel.querySelector('#tpnvidia-status');
 const badge=document.createElement('button');badge.type='button';badge.id='tpnvidia-toggle';badge.hidden=true;
 badge.style.cssText='position:fixed;z-index:21;left:50%;transform:translateX(-50%);top:max(env(safe-area-inset-top),12px);width:max-content;max-width:90vw;cursor:pointer;background:#0c2029f2;border:1px solid #b4dc73;border-radius:12px;padding:8px 12px;color:#e2ffb5;font:600 12px/1.4 system-ui;box-shadow:0 2px 12px #0003';
 document.body.append(badge);
 function placeBadge(){badge.style.top=innerWidth<780&&innerHeight>480?'max(calc(env(safe-area-inset-top) + 145px), 25vh)':innerHeight<490?'max(env(safe-area-inset-top), 67px)':'max(env(safe-area-inset-top), 140px)'}
 placeBadge();addEventListener('resize',placeBadge);
 let last='',mode='site',next=0,waiting=false;
 const probe=[[0,0],...ring,...ring.map((a,i)=>mix(a,ring[(i+1)%ring.length],.5))];
 function sample([x,z]){const g=grade(X+x,Z+z);return g?.key&&!String(g.key).endsWith(':flat')&&Number.isFinite(g.y)?g.y:NaN}
 function clear(){for(const o of [...root.children]){o.removeFromParent();o.geometry.dispose();o.material.dispose()}root.visible=false;last=''}
 function build(show){
  const colors={ground:[0x85bd51,.23],edge:[0x173f3c,.96],stripe:[0xc4f666,.98],glass:[0x206a7b,.46],wing:[0x6ec0c3,.59],shadow:[0x36576a,.7],light:[0xd9fff6,.81],rib:[0xe2ffda,.93]};
  const bins={},tri=(k,...v)=>(bins[k]??=[]).push(...v.flat()),quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const at=(p,h)=>point(p,sample(p)+h);
  function fill(a,b,c){
   const A=dist(a,b),B=dist(b,c),C=dist(c,a),L=Math.max(A,B,C);
   if(L<13){tri('ground',at(a,.14),at(b,.14),at(c,.14));return}
   if(B===L)[a,b,c]=[b,c,a];else if(C===L)[a,b,c]=[c,a,b];
   const d=mix(a,b,.5);fill(a,d,c);fill(d,b,c)
  }
  for(const ids of api.triangulate(ring,[]))fill(...ids.map(i=>ring[i]));
  ring.forEach((a,i)=>{
   const b=ring[(i+1)%ring.length],D=dist(a,b),N=Math.ceil(D/10);
   const offset=(t,w)=>{const [x,z]=mix(a,b,t);return [x-(b[1]-a[1])*w/D,z+(b[0]-a[0])*w/D]};
   for(let j=0;j<N;j++){
    const strip=(k,s,e,h,q)=>quad(k,at(offset(j/N,s),h),at(offset((j+q)/N,s),h),at(offset((j+q)/N,e),h),at(offset(j/N,e),h));
    strip('edge',.55,3.15,.25,1);strip('stripe',.88,2.82,.31,.78)
   }
  });
  if(show){
   // Deliberately abstract envelope; no modeled floor count, entrances or engineering layout.
   const outline=[[-94,-36],[-63,-62],[58,-62],[95,-24],[95,21],[55,60],[-43,60],[-94,26]].map(p=>turn(...p));
   const high=Math.max(...outline.map(sample),sample([0,0]));
   const A=outline.map(p=>p.map(v=>v*.74)),B=outline.map(p=>p.map(v=>v*.88));
   function seam(a,b,w){
    const v=[a[2]-b[2],0,b[0]-a[0]],d=Math.hypot(...v)||1;
    const add=(p,k)=>p.map((q,i)=>q+w*k*v[i]/d);
    quad('rib',add(a,-1),add(b,-1),add(b,1),add(a,1))
   }
   const inner=outline.map((p,i)=>point(p.map(v=>v*.50),high+31+(i%2?1.1:-1.7)));
   const peak=point([0,0],high+35);
   outline.forEach((a,i)=>{
    const j=(i+1)%outline.length,b=outline[j],N=Math.ceil(dist(a,b)/8);
    const h=high+23,p=point(a,h),q=point(b,h),f=inner[i],g=inner[j];
    for(let k=0;k<N;k++){
     const a1=mix(A[i],A[j],k/N),a2=mix(A[i],A[j],(k+1)/N);
     const b1=point(mix(B[i],B[j],k/N),h-4),b2=point(mix(B[i],B[j],(k+1)/N),h-4);
     quad('glass',at(a1,-.36),at(a2,-.36),b2,b1);
     seam(at(a1,-.36),b1,.15)
    }
    quad('shadow',point(B[i],h-4),point(B[j],h-4),q,p);
    const rh=mix(p,q,.5);rh[1]+=2.6;tri('shadow',p,q,rh);
    tri('wing',p,rh,f);tri('light',rh,q,g);tri('wing',rh,g,f);tri(i%2?'light':'wing',f,g,peak);
    seam(p,rh,.45);seam(rh,q,.45);seam(f,rh,.24);seam(g,rh,.24);seam(f,peak,.28);seam(g,f,.2)
   })
  }
  if(!Object.values(bins).every(arr=>arr.every(Number.isFinite)))return false;
  for(const [name,[color,opacity]]of Object.entries(colors)){
   const v=bins[name];if(!v)continue;
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v,3));g.computeBoundingSphere();
   const mat=new MeshBasicMaterial({color,opacity,side:2,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
   const mesh=new Mesh(g,mat);mesh.name=name;mesh.renderOrder=16+root.children.length;root.add(mesh)
  }
  root.visible=true;return true
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+320;
  const t=m.controls.target,R=m.camera.position.distanceTo(t),d=Math.hypot(t.x-X,t.z-Z),near=d<440&&R<1450;
  const show=model.checked&&state.buildings!==false,wants=area.checked&&near;
  const ys=wants?probe.map(sample):[],sig=wants&&ys.every(Number.isFinite)?Number(show)+':'+ys.map(v=>Math.round(v*32)).join(','):'';
  if(last!==sig){clear();if(sig&&build(show))last=sig}
  waiting=wants&&!last;mode=show&&root.visible?'concept':'site';
  badge.hidden=!wants||d>185||R>990||!!document.getElementById('native-national-panel')?.open;
  const on=mode==='concept';
  const msg=waiting?'輝達臺灣總部｜等待地形載入':on?'輝達星艦・非現況非定稿｜返回基地':state.buildings===false?'北士科 T1718｜請先開啟外區建物':'輝達臺灣總部基地｜看星艦概念示意';
  if(badge.textContent!==msg)badge.textContent=msg;
  badge.disabled=waiting||state.buildings===false;badge.setAttribute('aria-pressed',String(on));
  const note=waiting?'等待地形，避免示意圖懸空。':!area.checked?'已隱藏基地與概念量體。':!near?'選擇「定位基地」查看。':model.checked&&!show?'請開啟外區建物。':on?'半透明為概念示意，尺寸與顏色皆為推估。':'綠色虛線為示意範圍，不代表已落成。';
  if(status.textContent!==note)status.textContent=note
 }
 function focus(k='site'){
  model.checked=k==='concept';area.checked=true;panel.open=true;
  go({lon:site[0],lat:site[1],height:Math.min(730,Math.max(337,242*innerHeight/Math.max(250,innerWidth-(innerWidth>980?693:0)))),targetAbove:6,approach:[.22,.72]});update(true);return true
 }
 document.getElementById('native-buildings')?.addEventListener('click',()=>queueMicrotask(()=>update(true)));
 badge.onclick=()=>{model.checked=!model.checked;update(true)};
 panel.querySelector('#tpnvidia-locate').onclick=()=>focus(model.checked?'concept':'site');
 panel.querySelector('#tpnvidia-google').onclick=()=>document.getElementById('native-google3d')?.click();
 area.onchange=()=>{if(!area.checked)model.checked=false;update(true)};
 model.onchange=()=>{if(model.checked)area.checked=true;update(true)};
 return {root,focus,update,maskRow:()=>false,revision:()=>0,stats:()=>({mode,site:root.visible,concept:mode==='concept',waiting,triangles:root.children.reduce((a,o)=>a+o.geometry.attributes.position.count/3,0)})};
}
globalThis.A21TpNvidia={install,site,boundary,sources};
})();
