/* Shilin cultural campus: original Three.js, OSM outlines reused from A21. */
(()=>{
const sites={
 science:{name:'國立臺灣科學教育館',ll:[121.51669,25.09613],d:256},
 astronomy:{name:'臺北市立天文科學教育館',ll:[121.51818,25.09636],d:198},
 park:{name:'臺北市兒童新樂園｜原園區',ll:[121.5149,25.0979],d:310}
};
const official={
 astro:'https://tam.gov.taipei/cp.aspx?n=6AF7BADE42537535',
 science:'https://www.ntsec.gov.tw/article/FileAtt.ashx?id=7372#page=7',
 roof:'https://www.ntsec.gov.tw/article/detail.aspx?a=5363',
 park:'https://tam.gov.taipei/'
};
const features={"paths":[{"id":137324319,"pts":[[121.5179408,25.0956853],[121.5179284,25.0958046],[121.5179252,25.0958349],[121.5173857,25.0963906],[121.5173305,25.09649],[121.5170825,25.096763],[121.517006,25.0967764],[121.5168786,25.0969173],[121.5167995,25.0970144],[121.5166976,25.0971055],[121.5164741,25.0971922],[121.5164238,25.0974273],[121.5161397,25.097561],[121.5160243,25.0976691],[121.515968,25.0977954],[121.5158661,25.0979326],[121.5158527,25.098014],[121.5157601,25.0981208],[121.5156794,25.0981321],[121.51562,25.0981923],[121.5156115,25.0983543],[121.5155491,25.098449],[121.5155057,25.098489]],"width":1.7,"kind":"walk"},{"id":529287638,"pts":[[121.5193397,25.0969012],[121.5192501,25.0969261],[121.5190635,25.0970288],[121.5187072,25.0971383],[121.5185714,25.0971577],[121.5185045,25.0971675],[121.5178958,25.0972349],[121.5178584,25.0972417],[121.5175889,25.0972805],[121.517309,25.0973438],[121.5170127,25.0975094],[121.5169686,25.0974994],[121.5166976,25.0974591],[121.5164238,25.0974273]],"width":1.22,"kind":"walk"},{"id":659653089,"pts":[[121.5192501,25.0969261],[121.5183935,25.0966582],[121.5177873,25.0964674]],"width":1.22,"kind":"walk"},{"id":659653096,"pts":[[121.5178943,25.0973266],[121.5178093,25.0973775],[121.5176923,25.0974216],[121.517527,25.097455],[121.5173875,25.0975288],[121.5173143,25.0975978],[121.5172674,25.0976529],[121.5172333,25.0977183],[121.5172243,25.0977872]],"width":1.22,"kind":"walk"},{"id":1033306573,"pts":[[121.5184781,25.0952722],[121.5181604,25.0956206],[121.5181204,25.0956633],[121.5179823,25.0958109],[121.5179284,25.0958046],[121.5176966,25.0956506],[121.5167133,25.0949973]],"width":1.22,"kind":"walk"},{"id":1346846078,"pts":[[121.5176966,25.0956506],[121.5176137,25.0957426]],"width":1.22,"kind":"walk"},{"id":1346846080,"pts":[[121.5173838,25.0958754],[121.5174908,25.0958613],[121.5175043,25.0958503]],"width":1.22,"kind":"walk"},{"id":1346846083,"pts":[[121.5160422,25.0960446],[121.5158633,25.0960651]],"width":1.22,"kind":"walk"},{"id":827269733,"pts":[[121.517955,25.0955001],[121.518049,25.0955544],[121.5181604,25.0956206]],"kind":"cross","width":1.45},{"id":833755612,"pts":[[121.5191491,25.0972428],[121.5192017,25.09726],[121.5192497,25.0972756]],"kind":"cross","width":1.45}],"poi":[{"id":3188478996,"ll":[121.5175914,25.0953117],"kind":"bus","name":"國立科教館"},{"id":3188478997,"ll":[121.5172833,25.0953805],"kind":"bus","name":"國立科教館"},{"id":3188479006,"ll":[121.5182852,25.0954218],"kind":"bus","name":"天文科學館"},{"id":3519592781,"ll":[121.5159564,25.0964223],"kind":"parking","name":"臺灣科學教育館停車場"},{"id":8712764922,"ll":[121.51776,25.09598],"kind":"bike","name":"臺北市立天文館"},{"id":4375871111,"ll":[121.5152593,25.096209],"kind":"bus","name":"兒童新樂園"},{"id":4375871112,"ll":[121.5146914,25.0963364],"kind":"bus","name":"兒童新樂園"}]};
const views={
 overview:{name:'士林科教園區｜科教館、天文館與兒童新樂園',ll:[121.51684,25.09632],d:188,approach:[.34,1.12],h:10,ref:official.park,note:'保留兒童新樂園原設施和基河路／士商路，沿原地圖展示兩館、校園與公開戶外步道。'},
 science:{name:'國立臺灣科學教育館｜圓弧立面',ll:sites.science.ll,d:86,approach:[-.28,1.52],h:17,ref:official.science,note:'灰白圓弧量體、玻璃門窗、金屬遮棚及開放式欄杆，依館方公開外觀近似建模。'},
 rooftop:{name:'科教館｜屋頂花園與城市之環',ll:[121.51671,25.09617],d:62,approach:[.72,1.12],h:32,ref:official.roof,note:'呈現環形遮棚、屋頂花園與採光板。高程、色彩與門窗分格為外觀示意，不是測繪。'},
 astronomy:{name:'臺北市立天文科學教育館｜展覽館與入口',ll:[121.51837,25.09602],d:82,approach:[.22,1.28],h:9,ref:official.astro,note:'依公共輪廓建立展覽館、金色圓頂與館前空間，不按模型判斷室內及開放動線。'},
 dome:{name:'宇宙劇場｜直徑35公尺金色外圓頂',ll:sites.astronomy.ll,d:48,approach:[-.72,1.22],h:12,ref:official.astro,note:'館方公布的 35 公尺是金黃色鋁錐面板外圓頂直徑，並非室內球幕尺寸。面板尺寸與配置為示意。'},
 walk:{name:'館際戶外路徑｜基河路步道與交通點',ll:[121.51756,25.09593],d:44,approach:[.07,1.14],h:4,ref:official.park,note:'依公開步行路徑接近兩館，標示公車、YouBike 和停車登記方向；不代表即時車位或可通行狀態。'},
 park:{...sites.park,approach:[.6,.8],h:9,ref:official.park,note:'接到原兒童新樂園場景，保留既有遊樂設施。'}
};
for(const p of features.poi){
 const label={bus:'公車登記站位',bike:'公共自行車登記站位',parking:'停車登記位置'}[p.kind];
 views['stop-'+p.id]={name:label+'｜'+p.name,ll:p.ll,d:41,approach:[.44,1.25],h:2,ref:'https://www.openstreetmap.org/node/'+p.id,note:'公開登記點位供外觀定位；未新增站亭或地下入口，不表示路線、車輛或車位的即時狀態。'};
}
const mean=r=>r.reduce(([a,b],[x,z])=>[a+x/r.length,b+z/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,[x,z],i)=>{const [X,Z]=r[(i+1)%r.length];return a+x*Z-z*X},0))/2;
function dist(p,r){return Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],x=b[0]-a[0],z=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-z*t)}))}
function install(api,{go,grade,state,venues}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('north'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const root=new Group();root.name='士林科教園區｜公開外觀';m.scene.add(root);
 const tint={stone:0xa5a9ac,white:0xe5e9e9,glass:0x496578,glassL:0x6f8590,grass:0x798a61,roof:0xd5d9d7,gold:0xc2aa69,domeLight:0xd0b976,domeDark:0xa3894f,alumEdge:0x9d8865,alumBright:0xe1cd8f,curb:0xa29986,path:0xc0b6a7,indoor:0x5a6970,metal:0x9ca6aa,plant:0x647950,sill:0x969b9c};
 const mats=Object.fromEntries(Object.entries(tint).map(([k,color])=>[k,new MeshStandardMaterial({color,side:2,roughness:k.startsWith('glass')?.24:.82,metalness:k.startsWith('glass')?.25:/gold|alum|^dome/.test(k)?.43:.09})]));
 const sections=['science','astronomy'].map(k=>({k,r:(globalThis.A21VenueData?.shapes?.[sites[k].name]?.[0]||[]).map(p=>api.geoToWorld(...p)),base:null,g:null}));
 const ground=(x,z)=>{const v=grade(x,z);return v?.key&&!String(v.key).endsWith(':flat')&&Number.isFinite(v.y)?v.y:NaN};
 let selected='overview',fac=null,facKey='',shownPaths=0,rev=0,next=0,waiting=0,maskRev=-1;const oldRows=new Map(),tested=new WeakMap();
 function build({k,r},y){
  const g=new Group();g.name=sites[k].name;g.userData.site=k;const t={};
  const P=([x,z],h)=>[x,h+y,z],tri=(k,a,b,c)=>(t[k]??=[]).push(...a,...b,...c);
  const Q=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const roof=(k,r,h)=>{for(const v of api.triangulate(r,[]))tri(k,...v.map(i=>P(r[i],h)))};
  const strip=(k,r,a,b,s=r)=>r.forEach((p,i)=>{const j=(i+1)%r.length;Q(k,P(p,a),P(r[j],a),P(s[j],b),P(s[i],b))});
  const blk=(k,r,a,b,up=k)=>{strip(k,r,a,b);roof(up,r,b)};
  const arc=(x,z,r,n=40,start=0,end=Math.PI*2,w=1)=>Array.from({length:n+1},(_,i)=>{const q=start+(end-start)*i/n;return [x+r*Math.cos(q),z+w*r*Math.sin(q)]});
  const rectangles=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
  const openBand=(k,r,s,h)=>{for(let i=0;i+1<r.length;i++)Q(k,P(r[i],h),P(r[i+1],h),P(s[i+1],h),P(s[i],h))};
  const openWall=(k,r,b,h)=>{for(let i=0;i+1<r.length;i++)Q(k,P(r[i],b),P(r[i+1],b),P(r[i+1],h),P(r[i],h))};
  const [ox,oz]=api.geoToWorld(...sites[k].ll);
  if(k==='science'){
   // Split the south semicircle from the footprint in source geometry, not from screenshot pixels.
   const inset=(r,t)=>r.map(([x,z])=>[ox+(x-ox)*t,oz+(z-oz)*t]);
   const outer=r.filter(p=>p[1]>=oz-1.2&&Math.abs(p[0]-ox)<59).sort((a,b)=>Math.atan2(a[1]-oz,a[0]-ox)-Math.atan2(b[1]-oz,b[0]-ox));
   const a=inset(outer.length>12?outer:arc(ox,oz,53,40,0,Math.PI),1.004);

   blk('stone',r,-.28,6,'roof');
   blk('stone',r,6,23,'grass');
   for(let i=0;i+1<a.length;i++){const p=a[i],q=a[i+1];Q(i%3===0?'glassL':'glass',P(p,4),P(q,4),P(q,23),P(p,23))}
   for(let h=5.5;h<=23;h+=2.90){openBand('white',inset(a,.985),inset(a,1),h);openWall('white',a,h-.19,h+.14)}
   for(let i=0;i<a.length;i+=1){const [x,z]=a[i];blk('white',rectangles(x,z,.28,.28),4.2,37.4)}
   // Upper perimeter has an actual gap over lower wing roofs, with a separate ring at 38 m.
   openBand('white',inset(a,.922),a,38);openBand('white',inset(a,.922),a,37.42);openWall('white',a,37.42,38);openWall('white',inset(a,.922),37.42,38);
   const rear=rectangles(ox,oz-21.5,76,22);blk('stone',rear,6,38.2,'roof');
   for(let h=10;h<36;h+=3.45){
    const [p,q]=rear.slice(2);Q('glassL',P(p,h),P(q,h),P(q,h+1.55),P(p,h+1.55));
   }
   const central=rectangles(ox,oz+5,31,34);blk('glassL',central,23,29.6,'roof');
   for(let i=-4;i<=4;i++)for(let j=-5;j<=5;j++)roof('glass',rectangles(ox+i*3,oz+5+j*2.8,2.2,2.15),29.62);
   for(const s of [-1,1])blk('stone',rectangles(ox+s*34,oz-13,11,8),24,39.4,'roof');
   // Grey stone joints, subdivided curved glazing and roof-ring guardrails. Keep original outer footprint.
   const curve=(i,t)=>a[i].map((x,j)=>x+(a[i+1][j]-x)*t);
   for(let i=0;i+1<a.length;i++){
    const x=curve(i,.12),z=curve(i,.88),l=Math.hypot(z[0]-x[0],z[1]-x[1]);if(l<.15)continue;
    for(let b=0;b<6;b++){
     const H=6.0+b*2.9,A=inset([x,z],1.0029);
     Q(b%3?'glassL':'glass',P(A[0],H+.31),P(A[1],H+.31),P(A[1],H+1.58),P(A[0],H+1.58));
     openWall('metal',inset([x,z],1.004),H+1.63,H+1.70);
     const v=curve(i,.51),g=curve(i,.49);
     openWall('white',inset([g,v],1.005),H+.27,H+1.65);
    }
    openWall('metal',inset([x,z],.947),38.23,38.34);
    openWall('white',inset([x,z],.946),38.88,38.99);
    if(i%2===0){const [x0,z0]=inset([x],.947)[0];blk('metal',rectangles(x0,z0,.145,.145),38.01,39.01);}
    const A=inset([x,z],.921),B=inset([x,z],.983);
    if(i%3===0)Q('sill',P(A[0],38.018),P(A[1],38.018),P(B[1],38.018),P(B[0],38.018));
   }
   // The roof garden is a visual interpretation of the public floor description.
   for(const s of [-1,1])for(let i=-2;i<=2;i++){
    const x=ox+s*(23+Math.abs(i)*1.4),z=oz+5+i*3.1;
    blk('sill',rectangles(x,z,2.75,1.62),23.05,23.37);
    blk('plant',rectangles(x,z,2.44,1.36),23.39,23.62);
   }
  }else{
   blk('stone',r,-.28,5.15,'roof');
   // Main exhibition wings follow the public source ring and avoid an axis-aligned hall through the north garden.
   const u=p=>(p[0]-ox)*.627+(p[1]-oz)*.779;
   const mh=p=>u(p)>41?18.65:17.15;
   const cut=(poly,h,below)=>{
    const R=[];
    for(let i=0;i<poly.length;i++){
     const p=poly[i],a=poly[(i+1)%poly.length],t=u(p),e=u(a);
     const inside=(v)=>below?v<=h+1e-8:v>=h-1e-8, p0=inside(t),p1=inside(e);
     if(p0)R.push(p);
     if(p0!==p1&&Math.abs(t-e)>1e-9)R.push(p.map((q,j)=>q+(a[j]-q)*(h-t)/(e-t)));
    }return R
   };
   for(const q of api.triangulate(r,[])){
    const T=q.map(i=>r[i]);
    for(const [P0,h]of [[cut(cut(T,23,false),41,true),17.15],[cut(T,41,false),18.65]]){
     for(let i=1;i<P0.length-1;i++)if(area([P0[0],P0[i],P0[i+1]])>1e-5)tri('roof',P(P0[0],h),P(P0[i],h),P(P0[i+1],h));
    }
   }
   const R=cut(r,23,false),winding=Math.sign(R.reduce((s,p,i)=>{const q=R[(i+1)%R.length];return s+p[0]*q[1]-p[1]*q[0]},0))||1;
   for(let j=0;j<R.length;j++){
    const A=R[j],B=R[(j+1)%R.length],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz);
    if(L<.04)continue;
    const edge=(t,H,d=0)=>[A[0]+dx*t+winding*dz/L*d,y+H,A[1]+dz*t-winding*dx/L*d];
    const H0=mh(A),H1=mh(B),H=Math.min(H0,H1);
    Q('stone',edge(0,5.15),edge(1,5.15),edge(1,H1),edge(0,H0));
    if(L<3)continue;
    const bands=Math.max(1,Math.round(L/4.1));
    for(const b of [5.9,9.55,13.1]){
     Q('white',edge(.007,b,.045),edge(.993,b,.045),edge(.993,b+.16,.045),edge(.007,b+.16,.045));
     for(let i=0;i<bands;i++){
      const a=(i+.09)/bands,c=(i+.91)/bands,j0=Math.min(H-.5,b+2.45);
      if(j0<b+.25)continue;
      Q(i%4?'glass':'glassL',edge(a,b+.27,.074),edge(c,b+.27,.074),edge(c,j0,.074),edge(a,j0,.074));
      const f=(a+c)/2,z=Math.min(.012,.06/L);
      Q('metal',edge(f-z,b+.26,.102),edge(f+z,b+.26,.102),edge(f+z,j0,.102),edge(f-z,j0,.102));
     }
    }
   }
   // 35 m exterior shell. Model each panel as a shallow triangular aluminum face with a raised fold.
   const r0=17.5,N=72,M=16;
   const dp=(i,j)=>{const u=i*2*Math.PI/N,phi=j*Math.PI/(2*M);return P([ox+r0*Math.cos(phi)*Math.cos(u),oz+r0*Math.cos(phi)*Math.sin(u)],5.2+r0*Math.sin(phi));};
   const e0=arc(ox,oz,r0,N).slice(0,-1);
   strip('stone',e0,0,5.2);strip('gold',e0,4.93,5.2);
   const panel=(A,B,C,i)=>{
    const raw=A.map((v,j)=>(v+B[j]+C[j])/3),delta=[raw[0]-ox,raw[1]-y-5.2,raw[2]-oz],g=Math.hypot(...delta)||1;
    const mid=raw.map((v,j)=>v+.028*delta[j]/g),p=[A,B,C];
    for(let j=0;j<3;j++)tri(['gold','domeLight','domeDark','alumBright'][(i+j)%4],p[j],p[(j+1)%3],mid);
   };
   for(let j=0;j<M;j++)for(let i=0;i<N;i++){
    const A=dp(i,j),B=dp(i+1,j),C=dp(i+1,j+1),D=dp(i,j+1);
    panel(A,B,C,i+j);
    if(j+1<M)panel(A,C,D,i+j+3);
   }
   for(let j=0;j<N;j++)openWall('alumEdge',[e0[j],e0[(j+1)%N]],4.86,5.05);
  }

  for(const [name,p] of Object.entries(t)){
   if(!p.every(Number.isFinite))throw Error('Shilin model coordinate non-finite');
   const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));b.computeVertexNormals();b.computeBoundingSphere();const n=new Mesh(b,mats[name]);n.name=name;g.add(n);
  }return g;
 }
 function buildPaths(){
  const rows=new Map(),built=new Set();
  const tri=(k,a,b,c)=>{if(![...a,...b,...c].every(Number.isFinite))return;const v=rows.get(k)||[];v.push(...a,...b,...c);rows.set(k,v);};
  const Q=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  for(const o of features.paths)for(let i=1;i<o.pts.length;i++){
   const a=api.geoToWorld(...o.pts[i-1]),b=api.geoToWorld(...o.pts[i]),x=b[0]-a[0],z=b[1]-a[1],L=Math.hypot(x,z);
   if(L<.18)continue;
   const n=Math.ceil(L/3.5);
   const p=(t,s)=>{const X=a[0]+x*t-z*s/L,Z=a[1]+z*t+x*s/L;return [X,ground(X,Z)+.19,Z]};
   const strip=(c,l,r,A,B)=>{const V=[p(A,l),p(B,l),p(B,r),p(A,r)];if(!V.flat().every(Number.isFinite))return;Q(c,...V);built.add(o.id);};
   if(o.kind==='cross'){
    // Existing public route location only. Do not fabricate the form of legal street markings.
    for(const t of [0,1])strip('alumBright',-.95,.95,Math.max(0,t-.08),Math.min(1,t+.08));
   }else for(let j=0;j<n;j++){
    const A=j/n,B=(j+1)/n,W=o.width*.5;
    strip('curb',-W,-W+.12,A,B);
    strip('curb',W-.12,W,A,B);
    strip('path',-W+.12,W-.12,A,Math.min(B,A+.12/L));
   }
  }
  const P=new Group();P.name='基河路館際步道與公開行人穿越位置';
  for(const [k,pos] of rows){const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(pos,3));b.computeVertexNormals();b.computeBoundingSphere();P.add(new Mesh(b,mats[k]));}
  return [P,built.size]
 }
 const el=(tag,text)=>{const a=document.createElement(tag);a.textContent=text;return a};
 const panel=el('details','');panel.id='tpnscience-panel';panel.className='county-audit';panel.append(el('summary','士林科教園區｜天文館・科教館・兒童新樂園'));
 const sel=el('select','');sel.setAttribute('aria-label','士林科教園區定位');for(const [k,v] of Object.entries(views)){const opt=el('option',v.name);opt.value=k;sel.append(opt)}panel.append(sel);
 const cb=el('input','');cb.type='checkbox';cb.checked=true;const tag=el('label','');tag.append(cb,document.createTextNode(' 科教與天文外觀'));panel.append(tag);
 const fp=el('input','');fp.type='checkbox';fp.checked=true;const tag2=el('label','');tag2.append(fp,document.createTextNode(' 館際步道'));panel.append(tag2);
 const controls=el('div','');controls.className='nation-buttons';
 for(const [key,name]of [['overview','園區全景'],['dome','宇宙劇場'],['science','科教館'],['rooftop','城市之環'],['walk','周邊步道'],['park','兒童新樂園']]){
  const B=el('button',name);B.type='button';B.dataset.scienceView=key;B.onclick=()=>focus(key);controls.append(B);
 }
 panel.append(controls);
 const status=el('small','');status.style.display='block';panel.append(status);
 const note=el('small','');note.style.display='block';panel.append(note);
 const links=el('div','');panel.append(links);
 const btn=el('button','Google 3D 對照');btn.onclick=()=>document.getElementById('native-google3d')?.click();panel.append(btn);
 document.getElementById('county-layer-status')?.after(panel);
 function focus(k='overview'){
  if(!views[k])k='overview';selected=sel.value=k;panel.open=true;const s=views[k];
  note.textContent=s.note;
  links.replaceChildren();
  for(const [name,url]of [['館方資料',s.ref],['© OpenStreetMap／ODbL','https://www.openstreetmap.org/copyright']]){
   if(links.children.length)links.append(document.createTextNode(' · '));
   const a=el('a',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
  }
  if(k==='park'&&venues?.focus){venues.focus('臺北市兒童新樂園');return true}
  go({lon:s.ll[0],lat:s.ll[1],height:s.d,targetAbove:s.h,approach:s.approach});
  const [x,z]=api.geoToWorld(...s.ll),e=(Number.isFinite(ground(x,z))?ground(x,z):0)+s.h;
  if([x,z,e].every(Number.isFinite)){
   m.cameraRig.cancelTransition();m.controls.target.set(x,e,z);
   m.camera.position.set(x+s.d*s.approach[0],e+s.d,z+s.d*s.approach[1]);m.controls.update();
  }
  return true
 }
 sel.onchange=()=>focus(sel.value);cb.onchange=()=>update(true);fp.onchange=()=>update(true);
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+490;
  const t=m.controls.target,R=m.camera.position.distanceTo(t);waiting=0;
  for(const v of sections){
   if(v.r.length<3)continue;const c=mean(v.r);
   const wants=cb.checked&&state.buildings!==false&&R<1450&&Math.hypot(t.x-c[0],t.z-c[1])<630;
   const vals=wants?[c,...v.r].map(p=>ground(...p)):[];
   if(wants&&!vals.every(Number.isFinite))waiting++;
   const a=vals.length&&vals.every(Number.isFinite)?Math.min(...vals):null;
   if(a!==null&&v.g&&Math.abs(v.base-a)<.26)continue;
   if(v.g){v.g.traverse(o=>o.geometry?.dispose());v.g.removeFromParent();v.g=null;rev++}
   if(a!==null){v.g=build(v,a);v.base=a;root.add(v.g);rev++}
  }
  const center=api.geoToWorld(...views.overview.ll),d=Math.hypot(t.x-center[0],t.z-center[1]);
  const fOn=fp.checked&&R<780&&d<420;
  // Keep these geometry batches independent of building masks and other regional facility layers.
  const K=fOn&&Number.isFinite(ground(...center))?String(Math.round(ground(...center)*10)):''; 
  if(fOn&&K&&(facKey!==K||!fac)){
   if(fac){fac.traverse(o=>o.geometry?.dispose());fac.removeFromParent();}
   [fac,shownPaths]=buildPaths();facKey=K;root.add(fac);
  }
  if(fac)fac.visible=!!(fOn&&K);
  root.visible=sections.some(v=>!!v.g)||!!fac?.visible;
  if(maskRev!==rev){
   for(const [o,{base,replacement}] of oldRows){if(o.geometry===replacement)o.geometry=base;replacement.dispose()}
   oldRows.clear();maskRev=rev;
  }
  if(root.visible){
   const check=(o,rows)=>{
    if(!o?.visible||!o.geometry||!rows?.length||oldRows.has(o)||tested.get(o)===rev)return;
    tested.set(o,rev);if(!rows.some(maskRow))return;
    const base=o.geometry,replacement=api.buildGeometry(rows.filter(r=>!maskRow(r)),(x,z)=>grade(x,z)?.y??m.region?.ground(x,z)??0);
    if(!replacement||replacement===base)return;
    o.geometry=replacement;oldRows.set(o,{base,replacement});
   };
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)check(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)check(r.buildings,r.domeSourceRows||r.buildingRows);
   const live=m.studio?.live;if(live?.root.visible)for(const r of live.cells?.values?.()||[])check(r.obj,r.domeSourceRows);
  }
  status.textContent=waiting?'等地形載入，避免建物飄浮。':'兩館外觀為視覺近似；館際步道 '+(fac?.visible?shownPaths:0)+' 段。道路、停車與兒童新樂園沿用原圖。';
 }
 function maskRow(row){
  if(!row?.pts?.length||row.pts.length<3)return false;
  const A=area(row.pts);
  return sections.some(({r,g})=>g&&A>area(r)*.81&&A<area(r)*1.17&&row.pts.filter(p=>dist(p,r)<1.45).length>=row.pts.length*.87&&r.filter(p=>dist(p,row.pts)<1.45).length>=r.length*.89)
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected,active:sections.filter(p=>p.g).map(p=>({key:p.k,base:p.base})),waiting,paths:fac?.visible?shownPaths:0,poi:features.poi})};
}
globalThis.A21TpnScience={install};
})();
