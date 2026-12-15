/* A21 / Shuinan: 2024 rezoned site + optional 2017 unbuilt design.
 * Source imagery is not shipped. Polygon is digitized from the published zoning figure. */
(()=>{
'use strict';
const H=262;
const site=[120.6575804,24.1789763], original=[120.65683,24.18122];
const boundary=[
 [120.6566253,24.178195],[120.6566292,24.1783864],[120.6566450,24.1785959],[120.6566607,24.1787620],
 [120.6566883,24.1789642],[120.6567434,24.1792278],[120.6567946,24.1794083],[120.6568536,24.1795997],
 [120.6569166,24.1797694],[120.6569481,24.1798488],[120.6583144,24.1798488],[120.6585467,24.1782275],[120.6585034,24.1781914],
];
const sources={
 current:'https://www.economic.taichung.gov.tw/16103/16153/16163/16196/2578508/2590621/2590624/1920923/1921108',
 plan:'https://www.ud.taichung.gov.tw/2755778/post',
 council:'https://yishi.tccc.gov.tw/api/ProceedingsBackWeb/FrontDownload?proceedingsId=9591afc0-7257-423a-8c12-1ed5bd63dc25#page=34',
 concept:'https://www.taichung.gov.tw/8868/8872/9962/600337',
 illustration:'https://www.taichung.gov.tw/media/370706/%E5%9F%8E%E5%B8%82%E8%A3%81%E7%B8%AB%E5%B8%AB-%E6%94%B9%E8%AE%8A%E8%87%BA%E4%B8%AD%E7%9A%8415%E5%80%8B%E9%97%9C%E9%8D%B5%E6%B1%BA%E7%AD%96.pdf#page=76',
 park:'https://cpark.taichung.gov.tw/main/357',
};
const locs={
 site:{g:site,h:244,above:4,guide:90,approach:[-.68,.84],info:'北屯區創研段 25 地號。大鵬路、經貿路一段路口西北側，約 3.18 公頃；建蔽率 50%、容積率 630%。只畫都計示意界，不是現況工程模型。'},
 concept:{g:original,h:405,above:127,guide:99,approach:[-.79,.67],info:'2017 劉培森／波宗巴克「智慧營運中心」競圖中選案，原公139，未興建。262 公尺為舊案方案高度；玻璃、白色流線肋、斜頂和低台地依公開圖示意。不是創研25定案。'},
 park26:{g:[120.65757,24.17745],h:149,above:3,guide:89,approach:[-.62,.84],info:'創研26公有停車場｜大鵬路與經貿路交叉口南側場區。此為場區定位，非入口坐標或即時車位。'},
 park22:{g:[120.65973,24.17735],h:145,above:3,guide:88,approach:[-.52,.83],info:'創研22公有停車場｜經貿路與中平路、河南路口附近。此為場區方向，非入口坐標或即時車位。'},
 underground:{g:[120.65800,24.18072],h:209,above:4,guide:94,approach:[-.65,.86],info:'水湳經貿園區地下停車場｜經貿路入口方向。只定位既有地下場區，不繪製地上量體、坡道或車格。'},
};
const mix=(a,b,t)=>a+(b-a)*t, blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), pt=(q,y)=>[q[0],y,q[1]];
const mm=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), arm=(x,z,a)=>[x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)];
function install(api,{go,grade,state}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute}=api;
 if(!globalThis.A21CountyLayers?.ids.includes('tc'))return null;
 const county=globalThis.A21CountyLayers, s=api.geoToWorld(...site), o=api.geoToWorld(...original),
 worldBoundary=boundary.map(p=>api.geoToWorld(...p)), rb=worldBoundary.map(p=>[p[0]-s[0],p[1]-s[1]]);
 const root=new Group();root.name='臺灣智慧營運塔｜創研25用地與2017未建競圖';root.visible=false;
 const terrainOverlay=new Group(), history=new Group();
 terrainOverlay.name='創研25示意界址（非地籍鑑界）';history.name='2017 智慧營運中心（歷史競圖・未興建）';
 root.add(terrainOverlay,history);m.scene.add(root);
 const palette={
  pearl:[0xe5edea,.18,.46],chalk:[0xf6f2e6,.08,.53],silver:[0xa7b8bc,.23,.45],slab:[0x9eaa9e,.08,.67],
  sea:[0x729f9d,.23,.28],clear:[0xa2c5c2,.22,.32],shade:[0x4f727c,.18,.38],mist:[0xd4e5dd,.18,.35],shadow:[0x586c6b,.11,.57],
  grass:[0x778b59,0,.91],leaf:[0x5d8053,0,.92],olive:[0x829869,0,.92], wood:[0x797666,0,.82],
 };
 const mats=Object.fromEntries(Object.entries(palette).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2})]));
 mats.outline=new MeshBasicMaterial({color:0xb07cff,side:2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 mats.siteFill=new MeshBasicMaterial({color:0xad7bdf,transparent:true,opacity:.17,side:2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 function build(){
  const bins={},tri=(k,...v)=>(bins[k]??=[]).push(...v.flat());
  const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const point=(p,y)=>pt(p,typeof y==='function'?y(...p):y);
  function surf(k,r,y){for(const ids of api.triangulate(r))tri(k,...ids.map(i=>point(r[i],y)))}
  function band(k,a,b,y0,y1){for(let i=0;i<a.length;i++){const j=(i+1)%a.length;quad(k,point(a[i],y0),point(a[j],y0),point(b[j],y1),point(b[i],y1))}}
  function bar(k,a,b,w,depth=w){
   const dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz);
   const [x,z]=d>.00001?[-dz*w/(2*d),dx*w/(2*d)]:[w/2,0],u=[x,z],v=d>.00001?[dx*depth/(2*d),dz*depth/(2*d)]:[0,depth/2];
   const ring=c=>[[u[0]+v[0],u[1]+v[1]],[-u[0]+v[0],-u[1]+v[1]],[-u[0]-v[0],-u[1]-v[1]],[u[0]-v[0],u[1]-v[1]]].map(p=>[p[0]+c[0],c[1],p[1]+c[2]]);
   // Most rails follow a nearly-horizontal path: use a vertical thickness to avoid degenerate sections.
   let A,B;
   if(Math.abs(b[1]-a[1])<d*.61){const n=c=>[[c[0]+x,c[1]+depth*.5,c[2]+z],[c[0]-x,c[1]+depth*.5,c[2]-z],[c[0]-x,c[1]-depth*.5,c[2]-z],[c[0]+x,c[1]-depth*.5,c[2]+z]];A=n(a);B=n(b)}
   else{A=ring(a);B=ring(b)}
   for(let i=0;i<4;i++){const j=(i+1)%4;quad(k,A[i],A[j],B[j],B[i])}
  }
  function flush(g){
   for(const [k,v]of Object.entries(bins)){
    if(v.length<9)continue;
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(v,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[k]);mesh.name=g.name+'｜'+k;mesh.receiveShadow=k!=='outline'&&k!=='siteFill';mesh.renderOrder=k==='outline'?17:k==='siteFill'?16:0;g.add(mesh);
   }
  }
  return {tri,quad,surf,band,bar,flush};
 }
 const reliable=(x,z)=>{const a=grade(x,z);return a&&Number.isFinite(a.y)&&!String(a.key).endsWith(':flat')?a.y:NaN};
 function del(g){for(const ob of [...g.children]){ob.geometry?.dispose();ob.removeFromParent()}g.visible=false}
 function contour(){
  const y=(x,z)=>reliable(s[0]+x,s[1]+z), b=build();
  // Tessellate rather than spanning the lot with large triangles that float over rolling terrain.
  for(const ids of api.triangulate(rb)){
   const [A,B,C]=ids.map(i=>rb[i]),N=Math.ceil(Math.max(mm(A,B),mm(B,C),mm(C,A))/16);
   const at=(i,j)=>[A[0]+(B[0]-A[0])*i/N+(C[0]-A[0])*j/N,A[1]+(B[1]-A[1])*i/N+(C[1]-A[1])*j/N];
   for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){
    const v=(a,c)=>{const p=at(a,c);return pt(p,y(...p)+.08)};
    b.tri('siteFill',v(i,j),v(i+1,j),v(i,j+1));
    if(i+j<N-1)b.tri('siteFill',v(i+1,j),v(i+1,j+1),v(i,j+1));
   }
  }
  for(let i=0;i<rb.length;i++){
   const A=rb[i],B=rb[(i+1)%rb.length],D=mm(A,B),N=Math.ceil(D/10);
   const perpendicular=[(B[1]-A[1])/D,(A[0]-B[0])/D];
   for(let j=0;j<N;j++){
    const a=blend(A,B,j/N),c=blend(A,B,(j+.69)/N);
    // Inner stroke (keeps the stripe on the block, not on the sidewalk).
    const q=(v,t)=>[v[0]-perpendicular[0]*t,v[1]-perpendicular[1]*t];
    const P=[q(a,.2),q(a,1.4),q(c,1.4),q(c,.2)];
    b.quad('outline',...P.map(p=>pt(p,y(...p)+.22)));
   }
  }
  b.flush(terrainOverlay);terrainOverlay.position.set(s[0],0,s[1]);terrainOverlay.visible=true;
 }
 const r0=Array.from({length:32},(_,i)=>{const a=i*Math.PI/16;return arm(58*Math.cos(a),43*Math.sin(a),-.18)});
 function historic(y0){
  const b=build(),N=48,L=44;
  const localGround=(x,z)=>clamp(reliable(o[0]+x,o[1]+z)-y0-.22,-11,11);
  const deck=(scale,cx,cz)=>r0.map(([x,z])=>[x*scale+cx,z*scale+cz]);
  const lower=deck(.95,-2,3),upper=deck(.76,-5,3),middle=deck(.88,-4,5);
  b.band('slab',lower,lower,localGround,1.4); b.surf('chalk',lower,1.4);
  b.band('sea',middle,middle,.75,8.3); b.surf('pearl',middle,8.3);
  b.band('sea',upper,upper,8.3,15.1); b.surf('chalk',upper,15.1);
  for(const [r,y]of [[lower,2.42],[middle,9.39],[upper,16.05]]){
   for(let i=0;i<r.length;i++){const j=(i+1)%r.length;b.bar('silver',pt(r[i],y),pt(r[j],y),.10,.105);b.bar('pearl',pt(r[i],y-1.1),pt(r[i],y),.12,.12)}
  }
  const theta=u=>u*2*Math.PI;
  const h=u=>H-10.8*(1+Math.cos(theta(u)+.55));
  const taper=f=>.90+.11*Math.sin(Math.PI*f*.94)-.20*Math.pow(f,2.7);
  function ring(f,u,inflate=0){
   const a=theta(u),s=taper(f),C=[-4+20*f*f,-4-12*Math.sin(f*1.5)];
   const v=arm((29*s+inflate)*(Math.cos(a)+.08*Math.cos(2*a)),(35*s+inflate)*(Math.sin(a)+.13*Math.sin(2*a)),.17+.28*f);
   return [v[0]+C[0],15.05+(h(u)-15.05)*f,v[1]+C[1]];
  }
  const lightAt=(f,u)=>f>.92?'mist':f>.65?(u<.34||u>.85?'mist':'clear'):u>.13&&u<.43?'sea':u>.62&&u<.82?'shade':'clear';
  for(let i=0;i<N;i++)for(let j=0;j<L;j++){
   const u=i/N,v=(i+1)/N,F=j/L,G=(j+1)/L;
   b.quad(lightAt((F+G)*.5,(u+v)*.5),ring(F,u),ring(F,v),ring(G,v),ring(G,u));
   if(j%2===0)b.bar('silver',ring(G,u,.071),ring(G,v,.071),.095,.19);
   if(i%2===0)b.bar('pearl',ring(F,u,.09),ring(G,u,.09),.115,.12);
  }
  const rim=Array.from({length:N},(_,i)=>ring(1,i/N,0));
  for(let i=0;i<N;i++){
   const a=rim[i],c=rim[(i+1)%N];
   b.tri('chalk',[16,251.2,-16],a,c);b.bar('silver',a,c,.25,.25);
  }
  // Smooth white sculpted ribbons and vertical fins. Widths, rhythm and glaze tint are visual interpretations.
  for(const [u0,bias,spread]of [[.006,.048,1.12],[.133,.039,.75],[.290,.039,.97],[.526,-.047,1.18],[.757,.03,.88],[.914,.031,.72]]){
   function a(f){return u0+bias*(f*.68+.32*Math.sin(f*2.1))}
   function p(f,v,add){
    const w=spread*(.013+.017*Math.sin(Math.PI*f*.82)+.004*f);
    return ring(f,a(f)+v*w,.38+1.68*(1-f)*(.2+.8*Math.sin((.25+f)*2))+add);
   }
   const M=31;
   for(let j=0;j<M;j++){
    const f=j/M,F=(j+1)/M;
    for(const [a,d,k]of [[-1,-.32,'pearl'],[-.32,.48,'chalk'],[.48,1,'pearl']])
     b.quad(k,p(f,a,.30),p(f,d,.44),p(F,d,.44),p(F,a,.30));
    b.quad('silver',p(f,-1,-.5),p(f,-1,.30),p(F,-1,.30),p(F,-1,-.5));
    b.quad('pearl',p(f,1,.30),p(f,1,-.5),p(F,1,-.5),p(F,1,.30));
   }
  }
  function tree(x,z,y,size,i){
   b.bar('wood',[x,y,z],[x,y+size*.69,z],size*.11);
   for(let t=0;t<5;t++){
    const a=t*2*Math.PI/5,d=(t+1)*2*Math.PI/5;
    const p=[x+size*.43*Math.cos(a),y+size*.66,z+size*.43*Math.sin(a)],q=[x+size*.43*Math.cos(d),y+size*.66,z+size*.43*Math.sin(d)];
    b.tri(i%3===0?'olive':'leaf',p,q,[x,y+size,z]);b.tri('leaf',q,p,[x,y+size*.32,z]);
   }
  }
  for(let j=0;j<20;j++){
   const t=(j+.2)*Math.PI*.106, x=-4+45*Math.cos(t),z=4+30*Math.sin(t);
   const y=(Math.abs(Math.sin(t))>.7?8.31:1.41);tree(x,z,y,2.15+(j%3)*.5,j);
  }
  const green=Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return[-21+10*Math.cos(a),-11+8*Math.sin(a)]});
  b.surf('grass',green,15.15);
  for(let i=0;i<5;i++)tree(-25+i*2.1,-15+(i%2)*3,15.15,1.8+(i%2)*.5,i);
  b.flush(history);history.position.set(o[0],y0,o[1]);history.visible=true;
 }
 const panel=document.createElement('details');panel.id='smarttower-panel';panel.className='county-audit';
 panel.innerHTML='<summary>臺灣智慧營運塔｜水湳案址與歷史競圖</summary><div role="group" aria-label="案址或歷史提案" style="display:flex;flex-wrap:wrap;gap:.35rem;margin:.35rem 0"><button type="button" data-smart="site" aria-pressed="true">創研25・現況案址</button><button type="button" data-smart="concept" aria-pressed="false">2017 歷史設計・未興建</button></div><div role="group" aria-label="周邊停車與圖資對照" style="display:flex;flex-wrap:wrap;gap:.28rem"><button type="button" data-smart="park26">創研26停車</button><button type="button" data-smart="park22">創研22停車</button><button type="button" data-smart="underground">經貿地下停車</button><button id="smarttower-g3" type="button">Google 3D 現況對照</button></div><p id="smarttower-info" style="font-size:12px;color:#bce8ef;line-height:1.6;margin:.35rem 0"></p><small id="smarttower-status" role="status" style="display:block;color:#ffe8b4;line-height:1.6"></small><small><a id="smarttower-source" rel="noopener" target="_blank" style="color:#a5d8ff">市府資料</a>・<a href="./data/smarttower/README.md" rel="noopener" target="_blank" style="color:#a5d8ff">來源與模型說明</a></small>';
 (document.getElementById('taiwantower-panel')||document.getElementById('county-layer-status'))?.after(panel);
 const badge=document.createElement('div');badge.id='smarttower-concept-badge';badge.hidden=true;
 badge.textContent='智慧營運中心｜2017 歷史競圖・未興建';
 badge.style.cssText='position:fixed;z-index:21;left:50%;transform:translateX(-50%);top:max(env(safe-area-inset-top),12px);width:max-content;max-width:90vw;pointer-events:none;text-align:center;background:#241c13ed;border:1px solid #e3ae57;border-radius:10px;padding:6px 10px;color:#ffe0a5;font:600 12px system-ui;';
 document.body.append(badge);
 let mode='site',last='',next=0,overlaySig='',historicSig='',info=locs.site.info;
 const source=panel.querySelector('#smarttower-source'), status=panel.querySelector('#smarttower-status'), summary=panel.querySelector('#smarttower-info');
 const legacy=()=>document.getElementById('tower-historic');
 function paintChoice(){
  for(const el of panel.querySelectorAll('button[data-smart]')){
   const on=el.dataset.smart===mode;
   el.setAttribute('aria-pressed',String(on));
   el.style.borderColor=on?'#c19bfe':'';
  }
  source.href=sources[mode==='concept'?'concept':mode==='site'?'current':'park'];
  summary.textContent=info;
 }
 function focus(k='site',move=true){
  if(!Object.hasOwn(locs,k))k='site';
  const was=mode;mode=k;info=locs[k].info;paintChoice();
  if(k==='concept'){
   const legacyToggle=legacy();if(legacyToggle?.checked){legacyToggle.checked=false;legacyToggle.dispatchEvent(new Event('change'))}
  }else if(was==='concept'){
   del(history);historicSig='';badge.hidden=true;
  }
  if(move){
   panel.open=true;const {g,h,above,guide,approach}=locs[k];
   go({lon:g[0],lat:g[1],height:k==='concept'&&innerWidth<650?Math.max(545,h):h,targetAbove:above,terrainHint:guide,approach});
  }
  if(move)update(true);return true;
 }
 legacy()?.addEventListener('change',()=>{if(legacy()?.checked&&mode==='concept')focus('site',false)});
 panel.querySelectorAll('button[data-smart]').forEach(e=>e.addEventListener('click',()=>focus(e.dataset.smart)));
 panel.querySelector('#smarttower-g3').addEventListener('click',()=>document.getElementById('native-google3d')?.click());
 paintChoice();
 const areaProbes=[[0,0],...rb,...rb.map((a,i)=>blend(a,rb[(i+1)%rb.length],.5))];
 const conceptProbes=[[0,0],...r0];
 function key(points,[x,z]){const a=points.map(([u,v])=>reliable(x+u,z+v));return a.every(Number.isFinite)?a.map(y=>Math.round(y*24)).join(','):''}
 function update(force=false){
  const n=performance.now();if(!force&&n<next)return;next=n+200;
  if(mode==='concept'&&legacy()?.checked)focus('site',false);
  const target=m.controls.target, range=m.camera.position.distanceTo(target);
  const near=(p,max)=>Math.hypot(target.x-p[0],target.z-p[1])<max;
  const allowed=county.ids.includes('tc')&&county.allowed(...api.worldToGeo(target.x,target.z));
  const siteVisible=allowed&&range<1420&&near(s,590), oldVisible=allowed&&range<1180&&near(o,640);
  const wantSite=siteVisible&&mode!=='concept',wantHistorical=oldVisible&&mode==='concept'&&state.buildings;
  const sk=wantSite?key(areaProbes,s):'',ok=wantHistorical?key(conceptProbes,o):'';
  root.visible=!!(sk||ok);
  if(sk!==overlaySig){del(terrainOverlay);if(sk)contour();overlaySig=sk}
  if(ok!==historicSig){del(history);if(ok)historic(reliable(...o));historicSig=ok}
  badge.hidden=!history.visible;
  const note=mode==='concept'?(ok?'2017 歷史競圖｜未興建，不代表新址定案。':!state.buildings?'開啟建物圖層可看歷史提案。':wantHistorical?'等待可靠地形，避免模型浮空。':'回到中央公園南段可查看歷史提案。'):mode==='site'?(sk?'2026 年公開資料仍為招商籌備；目前僅呈現示意範圍。':wantSite?'等待可靠地形後顯示案址線。':'靠近創研25後顯示案址線。'):'道路及停車沿用臺中圖層。';
  if(note!==last){last=note;status.textContent=note}
 }
 terrainOverlay.visible=false;history.visible=false;
 return {root,focus,update,maskRow:()=>false,revision:()=>0,
  stats:()=>({mode,site:terrainOverlay.visible,concept:history.visible,triangles:[...terrainOverlay.children,...history.children].reduce((a,x)=>a+x.geometry.attributes.position.count/3,0)})};
}
globalThis.A21TcSmartTower={install,sources,locations:locs,boundary,conceptHeight:H};
})();
