/* 原 A21 新北河岸與林口地標。© OpenStreetMap contributors; public building outlines.
 * Dimensions, facade colors and materials are visual estimates, not surveys.
 * Uses the existing licensed Google comparator, never extracts Google content. */
(()=>{
'use strict';
const dataset={"museum":["museum",230093070,[[[121.4043707,25.1568379],[121.4048347,25.1566133],[121.4049168,25.1567116],[121.4049849,25.156793],[121.4049098,25.1570139],[121.4049366,25.1570236],[121.4049544,25.1569683],[121.4050305,25.1569241],[121.4051083,25.1569338],[121.4051324,25.1569629],[121.4051888,25.1568925],[121.40522,25.1569659],[121.4052481,25.1570157],[121.4053004,25.1570581],[121.4050868,25.1571645],[121.4051516,25.1572244],[121.4050295,25.1573859],[121.4049889,25.15744],[121.4047636,25.157287],[121.4045638,25.1571656],[121.4043841,25.1569435]]]],"archeology":["museum",366414916,[[[121.4015934,25.1558619],[121.4029755,25.1544667],[121.4047856,25.1561919],[121.4033799,25.1574693]]]],"plaza":["museum",366269952,[[[121.4033509,25.1576772],[121.4040073,25.1571152],[121.4041094,25.1572133],[121.4043466,25.1570223],[121.4042542,25.1569344],[121.4042511,25.1569037],[121.4042604,25.1568786],[121.4045716,25.1565886],[121.4046147,25.1566137],[121.4046702,25.1566625],[121.4043528,25.1568647],[121.4043513,25.1568814],[121.4043528,25.156894],[121.4044375,25.1569874],[121.4045361,25.1570836],[121.4046694,25.1572021],[121.4048134,25.1573137],[121.405096,25.1575015],[121.40482,25.1577352],[121.4057935,25.1585742],[121.4051173,25.1592285]]]],"museumpark":["museum",366269934,[[[121.4048268,25.156552],[121.4049287,25.1564796],[121.4049883,25.1565388],[121.4050416,25.1564977],[121.4052886,25.1567389],[121.4052044,25.1568041],[121.4052632,25.1568597],[121.4051926,25.1569069]]]],"museumpark2":["museum",1299812259,[[[121.4055385,25.1556148],[121.4058577,25.1552992],[121.406319,25.155746],[121.4059677,25.1560276]]]],"cloudgate":["cloudgate",301181339,[[[121.4287064,25.1803901],[121.4287143,25.1803474],[121.4287969,25.1802444],[121.4288237,25.1801595],[121.4288317,25.1800527],[121.4288499,25.1800071],[121.428879,25.1799907],[121.4289256,25.1799865],[121.4289833,25.1800065],[121.4290805,25.1800587],[121.4291469,25.1800727],[121.4291871,25.180083],[121.4292059,25.1800963],[121.4292179,25.180115],[121.42922,25.1801625],[121.4292019,25.1801922],[121.4291871,25.180211],[121.4291657,25.1802523],[121.4291489,25.1802917],[121.4290939,25.1804157],[121.4290892,25.1804805],[121.4290517,25.1805157],[121.4289787,25.1804996],[121.4289223,25.1804598],[121.4288626,25.1804374],[121.4287815,25.1804416],[121.4287342,25.1804249]]]],"cloudpark":["cloudgate",1460456602,[[[121.428347,25.1800726],[121.4283946,25.1799011],[121.42867,25.1799638],[121.4286223,25.1801353]]]],"cloudwood":["cloudgate",1460456598,[[[121.4280577,25.1799362],[121.4280996,25.1797867],[121.4282992,25.1798326],[121.4282573,25.179982]]]],"fort":["fort",3986680,[[[121.4327542,25.1753536],[121.4329105,25.1753122],[121.4329027,25.175288],[121.4329723,25.1752695],[121.4329802,25.1752939],[121.433008,25.1752865],[121.4330268,25.1753446],[121.4330548,25.1754309],[121.432801,25.1754982]],[[121.4327926,25.175435],[121.4328087,25.1754854],[121.432892,25.1754636],[121.4328759,25.1754132]],[[121.432767,25.175358],[121.4327812,25.1754011],[121.4328637,25.1753788],[121.4328495,25.1753358],[121.4328353,25.1753396],[121.4328425,25.1753617],[121.4327965,25.1753741],[121.4327892,25.175352]]]],"residence":["fort",290499654,[[[121.4333157,25.1752624],[121.4335851,25.1751922],[121.4336117,25.1752758],[121.4335971,25.1752796],[121.4336044,25.1753027],[121.4335772,25.1753098],[121.4335955,25.1753673],[121.4335291,25.1753846],[121.4335659,25.1755004],[121.4334478,25.1755311],[121.4334104,25.1754132],[121.4334006,25.1754157],[121.4333837,25.1753624],[121.4333619,25.175368],[121.4333537,25.1753424],[121.4333421,25.1753455]]]],"gate":["fort",297301287,[[[121.4334679,25.1747166],[121.4335677,25.1746745],[121.433601,25.1747392],[121.4335012,25.1747813]]]],"fortpark":["fort",293387385,[[[121.4312799,25.1751724],[121.4314583,25.1750789],[121.4316648,25.1750049],[121.4318848,25.174932],[121.4321503,25.1748701],[121.4322589,25.1753132],[121.4316206,25.1754637],[121.4313349,25.1752476]]]],"xiafu":["xiafu",722139076,[[[121.3013521,25.1189381],[121.3017389,25.1185175],[121.3018195,25.118778],[121.3015349,25.1190678]]]],"temple":["xiafu",424119756,[[[121.3007439,25.1189207],[121.3008574,25.118803],[121.3009104,25.1188443],[121.3007984,25.118964]]]]};
const base={"museum":[121.40484,25.15698],"cloudgate":[121.42895,25.18023],"fort":[121.43316,25.17533],"xiafu":[121.30158,25.11882]};
const sites={
 bridge:['淡江大橋・原主橋',[121.41743,25.17460],715,25,[.72,.88],1,'沿用原主橋的兩片橋面、斜塔、斜索及航道；已於 2026/05/12 通車。橋面標高、索位及引道為示意／原底圖。'],
 museum:['新北市立十三行博物館',[121.40484,25.15698],115,5,[.55,1.15],4,'八里・可辨識的鯨背沙丘瞭望臺、八角斜塔、砂岩及清水混凝土。坡道及下沉深度為展示示意。'],
 museumpark:['十三行博物館・周邊停車',[121.40507,25.15664],78,2,[.64,1],4,'沿用原八里圖資中的地面停車場；另有博物館第二停車場。不提供即時車位。'],
 cloudgate:['淡水雲門劇場',[121.428955,25.18009],100,4,[-.7,1.0],39,'銅綠浮雲屋頂、墨綠鋼材、淡綠帷幕及朝斜坡草坪的露台／大階梯；滬尾砲臺原圖不變。'],
 cloudpark:['雲門劇場・周邊停車',[121.42850,25.18002],81,2,[.68,1],36,'沿用公開圖資表面停車輪廓；以現場管制為準，不將有許可限制的設施當作公眾停車。'],
 fort:['淡水紅毛城・主堡與前清領事官邸',[121.43314,25.17534],104,5,[.12,1.25],34,'現存主堡、東側前清英國領事官邸、清代南門。不是已不存在的西班牙原堡復原。'],
 residence:['淡水紅毛城・前清英國領事官邸',[121.43345,25.17539],59,4,[.14,1.20],34,'兩層紅磚洋樓、連續拱廊、四坡屋頂與煙囪；以公佈的古蹟外觀為參考。'],
 gate:['淡水紅毛城・南門',[121.43352,25.17473],72,3,[.21,1.2],22,'依公開圖資保留南門與園內通道的分層地勢；周邊中正路、真理街與停車沿用原圖。'],
 xiafu:['林口區下福市民活動中心',[121.30153,25.11886],82,4,[-1.0,1.05],11,'燕尾連續屋脊、清水混凝土牆板、160 根彩色細柱與半戶外廊道。洪福宮沿用原圖。']
};
const LAND=['museum','cloudgate','fort','xiafu'],MESHKEYS=['museum','cloudgate','fort','residence','gate','xiafu'];
const pi=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ringArea=r=>Math.abs(r.reduce((sum,p,i)=>{const q=r[(i+1)%r.length];return sum+p[0]*q[1]-p[1]*q[0]},0)/2);
const bbox=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const avg=rr=>rr.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0]).map(x=>x/rr.length);
const inRing=(p,r)=>{let f=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[x,z]=r[j];if((b>p[1])!==(z>p[1])&&p[0]<a+(x-a)*(p[1]-b)/(z-b))f=!f}return f};
const segment=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;if(l<.0001)return dist(p,a);const f=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l,0,1);return dist(p,[a[0]+f*dx,a[1]+f*dz])};
const near=(p,r)=>Math.min(...r.map((a,i)=>segment(p,a,r[(i+1)%r.length])));
const along=(p,q,l)=>blend(p,q,l/dist(p,q));
const at=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
const close=r=>r.concat([r[0]]);
const lerp2=(p,q,d)=>p.map((x,i)=>x+q[i]*d);
const R=(x,z,a,b,t=0)=>[[-a/2,-b/2],[a/2,-b/2],[a/2,b/2],[-a/2,b/2]].map(([p,q])=>[x+p*Math.cos(t)-q*Math.sin(t),z+p*Math.sin(t)+q*Math.cos(t)]);
const oval=(x,z,a,b,n=8,t=0)=>Array.from({length:n},(_,i)=>[x+a*Math.cos(i*pi*2/n+t),z+b*Math.sin(i*pi*2/n+t)]);
const materials={
  sand:[0xc0aa83,.02,.89],sandDeep:[0xa68d68,.05,.94],sandlight:[0xd3c1a2,.01,.89],
  concrete:[0xa9a8a0,.03,.87],concrewarm:[0xb7ac9d,.03,.84],concrelight:[0xc9c5b9,.03,.84],stone:[0x938d83,.01,.95],stDark:[0x76716a,.01,.94],
  roofmetal:[0xaeb8ba,.46,.69],metalRib:[0x737f82,.47,.67],tower:[0x674a3d,.07,.89],towerJoint:[0x9b7c68,.04,.82],ink:[0x364445,.09,.84],
  glass:[0x486063,.21,.37],glassLight:[0x728b81,.23,.40],glassSilk:[0x6a8279,.30,.42],steel:[0x364f47,.43,.60],verdigris:[0x7b9d87,.36,.64],verdigris2:[0x77947f,.35,.67],verdigris3:[0x8fa696,.35,.64],
  wood:[0x9c7853,.02,.85],woodDeep:[0x6a5139,.03,.93],brick:[0xa84c36,.02,.92],brickD:[0x864031,.02,.94],brickLight:[0xba6250,.02,.91],brickGold:[0xbf8066,.01,.93],redtile:[0x794338,.02,.89],redtile2:[0x905248,.02,.89],
  stucco:[0xdfcdab,.01,.91],path:[0xd6c9b6,.02,.9],grass:[0x889e62,.0,.94],greenb:[0x698958,.0,.94],leaf:[0x567553,.0,.94],darkleaf:[0x47614a,.0,.95],bark:[0x79664e,.01,.94],metal:[0x8b8d85,.27,.67],black:[0x34393c,.08,.9],blue:[0x306580,.08,.8],
  col0:[0xc14f53,.19,.61],col1:[0xd9623d,.19,.61],col2:[0xe3ae55,.19,.61],col3:[0xcac45a,.19,.61],col4:[0x66aa80,.19,.61],col5:[0x59a6ac,.19,.61],col6:[0x5e88ad,.19,.61],col7:[0x8f75a2,.19,.61],col8:[0xc56b8a,.19,.61],col9:[0xe78a74,.19,.61]
};
// Near these riverbank monuments the original legacy DEM is low resolution.
// Only this NTPC strip prefers national DEM; feather the boundary by 650 meters.
function terrainWeight(api,x,z){
 if(!globalThis.A21CountyLayers?.ids?.includes('ntp'))return 0;
 let d=Infinity;
 for(const k of ['museum','cloudgate','fort']){
  const [a,b]=api.geoToWorld(...base[k]);d=Math.min(d,Math.hypot(x-a,z-b));
 }
 const t=clamp((975-d)/650,0,1);return t*t*(3-2*t);
}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids?.includes('ntp'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,LineSegments,LineBasicMaterial}=api;
 const root=new Group();root.name='新北河岸與林口地標｜原 A21 近景';m.scene.add(root);
 const world=q=>api.geoToWorld(...q),origins=Object.fromEntries(LAND.map(k=>[k,world(base[k])]));
 const src=Object.fromEntries(Object.entries(dataset).map(([k,[s,id,rr]])=>[k,rr.map(r=>r.map(p=>world(p)))]));
 const local=(s,p)=>p.map((v,i)=>v-origins[s][i]),foot=k=>src[k].map(r=>r.map(p=>local(dataset[k][0],p)));
 const real=(x,z)=>{const v=grade(x,z);return v&&Number.isFinite(v.y)&&v.key?.endsWith(':dem')?v.y:NaN};
 const gy=(s,p)=>real(p[0]+origins[s][0],p[1]+origins[s][1]);
 const gradeAt=(s,p,f)=>{const val=gy(s,p);return Number.isFinite(val)?val:f};
 const mats=Object.fromEntries(Object.entries(materials).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2})]));
 const lineMats=Object.fromEntries(Object.entries({mortar:0xc39177,plaster:0x8f8a83,metalRib:0x798a90,steel:0x485c52,woodDeep:0x70513c,arch:0xdba188}).map(([k,color])=>[k,new LineBasicMaterial({color,transparent:true,opacity:.53})]));
 const defs=MESHKEYS.map(k=>({k,site:dataset[k][0],id:dataset[k][1],r:src[k][0],holes:src[k].slice(1),box:bbox(src[k][0]),area:ringArea(src[k][0])}));
 let masks=new Set();
 function make(g){
  const d={},lines={};
  const tri=(k,a,b,c)=>(d[k]??=[]).push(...a,...b,...c);
  const quad=(k,a,b,c,e)=>{tri(k,a,b,c);tri(k,a,c,e)};
  const line=(k,a,b)=>(lines[k]??=[]).push(...a,...b);
  const wall=(k,r,bot,top)=>{for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];quad(k,at(p,bot),at(q,bot),at(q,top),at(p,top))}};
  const loft=(k,r,t,bot,top)=>{for(let i=0;i<r.length;i++){const j=(i+1)%r.length;quad(k,at(r[i],bot),at(r[j],bot),at(t[j],top),at(t[i],top))}};
  function cap(k,r,h,holes=[]){const p=r.concat(holes.flat());for(const [a,b,c] of api.triangulate(r,holes))tri(k,at(p[a],h),at(p[b],h),at(p[c],h))}
  function tess(k,r,f,step=5){
   for(const ids of api.triangulate(r,[])){
    const [a,b,c]=ids.map(i=>r[i]);const n=clamp(Math.ceil(Math.max(dist(a,b),dist(a,c),dist(b,c))/step),1,25);
    const p=(i,j)=>at([a[0]+(i*(b[0]-a[0])+j*(c[0]-a[0]))/n,a[1]+(i*(b[1]-a[1])+j*(c[1]-a[1]))/n],f);
    for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){tri(k,p(i,j),p(i+1,j),p(i,j+1));if(i+j<n-1)tri(k,p(i+1,j),p(i+1,j+1),p(i,j+1))}
   }
  }
  function prism(k,r,a,b,top=k){wall(k,r,a,b);cap(top,r,b)}
  function tube(k,a,b,r,n=6){
   const w=b.map((v,i)=>v-a[i]),L=Math.hypot(...w);if(L<.0001)return;
   const u=w.map(x=>x/L),p=Math.abs(u[1])>.78?[1,0,0]:[0,1,0];
   const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
   const vx=cross(u,p),l=Math.hypot(...vx);const X=vx.map(v=>v/l),Y=cross(u,X);
   const shifts=Array.from({length:n},(_,i)=>X.map((p,j)=>r*(p*Math.cos(i*pi*2/n)+Y[j]*Math.sin(i*pi*2/n))));
   const v=(p,i)=>p.map((q,j)=>q+shifts[i%n][j]);
   for(let i=0;i<n;i++)quad(k,v(a,i),v(a,i+1),v(b,i+1),v(b,i));
  }
  function path(k,r,y,rad,closed=false){const rr=closed?close(r):r;for(let i=1;i<rr.length;i++)tube(k,at(rr[i-1],y),at(rr[i],y),rad,5)}
  function panel(k,a,b,lo,hi){quad(k,at(a,lo),at(b,lo),at(b,hi),at(a,hi))}
  function finish(){
   for(const [k,p] of Object.entries(d)){
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[k]);mesh.name=g.name+'｜'+k;mesh.receiveShadow=true;g.add(mesh);
   }
   for(const [k,p] of Object.entries(lines)){
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(p,3));
    const line=new LineSegments(geo,lineMats[k]);line.name=g.name+'｜'+k+' 接縫';g.add(line);
   }
  }
  return{tri,quad,line,wall,loft,cap,tess,prism,tube,path,panel,finish};
 }
 function group(s,n){const g=new Group();g.name=n;g.userData.site=s;root.add(g);return g}
 function band(b,k,r,a,d,step=2.3){const t=close(r);for(let i=1;i<t.length;i++){const p=t[i-1],q=t[i],N=Math.ceil(dist(p,q)/step);for(let j=0;j<N;j++)b.panel(k,blend(p,q,j/N),blend(p,q,(j+1)/N),a,d)}}
 function details(b,k,r,ymin,ymax,w=.09,step=2.2){for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length],n=Math.floor(dist(p,q)/step);for(let j=1;j<n;j++){const a=blend(p,q,j/n);b.tube(k,at(a,ymin),at(a,ymax),w,4)}}}
 function slats(b,k,p,q,ymin,ytop,w=.06,spacing=.4){
  const n=Math.max(1,Math.floor(dist(p,q)/spacing));
  for(let i=0;i<n;i++){const o=blend(p,q,(i+.5)/n);b.tube(k,at(o,ymin),at(o,ytop),w,4)}
 }
 function shifted(r,p,d){return r.map(q=>lerp2(q,p,d))}
 function inset(r,m){const c=avg(r);return r.map(p=>blend(p,c,m))}
 function hipped(b,k,r,h,peak){
  const [a,p,q,d]=r,wx=dist(a,p),wy=dist(a,d);
  const f=.18,mp=(a,b)=>blend(a,b,.5),first=wx>=wy?mp(a,d):mp(a,p),last=wx>=wy?mp(p,q):mp(d,q);
  const A=at(blend(first,last,f),peak),B=at(blend(first,last,1-f),peak);
  if(wx>=wy){b.quad(k,at(a,h),at(p,h),B,A);b.tri(k,at(p,h),at(q,h),B);b.quad(k,at(q,h),at(d,h),A,B);b.tri(k,at(d,h),at(a,h),A)}
  else{b.tri(k,at(a,h),at(p,h),A);b.quad(k,at(p,h),at(q,h),B,A);b.tri(k,at(q,h),at(d,h),B);b.quad(k,at(d,h),at(a,h),A,B)}
  b.tube('redtile2',A,B,.08,5);
  const n=Math.max(5,Math.round(Math.max(wx,wy)/.75));
  if(wx>=wy)for(let i=0;i<=n;i++){const v=i/n;b.line('woodDeep',at(blend(a,p,v),h+.025),blend(A,B,v).map((x,q)=>x+(q===1?.035:0)));b.line('woodDeep',at(blend(d,q,v),h+.025),blend(A,B,v).map((x,q)=>x+(q===1?.035:0)))}
  else for(let i=0;i<=n;i++){const v=i/n;b.line('woodDeep',at(blend(a,d,v),h+.025),blend(A,B,v).map((x,q)=>x+(q===1?.035:0)));b.line('woodDeep',at(blend(p,q,v),h+.025),blend(A,B,v).map((x,q)=>x+(q===1?.035:0)))}
 }
 function steps(b,k,p,q,p2,q2,y,z,count){
  for(let i=0;i<count;i++){
   const a=i/count,d=(i+1)/count,s=mix(y,z,d),t=mix(y,z,a);
   const p0=blend(p,p2,a),q0=blend(q,q2,a),p1=blend(p,p2,d),q1=blend(q,q2,d);
   b.quad(k,at(p0,t),at(q0,t),at(q1,t),at(p1,t));b.panel(k,p1,q1,Math.min(s,t),Math.max(s,t))
  }
 }
 function plant(b,p,y,n,t){
  if(!Number.isFinite(y))return;
  b.tube('bark',at(p,y),at(p,y+n*.89),n*.064,5);
  const a=oval(p[0],p[1],n*.62,n*.55,7,t);
  for(let i=0;i<a.length;i++){const j=(i+1)%a.length;b.tri(i%3?'greenb':'darkleaf',at(p,y+n*1.38),at(a[i],y+n*.84),at(a[j],y+n*.84));b.tri('leaf',at(a[i],y+n*.84),at(p,y+n*.51),at(a[j],y+n*.84))}
 }
 // Each model uses its own public outline and measured-in-map terrain grade.
 const builds={};
 builds.museum=y=>{
  const k='museum',g=group(k,'十三行博物館｜混凝土量體、鯨背沙丘與斜八角塔'),b=make(g);
  const [r]=foot(k),ground=(x,z)=>gradeAt(k,[x,z],y);
  // East concrete galleries and low western podium. Perimeter from OSM, subdivisions visual.
  const bottom=(x,z)=>Math.min(y-1.50,ground(x,z)-.13),height=(x,z)=>y+(x>4?6.9:3.25);
  for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];if(i>=3&&i<9){b.panel('concrewarm',p,q,bottom,y+.18);b.panel('concrewarm',p,q,y+3.5,height)}else b.panel('concrewarm',p,q,bottom,height)}
  b.cap('concrelight',r,height);
  const nave=[[-43,13],[-24,-13],[-9,-28],[13,-42],[24,-27],[16,-18],[5,-10],[1,7],[-6,23],[-15,31]];
  const crest=(x,z)=>y+3.15+7.5*Math.exp(-(((x+18+.30*z)/20)**2))*clamp((32-z)/49,.24,1.0)+.50*Math.cos((z+9)*.066);
  b.wall('roofmetal',nave,height,crest);b.tess('roofmetal',nave,crest,3.4);
  const box=bbox(nave);
  for(let z=box[1]+.6;z<box[3];z+=1.32){let run=null;
   for(let x=box[0];x<=box[2];x+=1.35){const p=[x,z];
    if(!inRing(p,nave)){run=null;continue}
    if(run)b.line('metalRib',at(run,(x,z)=>crest(x,z)+.09),at(p,(x,z)=>crest(x,z)+.09));run=p;
   }
  }
  for(const [a,c] of [[nave[0],nave[1]],[nave[3],nave[4]],[nave[9],nave[0]]]){
   const N=Math.floor(dist(a,c)/2.45);
   for(let i=0;i<N;i++){const p=blend(a,c,(i+.08)/N),q=blend(a,c,(i+.87)/N);b.panel('glass',p,q,(x,z)=>height(x,z)+.27,(x,z)=>Math.max(height(x,z)+.32,crest(x,z)-.19))}
   slats(b,'metalRib',a,c,height,crest,.059,.83);
  }
  const tower=[12,-2.9],a=oval(...tower,7.1,6.6,8,pi/8),mid=shifted(a,[.20,-.08],13),t=shifted(a,[.25,-.15],23);
  b.loft('tower',a,mid,y+.5,y+12.7);b.loft('tower',mid,t,y+12.7,y+22.2);b.cap('tower',t,y+22.2);
  // Panel joints follow the lean. They are not the actual fabricated metal-panel schedule.
  for(let j=1;j<11;j++){
   const f=j/11,h=y+.55+21.65*f;
   const v=a.map((p,i)=>blend(p,t[i],f));
   for(let l=0;l<8;l++){const M=(l+1)%8;const Q=a.map((p,i)=>blend(p,t[i],(j+1)/11));const w=blend(v[l],v[M],(.26+.18*(j%3))),u=blend(Q[l],Q[M],(.26+.18*(j%3)));b.line('plaster',at(v[l],h),at(v[M],h));b.line('plaster',at(w,h),at(u,h+21.65/11));}
  }
  for(let i=0;i<8;i++){
   const q=t[(i+1)%8],p=t[i];const u=blend(p,q,.25),v=blend(p,q,.74),w=blend(a[i],a[(i+1)%8],.5);
   if(i===0){const c=avg(t),p=blend(u,v,.5),L=dist(p,c),normal=p.map((x,i)=>(x-c[i])/L);const A=lerp2(blend(u,w,.14),normal,1.05),B=lerp2(blend(v,w,.14),normal,1.05),C=lerp2(blend(v,w,.30),normal,1.08),D=lerp2(blend(u,w,.30),normal,1.08);b.quad('glass',at(A,y+20.1),at(B,y+20.1),at(C,y+16.9),at(D,y+16.9));b.tube('metal',at(A,y+20.1),at(B,y+20.1),.075);b.tube('metal',at(D,y+16.9),at(C,y+16.9),.075);b.quad('ink',at(A,y+20.11),at(B,y+20.11),at(lerp2(B,normal,-1.22),y+20.05),at(lerp2(A,normal,-1.22),y+20.05));}
  }
  const entry=[r[3],r[4],r[5],r[6],r[7],r[8],r[9]];
  for(let i=1;i<entry.length;i++)b.panel(i%2?'glass':'sandDeep',entry[i-1],entry[i],y+.18,y+3.5);
  const rampA=[18,31],rampB=[25,25],rampC=[17,15],rampD=[24,12];
  b.quad('path',at(rampA,ground(...rampA)+.06),at(rampB,ground(...rampB)+.06),at(rampD,y-1.35),at(rampC,y-1.35));
  b.quad('sandDeep',at(rampA,ground(...rampA)+.07),at(rampC,y-1.35),at(rampC,y+1.15),at(rampA,ground(...rampA)+.68));
  b.quad('sandDeep',at(rampB,ground(...rampB)+.07),at(rampD,y-1.35),at(rampD,y+1.15),at(rampB,ground(...rampB)+.68));
  // West edge of Whale-Back lookout stair and rail, inside building perimeter.
  const footP=[-37,11],footQ=[-27,17],roofP=[-18,-14],roofQ=[-9,-7],p0=ground(...footP)+.15,p1=crest(...roofP)+.06;
  steps(b,'concrelight',footP,footQ,roofP,roofQ,p0,p1,28);
  const stairY=(p,a,c)=>p0+(p1-p0)*dist(p,a)/dist(c,a);
  for(const [a,c] of [[footP,roofP],[footQ,roofQ]]){b.tube('metal',at(a,p0+1),at(c,p1+1),.045,5);for(let i=0;i<11;i++){const p=blend(a,c,i/10),h=stairY(p,a,c);b.tube('metal',at(p,h),at(p,h+1),.036,5)}}
  for(let i=0;i<r.length;i++){
   const p=r[i],q=r[(i+1)%r.length];if(i===5||i===6||i===7)continue;
   const n=Math.max(1,Math.floor(dist(p,q)/2.7)),c=avg(r);
   const off=(p,q)=>{const d=dist(p,q);let v=[-(q[1]-p[1])/d,(q[0]-p[0])/d];if(dist(lerp2(blend(p,q,.5),v,.1),c)<dist(blend(p,q,.5),c))v=v.map(k=>-k);return v};
   if(dist(p,q)<1)continue;
   const N=off(p,q);
   for(let j=0;j<n;j++){
    const a=lerp2(blend(p,q,(j+.07)/n),N,.018),v=lerp2(blend(p,q,(j+.93)/n),N,.018);
    if((i===2||i===12||i===14||i===19)&&j%3!==0)b.panel(i===2?'glassLight':'glass',a,v,y+1.25,y+2.95);
    b.line('plaster',at(a,y+.36),at(v,y+.36));
   }
  }
  b.finish();g.userData={site:k,rooms:3,roof:'鯨背、八角',approxMax:y+22.2};return g;
 };
 builds.cloudgate=y=>{
  const k='cloudgate',g=group(k,'雲門劇場｜銅綠雲棚、玻璃與草坡露台'),b=make(g),[roof]=foot(k);
  const ground=(x,z)=>gradeAt(k,[x,z],y),bottom=(x,z)=>Math.min(y+.23,ground(x,z)-.12);
  const centre=avg(roof),outer=roof,core=inset(outer,.21),top=(x,z)=>y+10.2+1.65*Math.sin((z+.20*x)*.073)+.92*Math.cos((x-.44*z)*.133)+.045*z+.011*x;
  const underside=(x,z)=>top(x,z)-.39;
  b.tess('verdigris',outer,top,3.3);b.tess('wood',outer,underside,4.2);b.wall('steel',outer,underside,top);
  const [l,t,r,d]=bbox(outer);
  for(let x=l;x<=r;x+=1.63){let prev=null;for(let z=t;z<=d;z+=1.28){const p=[x,z];if(inRing(p,outer)){if(prev)b.line('steel',at(prev,(x,z)=>top(x,z)+.035),at(p,(x,z)=>top(x,z)+.035));prev=p}else prev=null}}
  // The public uphill approach and downhill lawn use separate deck levels.
  for(let i=0;i<core.length;i++){
   const a=core[i],c=core[(i+1)%core.length],v=blend(a,c,.5),west=v[0]<centre[0]||v[1]>centre[1]+3;
   const skirting=(x,z)=>Math.max(y+.54,ground(x,z)+.3);
   b.panel(west?'glassLight':'concrete',a,c,skirting,underside);b.panel('concrewarm',a,c,bottom,skirting);
   if(west){
    slats(b,'steel',a,c,skirting,underside,.065,1.45);
    b.tube('steel',at(a,(x,z)=>skirting(x,z)+2.53),at(c,(x,z)=>skirting(x,z)+2.53),.055,4);
   }else if(i%2===0){
    const p=blend(a,c,.1),q=blend(a,c,.92);
    b.panel('glassSilk',p,q,y+2.55,y+4.25);slats(b,'steel',p,q,y+2.55,y+4.25,.052,1.2);
   }
  }
  for(let i=1;i<outer.length;i+=3){
   const p=blend(outer[i],centre,.10),h=(x,z)=>ground(x,z)+.025;
   b.tube('steel',at(p,h),at(p,underside),.12,6)
  }
  // Deck and stair on the southwest side, between roof line and public approach.
  const terrace=[[-27,-4],[-15,-6],[-10,8],[-13,23],[-22,25],[-32,9]],elev=Math.max(y+1.3,ground(-25,12)+.32);
  const skirt=(x,z)=>Math.min(elev-.06,ground(x,z)-.08);
  b.prism('woodDeep',terrace,skirt,elev,'wood');
  for(let i=0;i<terrace.length;i++){const p=terrace[i],q=terrace[(i+1)%terrace.length];if(i===4)continue;b.tube('steel',at(p,elev+1.04),at(q,elev+1.04),.035,4);slats(b,'steel',p,q,elev,elev+1.04,.023,1.2)}
  const a=[-31,6],c=[-22,23],A=[-36,10.3],C=[-27,27.3],h=ground(...blend(A,C,.5))+.11;
  steps(b,'wood',A,C,a,c,h,elev,Math.max(3,Math.ceil(Math.abs(elev-h)/.175)));
  const patches=[[[-29,30],[-17,37],[-2,34],[-4,41],[-20,51],[-29,45]]];
  for(const r of patches)b.tess('grass',r,(x,z)=>ground(x,z)+.04,4.4);
  [[-24,37],[-25,43],[-10,40],[-5,39]].forEach((p,i)=>plant(b,p,ground(...p),3.75+i%2*.65,i));
  // Illustrative exterior cladding only. No stadium or car park geometry added.
  b.finish();g.userData={site:k,roof:'銅綠浮雲',terrain:'坡地高差與露台階梯',approxMax:y+14};return g;
 };
 // Split-level veranda follows an actual opening, not decal arches on a box.
 function arcades(b,a,c,spring,hi,lower,n,depth=.38,back=[0,0],k='brick'){
  const length=dist(a,c),vector=[(c[0]-a[0])/length,(c[1]-a[1])/length],normal=[-vector[1]*depth,vector[0]*depth],w=length/n;
  for(let i=0;i<n;i++){
   const mid=(i+.5)*w,v=mid-w*.364,X=mid+w*.364,r=(X-v)/2,post=w*.14;
   const atU=(x,y,d=0)=>[a[0]+vector[0]*x+normal[0]*d+back[0],y,a[1]+vector[1]*x+normal[1]*d+back[1]];
   const ab=[atU(i*w,lower),atU(v,lower),atU(X,lower),atU((i+1)*w,lower)];
   [[i*w,v],[X,(i+1)*w]].forEach(([p,q])=>{b.quad(k,atU(p,lower),atU(q,lower),atU(q,hi),atU(p,hi));b.quad(k,atU(p,lower,1),atU(q,lower,1),atU(q,hi,1),atU(p,hi,1))});
   for(let j=0;j<=9;j++){
    const u=j/10,u2=(j+1)/10,x=mix(v,X,u),q=mix(v,X,u2),y=spring+r*Math.sin(pi*u),z=spring+r*Math.sin(pi*u2);
    b.quad(k,atU(x,y),atU(q,z),atU(q,hi),atU(x,hi));
    b.quad('brickD',atU(x,y),atU(q,z),atU(q,z,1),atU(x,y,1));
    b.quad(k,atU(x,y,1),atU(q,z,1),atU(q,hi,1),atU(x,hi,1));
    b.line('arch',atU(x,y+.20,-.05),atU(q,z+.20,-.05));
   }
   b.quad('brickD',atU(v,lower),atU(v,lower,1),atU(v,spring,1),atU(v,spring));b.quad('brickD',atU(X,lower),atU(X,lower,1),atU(X,spring,1),atU(X,spring));
   for(const atX of [v,X])b.line('mortar',atU(atX,lower,-.06),atU(atX,spring,-.06));
   if(post>.1)for(const off of [-1,1])b.line('mortar',atU(mid+off*(r+post*.45),hi-.17,-.08),atU(mid+off*(r+post*.45),lower,-.08));
  }
 }
 function brickLine(b,r,lo,hi,step=.45){
  const c=avg(r);
  for(let j=0;j<r.length;j++){
   const a=r[j],q=r[(j+1)%r.length],d=dist(a,q);if(d<1)continue;
   const w=[-(q[1]-a[1])/d,(q[0]-a[0])/d],v=dist(lerp2(blend(a,q,.5),w,.12),c)<dist(blend(a,q,.5),c)?w.map(v=>-.018*v):w.map(v=>.018*v);
   for(let y=lo+step;y<hi-.01;y+=step)b.line('mortar',at(lerp2(a,v,1),y),at(lerp2(q,v,1),y));
  }
 }
 builds.fort=y=>{
  const k='fort',g=group(k,'淡水紅毛城｜主堡、英國領事官邸、南門'),b=make(g);
  const [o,...holes]=foot('fort'),[villa]=foot('residence'),[gateway]=foot('gate');
  const sample=p=>gradeAt(k,p,y),datum=r=>[...r.map(sample),sample(avg(r))].sort((a,b)=>a-b)[Math.floor((r.length+1)/2)];
  const f=datum(o),s=datum(villa),n=datum(gateway);
  const bottom=(x,z)=>Math.min(f+.25,sample([x,z])-.15);
  const tower=R(-26,-7,15.1,16.8,.281),platform=f+.42,floor2=f+4.67,roof=f+9.32;
  b.wall('stone',o,bottom,platform);b.cap('path',o,platform,holes);
  b.prism('brick',tower,platform,roof,'brickD');brickLine(b,tower,platform,roof,.55);
  const tp=inset(tower,.023);
  b.prism('stucco',tp,roof-.50,roof-.32,'stucco');b.prism('brickLight',shifted(tp,[0,0],0),roof,roof+.47,'brickLight');
  for(let i=0;i<tower.length;i++){
   const a=tower[i],q=tower[(i+1)%tower.length];
   for(let j=0;j<8;j++){
    const p=blend(a,q,(j+.10)/8),z=blend(a,q,(j+.65)/8),P=blend(p,avg(tower),.029),Q=blend(z,avg(tower),.029);
    b.prism('brick',[p,z,Q,P],roof+.42,roof+1.05,'brickLight');
   }
   const c=avg(tower),n=[(q[1]-a[1]),-(q[0]-a[0])],L=Math.hypot(...n),v=dist(lerp2(blend(a,q,.5),n,.005),c)<dist(blend(a,q,.5),c)?n.map(x=>-x/L):n.map(x=>x/L);
   for(const j of [.33,.64]){
    const p=lerp2(blend(a,q,j-.035),v,.022),q2=lerp2(blend(a,q,j+.035),v,.022);
    b.panel('stone',p,q2,floor2+1.1,floor2+3.17);
    const u=blend(p,q2,.22),x=blend(p,q2,.78);b.panel('ink',lerp2(u,v,.045),lerp2(x,v,.045),floor2+1.25,floor2+3.03);
   }
  }
  const southwest=R(-35,-.3,3.35,3.25,.281),northeast=R(-17,-13.4,3.35,3.25,.281);
  for(const r of [southwest,northeast]){b.prism('brickD',r,roof-1.08,roof+1.73,'brickLight');brickLine(b,r,roof-1.08,roof+1.68,.41)}
  b.tube('metal',[-26,roof,-5],[-26,roof+5.4,-5],.073,6);
  b.quad('brickLight',[-26,roof+5.35,-5],[-23.35,roof+5.35,-5],[-23.35,roof+3.55,-5],[-26,roof+3.55,-5]);
  b.quad('blue',[-26,roof+5.355,-5.004],[-24.75,roof+5.355,-5.004],[-24.75,roof+4.46,-5.004],[-26,roof+4.46,-5.004]);
  const doorA=[-30,-.83],doorB=[-25.8,.36];arcades(b,doorA,doorB,platform+1.36,platform+3.4,platform,1,.44,[0,0],'brickLight');
  b.prism('brick',[o[1],o[2],o[3],o[4],o[5],o[6],o[7]],platform,platform+2.35,'path');
  const caprail=[o[1],o[2],o[3],o[4],o[5],o[6]];
  for(let i=1;i<caprail.length;i++){const a=caprail[i-1],c=caprail[i],q=dist(a,c);if(q<.8)continue;
   b.panel('brick',a,c,platform+2.34,platform+3.06);
   const N=Math.floor(q/1.3);for(let j=0;j<N;j++){const h=blend(a,c,(j+.16)/N),t=blend(a,c,(j+.72)/N);b.panel('brick',h,t,platform+3.04,platform+3.44)}
  }
  // Residence east of the tower; elements are separate and share no masonry.
  const p=foot('residence')[0],angle=.281,vcentre=[29.8,.15],floor=s+1.0,eaves=s+8.05,terr=R(29.4,1.4,28.5,20.9,angle);
  const low=(x,z)=>Math.min(floor-.15,gradeAt(k,[x,z],s)-.08);
  b.prism('stone',p,low,floor,'path');b.prism('brick',R(...vcentre,19.15,14.0,angle),floor,eaves-.26,'brick');
  const front=[p[0],p[1]],east=[p[1],p[2]];
  const side=R(30,1.7,27.8,21.2,angle);
  for(const [a,c,N] of [[...front,7],[...east,3],[side[3],side[0],4]]){
   arcades(b,a,c,floor+1.85,floor+3.46,floor, N,.55,[0,0],'brick');
   arcades(b,a,c,floor+5.26,eaves,floor+3.60,N,.50,[0,0],'brickLight');
   b.panel('stucco',a,c,floor+3.45,floor+3.61);
  }
  b.prism('brick',R(33.85,-10.6,11.4,13.3,angle),floor,eaves-.21,'brick');
  b.prism('path',terr,eaves-.32,eaves-.13,'path');hipped(b,'redtile',terr,eaves-.10,s+11.55);
  hipped(b,'redtile2',R(34.45,-11.9,12.8,14.5,angle),eaves,s+10.4);
  for(const [x,z] of [[23.0,-2.65],[36.8,2.2]]){const r=R(x,z,1.58,1.67,angle);b.prism('brickD',r,s+8.2,s+11.8,'stone');b.prism('brickLight',R(x,z,1.82,1.87,angle),s+11.78,s+12.25,'brickLight')}
  const stepsA=blend(p[0],p[1],.39),stepsB=blend(p[0],p[1],.60),outA=lerp2(stepsA,[-.275,.962],2.7),outB=lerp2(stepsB,[-.275,.962],2.7);
  const entry=sample(blend(outA,outB,.5))+.09;
  steps(b,'path',outA,outB,stepsA,stepsB,Math.min(entry,floor),Math.max(entry,floor),7);
  // South Gate volume and open arch modeled separately from the hillside.
  const [A,C,D,E]=gateway,lo=n+.12,up=n+3.2;
  const fA=blend(A,E,.28),fC=blend(C,D,.28),bA=blend(A,E,.75),bC=blend(C,D,.75);
  arcades(b,fA,fC,lo+1.65,up,lo,1,.55,[0,0],'stone');arcades(b,bA,bC,lo+1.65,up,lo,1,.55,[0,0],'stone');
  b.prism('brickD',[A,fA,bA,E],(x,z)=>sample([x,z])-.08,up,'brick');b.prism('brickD',[C,D,bC,fC],(x,z)=>sample([x,z])-.08,up,'brick');
  hipped(b,'redtile2',gateway,up+.09,n+4.50);
  for(const [i,p] of [[0,[-4,11]],[1,[20,32]],[2,[-42,10]],[3,[-17,20]],[4,[-4,23]],[5,[13,35]]])plant(b,p,sample(p),4.5+i%3*.45,.676*i);
  b.finish();g.userData={site:k,parts:3,grades:[f,s,n].map(x=>+x.toFixed(2)),fortHeight:10.95,residenceHeight:12.25};return g;
 };
 builds.xiafu=y=>{
  const k='xiafu',g=group(k,'下福市民活動中心｜燕尾屋面、半戶外廊道與160彩柱'),b=make(g),[r]=foot(k);
  const P=(u,v)=>blend(blend(r[0],r[1],u),blend(r[3],r[2],u),v);
  const s=(p)=>gradeAt(k,p,y);
  const peak=(u,v)=>y+4.65+4.85*(Math.cos(pi*u)**2)+2.04*u+1.80*(v-.50)*(v-.50)+1.0*Math.sin(2*pi*u+.5)*v;
  const GX=40,GY=10,th=.27;
  for(let i=0;i<GX;i++)for(let j=0;j<GY;j++){
   const ps=[[i/GX,j/GY],[(i+1)/GX,j/GY],[(i+1)/GX,(j+1)/GY],[i/GX,(j+1)/GY]];
   const top=ps.map(p=>at(P(...p),peak(...p))),bottom=top.map(p=>[p[0],p[1]-th,p[2]]);
   b.quad(j%3?'concrewarm':'concrete',...top);b.quad('concrete',...bottom);
   if(i===0)b.quad('concrelight',top[0],top[3],bottom[3],bottom[0]);
   if(i===GX-1)b.quad('concrelight',top[1],top[2],bottom[2],bottom[1]);
   if(j===0)b.quad('concrelight',top[0],top[1],bottom[1],bottom[0]);
   if(j===GY-1)b.quad('concrelight',top[3],top[2],bottom[2],bottom[3]);
  }
  const floor=y+.19;
  b.tess('path',r,(x,z)=>Math.max(floor,s([x,z])+.06),4.2);
  const core=[[.20,.16],[.81,.16],[.81,.84],[.20,.84]];
  for(let i=0;i<4;i++){
   const U=core[i],V=core[(i+1)%4],M=(i%2===0?34:12);
   for(let j=0;j<M;j++){
    const a=blend(U,V,j/M),p=blend(U,V,(j+.055)/M),q=blend(U,V,(j+.965)/M),A=P(...p),B=P(...q);
    const H=peak(...a)-th+.012,lower=Math.min(floor-.06,s(A)-.16,s(B)-.16);
    const open=(i===0&&j>=10&&j<=16)||(i===1&&(j>=4&&j<=8))||(i===2&&j>20&&j<24);
    b.panel(open?'glassLight':j%4?'concrete':'concrewarm',A,B,lower,H);
    b.line('plaster',at(A,floor+.13),at(A,H-.035));
    if(open)b.tube('steel',at(A,floor),at(A,H),.044,4);
   }
  }
  // 160 pieces by public project description; their spacing and palette are approximated.
  const edges=[[[.017,.035],[.987,.035],60],[[.987,.035],[.987,.965],20],[[.987,.965],[.017,.965],60],[[.017,.965],[.017,.035],20]];
  let idx=0;
  for(const [a,c,n] of edges)for(let i=0;i<n;i++,idx++){
   const v=blend(a,c,(i+.50)/n),p=P(...v),h=Math.max(floor,s(p)+.085),t=peak(...v)-th+.045;
   const cycle=(idx<60?idx:idx>=80&&idx<140?139-idx:idx*1.02);
   const col='col'+((Math.floor(cycle/5.75)+(idx%9===0?1:0))%10);
   if(t>h+.70)b.tube(col,at(p,h-.12),at(p,t),.078,6);
  }
  // Only public activity centre exterior, not adjacent generators or logistics installations.
  b.finish();g.userData={site:k,columns:idx,roof:'連續燕尾屋面',approxMax:peak(1,1)};return g;
 };
 const banner=document.getElementById('county-layer-status');if(!banner)return null;
 const panel=document.createElement('details');panel.className='detail3d-local-panel';panel.id='ntpriver-panel';
 panel.innerHTML='<summary>新北河岸與林口地標</summary><div style="display:flex;flex-wrap:wrap;gap:.4rem"><select id="ntpriver-select" aria-label="新北河岸與林口地標定位" style="min-width:0;flex:1 1 173px"></select><button id="ntpriver-go" type="button" style="min-height:36px">前往</button><button id="ntpriver-google" type="button" style="min-height:36px">Google 3D 對照</button></div><label style="display:flex;gap:.35rem;align-items:center;min-height:35px"><input id="ntpriver-model" type="checkbox" checked>河岸與林口精細模型</label><small id="ntpriver-status" role="status" style="display:block;color:#a5e4e1;line-height:1.55"></small><small id="ntpriver-info" style="display:block;color:#ffddb3;line-height:1.55"></small><small><a href="./data/ntp-river-landmarks/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">資料來源與限制</a></small>';
 banner.after(panel);
 const $=id=>document.getElementById('ntpriver-'+id),S=$('select');
 for(const [id,[label]] of Object.entries(sites))S.add(new Option(label,id));
 S.value='museum';$('info').textContent=sites.museum[6];
 function focus(key='museum'){
  const k=Object.hasOwn(sites,key)?key:'museum';
  const [name,[lon,lat],height,targetAbove,approach,terrainHint,msg]=sites[k];
  panel.open=true;S.value=k;$('info').textContent=msg;
  if(k==='bridge')globalThis.a21Nation?.transit?.toggleBridge?.(true);
  go({lon,lat,height:height*(innerWidth<600?1.14:1),targetAbove,approach,terrainHint});return true;
 }
 $('go').onclick=()=>focus(S.value);S.onchange=()=>focus(S.value);
 $('google').onclick=()=>document.getElementById('native-google3d')?.click();
 $('model').onchange=()=>update(true);
 const loaded=new Map(),stamps=new Map();
 const probes=Object.fromEntries(LAND.map(k=>[k,[origins[k],...defs.filter(v=>v.site===k).flatMap(v=>v.r),...(k==='cloudgate'?[[-31,19],[-25,44],[9,8]].map(p=>p.map((v,i)=>v+origins[k][i])):[])]]));
 const clear=g=>{g.traverse(o=>o.geometry?.dispose());g.removeFromParent()};
 let REV=0,next=0,msg='';
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+320;
  const t=m.controls.target,D=m.camera.position.distanceTo(t),enabled=$('model').checked&&state.buildings;
  let waiting=0;
  for(const k of LAND){
   const [x,z]=origins[k],zone=globalThis.A21CountyLayers?.activeViewport?.(...base[k]);
   const wants=enabled&&zone!==false&&Math.hypot(t.x-x,t.z-z)<(k==='museum'?840:680)&&D<1330;
   const Y=wants?probes[k].map(p=>real(...p)):[],sig=Y.length&&Y.every(Number.isFinite)?Y.map(y=>Math.round(y*7)).join(','):'';
   if(wants&&!sig)waiting++;
   if((stamps.get(k)||'')===sig)continue;
   const old=loaded.get(k);
   if(old){clear(old);loaded.delete(k)}
   if(sig)loaded.set(k,builds[k](Y[0]));
   if(!!old!==!!sig)REV++;
   stamps.set(k,sig);
  }
  masks=new Set(loaded.keys());root.visible=loaded.size>0;
  const status=loaded.size?'已載入 '+loaded.size+' 組地標精細模型；周邊保留原道路、設施及停車。':waiting?'等待真實地形高度；不先顯示漂浮模型。':'靠近地標即載入細模；淡江大橋沿用原主橋。';
  if(status!==msg){msg=status;$('status').textContent=status}
 }
 function maskRow(row){
  if(!root.visible||!row?.pts?.length)return false;
  const pt=[row.x,row.z],rp=row.pts;if(!pt.every(Number.isFinite))return false;
  for(const v of defs){
   if(!masks.has(v.site))continue;
   if(String(row.id).replace(/^[wr]/,'')===String(v.id))return true;
   const [l,t,r,b]=v.box;
   if(pt[0]<l-1||pt[0]>r+1||pt[1]<t-1||pt[1]>b+1)continue;
   if((!inRing(pt,v.r)&&near(pt,v.r)>1)||v.holes.some(h=>inRing(pt,h)))continue;
   const area=ringArea(rp);
   if(area<7||area>v.area*1.30)continue;
   if(rp.filter(p=>(inRing(p,v.r)||near(p,v.r)<=2.0)&&!v.holes.some(h=>inRing(p,h)&&near(p,h)>.75)).length>=Math.ceil(rp.length*.88))return true;
  }
  return false;
 }
 // Suppress duplicate OpenFreeMap bridge road strips only across the old native main bridge,
 // never the approaches, banks, surface roads or unaligned paths below.
 const original=globalThis.twBridgeData,existingRing=original?.deck?.rings?.[0]?.map(p=>world(p.slice(0,2)));
 const axis=original?.path?.map(p=>world(p.slice(0,2))),correctionClasses=new Set(['trunk','service']);
 const endA=axis?.[0],endB=axis?.[axis.length-1],minZ=Math.min(endA?.[1],endB?.[1]),maxZ=Math.max(endA?.[1],endB?.[1]);
 function bridgeActive(){const t=globalThis.a21Nation?.transit;return t?.state?.bridge===true&&t.state.bridgeStatus==='ready'&&t.group?.children?.[0]?.visible===true;}
 function omitRoad(a,b,c,sub,structure){
  if(!bridgeActive()||!existingRing||!axis?.length||structure!=='bridge'||!correctionClasses.has(c))return false;
  const mid=blend(a,b,.5);if(mid[1]<minZ||mid[1]>maxZ)return false;
  const length=dist(a,b);if(length<.08)return false;
  const dd=(axis[1][0]-endA[0])/(axis[1][1]-endA[1]),ref=[dd,1];
  const course=Math.abs(((b[0]-a[0])*ref[0]+b[1]-a[1])/(Math.hypot(...ref)*length));
  if(course<.91)return false;
  return inRing(mid,existingRing)||near(mid,existingRing)<=3.2;
 }
 return{root,focus,update,maskRow,omitRoad,bridgeActive,revision:()=>REV,stats:()=>({selected:S.value,active:[...loaded.keys()],visible:root.visible,site:Object.fromEntries([...loaded].map(([k,g])=>[k,g.userData])),bridge:S.value==='bridge'?globalThis.a21Nation?.transit?.state.bridgeStatus:undefined})};
}
globalThis.A21NtpRiverLandmarks={install,sites,terrainWeight};
})();
