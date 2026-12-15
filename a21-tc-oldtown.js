/* 台中舊城｜場址公圖＋手工參數外觀。No Google geometry or imagery.
 * The editable facade profiles portray the public exterior only. © OSM contributors. */
(()=>{
'use strict';
const shapes={"first":[865190329,[120.68202931401345,24.13864995],[[[120.6818801,24.1385535],[120.6820142,24.1384409],[120.6820531,24.1384709],[120.6820276,24.1384966],[120.6821115,24.1385603],[120.6821061,24.1385884],[120.6820974,24.1386221],[120.682092,24.1386667],[120.6821094,24.138701],[120.6820203,24.1387799],[120.6820317,24.1388099],[120.6819901,24.1388491],[120.6818815,24.1387634],[120.6818875,24.1387353],[120.6819438,24.1386814],[120.6819693,24.1386631],[120.6819599,24.1386368],[120.6819666,24.1386147],[120.6819921,24.1385896],[120.6819733,24.1385762],[120.6819385,24.1386031]]]],"cota":[368940463,[120.67962878210527,24.1393849],[[[120.6794624,24.139408],[120.6796875,24.1392085],[120.6797715,24.1392874],[120.6797763,24.1393696],[120.6797619,24.1394002],[120.6796035,24.1395406]]]],"chb":[325712415,[120.68201749773822,24.139648299999998],[[[120.6817431,24.1395373],[120.6819339,24.1393736],[120.6821918,24.1396238],[120.6821514,24.1396585],[120.6822553,24.1397594],[120.6822817,24.1397368],[120.6823398,24.1397933],[120.6821913,24.1399205],[120.6821571,24.139925],[120.6818612,24.1396381],[120.6819856,24.1395313],[120.6819147,24.1394625],[120.6817828,24.1395758]]]],"state":[1240137344,[120.67842930722806,24.13855935],[[[120.6780562,24.1388323],[120.678279,24.1386337],[120.6782885,24.138629],[120.6782792,24.1386195],[120.6782821,24.1385147],[120.6782819,24.1384822],[120.6782916,24.1384746],[120.6782806,24.1384659],[120.6782747,24.1384604],[120.6781471,24.138341],[120.6780698,24.1382663],[120.6782118,24.1381491],[120.6782238,24.1381388],[120.678272,24.1381897],[120.6782632,24.1381994],[120.6783097,24.1382452],[120.6783968,24.1383308],[120.6784028,24.1383367],[120.6784795,24.1384113],[120.678491,24.1384021],[120.6785368,24.1384429],[120.6785261,24.1384535],[120.6785252,24.1385233],[120.6785789,24.1385236],[120.6785766,24.1385951],[120.6785196,24.1385967],[120.678518,24.1386521],[120.6785299,24.1386649],[120.6784798,24.1387119],[120.6784723,24.138704],[120.6782411,24.138903],[120.6782518,24.138913],[120.6781922,24.1389706],[120.6780718,24.1388481]]]],"hall":[569913342,[120.6790301932673,24.138291549999998],[[[120.678891,24.1382148],[120.6789627,24.1381565],[120.6791081,24.1383055],[120.6791378,24.1382776],[120.6791913,24.1383265],[120.6791535,24.1383807],[120.6791293,24.1384223],[120.6790534,24.1384231],[120.6790529,24.1383807]]]],"market":[271452260,[120.678741273307,24.142364649999998],[[[120.6781051,24.1423205],[120.6787074,24.1418118],[120.6787746,24.1418232],[120.6787884,24.1418255],[120.6790826,24.1421088],[120.6793338,24.1423506],[120.6793308,24.1423787],[120.6793248,24.1424353],[120.6789875,24.1427185],[120.6787254,24.1429385],[120.6784222,24.1426306]]]],"hex":[330770261,[120.67878272158411,24.14237],[[[120.6787314,24.1423817],[120.6787439,24.1423328],[120.6787977,24.1423219],[120.6788337,24.1423583],[120.6788232,24.1424047],[120.6787719,24.1424155]]]],"annex":[1240344546,[120.67780580808142,24.1382215],[[[120.6775054,24.1383954],[120.6776141,24.138306],[120.6775898,24.1382843],[120.6776674,24.1382134],[120.6776879,24.1382312],[120.6778943,24.1380475],[120.6780118,24.1379529],[120.6782118,24.1381491],[120.6780698,24.1382663],[120.678057,24.138255],[120.6780119,24.1382169],[120.6779977,24.1382261],[120.6779523,24.1381865],[120.6776079,24.1384918]]]],"annexWood":[1240344547,[120.67791294769792,24.1379625],[[[120.6778179,24.1379754],[120.6779365,24.1378723],[120.678009,24.1379496],[120.6778906,24.138046]]]],"meeting":[1240347186,[120.6777513507778,24.13877015],[[[120.6775021,24.1387314],[120.6776569,24.13859],[120.677712,24.1386391],[120.6777408,24.138613],[120.6777567,24.1386233],[120.6777776,24.1386069],[120.6778147,24.1386484],[120.6778264,24.1386458],[120.6780432,24.138846],[120.6780562,24.1388323],[120.6780718,24.1388481],[120.6780155,24.1388935],[120.6779684,24.1388404],[120.6778749,24.1389176],[120.6779172,24.1389677],[120.6778695,24.1390073],[120.6778204,24.1389536],[120.6778359,24.1389387],[120.6776992,24.1388089],[120.6776371,24.1388637]]]]};
const bridgeLine=[[120.6830465,24.1379426],[120.6831895,24.1378365]];
const marketRoof=[[[[120.6781199565565,24.142321041684767],[120.67842098207585,24.142615422049147],[120.67872554885257,24.142397656803784],[120.67872114810217,24.14239398407876],[120.67871994693037,24.142392872609193],[120.6787188655764,24.14239164425588],[120.67871791535298,24.142390311869406],[120.67871710620099,24.14238888938871],[120.67871644658551,24.142387391695255],[120.67871594340717,24.14238583445737],[120.67871560193004,24.14238423396631],[120.67871542572654,24.14238260696582],[120.67871541664003,24.142380970476985],[120.67871557476558,24.142379341620153],[120.67871589844894,24.142377737435826],[120.67872830302264,24.14232921074351],[120.67844222546944,24.14204885474137]]],[[[120.67872604496483,24.142924902794615],[120.6789810703297,24.14271084106142],[120.6790546676697,24.142649048097624],[120.67882222643502,24.142421255687648],[120.67877519616769,24.142431156796558],[120.67877361139244,24.1424314082097],[120.67877200940487,24.14243149962595],[120.67877040631696,24.142431430125892],[120.67876881825175,24.14243120040852],[120.67876726118126,24.142430812784223],[120.6787657507657,24.14243027115153],[120.67876430219609,24.142429580957913],[120.67876293004143,24.142428749145],[120.67876164810217,24.142427784078755],[120.67874141545533,24.142410898561145],[120.67843536946683,24.142629721442926]]],[[[120.67931528089792,24.14243023497508],[120.67932085571833,24.142377645835865],[120.6793233366017,24.142354408201975],[120.67910899013692,24.142148082663812],[120.67883912756707,24.14234103440125],[120.67884507604155,24.142347048969892],[120.6788461448697,24.142348243896468],[120.67884708875118,24.14234953978644],[120.67884789820945,24.142350923629067],[120.67884856511753,24.142352381530547],[120.67884908277965,24.142353898853532],[120.67884944599847,24.14235546036408],[120.67884965112728,24.142357050384607],[120.67884969610657,24.142358652951287],[120.67884958048475,24.142360251974335],[120.67884930542269,24.142361831399533],[120.67883880542269,24.142408231399532],[120.67883852911902,24.14240922946094],[120.67907005716397,24.142636126945003]]],[[[120.67907566501628,24.14211600458193],[120.67878369729195,24.141834854152876],[120.67877295601012,24.141833063939238],[120.67877292746738,24.14183305913965],[120.67871030522956,24.141822435724304],[120.67845757290051,24.142035892366817],[120.6787438847766,24.14231647800537],[120.67879452291454,24.142306218605675],[120.67879608969888,24.142305981239673],[120.67879767227899,24.142305900024013],[120.67879925513103,24.142305975755352],[120.67880082272846,24.142306207690833],[120.67880235969442,24.142306593555343],[120.67880385095249,24.142307129563868],[120.67880528187463,24.14230781045859],[120.67880663842463,24.14230862956047],[120.6788079072958,24.14230957883478],[120.67880907604156,24.14231064896989],[120.67882488376888,24.14232663233863],[120.67909433427316,24.142133975228074]]]];
const atlas={
 all:['台中舊城｜七處總覽',[120.680666,24.140073],370,5,[.28,1.02],'六座建築／建築群及一座橋；周邊道路、停車設施各沿用臺中市中／西區。'],
 first:['舊第一銀行台中分行',[120.6820009,24.1386454],54,6,[.78,-.95],'中區中山路 69 號（繼光街口）。1959 年建物外觀參考，並非現行一銀分行。'],
 bridge:['中山綠橋（新盛橋）',[120.683118,24.1378895],49,1,[-.39,1.24],'1908 年橋例，開放拱下、淺灰橋身與深色花格護欄。橋台與河床高程為示意。'],
 cota:['三信商業銀行總行',[120.6796288,24.1393849],53,5,[1,1.05],'中區市府路 59 號、民族路口。梯形基地、弧角、方柱與飾帶，不是公園路營業部。'],
 chb:['株式會社彰化銀行本店',[120.6820587,24.1396658],62,6,[.89,-1.02],'中區自由路二段 38 號。兩端厚牆夾八根兩層高的圓柱，石灰色外觀。'],
 state:['臺中州廳',[120.67843,24.13856],130,7,[1.04,-.83],'西區民權路 99 號。街角主塔、雙翼、紅磚與灰白飾帶；後院保留。'],
 hall:['臺中市役所',[120.6790302,24.1382915],51,5,[.8,-1.08],'西區民權路 97 號。仿巴洛克式，白色灰泥、古典門廊、雕飾山牆和深色圓頂。'],
 market:['臺中第二市場',[120.678783,24.142369],108,6,[.96,-1.02],'中區三民路二段 87 號。1917 年市場；1936 年六角樓、三翼與廊道示意。'],
 parking:['第二市場（興中）停車場',[120.678476,24.144158],104,4,[.77,1.10],'公開停車外框（OSM #1185418193）。不提供即時車位；原臺中市層按需顯示。'],
};
const MATH=Math,PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const mathLen=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const bounds=r=>[Math.min(...r.map(v=>v[0])),Math.min(...r.map(v=>v[1])),Math.max(...r.map(v=>v[0])),Math.max(...r.map(v=>v[1]))];
const overlap=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const area=r=>Math.abs(r.reduce((q,p,i)=>{const a=r[(i+1)%r.length];return q+p[0]*a[1]-p[1]*a[0]},0)/2);
function inside(v,r){
 let f=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[x,z]=r[j];if((b>v[1])!==(z>v[1])&&v[0]<a+(x-a)*(v[1]-b)/(z-b))f=!f;
 }return f;
}
const dist=(p,a,b)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],d=dx*dx+dz*dz;
 if(d<.0001)return mathLen(p,a);
 const t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/d,0,1);
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz);
};
const outerD=(p,r)=>Math.min(...r.map((a,i)=>dist(p,a,r[(i+1)%r.length])));
const annexNames={hex:'六角樓',annex:'南側附屬廳舍',annexWood:'南側木造附棟',meeting:'後側會議棟'};
const C={
 plaster:[0xe5dfd0,.02,.9],cream:[0xe1d9c8,.02,.86],trim:[0xf4eee0,.03,.76],
 stone:[0xbdb5a4,.03,.89],deep:[0x98988d,.03,.91],brick:[0x9d4b3d,.04,.9],brickLight:[0xa35849,.04,.9],
 roofSlate:[0x444e52,.2,.64],tile:[0x65493f,.07,.80],joints:[0xa8a59d,.03,.91],
 glass:[0x506e69,.31,.34],dark:[0x384849,.22,.50],wood:[0x765649,.07,.82],iron:[0x345b4e,.3,.49],
 asphalt:[0x646968,0,.95],market:[0xb2b1a3,.15,.69],awning:[0x819e91,.12,.67],cool:[0xc9ceca,.07,.85],
 sands:[0xd5cab0,.02,.91],ivory:[0xf0eadc,.02,.82],grass:[0x899763,0,.95],brickGray:[0x797f79,.02,.95],
};
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids.includes('tc'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Raycaster,Vector2}=api;
 const root=new Group();root.name='台中舊城｜原 A21 文資近景';m.scene.add(root);
 const world=g=>api.geoToWorld(...g),ground=(x,z)=>{const g=grade(x,z);return g&&Number.isFinite(g.y)&&!g.key.endsWith(':flat')?g.y:NaN};
 const parts=Object.entries(shapes).map(([k,[id,ll,geo]])=>{
  const [x,z]=world(ll),rings=geo.map(r=>r.map(world)),p=rings.map(r=>r.map(([a,b])=>[a-x,b-z]));
  return{k,id,ll,x,z,ring:rings[0],holes:rings.slice(1),p:p[0],h:p.slice(1),bb:bounds(rings[0]),A:area(p[0]),group:null,stamp:''};
 });
 const by=Object.fromEntries(parts.map(p=>[p.k,p]));
 const groupID=k=>k==='hex'?'market':['annex','annexWood','meeting'].includes(k)?'state':k;
 const mats=Object.fromEntries(Object.entries(C).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2})]));
 const cy=(p,y)=>[p[0],y,p[1]],circle=(x,z,r,n=24,a=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(a+i*PI*2/n),z+r*Math.sin(a+i*PI*2/n)]);
 const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 function builder(g){
  const data={};
  const tri=(k,...ps)=>(data[k]??=[]).push(...ps.flat());
  const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const cyh=(p,y)=>cy(p,typeof y==='function'?y(...p):y);
  const top=(k,r,h,holes=[])=>{const v=r.concat(holes.flat());for(const ids of api.triangulate(r,holes))tri(k,...ids.map(i=>cyh(v[i],h)))};
  const skin=(k,r,a,b)=>r.forEach((p,i)=>{const q=r[(i+1)%r.length];quad(k,cyh(p,a),cyh(q,a),cyh(q,b),cyh(p,b))});
  const loft=(k,r,s,h,y)=>{
   for(let i=0;i<r.length;i++){const j=(i+1)%r.length;quad(k,cyh(r[i],h),cyh(r[j],h),cyh(s[j],y),cyh(s[i],y))}
  };
  const prism=(k,r,a,b,cap=k,h=[])=>{skin(k,r,a,b);for(const hole of h)skin(k,hole,a,b);top(cap,r,b,h)};
  function tube(k,a,b,r,division=5){
   const d=b.map((p,i)=>p-a[i]),L=Math.hypot(...d);if(L<.001)return;
   const u=d.map(p=>p/L),q=MATH.abs(u[1])>.85?[1,0,0]:[0,1,0];
   const c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
   const x=c(u,q),l=Math.hypot(...x);for(let i=0;i<3;i++)x[i]/=l;
   const z=c(u,x),v=Array.from({length:division},(_,i)=>x.map((p,j)=>r*(p*Math.cos(i*2*PI/division)+z[j]*Math.sin(i*2*PI/division))));
   const p=(A,i)=>A.map((x,j)=>x+v[i][j]);
   for(let i=0;i<division;i++){const j=(i+1)%division;quad(k,p(a,i),p(a,j),p(b,j),p(b,i))}
  }
  function flush(){
   for(const [k,p]of Object.entries(data)){
    if(!p.length)continue;
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[k]);mesh.name=g.name+'｜'+k;mesh.receiveShadow=true;g.add(mesh);
   }
  }
  return{tri,quad,top,skin,loft,prism,tube,flush};
 }
 function elev(b,k,outer,holes,y,h,steep=1.7){
  // Roof planes rise inward from the public outline rather than filling an open court.
  const ring=[outer,...holes];
  const verts=outer.concat(holes.flat());
  const at=p=>cy(p,y+Math.min(h,Math.min(...ring.map(r=>outerD(p,r)))*steep));
  for(const ids of api.triangulate(outer,holes)){
   const [a,c,d]=ids.map(i=>verts[i]),N=clamp(Math.ceil(Math.max(mathLen(a,c),mathLen(c,d),mathLen(d,a))/3.2),2,20);
   const p=(i,j)=>at([a[0]+(c[0]-a[0])*i/N+(d[0]-a[0])*j/N,a[1]+(c[1]-a[1])*i/N+(d[1]-a[1])*j/N]);
   for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){
    b.tri(k,p(i,j),p(i+1,j),p(i,j+1));if(i+j<N-1)b.tri(k,p(i+1,j),p(i+1,j+1),p(i,j+1));
   }
  }
 }
 function rowEdges(r){
  return r.map((a,i)=>{
   const b=r[(i+1)%r.length],L=mathLen(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;
   let n=[dz,-dx];const p=lerp(a,b,.5);
   if(inside([p[0]+n[0]*.15,p[1]+n[1]*.15],r))n=n.map(s=>-s);
   return{a,b,L,i,p,n,at:(t,d=0)=>[mix(a[0],b[0],t)+n[0]*d,mix(a[1],b[1],t)+n[1]*d]};
  }).filter(q=>Number.isFinite(q.L)&&q.L>.15);
 }
 function sheet(b,k,o,t,w,y,h,d=.05){
  const a=o.at(t-w/o.L/2,d),c=o.at(t+w/o.L/2,d);
  b.quad(k,cy(a,y),cy(c,y),cy(c,y+h),cy(a,y+h));
 }
 function arch(b,o,t,w,lo,h,trim='trim',depth=.09,glass='glass'){
  if(w<=.1||h<=.2)return;
  const k=t-w/o.L/2,q=t+w/o.L/2,r=w/2;
  const up=lo+Math.max(.3,h-r),base=(s,z,d)=>cy(o.at(s,d),z);
  b.quad(trim,base(k-.10/o.L,lo,depth),base(q+.10/o.L,lo,depth),base(q+.10/o.L,up,depth),base(k-.10/o.L,up,depth));
  b.quad(glass,base(k+.10/o.L,lo+.075,depth+.018),base(q-.10/o.L,lo+.075,depth+.018),base(q-.10/o.L,up,depth+.018),base(k+.10/o.L,up,depth+.018));
  const sel=(u,R,d)=>base(t+Math.cos(u)*R/o.L,up+Math.sin(u)*R,d);
  for(let i=0;i<12;i++){
   const a=i*PI/12,c=(i+1)*PI/12;
   b.quad(trim,sel(a,r+.14,depth),sel(c,r+.14,depth),sel(c,r-.09,depth+.015),sel(a,r-.09,depth+.015));
   b.tri(glass,base(t,up,depth+.019),sel(a,r-.091,depth+.019),sel(c,r-.091,depth+.019));
  }
  b.tube(trim,base(t,lo+.09,depth+.045),base(t,up+r-.09,depth+.042),.026,4);
 }
 function window(b,o,t,w,y,h,trim='trim',g='glass'){
  sheet(b,trim,o,t,w+.16,y-.08,h+.16,.071);sheet(b,g,o,t,w,y,h,.09);
  sheet(b,trim,o,t,.045,y,h,.105);
  sheet(b,trim,o,t,w,y+h*.55,.045,.108)
 }
 function column(b,p,lo,hi,R,k='cream',sq=false){
  const c=n=>circle(...p,n,sq?4:16,sq?PI/4:0);
  let s=c(R*1.33);b.prism(k,s,lo,lo+.47);b.loft(k,c(R),c(R*.86),lo+.42,hi-.62);
  b.prism('trim',c(R*1.12),hi-.62,hi-.36);b.prism(k,s,hi-.39,hi);
  if(!sq&&R>.35)for(let i=0;i<12;i++){
   const f=i*PI/6,x=p[0]+Math.cos(f)*R*.887,z=p[1]+Math.sin(f)*R*.887;
   b.tube('stone',[x,lo+.52,z],[p[0]+(x-p[0])*.91,hi-.63,p[1]+(z-p[1])*.91],.021,4);
  }
 }
 function band(b,r,lo,hi,k='trim',offset=.05){
  for(const o of rowEdges(r))b.quad(k,cy(o.at(0,offset),lo),cy(o.at(1,offset),lo),cy(o.at(1,offset),hi),cy(o.at(0,offset),hi));
 }
 function ridgeDome(b,[x,z],lo,r,h,k='roofSlate'){
  let rr=circle(x,z,r,36);b.prism('stone',rr,lo-.44,lo);
  for(let i=1;i<=12;i++){
   const b0=i/12,a=(i-1)/12;
   const R=circle(x,z,r*Math.max(.012,Math.cos(b0*PI*.5)),36);
   b.loft(k,rr,R,lo+h*Math.sin(a*PI*.5),lo+h*Math.sin(b0*PI*.5));rr=R;
  }
  b.prism('stone',circle(x,z,r*.075,12),lo+h-.10,lo+h+.44);
 }
 function best(p,g,min=4){
  const ll=world(g),x=[ll[0]-p.x,ll[1]-p.z];
  const score=o=>{
   const d=[x[0]-o.p[0],x[1]-o.p[1]],a=d[0]*o.n[0]+d[1]*o.n[1];
   return a/Math.max(1,mathLen(x,o.p))*Math.sqrt(o.L)-mathLen(o.p,x)*.026;
  };
  return rowEdges(p.p).filter(e=>e.L>=min).sort((a,b)=>score(b)-score(a));
 }
 function boxAligned(o,t,w,d){
  return [o.at(t-w/o.L/2,-d),o.at(t+w/o.L/2,-d),o.at(t+w/o.L/2,.05),o.at(t-w/o.L/2,.05)];
 }
 function local(p,g){const [x,z]=world(g);return[x-p.x,z-p.z]}
 function buildBody(v,y){
  const g=new Group();g.name=(atlas[groupID(v.k)]?.[0]||v.k)+(annexNames[v.k]?'｜'+annexNames[v.k]:'');g.userData.key=groupID(v.k);root.add(g);g.position.set(v.x,y,v.z);
  const b=builder(g),r=v.p,holes=v.h,edge=rowEdges(r);
  const groundSkirt=(x,z)=>Math.min(-.16,(ground(v.x+x,v.z+z)||y)-y)-.46;
  const base=.19;
  if(v.k==='first'){
   b.prism('brickLight',r,groundSkirt,14.45,'brickGray');
   for(const [n,h]of [2.95,6.7,10.45,14.3].entries()){
    band(b,r,h,h+.15,'stone',.13);
    for(const o of edge)if(o.L>=4){
     const N=Math.max(1,Math.round(o.L/3.35));
     for(let i=0;i<N;i++){
      if(n>=3)continue;
      window(b,o,(i+.5)/N,Math.min(2.34,o.L/N*.78),h+.64,2.12,'ivory','dark');
      if(i<N-1)b.tube('ivory',cy(o.at((i+1)/N,.13),h),cy(o.at((i+1)/N,.13),h+3.50),.112,4);
     }
    }
   }
   for(const o of best(v,[120.682234,24.138645],6).slice(0,2)){
    const N=Math.ceil(o.L/4.2);
    for(let i=0;i<N;i++)window(b,o,(i+.5)/N,o.L/N*.73,.41,2.30,'ivory','glass');
    b.prism('stone',boxAligned(o,.5,o.L*.85,1.65),3.05,3.23);
   }
   b.prism('cool',rect(0,0,4.2,4.2),14.45,16.02,'stone');
  }else if(v.k==='cota'){
   // Roll the three publicly visible turn segments, preserving the parcel bounds.
   b.prism('cream',r,groundSkirt,10.9,'stone');
   const fronts=best(v,[120.6799,24.139346],5).slice(0,4);
   band(b,r,4.1,4.35);band(b,r,9.75,9.95);band(b,r,10.70,10.95,'trim',.15);
   for(const o of fronts){
    const N=clamp(Math.round(o.L/3.65),2,9);
    for(let j=0;j<N;j++){
     const t=(j+.5)/N,w=Math.min(1.48,o.L/N*.54);
     window(b,o,t,w,4.73,3.72,'trim','dark');sheet(b,'glass',o,t,w*1.4,.24,3.47,.08);
     if(j<N-1)column(b,o.at((j+1)/N,.034),.18,9.81,.41,'cream',true);
    }
    for(let j=0;j<N;j++){
     const P=o.at((j+.5)/N,.095);b.prism('stone',circle(...P,.17,8),9.30,9.64,'trim');
    }
   }
  }else if(v.k==='chb'){
   b.prism('stone',r,groundSkirt,14.72,'deep');
   band(b,r,1.0,1.35,'deep');band(b,r,12.97,13.40,'cream',.15);band(b,r,14.32,14.69,'cream',.24);
   const front=best(v,[120.68199,24.14035],14)[0]||edge.sort((a,b)=>b.L-a.L)[0];
   // Eight round columns on the principal Freedom Road elevation, between solid end walls.
   for(let i=0;i<8;i++){
    const t=.177+i*.646/7;
    column(b,front.at(t,.33),1.12,12.5,.48,'cream');
    if(i<7)window(b,front,t+.045,Math.min(2.12,front.L*.065),2.06,8.67,'stone','dark');
   }
   for(const o of edge)if(o!==front&&o.L>=5.5){
    const N=Math.max(1,Math.round(o.L/5.8));
    for(let i=0;i<N;i++){
     const t=(i+.5)/N;window(b,o,t,Math.min(o.L/N*.63,2.46),1.76,4.4,'cream','dark');window(b,o,t,Math.min(o.L/N*.63,2.46),7.38,3.8,'cream','dark');
    }
   }
   for(const [u,w]of [[.10,.175],[.90,.175]])sheet(b,'cream',front,u,front.L*w,1.3,10.95,.15);
   b.prism('deep',r,14.69,15.05,'stone');
  }else if(v.k==='state'||v.k==='hall'){
   const city=v.k==='hall',h=city?10.52:13.12;
   b.prism(city?'plaster':'brick',r,groundSkirt,h,city?'cream':'brick',holes);
   for(const height of [0.75,4.75,5.07,h-.36,h])band(b,r,height,height+.22,'trim',.1);
   for(const o of edge)if(o.L>4.2){
    const N=Math.round(o.L/(city?3.4:3.70));
    for(let i=0;i<N;i++){
     const w=Math.min(1.68,o.L/N*.56),t=(i+.5)/N;
     arch(b,o,t,w,city?.98:1.18,2.75);
     if(city)window(b,o,t,w,5.75,2.75);else arch(b,o,t,w,6.12,3.22);
     if(i<N-1)sheet(b,'trim',o,(i+1)/N,.33,.86,h-1.04,.085);
    }
   }
   elev(b,'roofSlate',r,holes,h+.18,city?2.52:4.05,.88);
   const tuple=city?[120.679118,24.138341]:[120.678507,24.138617];
   let p=local(v,tuple);if(!inside(p,r))p=local(v,v.ll);
   const R=city?2.9:4.55;
   b.prism('cream',circle(...p,R*1.1,city?16:12),h-.35,h+1.36,'trim');
   ridgeDome(b,p,h+1.33,R,city?2.65:4.34);
   const face=best(v,[120.679127,24.138606],city?4.4:5)[0];
   if(face){
    const L=Math.min(city?11.3:13.7,face.L*1.1),d=city?.9:.72;
    for(let i=0;i<4;i++)column(b,face.at(.5+(i-1.5)*L*.28/face.L,d),.44,h-1.07,city?.39:.49,'ivory');
    const left=face.at(.5-L/face.L*.5,d),right=face.at(.5+L/face.L*.5,d),mid=face.at(.5,d);
    b.tri('cream',cy(left,h-1.1),cy(right,h-1.1),cy(mid,h+1.92));
    for(const x of [left,right])b.tube('trim',cy(x,h-1.1),cy(mid,h+1.92),.12,6);
    b.tube('trim',cy(left,h-1.1),cy(right,h-1.1),.16,5);
   }
  }else if(v.k==='annex'||v.k==='meeting'||v.k==='annexWood'){
   const timber=v.k==='annexWood',h=timber?5.6:7.1;
   b.prism(timber?'wood':'brickLight',r,groundSkirt,h,timber?'tile':'roofSlate');band(b,r,h-.27,h,'stone');
   for(const e of edge)if(e.L>=5.4){
    const n=Math.ceil(e.L/4.3);for(let i=0;i<n;i++)window(b,e,(i+.5)/n,1.3,1.46,2.4,timber?'wood':'trim');
   }
   elev(b,timber?'tile':'roofSlate',r,holes,h+.04,timber?1.75:2.50,.81);
  }else if(v.k==='market'){
   // Raise roof wings over a shallow floor; slots remain visually open, no fabricated market stalls/interior.
   b.prism('sands',r,groundSkirt,.20,'sands');
   for(const [i,rs]of marketRoof.entries()){
    const [q,...h]=rs.map(a=>a.map(p=>local(v,p)));
    b.prism(i%2?'market':'awning',q,4.05+(i%3)*.16,4.34+(i%3)*.16,'market',h);
    elev(b,i%2?'market':'awning',q,h,4.35+(i%3)*.16,2.7,.27);
    for(const o of rowEdges(q))if(o.L>5&&!inside(o.p,by.hex.p.map(([x,z])=>[x+by.hex.x-v.x,z+by.hex.z-v.z]))){
     const N=Math.ceil(o.L/4.15);
     for(let j=0;j<N;j++){
      const t=(j+.48)/N;
      b.prism('brickLight',rect(...o.at(t,-.20),.37,.37),.18,4.12+(i%3)*.16);
      if(o.L>12&&j%3!==1)sheet(b,'wood',o,t,Math.min(2.8,o.L/N*.67),2.57,.54,.064);
     }
    }
   }
  }else if(v.k==='hex'){
   b.prism('brickLight',r,groundSkirt,8.16,'tile');
   band(b,r,3.4,3.7,'stone');band(b,r,7.88,8.17,'cream');
   for(const e of edge)if(e.L>1){
    arch(b,e,.50,Math.min(1.85,e.L*.68),3.94,3.25,'cream',.09,'wood');
    for(const k of [.26,.74])sheet(b,'stone',e,k,.18,0.33,3.05);
   }
   elev(b,'tile',r,[],8.12,1.82,.55);
  }
  b.flush();return g;
 }
 const [bA,bB]=bridgeLine.map(world),L=mathLen(bA,bB),dx=(bB[0]-bA[0])/L,dz=(bB[1]-bA[1])/L,n=[dz,-dx];
 const bridgeCenter=lerp(bA,bB,.5);
 function makeBridge(ya,yb){
  const g=new Group();g.name='中山綠橋｜單跨拱腹、花格鐵欄與橋台';g.userData.key='bridge';root.add(g);g.position.set(bridgeCenter[0],ya,bridgeCenter[1]);
  const b=builder(g),w=6.66,N=40;
  const ht=t=>mix(0,yb-ya,t)+.07+.69*Math.sin(PI*t);
  const at=(t,d,h)=>[(t-.5)*dx*L+d*n[0],h,(t-.5)*dz*L+d*n[1]];
  const soff=(t)=>mix(-2.85,yb-ya-2.85,t)+2.13*Math.sin(PI*t);
  for(let j=0;j<N;j++){
   const u=j/N,v=(j+1)/N;
   b.quad('asphalt',at(u,-w/2,ht(u)),at(v,-w/2,ht(v)),at(v,w/2,ht(v)),at(u,w/2,ht(u)));
   b.quad('deep',at(u,-w/2,soff(u)),at(v,-w/2,soff(v)),at(v,w/2,soff(v)),at(u,w/2,soff(u)));
   for(const side of [-1,1]){
    const w0=side*w/2,w1=side*(w/2+.30);
    b.quad('stone',at(u,w1,ht(u)+.07),at(v,w1,ht(v)+.07),at(v,w1,soff(v)),at(u,w1,soff(u)));
    b.quad('cream',at(u,w1+side*.047,soff(u)+.17),at(v,w1+side*.047,soff(v)+.17),at(v,w1+side*.047,soff(v)+.36),at(u,w1+side*.047,soff(u)+.36));
    b.tube('stone',at(u,w1,ht(u)+1.04),at(v,w1,ht(v)+1.04),.095,4);
    b.tube('deep',at(u,w0,ht(u)+.06),at(v,w0,ht(v)+.06),.115,4);
   }
  }
  for(const side of [-1,1]){
   const w1=side*(w/2+.30);
   for(let j=0;j<=9;j++){
    const t=j/9,p=at(t,w1,0),r=rect(p[0],p[2],j===0||j===9?.57:.34,j===0||j===9?.57:.34);
    b.prism('stone',r,ht(t)-.17,ht(t)+1.13,'cream');
   }
   for(let j=0;j<9;j++){
    const k=j/9,l=(j+1)/9,t=(k+l)/2;
    for(let i=0;i<5;i++){
     const f=mix(k,l,(i+.5)/5);
     b.tube('iron',at(f,w1,ht(f)+.17),at(f,w1,ht(f)+.95),.028,4);
    }
    for(const dir of [-1,1]){
     let p=at(t,w1,ht(t)+.56);
     for(let s=1;s<=13;s++){
      const a=dir*s/13*PI*1.55,dx=.041*Math.sin(a)*(s/13),h=ht(t)+.53+.31*Math.cos(a)*(s/13);
      const q=at(t+dx,w1,h);b.tube('iron',p,q,.025,4);p=q;
     }
    }
   }
  }
  b.flush();return g;
 }
 const panel=document.createElement('details');panel.id='oldtown-panel';panel.className='county-audit';
 panel.innerHTML='<summary>台中舊城｜七處建築與中山綠橋</summary><div style="display:flex;flex-wrap:wrap;gap:.4rem"><select id="oldtown-select" aria-label="台中舊城定位" style="min-width:0;flex:1 1 160px"></select><button id="oldtown-go" type="button" style="min-height:36px">前往</button><button type="button" id="oldtown-3d" style="min-height:36px">Google 3D 對照</button></div><label style="display:flex;gap:.35rem;align-items:center;min-height:34px"><input id="oldtown-detail" type="checkbox" checked>顯示舊城細模</label><small id="oldtown-state" role="status" style="display:block;color:#a5e4e1;line-height:1.55"></small><small id="oldtown-info" style="display:block;color:#ffdb98;line-height:1.55"></small><small><a href="./data/tc-oldtown/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">入圖依據與模型限制</a></small>';
 document.getElementById('county-layer-status').after(panel);
 const el=id=>document.getElementById('oldtown-'+id),select=el('select');
 for(const [k,[n]]of Object.entries(atlas))select.add(new Option(n,k));
 function focus(requested='all'){
  const k=Object.hasOwn(atlas,requested)?requested:'all';select.value=k;panel.open=true;
  const [, [lon,lat],h,targetAbove,approach,info]=atlas[k];el('info').textContent=info;
  go({lon,lat,height:innerWidth<600?h*1.34:h,approach,targetAbove,terrainHint:88});
 }
 el('go').onclick=()=>focus(select.value);select.onchange=()=>focus(select.value);
 el('3d').onclick=()=>document.getElementById('native-google3d')?.click();el('detail').onchange=()=>update(true);
 el('info').textContent=atlas.all[5];
 const clear=g=>{if(g){g.traverse(x=>x.geometry?.dispose());g.removeFromParent()}};
 let bObj=null,bSig='',next=0,revisions=0,msg='';
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+190;
  const t=m.controls.target,cam=m.camera.position.distanceTo(t);
  root.visible=cam<1675&&parts.some(v=>Math.hypot(v.x-t.x,v.z-t.z)<1250)||cam<1390&&Math.hypot(bridgeCenter[0]-t.x,bridgeCenter[1]-t.z)<1120;
  const want=root.visible&&el('detail').checked;
  let waiting=0;
  for(const v of parts){
   const demand=want&&state.buildings&&Math.hypot(v.x-t.x,v.z-t.z)<1060;
   const yy=demand?[ground(v.x,v.z),...v.ring.map(p=>ground(...p))]:[];
   const key=yy.length&&yy.every(Number.isFinite)?yy.map(n=>Math.round(n*10)).join('/'):'';
   if(demand&&!key)waiting++;
   if(key===v.stamp)continue;
   const was=!!v.group;clear(v.group);v.group=key?buildBody(v,yy[0]):null;v.stamp=key;
   if(was!==!!v.group)revisions++;
  }
  const roadOn=document.getElementById('detail3d-roads')?.getAttribute('aria-pressed')==='true';
  const bridgeWant=want&&roadOn&&Math.hypot(bridgeCenter[0]-t.x,bridgeCenter[1]-t.z)<1060;
  const ys=bridgeWant?[ground(...bA),ground(...bridgeCenter),ground(...bB)]:[];
  const key=ys.length&&ys.every(Number.isFinite)?ys.map(n=>Math.round(n*10)).join('/'):'';
  if(bridgeWant&&!key)waiting++;
  if(bSig!==key){const was=!!bObj;clear(bObj);bObj=key?makeBridge(ys[0],ys[2]):null;bSig=key;if(was!==!!bObj)revisions++}
  const n=new Set(parts.filter(p=>p.group).map(v=>groupID(v.k))).size+(bObj?1:0);
  const status=(n?'原圖已顯示 '+n+'／7 處；周邊沿用臺中市圖層。':want?'等候地形，暫保留原圖。':'靠近舊城即可載入細模。')+(waiting?' '+waiting+' 組仍等候地形。':'');
  if(status!==msg){msg=status;el('state').textContent=status}
 }
 function maskRow(row){
  if(!root.visible||!row?.pts?.length)return false;
  const p=[row.x,row.z];
  for(const v of parts)if(v.group&&p[0]>v.bb[0]-2&&p[0]<v.bb[2]+2&&p[1]>v.bb[1]-2&&p[1]<v.bb[3]+2){
   if(String(row.id).replace(/^[wr]/,'')===String(v.id))return true;
   if(!inside(p,v.ring)||v.holes.some(r=>inside(p,r)))continue;
   const r=row.pts,A=area(r);
   if(A<=.5||A>v.A*1.22||!overlap(v.bb,bounds(r)))continue;
   if(r.filter(x=>(inside(x,v.ring)||outerD(x,v.ring)<.85)&&!v.holes.some(h=>inside(x,h))).length>=Math.ceil(r.length*.87))return true;
  }
  return false;
 }
 function omitRoad(a,b,c,structure){
  if(!bObj||structure!=='bridge'||!['minor','residential','service','tertiary','unclassified'].includes(c))return false;
  const p=lerp(a,b,.5),D=mathLen(a,b);if(D<.001)return false;
  const cos=Math.abs(((b[0]-a[0])*dx+(b[1]-a[1])*dz)/D);
  const u=(p[0]-bA[0])*dx+(p[1]-bA[1])*dz;
  return cos>.975&&u>=.1&&u<=L-.1&&dist(p,bA,bB)<1.8;
 }
 let drag=null;const ray=new Raycaster(),can=m.renderer.domElement;
 can.addEventListener('pointerdown',e=>{if(e.isPrimary!==false)drag=[e.clientX,e.clientY]});
 can.addEventListener('pointerup',e=>{
  const before=drag;drag=null;
  if(!before||!root.visible||e.isPrimary===false||Math.hypot(before[0]-e.clientX,before[1]-e.clientY)>5)return;
  const q=can.getBoundingClientRect(),objects=[];root.traverseVisible(o=>{if(o.isMesh)objects.push(o)});
  ray.setFromCamera(new Vector2(2*(e.clientX-q.left)/q.width-1,1-2*(e.clientY-q.top)/q.height),m.camera);
  const k=ray.intersectObjects(objects,false)[0]?.object?.parent.userData.key;
  if(k&&atlas[k]){select.value=k;el('info').textContent=atlas[k][0]+'｜'+atlas[k][5];panel.open=true}
 });
 return{root,focus,update,maskRow,omitRoad,bridge:()=>!!bObj,revision:()=>revisions,stats:()=>({buildings:parts.filter(v=>v.group).map(v=>v.k),bridge:!!bObj,visible:root.visible,selected:select.value})};
}
globalThis.A21TcOldTown={install,atlas};
})();
