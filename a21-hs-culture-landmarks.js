/* A21 Hsinchu culture & architecture | Three.js public exteriors only.
 * Footprints © OpenStreetMap contributors (ODbL); sources in data/hs-culture/README.md. */
(()=>{
'use strict';
const models={"fire":{"name":"新竹市消防博物館","county":"hc","geo":[120.9680909,24.8064247],"parts":[["1066036723","fire",[[[120.9679908,24.8064307],[120.9680596,24.8063381],[120.968191,24.8064186],[120.9681222,24.8065112]]]]],"src":"https://tourism.hccg.gov.tw/guide/attractions?item=3577","note":"淺色丁掛磚、方窗與左側六層瞭望鐘樓；只描繪古蹟外觀。","view":54,"approach":[-1.25,0.55],"target":7,"alt":25},"xin":{"name":"辛志平校長故居","county":"hc","geo":[120.9739116,24.8043559],"parts":[["822285903","xin",[[[120.9738424,24.8043714],[120.9738428,24.8042943],[120.9740103,24.804295],[120.9740101,24.8043404],[120.9739808,24.8043403],[120.9739806,24.8043844],[120.9738936,24.804384],[120.9738935,24.8044135],[120.9738572,24.8044133],[120.9738574,24.8043714]]]]],"src":"https://tourism.hccg.gov.tw/guide/attractions?item=3565","note":"日式木構官舍、瓦屋面與緣側。新建藝文館不誤當舊官舍。","view":52,"approach":[-0.65,0.96],"target":3,"alt":30},"li":{"name":"李克承博士故居","county":"hc","geo":[120.9641503,24.8015172],"parts":[["cf5f3625-2822-489b-864b-c4c19e184379","li",[[[120.96406996250153,24.801490426986476],[120.96416115760803,24.801592689370427],[120.96423089504242,24.801543993007634],[120.96413433551788,24.80143686094217]]]]],"src":"https://nchdb.boch.gov.tw/assets/overview/monument/20111104000001","note":"日式木構與現代主義圓形裝飾；建物外框來自 Overture，並非將整筆宅地擠出為房屋。","view":53,"approach":[1.15,0.64],"target":3,"alt":25},"ruoyu":{"name":"若餘山｜若山一期","county":"hs","geo":[121.0365656,24.8127102],"parts":[["586992538","ruoyu",[[[121.0363741,24.812712],[121.0366493,24.8125531],[121.036757,24.8127084],[121.0364818,24.8128673]]]],["586992539","pod2",[[[121.0362312,24.8124598],[121.0363133,24.8124123],[121.0364482,24.8126069],[121.0363661,24.8126544]]]]],"src":"https://www.cna.com.tw/culture/article/20210801w001","note":"一期依獨立建物外框建立，深簷及陽台植栽示意；部分樓層資料不一致，模型高度估算。","view":111,"approach":[0.93,0.8],"target":35,"alt":28},"ruohe":{"name":"若合山｜若山二期","county":"hs","geo":[121.0344211,24.8117635],"parts":[["588731406","ruohe",[[[121.0342092,24.811609],[121.0343426,24.8115273],[121.034633,24.811918],[121.0344996,24.8119997]]]]],"src":"https://www.cna.com.tw/culture/article/20210801w001","note":"嘉豐南路一段的獨立量體，以折角梯田式陽台及綠帶區分一期、三期。","view":105,"approach":[0.33,1.1],"target":37,"alt":29},"ruoshi":{"name":"若蒔山｜若山三期","county":"hs","geo":[121.0362416,24.8129064],"parts":[["586992537","ruoshi",[[[121.0360233,24.8129326],[121.036125,24.8128802],[121.0360427,24.8127471],[121.0361443,24.8126948],[121.0362266,24.8128279],[121.0363282,24.8127756],[121.036437,24.8129517],[121.036313,24.8130155],[121.0362969,24.8129896],[121.0362401,24.8130189],[121.0362561,24.8130448],[121.0361321,24.8131086]]]]],"src":"https://www.traa.com.tw/award/building/13402","note":"東西深簷、植栽平台與可辨別的綠化外緣。各層細節與樹種為視覺示意。","view":118,"approach":[-1.15,0.88],"target":37,"alt":29},"cloud":{"name":"豐邑雲智匯","county":"hc","geo":[121.0126004,24.790978],"parts":[["957707360","cloud",[[[121.0122532,24.7909898],[121.0128191,24.7907329],[121.0129476,24.7909662],[121.0123816,24.7912231]]]]],"src":"https://www.twarchitect.org.tw/works/%E8%B1%90%E9%82%91%E9%9B%B2%E6%99%BA%E5%8C%AF%E8%BE%A6%E5%85%AC%E5%A4%A7%E6%A8%93/","note":"30 層量體、淺玉晶石格框及北面角隅玻璃帷幕；保留原道路與周邊交通。","view":143,"approach":[0.38,-1.2],"target":55,"alt":33},"waldorf":{"name":"新竹市華德福實驗學校｜東香校區","county":"hc","geo":[120.9592331,24.751188],"parts":[["1229269112","school2",[[[120.9582421,24.7512936],[120.9583161,24.7511836],[120.9583232,24.7510504],[120.9585102,24.751026],[120.9585621,24.7511432],[120.9585247,24.7512117],[120.9585454,24.7512266],[120.9585318,24.7512531],[120.9585157,24.7512846],[120.9584345,24.7512536],[120.9583319,24.7513597]]]],["1293892071","school2",[[[120.9594543,24.7506286],[120.9596876,24.7504848],[120.9598852,24.7506673],[120.9600418,24.7508931],[120.959926,24.7509116],[120.9598204,24.7509735],[120.9597847,24.7510493],[120.959611,24.7508807],[120.9595071,24.7507632]]]],["1293892072","nursery",[[[120.9600073,24.7504919],[120.9600391,24.7504692],[120.9600152,24.7504289],[120.9601061,24.7503752],[120.9601192,24.7503591],[120.9601059,24.7503512],[120.9601527,24.750313],[120.9602196,24.7503747],[120.960255,24.7504389],[120.9602292,24.750458],[120.9602942,24.7505431],[120.9604031,24.7506004],[120.9604733,24.7506374],[120.9605767,24.7506973],[120.9604301,24.7508903],[120.9603289,24.7508336],[120.9603949,24.7507386],[120.9603596,24.750721],[120.9603267,24.7507665],[120.9601994,24.7507128],[120.9602187,24.7506715],[120.9601812,24.7506385],[120.9602096,24.7505693],[120.9601732,24.750591],[120.960155,24.7505662],[120.9600993,24.7505951]]]],["1500636676","school3",[[[120.9587778,24.7513165],[120.9588228,24.7512545],[120.9588419,24.751228],[120.9589977,24.7512916],[120.9590835,24.7513265],[120.9591648,24.7512303],[120.9592794,24.7513567],[120.9591192,24.7514082],[120.9590958,24.7513657],[120.9590132,24.7513847],[120.9588851,24.75135],[120.9588111,24.7513623]]]],["1500636677","school2",[[[120.9585318,24.7512531],[120.9585454,24.7512266],[120.9588419,24.751228],[120.9588228,24.7512545]]]],["1500636678","school3",[[[120.9589873,24.7512482],[120.9590342,24.7512415],[120.9590514,24.7512191],[120.9590601,24.7511475],[120.9591168,24.7511463],[120.9591537,24.7510915],[120.9592437,24.7510288],[120.9592622,24.7509852],[120.9593263,24.7509885],[120.9593657,24.7509314],[120.9594088,24.7509449],[120.9594421,24.750899],[120.9595074,24.7509147],[120.9595506,24.7508665],[120.959611,24.7508807],[120.9596147,24.7509975],[120.9595087,24.7510109],[120.9593682,24.7510602],[120.9592548,24.751143],[120.9592055,24.7512001],[120.9591648,24.7512303],[120.9590835,24.7513265],[120.9589977,24.7512916]]]],["1500636679","school3",[[[120.9591192,24.7514082],[120.9592794,24.7513567],[120.9594298,24.7513019],[120.9595185,24.7512471],[120.9595986,24.7511609],[120.9596689,24.7510635],[120.9597822,24.7510974],[120.9597884,24.7511284],[120.9597391,24.7512236],[120.9596923,24.7512202],[120.959659,24.7512426],[120.9596935,24.7512717],[120.9596701,24.7513075],[120.9596331,24.7512896],[120.9594396,24.7514004],[120.9594643,24.7514508],[120.9594267,24.7514634],[120.9593966,24.7514438],[120.9593619,24.7514797],[120.9593046,24.7514921],[120.9591315,24.7514966]]]],["1501241839","school3",[[[120.959611,24.7508807],[120.9597847,24.7510493],[120.9597822,24.7510974],[120.9596689,24.7510635],[120.9596147,24.7509975]]]]],"src":"https://schnews.hc.edu.tw/News/Details/200791","note":"新校區已核對公開量體；流線和屋頂色塊以教育處資料及建築外觀示意，不繪校內動線或室內。","view":153,"approach":[1.08,0.59],"target":7,"alt":45},"jiang":{"name":"北埔姜阿新洋樓","county":"hs","geo":[121.0579663,24.7001622],"parts":[["364449619","jiang",[[[121.0578425,24.7001143],[121.0579483,24.7000888],[121.0579605,24.7001308],[121.0580599,24.7001069],[121.0580852,24.7001935],[121.0579748,24.7002201],[121.0579827,24.7002471],[121.0578879,24.7002699]]]]],"src":"https://nchdb.boch.gov.tw/assets/overview/monument/20060724000014","note":"二層洋樓、四坡瓦頂、洗石仿石立面、半圓拱與突出車寄。","view":58,"approach":[-0.9,0.65],"target":4,"alt":141},"jinguangfu":{"name":"北埔金廣福公館","county":"hs","geo":[121.0578247,24.7008405],"parts":[["5419125","jing",[[[121.0576401,24.7008517],[121.0577356,24.7008293],[121.0577187,24.7007565],[121.0579267,24.7007061],[121.057976,24.7008965],[121.0576694,24.7009636]],[[121.057813,24.7007782],[121.0578269,24.7008269],[121.0578984,24.7008101],[121.0578844,24.7007614]]]]],"src":"https://nchdb.boch.gov.tw/assets/overview/monument/19831228000003","note":"國定古蹟；採公館獨立四合院外框，黑瓦、樸實磚牆及白灰牆面。","view":60,"approach":[-0.76,-0.93],"target":3,"alt":143},"tianshui":{"name":"北埔天水堂（老屋）","county":"hs","geo":[121.0580912,24.7003723],"parts":[["364446161","tian",[[[121.0578882,24.7003015],[121.0581448,24.7001745],[121.0583625,24.7005764],[121.0580935,24.7006825],[121.0580493,24.7005957],[121.0580847,24.700578],[121.0580121,24.700443],[121.0579785,24.7004526]]]]],"src":"https://itaiwan.moe.gov.tw/doc/local_info.php?doc=279&id=733","note":"姜家天水堂大房，與金廣福公館、姜阿新洋樓相鄰但不同棟；三合院六橫及飛簷示意，不納入二房／新屋。","view":68,"approach":[-0.83,0.73],"target":4,"alt":141},"yimin":{"name":"新埔褒忠亭義民廟","county":"hs","geo":[121.03636,24.84408],"parts":[["324482751","yimin",[[[121.036317,24.8441647],[121.036422,24.8441369],[121.0365074,24.844123],[121.0365357,24.844235],[121.0365448,24.8442708],[121.036552,24.8442992],[121.0365586,24.8443255],[121.0365653,24.8443519],[121.0365732,24.8443831],[121.0363822,24.8444229],[121.0363768,24.8444014],[121.0363692,24.8443715],[121.0363624,24.8443443],[121.0363564,24.8443208],[121.0363472,24.8442845]]]],["1052386906","gate",[[[121.0362003,24.8435488],[121.0363353,24.8435174],[121.0363401,24.8435307],[121.0363431,24.8435411],[121.0363082,24.8435487],[121.0362463,24.8435623],[121.0362049,24.8435713],[121.0362036,24.8435607]]]]],"src":"https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=253","note":"三川殿五開間、二殿雙廊及獨立牌樓；木石彩繪、深紅筒瓦和燕尾為視覺重建。","view":77,"approach":[0.65,1.25],"target":5,"alt":69},"dongan":{"name":"關西東安古橋","county":"hs","geo":[121.1798274,24.7908492],"parts":[],"deck":[[121.1795856,24.790929],[121.1800711,24.7907695]],"modern":[[121.1801012,24.7908237],[121.1796225,24.7909893]],"src":"https://nchdb.boch.gov.tw/assets/overview/monument/20100206000001","note":"僅重建南側舊石砌五拱的側面和橋體視覺細節；保留北側新橋及原道路網。橋面高程為兩端地形內插，非測量。","view":74,"approach":[-0.28,1.34],"target":0,"alt":155}};
const palette={
 brick:[0x996851,0,.82],brickRed:[0xa55344,0,.83],rust:[0x703b32,0,.90],wood:[0x5b4840,0,.86],woodLight:[0x9b7559,0,.80],
 off:[0xd8cfb6,0,.75],white:[0xe3e0d1,0,.73],tan:[0xbab39a,0,.75],tan2:[0xc7c1ab,0,.73],mint:[0x9baea1,0,.78],
 stone:[0x8b8e81,0,.89],gray:[0xa6a39b,0,.88],dimstone:[0x67665e,0,.91],grit:[0x94968b,0,.86],
 glass:[0x536b71,.18,.37],blue:[0x556f79,.19,.35],glassDark:[0x324648,.13,.40],glassGreen:[0x577268,.11,.43],win:[0x50575a,.03,.64],
 roof:[0x57534e,0,.91],slate:[0x666963,0,.82],greyRoof:[0x888b83,0,.89],jade:[0x5b7964,.05,.70],gold:[0xb88c50,.14,.66],
 leaves:[0x697d4d,0,.94],leaves2:[0x536f45,0,.94],grass:[0x84905f,0,.99],rail:[0x726d63,.12,.76]
};
const Z=Math.PI*2;
const between=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const boxxy=p=>[Math.min(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[0])),Math.max(...p.map(v=>v[1]))];
const center=p=>p.reduce((a,b)=>[a[0]+b[0]/p.length,a[1]+b[1]/p.length],[0,0]);
function inside([x,z],p){
 let b=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [u,v]=p[i],[q,w]=p[j];if((v>z)!==(w>z)&&x<(q-u)*(z-v)/(w-v)+u)b=!b
 }return b
}
function area(p){return Math.abs(p.reduce((s,[x,z],i)=>{const [a,b]=p[(i+1)%p.length];return s+x*b-a*z},0))*0.5}

function rect(x,z,w,d,rot=0){
 const u=Math.cos(rot),v=Math.sin(rot);return [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([a,b])=>[x+a*u-b*v,z+a*v+b*u]);
}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids?.some(k=>k==='hc'||k==='hs'))return null;
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 const nodes=Object.fromEntries(Object.entries(models).map(([k,v])=>{
  const [X,Z]=api.geoToWorld(...v.geo),local=g=>{const [x,z]=api.geoToWorld(...g);return [x-X,z-Z]};
  const parts=v.parts.map(([id,style,full])=>{
   const [p,...holes]=full.map(r=>r.map(local));
   return {id,style,p,holes,a:area(p),bb:boxxy(p)};
  });
  return [k,{...v,X,Z,parts,deck:v.deck?.map(local)}];
 }));
 const root=new Group(),body=new Group();root.name='新竹縣市｜公眾建築外觀';root.visible=false;root.add(body);m.scene.add(root);
 const mats=new Map();
 function mat(k){
  if(!mats.has(k)){const [color,metalness,roughness]=palette[k];mats.set(k,new MeshStandardMaterial({color,metalness,roughness,side:2}))}
  return mats.get(k);
 }
 function batches(parent,n){
  const stack=new Map();const p3=([x,z],y)=>[x,y,z];
  function tri(k,a,b,c){
   if(![...a,...b,...c].every(Number.isFinite))return;
   const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
   if(Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)<1e-6)return;
   if(!stack.has(k))stack.set(k,[]);stack.get(k).push(...a,...b,...c)
  }
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  function cap(k,p,h,holes=[]){
   const ys=typeof h==='function'?h:()=>h,pp=[p,...holes].flat();
   for(const f of api.triangulate(p,holes))tri(k,...f.map(i=>p3(pp[i],ys(pp[i]))))
  }
  function form(k,p,lo,hi,t=k,holes=[]){
   const yn=typeof lo==='function'?lo:()=>lo,yp=typeof hi==='function'?hi:()=>hi;
   for(const r of [p,...holes])r.forEach((a,i)=>{const b=r[(i+1)%r.length];quad(k,p3(a,yn(a)),p3(b,yn(b)),p3(b,yp(b)),p3(a,yp(a)))});
   if(t)cap(t,p,yp,holes)
  }
  function block(k,x,z,w,d,a,b,f=0,t=k){form(k,rect(x,z,w,d,f),a,b,t)}
  function plinth(k,ring,lo,hi,top=k,holes=[]){
   const seg=ring=>ring.flatMap((p,i)=>{const b=ring[(i+1)%ring.length],n=Math.ceil(dist(p,b)/7);return Array.from({length:n},(_,j)=>between(p,b,j/n))});
   form(k,seg(ring),lo,hi,top,holes.map(seg));
  }
  function pipe(k,a,b,r0=.23,r1=r0,N=7){
   const d=b.map((x,i)=>x-a[i]),h=Math.hypot(...d);if(h<.006)return;
   const [x,y,z]=d.map(q=>q/h);
   let u=Math.abs(y)<.94?[-z,0,x]:[y,-x,0];const ul=Math.hypot(...u);u=u.map(q=>q/ul);
   const v=[y*u[2]-z*u[1],z*u[0]-x*u[2],x*u[1]-y*u[0]];
   const point=(a,r,t)=>a.map((q,i)=>q+r*(u[i]*Math.cos(t)+v[i]*Math.sin(t)));
   for(let i=0;i<N;i++){const s=i*Z/N,t=(i+1)*Z/N;quad(k,point(a,r0,s),point(a,r0,t),point(b,r1,t),point(b,r1,s))}
  }
  function finish(){
   let tris=0;for(const [k,v]of stack){
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v,3));g.computeVertexNormals();g.computeBoundingSphere();
    const o=new Mesh(g,mat(k));o.name=k;o.receiveShadow=true;o.matrixAutoUpdate=false;parent.add(o);tris+=v.length/9
   } parent.name=n;return tris
  }
  return {tri,quad,cap,form,block,plinth,pipe,finish}
 }
 // Plane elements set slightly outside their own supporting wall, never copied from imagery.
 function wallTools(q,p){
  const o=Math.sign(p.reduce((n,[x,z],i)=>{const [a,b]=p[(i+1)%p.length];return n+x*b-z*a},0));
  return p.map((a,i)=>{
   const b=p[(i+1)%p.length],L=dist(a,b),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;
   const at=(s,h,d=.09)=>[a[0]+s*u+d*v*o,h,a[1]+s*v-d*u*o];
   return {a,b,L,u,v,at,quad:(k,l,r,y,z,d=.09)=>q.quad(k,at(l,y,d),at(r,y,d),at(r,z,d),at(l,z,d))};
  })
 }
 function frame(p){
  let a=p[0],b=p[1];for(let i=0;i<p.length;i++)if(dist(p[i],p[(i+1)%p.length])>dist(a,b)){a=p[i];b=p[(i+1)%p.length]}
  const l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],w=[-u[1],u[0]],o=center(p),t=x=>[(x[0]-o[0])*u[0]+(x[1]-o[1])*u[1],(x[0]-o[0])*w[0]+(x[1]-o[1])*w[1]],f=([x,z])=>[o[0]+u[0]*x+w[0]*z,o[1]+u[1]*x+w[1]*z];
  return {t,f,angle:Math.atan2(u[1],u[0]),bb:boxxy(p.map(t)),o}
 }
 function roof(q,p,holes,eaves,rise,k,shape='hip',course=true){
  const F=frame(p),A=p.map(F.t),Q=holes.map(r=>r.map(F.t)),[l,b,r,t]=F.bb,L=r-l,W=t-b;
  if(L<.5||W<.6){q.cap(k,p,eaves,holes);return}
  const slope=([x,z])=>{
   const y=Math.min(1,Math.max(0,2*Math.min(z-b,t-z)/W)),sz=shape==='temple'?Math.pow(y,1.32):y;
   const s=shape==='hip'?Math.min(sz,2*Math.min(x-l,r-x)/Math.min(L,W*1.24)):sz;
   const lift=shape==='temple'?.47*Math.pow(Math.abs(2*(x-l)/L-1),5):0;
   return eaves+rise*Math.max(0,s)+lift;
  };
  const edges=[A,...Q].flatMap(r=>r.map((a,i)=>[a,r[(i+1)%r.length]]));
  const section=z=>edges.flatMap(([a,b])=>z>=Math.min(a[1],b[1])&&z<Math.max(a[1],b[1])?[a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])]:[]).sort((a,b)=>a-b);
  const seams=[b,t,...edges.map(([a])=>a[1]),...Array.from({length:21},(_,i)=>b+i*W/20)].sort((a,b)=>a-b);
  const v=(x,z,extra=0)=>{const a=F.f([x,z]);return [a[0],slope([x,z])+extra,a[1]]};
  // Slice the actual polygon incl. courtyards, with independent roof faces and a raised ridge.
  for(let j=1;j<seams.length;j++){
   if(seams[j]-seams[j-1]<.0005)continue;
   const z=seams[j-1]+.00008,zz=seams[j]-.00008,a=section(z),c=section(zz);
   for(let i=0;i+1<Math.min(a.length,c.length);i+=2){
    const n=Math.max(1,Math.ceil(Math.max(a[i+1]-a[i],c[i+1]-c[i])/2.8));
    for(let h=0;h<n;h++){
     const s=h/n,t=(h+1)/n;
     q.quad(k,v(a[i]+(a[i+1]-a[i])*s,z),v(a[i]+(a[i+1]-a[i])*t,z),v(c[i]+(c[i+1]-c[i])*t,zz),v(c[i]+(c[i+1]-c[i])*s,zz));
    }
    if(course&&j%2===0&&a[i+1]-a[i]>.7)q.pipe(shape==='temple'?'rust':'dimstone',v(a[i]+.03,z,.025),v(a[i+1]-.03,z,.025),.021,.021,4);
   }
  }
  q.form(k,p,eaves-.12,a=>slope(F.t(a)),false,holes);
  if(shape==='temple'){
   const z=(b+t)/2;
   for(let i=0;i<20;i++)q.pipe(i%7?'jade':'gold',v(l+.15+(L-.3)*i/20,z,.13),v(l+.15+(L-.3)*(i+1)/20,z,.13),.13,.13,6);
  }
 }
 function arch(q,w,s,y,wide,H,c='glassDark',rim='tan'){
  const r=wide/2,h=y+H-r;
  w.quad(c,s-r,s+r,y,h,.076);
  for(let i=0;i<12;i++){
   const u=Math.PI*i/12,v=Math.PI*(i+1)/12;
   const pt=(theta,r,d)=>w.at(s+r*Math.cos(theta),h+r*Math.sin(theta),d);
   q.tri(c,w.at(s,h,.079),pt(u,r,.079),pt(v,r,.079));
   q.quad(rim,pt(u,r,.103),pt(v,r,.103),pt(v,r+.11,.103),pt(u,r+.11,.103));
  }
  for(const a of [s-r-.095,s+r])w.quad(rim,a,a+.095,y,h,.107);
 }
 function band(q,p,k,y,d=.12,depth=.09){for(const w of wallTools(q,p))if(w.L>.1)w.quad(k,0,w.L,y-d,y,depth)}
 function sash(q,w,x,y,W,H,c='glassDark',wood='white',cross=true){
  w.quad(wood,x-W*.52,x+W*.52,y-.07,y+H+.07,.069);w.quad(c,x-W*.455,x+W*.455,y,y+H,.095);
  w.quad(wood,x-.025,x+.025,y,y+H,.107);
  if(cross)w.quad(wood,x-W*.45,x+W*.45,y+H*.49-.021,y+H*.49+.021,.111);
 }
 const floors={xin:1,li:1,jiang:2,jing:1,tian:1,yimin:1,gate:1,pod2:2};
 const walls={xin:'wood',li:'tan2',jiang:'off',jing:'off',tian:'white',yimin:'brickRed',gate:'brickRed',pod2:'stone'};
 const oldHeights={xin:[3.15,2.1],li:[3.24,1.9],jiang:[7.75,2.35],jing:[3.24,2.25],tian:[3.25,2.1],yimin:[5.20,3.15],gate:[4.20,1.4],pod2:[8.9,.7]};
 function old(q,s,Y,low){
  const {style:k,p,holes}=s,choice=walls[k], [H,rise]=oldHeights[k],cap=k==='pod2'?'gray':k==='yimin'||k==='gate'?'brickRed':'roof',y=Y+H;
  q.plinth(k==='yimin'?'dimstone':'stone',p,low,Y+.43,'stone',holes);
  q.form(choice,p,Y+.43,y,false,holes);
  band(q,p,k==='jiang'?'white':'wood',Y+.74,.11,.1);
  const narrowest=k==='gate';
  for(const w of wallTools(q,p)){
   if(w.L<.8)continue;
   if(k==='jing'||k==='tian'||k==='jiang')w.quad(k==='jiang'?'grit':'brick',0,w.L,Y+.38,Y+(k==='jiang'?1.45:1.02),.049);
   if(narrowest)continue;
   const n=Math.max(1,Math.round(w.L/(k==='yimin'?4.1:k==='jiang'?3.15:2.9)));
   for(let j=0;j<n;j++)for(let f=0;f<floors[k];f++){
    const a=(j+.5)*w.L/n, yy=Y+(k==='jiang'?1.55:1.12)+f*3.15, width=Math.min(w.L/n*.54,k==='jiang'?1.32:k==='yimin'?1.58:1.34);
    if(k==='jiang')arch(q,w,a,yy,width,1.8,'glassDark','tan');
    else sash(q,w,a,yy,width,k==='xin'?1.24:1.55,k==='tian'?'win':'glassDark',k==='li'?'tan2':'wood');
    if(k==='li'&&j%3===1){const p=(t,r)=>w.at(a+Math.cos(t)*r,yy+1.1+Math.sin(t)*r,.122);
     for(let i=0;i<15;i++)q.quad('wood',p(i*Z/15,.47),p((i+1)*Z/15,.47),p((i+1)*Z/15,.54),p(i*Z/15,.54));
    }
    if(k==='yimin'&&w.L>11){w.quad('rust',a-width*.61,a-width*.42,Y+.54,y-.12,.14);w.quad('gold',a-width*.60,a+width*.60,y-.66,y-.49,.15)}
   }
   if(k==='xin')for(let j=0;j<w.L;j+=.34)w.quad('woodLight',j,Math.min(j+.032,w.L),Y+.50,y-.19,.052);
   if(['jing','yimin','tian','gate'].includes(k))w.quad(k==='yimin'||k==='gate'?'jade':'brick',0,w.L,y-.43,y-.16,.10);
  }
  const F=frame(p),[l,b,r,t]=F.bb,W=r-l,D=t-b,c=(l+r)/2,m=(b+t)/2;
  if(k==='gate'){
   const orig=F.o;
   // Two illustrated raised eaves over the narrow public gateway; no invented walls around it.
   for(const x of [l+.32,l+W*.31,r-W*.31,r-.32]){
    const pt=F.f([x,m]);q.block('brick',...pt,.56,Math.max(.5,D*.76),Y+.02,y+.18,F.angle,'stone');
   }
   q.block('wood',...orig,W,D*.87,y-.27,y+.02,F.angle,'rust');
   roof(q,p,holes,y,rise,'brickRed','temple');return
  }
  if(k==='yimin'&&W>16&&D>9){
   // Buildings share real mapped site exterior. Separate two hall ridges and the side roof bands.
   const r0=F.f([l+W*.28,m]),r1=F.f([l+W*.74,m]);const rr=[rect(...r0,W*.47,D*.90,F.angle),rect(...r1,W*.44,D*.90,F.angle)];
   q.cap('slate',p,y-.05,holes);
   for(const a of rr)roof(q,a,[],y-.10,rise,'brickRed','temple');
   for(const side of [b+D*.11,t-D*.11]){
    const P=rect(...F.f([c,side]),W*.88,D*.18,F.angle);q.form('brick',P,y-.5,y+.06,'gray'); 
   }
   return
  }
  if(k==='pod2'){q.cap('gray',p,y,holes);band(q,p,'leaves',y+.42,.36);return}
  if(k==='tian'&&W>17&&D>13&&!holes.length){
   // The courtyard is open where the public footprint has an indentation. Recessed roof ridges are over its solid parts only.
   roof(q,p,holes,y,rise,cap,'hip');return
  }
  roof(q,p,holes,y,rise,cap,k==='xin'?'gable':'hip');
 }
 function fire(q,s,Y,low){
  const p=s.p,F=frame(p),[l,b,r,t]=F.bb,L=r-l,D=t-b,u=Y+8.85;
  q.plinth('stone',p,low,Y+.48,'stone');q.form('tan2',p,Y+.47,u,'greyRoof');
  const NW=[F.f([l+D*.23,b+D*.29]),F.f([r-D*.23,t-D*.29])].sort((a,b)=>a[0]-b[0]+(a[1]-b[1])*.4)[0];
  const tside=Math.min(D*.54,5.55),[cx,cz]=NW;
  let tc=NW;if(!inside(NW,p))tc=F.o;
  const base=rect(...tc,tside,tside,F.angle);
  for(const w of wallTools(q,p)){
   const n=Math.max(1,Math.round(w.L/3.5));
   for(let i=0;i<n;i++){
    const x=(i+.5)*w.L/n,W=Math.min(1.74,w.L/n*.55);
    sash(q,w,x,Y+1.27,W,1.82);sash(q,w,x,Y+5.28,W,1.75);
   }
   for(let h=Y+1.0;h<u;h+=.31)w.quad('tan',.03,w.L-.03,h,h+.022,.061);
  }
  band(q,p,'off',u+.24,.26);q.form('tan2',base,Y+.4,Y+18.1,'tan');
  for(const w of wallTools(q,base)){
   for(let j=0;j<3;j++)sash(q,w,w.L*.5,Y+8.35+j*2.92,Math.min(.96,w.L*.55),1.45,'glassDark','tan2');
  }
  const R=tside*.59,bell=Array.from({length:8},(_,j)=>[tc[0]+R*Math.cos(j*Z/8+F.angle+Z/16),tc[1]+R*Math.sin(j*Z/8+F.angle+Z/16)]);
  q.form('off',bell,Y+17.92,Y+20.89,'gray');
  for(const w of wallTools(q,bell))sash(q,w,w.L*.5,Y+18.42,w.L*.65,1.85,'win','tan');
  band(q,bell,'tan',Y+20.97,.28,.15);
  q.form('slate',bell.map(p=>between(tc,p,1.07)),Y+20.97,a=>Y+21.32,'slate');
  for(let j=0;j<8;j++){
   const a=between(tc,bell[j],1.06),b=between(tc,bell[(j+1)%8],1.06);
   q.tri('roof',[a[0],Y+21.29,a[1]],[b[0],Y+21.29,b[1]],[tc[0],Y+23.0,tc[1]]);
  }
 }
 const towerCfg={ruoyu:[22,72.3,'olive'],ruohe:[23,77.2,'jade'],ruoshi:[24,81.0,'jade'],cloud:[30,136.0,'blue']};
 function tower(q,s,Y,low){
  const {style:k,p,holes}=s,[levels,H,c]=towerCfg[k],cloud=k==='cloud';
  q.plinth('stone',p,low,Y+(cloud?1.0:.39),'stone',holes);
  const C=center(p),P=p.map(x=>between(C,x,cloud?.965:.923));
  const base=cloud?9.1:3.5,main=H-(cloud?5.8:3.2),ht=(main-base)/(levels-1);
  q.form(cloud?'off':'gray',P,Y+.39,Y+main,cloud?'gray':'stone',holes);
  for(const [i,w]of wallTools(q,P).entries()){
   if(w.L<1)continue;
   if(cloud){
    const n=Math.ceil(w.L/2.55);const north=w.at(w.L*.5,0,.25)[2]<w.at(w.L*.5,0)[2]-.10;
    for(let j=0;j<n;j++){
     const a=(j+.16)*w.L/n,b=(j+.83)*w.L/n;
     w.quad('glassDark',a,b,Y+.95,Y+base-.65,.10);
     for(let f=0;f<levels-1;f++){
      const y=Y+base+f*ht;const corner=north&&(j<3||j>=n-3);
      w.quad(corner?'blue':'glass',corner?j*w.L/n:a,corner?(j+.98)*w.L/n:b,y+.21,y+ht-.30,.095);
      if(corner)w.quad('white',b-.031,b+.035,y+.24,y+ht-.28,.12);
     }
    }
    for(let f=0;f<levels-1;f++){const y=Y+base+f*ht;w.quad('tan2',0,w.L,y-.03,y+.20,.12)}
    continue
   }
   const n=Math.max(1,Math.round(w.L/4.0));const fullP=wallTools(q,p)[i];
   for(let f=0;f<levels-1;f++){
    const y=Y+base+f*ht;
    for(let j=0;j<n;j++){
     const x=(j+.15)*w.L/n,r=(j+.82)*w.L/n;w.quad('glassGreen',x,r,y+.46,y+ht-.40,.102);
     if((j+f+i)%3!==0)w.quad('rail',x,r,y+.48,y+.84,.254);
    }
    const phase=k==='ruohe'?.57:k==='ruoshi'?.68:.52;
    const fringe=(.09+phase*((f+i)%3)/4.8)*fullP.L, r=fullP.L-fringe*.39;
    fullP.quad(f%5===2?'woodLight':'stone',fringe,r,y+.14,y+.38,.09);
    fullP.quad('jade',fringe,r,y+.40,y+.68,.11);
    if((k==='ruoshi'?f%2!==0:f%3!==0)&&fullP.L>4){
     for(let j=0;j<Math.min(6,n);j++){
      if((j+f+i)%3===0)continue;
      const v=fullP.at(fringe+(r-fringe)*(j+.5)/Math.min(6,n),y+.90,.09),s=.32+.16*Math.abs(Math.sin(f+j));
      q.pipe(j%2?'leaves':'leaves2',v,[v[0],v[1]+s*1.7,v[2]],s,s*.41,6);
     }
    }
   }
  }
  const head=p.map(v=>between(C,v,cloud?.82:k==='ruohe'?.66:.72));
  q.form(cloud?'off':'gray',head,Y+main,Y+H,cloud?'greyRoof':'stone');
  for(const w of wallTools(q,head))if(w.L>2.2){
   const n=Math.ceil(w.L/2);for(let j=0;j<n;j++){
    const a=(j+.15)*w.L/n,b=(j+.75)*w.L/n;w.quad(cloud?'blue':'glassDark',a,b,Y+main+.35,Y+H-.54,.083);
   }
  }
  if(cloud){band(q,head,'off',Y+H,.32,.13);return}
  band(q,P,'jade',Y+main+.36,.27,.13);
  for(const w of wallTools(q,p))if(w.L>3){
   const t=w.at(w.L*.73,Y+main+.58,-.65);
   q.pipe('leaves2',t,[t[0],t[1]+1.35,t[2]],.68,.25,7)
  }
 }
 function school(q,s,Y,low){
  const {style:k,p,holes}=s,F=frame(p),[l,b,r,t]=F.bb,L=r-l,W=t-b,kind=k==='nursery',N=kind?1:k==='school2'?2:3;
  const H=N*3.21,roofHeight=([x,z])=>{
   const[a,b1]=F.t([x,z]),f=(b1-b)/W;return Y+H+.48+.74*Math.sin((a-l)/L*Math.PI)+.43*Math.cos((f-.5)*Math.PI);
  };
  q.plinth('stone',p,low,Y+.42,'stone',holes);q.form(kind?'woodLight':k==='school3'?'off':'mint',p,Y+.40,roofHeight,'greyRoof',holes);
  for(const w of wallTools(q,p)){
   if(w.L<.8)continue;
   const n=Math.max(1,Math.round(w.L/2.75));
   for(let f=0;f<N;f++)for(let j=0;j<n;j++){
    const y=Y+.77+f*3.02,a=(j+.49)*w.L/n;const W=Math.min(w.L/n*.72,1.84);
    sash(q,w,a,y,W,Math.min(1.58,w.L*.65),'glassGreen',kind?'wood':'tan2',f===0);
    if(j%2)w.quad(kind?'brick':'woodLight',a-W*.61,a-W*.51,y-.18,y+1.7,.11);
   }
   if(kind)for(let x=0;x<w.L;x+=.27)w.quad('wood',x,Math.min(w.L,x+.035),Y+.43,Y+H,.052);
  }
  if(kind){roof(q,p,holes,Y+H+.25,.92,'slate','gable',false);return}
  band(q,p,'white',Y+H-.3,.17,.115);
 }
 function bridge(q,v,heights){
  const [a,b]=v.deck,L=dist(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,hw=2.85,ends=heights,newTop=(t)=>heights[0]+(heights[1]-heights[0])*t+.14+.20*Math.sin(Math.PI*t);
  const p=(t,w,y)=>[a[0]+(b[0]-a[0])*t-w*dz,y,a[1]+(b[1]-a[1])*t+w*dx];
  // The south (original) carriageway's masonry is separate from the north parallel bridge.
  // No duplicate paved surface or lanes; thin fascia and five elliptical openings under the existing crossing.
  const bays=5,depth=Math.max(4.25,Math.min(6.45,Math.min(...ends)-Math.min(...heights.slice(2))+1.2));
  const segs=72,top=i=>newTop(i/segs);
  const bottom=(t)=>{const x=t*bays-Math.floor(t*bays),u=(x-.5)/.395,arch=Math.abs(u)<=1?Math.sqrt(Math.max(0,1-u*u)):0;return newTop(t)-depth+arch*(depth-1.05)};
  for(let i=0;i<segs;i++){
   const t=i/segs,j=(i+1)/segs;
   const yy=top(i),yyy=top(i+1),l=bottom(t),r=bottom(j);
   for(const m of [-1,1]){
    const d=hw*m;
    q.quad(i%7===2?'grit':'stone',p(t,d,l),p(j,d,r),p(j,d,yyy-.13),p(t,d,yy-.13));
    q.quad('dimstone',p(t,d*.998,yy-.45),p(j,d*.998,yyy-.45),p(j,d*.998,yyy-.32),p(t,d*.998,yy-.32));
    q.quad('gray',p(t,d,yy+.91),p(j,d,yyy+.91),p(j,d,yyy+1.06),p(t,d,yy+1.06));
    if(i%4===0)q.pipe('stone',p(t,d,yy-.21),p(t,d,yy+1.05),.118,.107,6);
    if(i%3===1&&yy-1.17>l+.1){
     const u=yy-1.1-(i%4)*.38,uu=yyy-1.1-(i%4)*.38;
     if(u>l+.07&&uu>r+.07)q.quad('dimstone',p(t,d*1.001,u),p(j,d*1.001,uu),p(j,d*1.001,uu+.035),p(t,d*1.001,u+.035));
    }
   }
   q.quad('dimstone',p(t,-hw,l),p(j,-hw,r),p(j,hw,r),p(t,hw,l));
  }
 }
 const prefix='hsculture-';
 const panel=document.createElement('details');panel.className='county-audit';panel.id='hsculture-panel';
 panel.innerHTML=`<summary>新竹縣市｜古蹟與特色建築</summary><select id="hsculture-pick" aria-label="新竹特色建築定位" style="width:100%;min-height:40px"></select>
 <div style="display:flex;gap:.4rem;flex-wrap:wrap"><button type="button" id="hsculture-go" style="min-height:38px">前往</button><button type="button" id="hsculture-google" style="min-height:38px">Google 3D 對照</button></div>
 <label><input type="checkbox" id="hsculture-enable" checked>顯示建築與古橋精模</label><div id="hsculture-status" role="status"></div>
 <small id="hsculture-info"></small><br><small><a id="hsculture-src" target="_blank" rel="noopener">公開外觀依據</a>・<a href="./data/hs-culture/README.md" target="_blank" rel="noopener">圖資及限制</a>・<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a></small>`;
 document.getElementById('county-layer-status')?.after(panel);
 const $=s=>panel.querySelector('#'+prefix+s),P=$('pick');
 const alias={'firemuseum':'fire','xinzhihping':'xin','liresidence':'li','若餘山':'ruoyu','若合山':'ruohe','若蒔山':'ruoshi','cloudtower':'cloud','beipu':'jiang','temple':'yimin','bridge':'dongan','東安古橋':'dongan','jinguang':'jinguangfu'};
 const current=()=>globalThis.A21CountyLayers;
 const scoped=v=>current()?.ids?.includes(v.county)&&current()?.allowed?.(...v.geo);
 const keys=()=>Object.keys(nodes).filter(k=>scoped(nodes[k]));
 const labels={hc:'新竹市',hs:'新竹縣'};
 const activeGroups=new Map();let selected='',active='',last=0,seq=0,profile='',epoch=0,status='',focusWait=null;
 function refresh(){
  const list=keys(),code=list.join();panel.hidden=!list.length;
  if(code===profile)return;profile=code;P.replaceChildren();
  for(const id of ['hc','hs']){
   const group=document.createElement('optgroup');group.label=labels[id];
   for(const k of list.filter(k=>nodes[k].county===id))group.append(new Option(nodes[k].name,k));
   if(group.children.length)P.append(group);
  }
  selected=list.includes(selected)?selected:list[0]||'';info(selected);
 }
 function info(k){
  if(!nodes[k])return;
  selected=k;P.value=k;$('info').textContent=nodes[k].note;$('src').href=nodes[k].src;
 }
 function gradeAt(x,z){
  const h=grade(x,z);
  return Number.isFinite(h?.y)&&!h?.key?.endsWith(':flat')?h.y:NaN;
 }
 function G(v,p){return gradeAt(v.X+p[0],v.Z+p[1])}
 function focus(id,snap=false){
  refresh();const k=Object.hasOwn(nodes,id)?id:(alias[id]||selected),v=nodes[k];
  if(!v||!scoped(v))return false;
  info(k);panel.open=true;
  const [lon,lat]=v.geo,H=v.view*(innerWidth<580?1.21:1),known=gradeAt(v.X,v.Z),Y=(Number.isFinite(known)?known:v.alt)+v.target;
  if(snap&&api.Vector3){
   m.cameraRig.cancelTransition();m.controls.target.set(v.X,Y,v.Z);
   m.camera.position.set(v.X+H*v.approach[0],Y+H,v.Z+H*v.approach[1]);m.controls.update();
  }else go({lon,lat,height:H,terrainHint:v.alt,targetAbove:v.target,approach:v.approach});
  focusWait=Number.isFinite(known)?null:{k,until:performance.now()+17000};return true;
 }
 $('go').onclick=()=>focus(P.value);P.onchange=()=>focus(P.value);
 $('enable').onchange=()=>update(true);
 $('google').onclick=()=>document.getElementById('native-google3d')?.click();
 refresh();
 function discard(k){
  const item=activeGroups.get(k);if(!item)return;
  item.group.traverse(o=>o.geometry?.dispose());item.group.removeFromParent();activeGroups.delete(k);epoch++;
 }
 function ptsAt(v){
  if(v.deck){
   const [a,b]=v.deck;
   return [a,b,...Array.from({length:7},(_,i)=>between(a,b,(i+1)/8))].map(p=>G(v,p));
  }
  return v.parts.flatMap(s=>[center(s.p),...s.p.flatMap((a,i)=>{const b=s.p[(i+1)%s.p.length],n=Math.ceil(dist(a,b)/8);return Array.from({length:n},(_,j)=>between(a,b,j/n))})]).map(p=>G(v,p));
 }
 function prepare(k,v,heights,sig){
  const group=new Group();group.name=v.name;group.position.set(v.X,0,v.Z);body.add(group);
  const q=batches(group,v.name),bases=[];
  if(v.deck){bridge(q,v,heights);bases.push(heights[0],heights[1]);}
  else for(const s of v.parts){
   const h=s.p.map(p=>G(v,p));if(h.some(x=>!Number.isFinite(x)))continue;
   const Y=Math.max(...h)+.077,lowest=Math.min(...h);
   const low=pt=>{const a=G(v,pt);return (Number.isFinite(a)?a:lowest)-.33};
   bases.push(Y);
   if(s.style==='fire')fire(q,s,Y,low);
   else if(towerCfg[s.style])tower(q,s,Y,low);
   else if(s.style==='nursery'||s.style.startsWith('school'))school(q,s,Y,low);
   else old(q,s,Y,low);
  }
  const tris=q.finish();if(!tris){group.removeFromParent();return}
  activeGroups.set(k,{group,tris,bases,sig});epoch++;
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<last)return;last=now+177;
  refresh();const t=m.controls.target,R=m.camera.position.distanceTo(t);
  const ordered=keys().map(k=>[k,Math.hypot(t.x-nodes[k].X,t.z-nodes[k].Z)]).filter(([,d])=>d<495).sort((a,b)=>a[1]-b[1]);
  root.visible=!!ordered.length&&R<1700&&m.running&&$('enable').checked;
  const picks=root.visible?ordered.slice(0,innerWidth<580?4:6).map(x=>x[0]).filter(k=>nodes[k].deck||state.buildings!==false):[];
  for(const k of [...activeGroups.keys()])if(!picks.includes(k))discard(k);
  for(const k of picks){
   const v=nodes[k],h=ptsAt(v);
   if(!h.length||!h.every(Number.isFinite)){discard(k);continue}
   const sig=h.map(y=>Math.round(y*12)).join('/');
   if(activeGroups.get(k)?.sig!==sig){discard(k);prepare(k,v,h,sig)}
  }
  active=ordered.find(([k])=>activeGroups.has(k))?.[0]||'';
  if(focusWait){
   const v=nodes[focusWait.k],h=G(v,[0,0]),d=Math.hypot(v.X-t.x,v.Z-t.z);
   if(now>focusWait.until||!scoped(v)||(d<20&&Number.isFinite(h))){
    if(d<20&&Number.isFinite(h)&&Math.abs(t.y-h-v.target)>13){
     const dY=h+v.target-t.y;m.camera.position.y+=dY;t.y+=dY;m.controls.update();
    }
    focusWait=null;
   }
  }
  const msg=activeGroups.size?('已載入 '+activeGroups.size+' 處近景｜保留原道路及停車。'):picks.length?'等候可用地形，不把建物放在海平面。':'拉近並開啟對應縣市以載入精模。';
  if(msg!==status){$('status').textContent=msg;status=msg}
 }
 function maskRow(row){
  if(!root.visible||!row?.pts?.length||state.buildings===false)return false;
  const id=String(row.osmId??row.id??'').replace(/^(osm-[wr]?|[wr](?=\d))/,'');
  for(const [k]of activeGroups){
   const v=nodes[k];if(!scoped(v))continue;
   for(const s of v.parts){
    if(id===s.id)return true;
    const pts=row.pts.map(([x,z])=>[x-v.X,z-v.Z]),b=boxxy(pts),[l,t,r,u]=s.bb,A=area(pts);
    if(b[0]<l-2.3||b[1]<t-2.3||b[2]>r+2.3||b[3]>u+2.3||A<3.2||A>s.a*1.16)continue;
    const p=center(pts);if(!inside(p,s.p)||s.holes.some(h=>inside(p,h)))continue;
    const covered=pts.filter((p,i)=>inside(between(p,pts[(i+1)%pts.length],.5),s.p)).length;
    if(covered>=Math.ceil(pts.length*.55))return true;
   }
  }
  return false;
 }
 return {focus,update,maskRow,revision:()=>epoch,root,stats:()=>({selected,active,drawn:[...activeGroups.entries()].map(([k,x])=>({k,parts:nodes[k].parts.map(p=>p.id),triangles:x.tris,bases:x.bases,county:nodes[k].county})),available:keys(),visible:root.visible})};
}
globalThis.A21HsCultureLandmarks={install};
})();
