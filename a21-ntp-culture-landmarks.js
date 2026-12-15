/* A21 新北公共文化地標：本地 Three.js 外觀示意，非現場測繪。
 * OSM 幾何 © OpenStreetMap contributors (ODbL)。市府資料及建築參考
 * 見 data/ntpculture/README.md。未使用 Google 模型、貼圖或照片重製。 */
(()=>{
'use strict';
const data={"art":{"parts":[["w1153980337","新北市美術館主館","art",41.6,[121.3575211,24.9527389],[[[121.3569999,24.952606],[121.3578245,24.9531696],[121.358054,24.9528936],[121.3573169,24.9523898],[121.3573741,24.9523211],[121.3572865,24.9522613]]]],["w1302656970","藝術街坊","arts",7.6,[121.3579302,24.9524927],[[[121.3573882,24.9522044],[121.3573889,24.9524391],[121.358054,24.9528936],[121.3581611,24.9528932],[121.3581606,24.9527882],[121.3582274,24.952788],[121.358227,24.9526988],[121.3582832,24.9526986],[121.3582833,24.9527197],[121.3584033,24.9527193],[121.3584027,24.9526002],[121.358423,24.9526001],[121.3584228,24.9525565],[121.3584463,24.9525564],[121.3584456,24.9524075],[121.3583227,24.952408],[121.3583222,24.9523129],[121.3582406,24.9523132],[121.3582405,24.9522831],[121.3580116,24.952284],[121.3580114,24.952234],[121.3578719,24.9522346],[121.3578718,24.9522025]]]]],"foci":{"art":[121.3575211,24.9527389,92,17,-0.86,0.88,37.5]},"water":{},"rock":[],"parking":[["art","080075","鶯歌區","新北市美術館地下停車場",121.3573837,24.9525706,"underground",23]]},"library":{"parts":[["w317123812","新北市立圖書館總館","library",49.5,[121.455245,25.0014319],[[[121.4548492,25.0013662],[121.4549172,25.0015877],[121.4550351,25.0016924],[121.4552049,25.0017236],[121.4554215,25.0015592],[121.4553997,25.0014884],[121.4554179,25.0014838],[121.4554295,25.0014654],[121.4554639,25.0014567],[121.4554684,25.0014711],[121.455515,25.0014593],[121.4555106,25.0014449],[121.4555528,25.0014343],[121.4555572,25.0014486],[121.4555999,25.0014379],[121.4555954,25.0014235],[121.4556305,25.0014146],[121.4556472,25.0013878],[121.455598,25.0012276],[121.4556379,25.0011968],[121.4556343,25.0011851],[121.4556412,25.0011787],[121.4556237,25.0011218],[121.4555253,25.0011466],[121.4555355,25.0011797],[121.454878,25.0013456],[121.4548818,25.001358]]]]],"foci":{"library":[121.455245,25.0014319,98,21,-0.43,-1.15,17.9]},"water":{},"rock":[],"parking":[["library","010131","板橋區","新北市立圖書館地下停車場",121.4547573,25.001927,"underground",74]]},"lin":{"parts":[["w555601442","方鑑齋","garden2",7.2,[121.4556397,25.0101743],[[[121.4555743,25.0101813],[121.4556894,25.0102145],[121.4557035,25.0101675],[121.4555931,25.0101337]]]],["r7932229","定靜堂","court",6.7,[121.4552634,25.0110205],[[[121.4551338,25.0111181],[121.4553234,25.0111636],[121.4553949,25.0109339],[121.4551959,25.0108811]],[[121.4551901,25.0110655],[121.4552068,25.0109962],[121.4552471,25.0110074],[121.4552291,25.0110755]],[[121.4552689,25.011086],[121.4552871,25.0110228],[121.4553198,25.0110327],[121.4552996,25.0110926]]]],["w555601451","觀稼樓","garden2",8.6,[121.4551279,25.0106981],[[[121.4550319,25.0106811],[121.4551309,25.010785],[121.4552247,25.0107157],[121.4551233,25.0106108]]]],["w1378852956","來青閣","garden2",9.2,[121.4557096,25.0104809],[[[121.4556136,25.010584],[121.4557129,25.0106128],[121.4558067,25.0103796],[121.4557041,25.0103498]]]],["w1378852957","香玉簃","garden1",4.2,[121.4556112,25.0108505],[[[121.4555747,25.0109058],[121.4556109,25.0109131],[121.4556465,25.0107934],[121.4556143,25.0107855]]]],["w1379244185","方亭","pavilion",3.9,[121.4554584,25.0101765],[[[121.4554188,25.010176],[121.4554553,25.0102155],[121.4554986,25.0101782],[121.45546,25.0101368]]]],["w1379244186","汲古書屋","garden1",5.1,[121.4555579,25.0100317],[[[121.455513,25.0100834],[121.4555579,25.0100967],[121.4556025,25.0099788],[121.4555586,25.0099667]]]],["w1379244194","月波水榭","pavilion",5.1,[121.4554533,25.0111461],[[[121.4554151,25.0111355],[121.455432,25.0111666],[121.455451,25.0111598],[121.4554621,25.0111731],[121.4554916,25.011157],[121.4554746,25.0111267],[121.4554575,25.0111315],[121.4554471,25.011119]]]],["w1587305754","涼亭","pavilion",3.6,[121.4552085,25.0106393],[[[121.4551759,25.0106352],[121.4552051,25.0106673],[121.455239,25.0106436],[121.4552159,25.0106115]]]]],"foci":{"lin":[121.455356,25.010642,147,7,0.78,-0.93,15.6],"linpond":[121.4549511,25.0110268,82,8,-0.58,-1.05,14.0]},"water":{"555601444":[[[121.4555948,25.010112],[121.4556507,25.0099578],[121.4556946,25.0099689],[121.4556848,25.0099992],[121.45572,25.0100084],[121.4557301,25.0099821],[121.4557617,25.00999],[121.4557084,25.0101495],[121.455674,25.0101392],[121.4556843,25.0101128],[121.4556474,25.0101008],[121.455637,25.0101259]],[121.4556779,25.0100546]],"555601447":[[[121.454817,25.0109423],[121.4548203,25.0108706],[121.4548485,25.0108754],[121.45487,25.0108742],[121.4549437,25.0108232],[121.454988,25.0108767],[121.4549491,25.0109119],[121.4549504,25.0109569],[121.4550282,25.0109958],[121.4550094,25.0110444],[121.4550242,25.0110456],[121.4550416,25.0110068],[121.455118,25.0110492],[121.4550631,25.0112121],[121.4549739,25.0111653],[121.4550168,25.0110699],[121.4550028,25.0110596],[121.4549377,25.0111812],[121.4548525,25.0111101],[121.454876,25.0110687],[121.4548726,25.0110444],[121.4548391,25.0110249],[121.4548177,25.0109922]],[121.4549268,25.0110158]],"1378851356":[[[121.4550027,25.010732],[121.4550188,25.0107223],[121.4550302,25.010739],[121.4550364,25.0107369],[121.4550448,25.010738],[121.4550842,25.0107907],[121.4550847,25.0108006],[121.4550829,25.010811],[121.4550768,25.0108177],[121.4550705,25.0108185],[121.4550619,25.0108139],[121.4550534,25.010812],[121.4550155,25.0107655],[121.4550131,25.0107591],[121.4550181,25.0107491]],[121.4550503,25.0107781]],"1378851357":[[[121.4553685,25.0111322],[121.4553702,25.0111204],[121.4553792,25.0111137],[121.4553994,25.011107],[121.4553997,25.0110903],[121.4554118,25.0110833],[121.4554634,25.0110973],[121.4554594,25.0111121],[121.4554131,25.0111349],[121.4554315,25.0111684],[121.4554503,25.0111617],[121.4554614,25.011176],[121.4554942,25.0111574],[121.4554701,25.0111158],[121.4554755,25.0111006],[121.4555258,25.0111106],[121.4555227,25.0111286],[121.4555291,25.0111298],[121.4555368,25.0111459],[121.4555382,25.0111668],[121.4555284,25.0111796],[121.4555107,25.0111872],[121.455503,25.0112024],[121.4554865,25.0112103],[121.4553826,25.0111832],[121.4553772,25.0111772],[121.4553776,25.0111659],[121.4553829,25.0111562],[121.4553745,25.0111465]],[121.4555139,25.0111513]],"1378851358":[[[121.455341,25.0112343],[121.4553635,25.0111951],[121.4553916,25.0112072],[121.4553965,25.0112199],[121.4554104,25.011217],[121.4554346,25.0112246],[121.4554426,25.0112376],[121.4554503,25.0112553],[121.4554641,25.0112483],[121.4554704,25.011234],[121.4554916,25.0112376],[121.4554936,25.0112309],[121.4555056,25.0112279],[121.4555164,25.0112364],[121.4555083,25.0112583],[121.4554869,25.011251],[121.4554691,25.0112619],[121.455458,25.0112723],[121.4554466,25.0112738],[121.4554366,25.0112647],[121.4554356,25.0112553],[121.4554222,25.0112556],[121.4554144,25.0112401],[121.4553947,25.0112355],[121.4553739,25.0112379],[121.4553642,25.0112285],[121.4553471,25.0112431]],[121.4554059,25.0112349]]},"rock":[["方鑑齋池畔假山",[121.4556696,25.0100735],5.4,1.9,2.4],["榕蔭大池東南側石巖／自涼亭方向",[121.4550502,25.0109117],5.8,2.5,3.7],["榕蔭大池北側石景",[121.4549428,25.0111439],6.3,2.1,2.7]],"parking":[["lin","010290","板橋區","Times板橋林家花園停車場",121.4543785,25.0101628,"surface",112],["linpond","010018","板橋區","板橋區府中立體停車場",121.4542075,25.0108125,"multistorey",79]]},"ruins":{"parts":[["w230921003","水湳洞煉廠遺構（山腳）","ruin",4.2,[121.862949,25.1204899],[[[121.8623218,25.1204872],[121.8623439,25.1205864],[121.862291,25.1205961],[121.8623338,25.1207883],[121.8635587,25.1205649],[121.8634745,25.1201863],[121.8625388,25.120357],[121.8625798,25.1205412],[121.8624899,25.1205576],[121.8624683,25.1204604]]]],["w968457224","水湳洞選煉廠遺構南側","ruin",7.6,[121.8646707,25.1183815],[[[121.8648507,25.1185121],[121.8648124,25.1182247],[121.864468,25.1182623],[121.8644675,25.1182675],[121.8644899,25.1184358],[121.8645603,25.1184281],[121.8645765,25.1185492],[121.8648469,25.1185197]]]],["w968457225","水湳洞選煉廠遺構北側","ruin",6.2,[121.8645482,25.1186894],[[[121.8650017,25.1186436],[121.8649889,25.1185824],[121.8640947,25.1187353],[121.8641074,25.1187965]]]]],"foci":{"ruins":[121.86382,25.11922,189,18,-0.24,-1.27,80.0],"ruinslook":[121.8644858,25.1219428,153,33,0.14,-1.13,7.1]},"water":{},"rock":[],"parking":[["ruins","120005","瑞芳區","水湳洞停車場",121.8644858,25.1219428,"surface",309],["ruinslook","120005","瑞芳區","水湳洞停車場",121.8644858,25.1219428,"surface",0]]},"gold":{"parts":[["w232001664","太子賓館","prince",5.1,[121.8584533,25.1077248],[[[121.8583049,25.107757],[121.8583368,25.1078609],[121.8584043,25.1078439],[121.8583944,25.1078115],[121.8584116,25.1078072],[121.8584203,25.1078353],[121.8585001,25.1078151],[121.8584902,25.1077831],[121.858571,25.1077628],[121.8585539,25.1077073],[121.8586618,25.1076801],[121.858652,25.1076485],[121.8585765,25.1076676],[121.8585488,25.1075773],[121.8585269,25.1075828],[121.8585529,25.1076674],[121.858467,25.1076891],[121.8584344,25.1075829],[121.8583605,25.1076015],[121.8584009,25.1077328]]]],["w270769610","旅客服務中心","service",5.2,[121.8567001,25.1080818],[[[121.8566151,25.1081356],[121.8566834,25.1081745],[121.8567851,25.1080281],[121.8567168,25.1079892]]]],["w270769611","四連棟","four",5.2,[121.8569749,25.1082205],[[[121.8567697,25.1081649],[121.8571058,25.1083741],[121.8571801,25.1082762],[121.856844,25.108067]]]],["w284349619","煉金樓","gold",5.3,[121.857555,25.1082396],[[[121.8574663,25.1082274],[121.8574996,25.1083035],[121.8576436,25.1082518],[121.8576103,25.1081757]]]],["w284349631","金屬工藝館","gold",6.2,[121.8573128,25.1080412],[[[121.85723,25.1080417],[121.8572406,25.1081345],[121.8574018,25.1080732],[121.857342,25.1079334],[121.8572778,25.1079559],[121.8573034,25.1080159]]]],["w197607039","黃金館","hall",13.6,[121.8593438,25.1063261],[[[121.8592008,25.1063728],[121.8592966,25.1064568],[121.8594869,25.1062798],[121.8593904,25.1061953]]]]],"foci":{"gold":[121.857715,25.10832,191,8,-0.78,-1.03,273.4],"four":[121.8569749,25.1082206,79,5,-0.82,0.88,274.2],"prince":[121.8584533,25.1077248,72,7,-0.55,-0.97,278.0]},"water":{},"rock":[],"parking":[["gold","120021","瑞芳區","隔頂平面停車場",121.848353,25.1115332,"surface",1009],["four","120021","瑞芳區","隔頂平面停車場",121.848353,25.1115332,"surface",944],["prince","120021","瑞芳區","隔頂平面停車場",121.848353,25.1115332,"surface",1103]]}};
const labels={art:'鶯歌新北市美術館',library:'板橋新北市立圖書館總館',lin:'林本源園邸',linpond:'林園｜榕蔭大池與假山',ruins:'水湳洞十三層遺址',ruinslook:'十三層遺址｜公開觀景點',gold:'金瓜石黃金博物館',four:'金瓜石｜四連棟',prince:'金瓜石｜太子賓館'};
const desc={
 art:'41.6 m 主館、銀灰蘆葦鋁管、清水混凝土與分離的藝術街坊。鶯歌車站、橋、路與停車沿原圖。',
 library:'設計資料：地上 10 層、49.5 m。書架般的錯層、玻璃、立框與入口外凸；不把地下停車當建物。',
 lin:'依官方院落圖核對院落、池塘、亭榭與假山；保留中庭。不另猜測私人宅邸外觀或室內。',
 linpond:'榕蔭大池及附近石景；假山位置、尺寸與漏窗紋樣均是依公刊院落圖概略重建。',
 ruins:'依山勢保留公開圖資的三個遺構範圍，僅低牆、基台與斷柱外貌示意，非 13 個完整樓層，不含坑道或動線。',
 ruinslook:'從水湳洞停車場附近對照遺址外輪廓；僅景觀定位，不代表遺址可進入。',
 gold:'博物館公開院區：四連棟、太子賓館、黃金館及已定位設施。山坡、道路與停車保留。',
 four:'相連的四戶宿舍，黑色木板壁、瓦頂及相接屋面。外部格栅分割為示意。',
 prince:'1922 年的和洋折衷式臨時行館；灰瓦、窗格與花園側露台為外觀示意，不建室內。'
};
const palette={silver:[0xd9dfe0,.39,.51],aluminum:[0xa6b1b6,.50,.39],ivory:[0xeae9dc,.12,.69],warm:[0xccbc9e,.09,.78],
 glass:[0x557984,.25,.31],dark:[0x283943,.24,.46],concrete:[0xbaaead,.09,.90],steel:[0x8d4e44,.24,.66],red:[0x883e31,.08,.80],
 tile:[0xae5636,.14,.73],lime:[0xe0d6bd,.08,.86],granite:[0x777974,.10,.90],grit:[0x9b9c95,.10,.85],
 ruin:[0xa19583,.07,.95],shade:[0x6c655b,.06,.95],moss:[0x55614b,.05,.97],water:[0x527067,.29,.41],
 wood:[0x4d422f,.08,.86],woodgray:[0x746657,.09,.88],slate:[0x454b4b,.16,.75],paper:[0xabae86,.08,.82],bronze:[0xaf8755,.22,.67]};
const mix=(a,b,t)=>a+(b-a)*t,lerp=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t));
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const p3=([x,z],y)=>[x,y,z],edges=r=>r.map((p,i)=>[p,r[(i+1)%r.length]]);
const avg=r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]);
const bounds=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const shrink=(r,o,t)=>r.map(p=>lerp(o,p,t));
const sample=(r,step)=>edges(r).flatMap(([a,b])=>{
 const n=Math.max(1,Math.ceil(len(a,b)/step));
 return Array.from({length:n},(_,j)=>lerp(a,b,j/n));
});
const circle=(c,rx,rz,n=10,rot=0)=>Array.from({length:n},(_,i)=>{
 const a=rot+i*2*Math.PI/n;return [c[0]+Math.cos(a)*rx,c[1]+Math.sin(a)*rz];
});
function pin([x,z],r){
 let flag=false;
 for(let j=r.length-1,i=0;i<r.length;j=i++){
  const a=r[i],b=r[j];
  if((a[1]>z)!==(b[1]>z)&&x<a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))flag=!flag;
 }
 return flag;
}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids.includes('ntp'))return null;
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 const root=new Group();root.name='新北五處地標外觀｜Three.js';root.visible=false;m.scene.add(root);
 const material=Object.fromEntries(Object.entries(palette).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2})]));
 const project=p=>api.geoToWorld(...p);
 const regions=Object.entries(data).map(([key,s])=>{
  const o=project(s.foci[key].slice(0,2)),local=p=>{const q=project(p);return [q[0]-o[0],q[1]-o[1]]};
  const buildings=s.parts.map(([id,name,kind,H,c,rings])=>{
   const [r,...holes]=rings.map(u=>u.map(local)),world=rings.map(u=>u.map(project)),at=local(c);
   return {id,name,kind,H,c:at,r,holes,world,box:bounds(world[0]),probes:[...sample(r,key==='ruins'?3.2:6),...(pin(at,r)?[at]:[]),...holes.flatMap(h=>sample(h,4))]};
  });
  const water=Object.entries(s.water).map(([id,[r,c]])=>({id,r:r.map(local),c:local(c)}));
  const rock=s.rock.map(([name,p,...dims])=>({name,c:local(p),dims}));
  return {...s,key,o,buildings,water,rock};
 });
 const foci=Object.assign({},...regions.map(s=>s.foci));
 const parent=k=>regions.find(s=>Object.hasOwn(s.foci,k))||regions[0];
 const terrain=(s,p)=>{
  const g=grade(s.o[0]+p[0],s.o[1]+p[1]);return g&&Number.isFinite(g.y)&&!g.key.endsWith(':flat')?g.y:NaN;
 };
 function writer(g){
  const entries={};
  function tri(k,a,b,c){(entries[k]??=[]).push(...a,...b,...c)}
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  const at=(p,i,y)=>p3(p,typeof y==='function'?y(p,i):y);
  function cap(k,r,y,holes=[]){
   const q=r.concat(...holes);for(const t of api.triangulate(r,holes))tri(k,...t.map(i=>at(q[i],i,y)));
  }
  function loft(k,r,y,R,Y){
   edges(r).forEach(([a,b],i)=>{const j=(i+1)%r.length;quad(k,at(a,i,y),at(b,j,y),at(R[j],j,Y),at(R[i],i,Y))});
  }
  function block(k,r,y,Y,holes=[]){
   loft(k,r,y,r,Y);for(const u of holes)loft(k,u,y,u,Y);
   cap(k,r,Y,holes);
  }
  function rod(k,a,b,r,s=6){
   const d=b.map((q,i)=>q-a[i]),D=Math.hypot(...d);if(D<.0001)return;
   const x=d.map(v=>v/D),j=Math.abs(x[1])<.8?[0,1,0]:[1,0,0],v=[x[1]*j[2]-x[2]*j[1],x[2]*j[0]-x[0]*j[2],x[0]*j[1]-x[1]*j[0]],V=Math.hypot(...v),u=v.map(n=>n/V);
   const z=[x[1]*u[2]-x[2]*u[1],x[2]*u[0]-x[0]*u[2],x[0]*u[1]-x[1]*u[0]], ring=Array.from({length:s},(_,i)=>u.map((e,n)=>r*(e*Math.cos(i*2*Math.PI/s)+z[n]*Math.sin(i*2*Math.PI/s))));
   const pt=(p,q)=>p.map((n,i)=>n+ring[q][i]);for(let i=0;i<s;i++){const j=(i+1)%s;quad(k,pt(a,i),pt(a,j),pt(b,j),pt(b,i))}
  }
  function graph(r,a,b,k,y,Y,offset=0){
   const L=len(a,b);if(L<.09)return null;
   const d=[(b[0]-a[0])/L,(b[1]-a[1])/L];
   const P=(s,h,off)=>[a[0]+s*d[0]+off*d[1],h,a[1]+s*d[1]-off*d[0]];
   const plate=(k,u,v,y,Y,q=.03)=>quad(k,P(u,y,q),P(v,y,q),P(v,Y,q),P(u,Y,q));
   return {L,P,plate};
  }
  function finish(){
   for(const [k,positions]of Object.entries(entries)){
    if(!positions.length)continue;
    const geometry=new BufferGeometry();geometry.setAttribute('position',new Float32BufferAttribute(positions,3));geometry.computeVertexNormals();geometry.computeBoundingSphere();
    const o=new Mesh(geometry,material[k]);o.receiveShadow=true;o.name=g.name+'｜'+k;g.add(o);
   }
  }
  return {tri,quad,cap,loft,block,rod,graph,finish};
 }
 const apron=(w,b,y,B,k='granite')=>w.block(k,b.r,B-.26,y,b.holes);
 function art(w,b,y,B,detail){
  const r=b.r,c=b.c,side=b.kind==='arts';
  if(side){
   apron(w,b,y+.2,B,'concrete');w.block('steel',r,y+.2,y+2.0);
   const U=shrink(r,c,.98),V=U.map(([x,z],i)=>[x,z]);
   w.loft('concrete',r,y+2,U,(_,i)=>y+6.1+Math.cos(i*.95)*1.35);w.cap('granite',V,(_,i)=>y+6.1+Math.cos(i*.95)*1.35);
   edges(r).forEach(([a,q])=>{
    const W=w.graph(r,a,q);if(!W||W.L<3)return;const {L,plate}=W;
    const n=Math.max(1,Math.floor(L/3.35));
    for(let j=0;j<n;j++)plate('dark',(j+.18)*L/n,(j+.8)*L/n,y+.85,y+2.11,.021);
   });
   return;
  }
  const tall=y+b.H,upper=shrink(r,c,.985),inlet=shrink(r,c,.88),deck=y+7.1;
  apron(w,b,y+.18,B,'concrete');
  w.block('dark',inlet,y+.18,deck);
  edges(upper).forEach(([a,q],i)=>{
   const W=w.graph(r,a,q);if(!W||W.L<3)return;const {L,P,plate}=W;
   const N=Math.max(2,Math.floor(L/4));
   for(let j=0;j<=N;j++){
    if(j===N&&i%2)continue;
    const u=Math.min(L-.4,Math.max(.4,j*L/N)),v=P(u,0,-1.1);
    const Sq=circle([v[0],v[2]],.34,.34,6);
    w.block(j%3?'concrete':'steel',Sq,y+.2,deck+.2);
   }
   const cols=Math.max(2,Math.floor(L/(detail?.33:.75)));
   for(let j=0;j<cols;j++){
    const u=(j+.5)*L/cols,noise=Math.sin(i*4.81+j*.64)+.34*Math.cos(j*2.18),h=tall-.97+noise*.61,lo=deck+1.1+Math.sin(j*.33+i)*.66;
    const out=.05+.17*Math.cos(j*.52+i);
    w.rod(j%5===0?'aluminum':'silver',P(u,lo,out),P(u+.015,h,out+.027),detail?.102:.108,detail?6:5);
   }
   const div=Math.max(1,Math.floor(L/2.8));
   for(let j=1;j<div;j++)plate('aluminum',j*L/div-.035,j*L/div+.035,deck+.48,tall-.72,-.17);
   for(let f=1;f<7;f++)plate('concrete',0,L,deck+f*4.48,Math.min(tall-.70,deck+f*4.48+.14),-.11);
  });
  w.block('glass',shrink(r,c,.970),deck,tall-.93);
  w.block('silver',shrink(r,c,.974),tall-.93,tall-.30);
  w.block('concrete',shrink(r,c,.971),tall-.3,tall);
 }
 function library(w,b,y,B,detail){
  const r=b.r,c=b.c,top=y+49.5;
  apron(w,b,y+.18,B,'concrete');
  const ground=shrink(r,c,.986),core=shrink(r,c,.87);
  w.block('dark',core,y+.19,top-.65);
  w.block('glass',ground,y+.2,y+8.4);
  const breadth=(i)=>[.977,.945,.966,.997,.935,.961,.982,.917,.954,.923][i];
  for(let i=0;i<10;i++){
   const R=shrink(r,c,breadth(i)),H0=i===0?y+.21:y+8.5+(i-1)*4.45,H1=i===9?top:H0+(i===0?8.30:4.39),edgeH=i===0?.47:i===9?.67:.38;
   if(i)w.block(i%3?'glass':'dark',shrink(R,c,.967),H0,H1-edgeH);
   w.block(i%2?'ivory':'silver',R,H1-edgeH,H1);
   for(const [a,q]of edges(R)){
    const W=w.graph(R,a,q);if(!W||W.L<1.2)continue;const {L,plate,P}=W;
    const n=Math.max(1,Math.round(L/(detail?3.8:5.4)));
    for(let j=0;j<n;j++){
     const u=j*L/n,min=.11,max=Math.min(.49,L/n*.32),s=j%5===2?max:min,base=H0+.055,upper=H1-edgeH;
     plate(j%4===1?'silver':j%4===2?'warm':'aluminum',u+.08,Math.min(L,u+s+.08),base,upper,.04);
     if(i>0&&j%3===1)plate('dark',u+s+.14,(j+1)*L/n-.1,base+.45,base+1.3,.012);
     if(i===0&&detail)w.rod('ivory',P(u+.16,H0,-.33),P(u+.16,H1,-.33),.085,6);
    }
   }
  }
  w.block('concrete',shrink(r,c,.57),top-.18,top);
 }
 // Roof ridges follow the longest architectural axis of the confirmed outline.
 function pitch(w,finish,r,holes,c,y,Y,bowed){
  const [a,b]=edges(r).sort((i,j)=>len(...j)-len(...i))[0],L=len(a,b);
  const d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-d[1],d[0]],proj=p=>[(p[0]-c[0])*d[0]+(p[1]-c[1])*d[1],(p[0]-c[0])*n[0]+(p[1]-c[1])*n[1]];
  const normal=(u,v)=>[c[0]+u*d[0]+v*n[0],c[1]+u*d[1]+v*n[1]];
  const [x,z,X,Z]=bounds(r.map(proj));
  const ridge=(p,t)=>{
   const [u,v]=proj(p),U=mix((x+X)/2,u,.57+(1-t)*.43);
   return normal(U,mix((z+Z)/2,v,1-t*.984));
  };
  const R1=r.map(p=>ridge(p,.44)),R2=r.map(p=>ridge(p,.78)),R3=r.map(p=>ridge(p,.97)),eave=(p,i)=>y+(bowed?Math.pow(Math.abs(i%4-1.5)/1.5,2)*.28:0);
  w.loft(finish,r,eave,R1,y+(Y-y)*.31);
  w.loft(finish,R1,y+(Y-y)*.31,R2,y+(Y-y)*.71);
  w.loft(finish,R2,y+(Y-y)*.71,R3,Y);
  w.cap(finish,R3,Y);
  const p=normal(mix(x,X,.23),(z+Z)/2),q=normal(mix(x,X,.77),(z+Z)/2);
  if(len(p,q)>.4)w.rod(bowed?'red':'woodgray',p3(p,Y+.11),p3(q,Y+.11),.09,6);
 }
 function windows(w,R,y,Y,detail,stone,columns=1){
  edges(R).forEach(([a,b])=>{
   const W=w.graph(R,a,b);if(!W||W.L<1.05)return;const {P,L,plate}=W;
   const N=Math.max(1,Math.round(L/(stone?2.18:2.57))),d=L/N;
   for(let j=0;j<N;j++){
    const x=d*j,frame=stone?'red':'wood',glass=stone?'lime':'paper',start=y+(Y-y)*.21,end=Y-(Y-y)*.20;
    plate(frame,x+.08,x+.25,y,Y,.04);
    plate(frame,x+d*.29,x+d*.82,start,end,.045);plate(glass,x+d*.32,x+d*.79,start+.08,end-.08,.049);
    if(stone){
     const u=x+d*.555,s=Math.min(.29,d*.14),v=(start+end)*.5,pts=Array.from({length:8},(_,i)=>[u+Math.sin(Math.PI*i/4)*s,v+Math.cos(Math.PI*i/4)*s]);
     for(let i=0;i<pts.length;i++)w.rod(frame,P(...pts[i],.064),P(...pts[(i+1)%pts.length],.064),.037,5);
    }
    if(detail){
     for(let i=1;i<5;i++){
      const p=mix(x+d*.32,x+d*.79,i/5);plate(frame,p,p+.028,start+.07,end-.07,.054);
     }
     for(let i=1;i<3;i++){
      const h=mix(start+.07,end-.07,i/3);plate(frame,x+d*.30,x+d*.81,h,h+.031,.063);
     }
    }
    if(!stone){
     for(let i=0;i<Math.min(6,Math.round(d*3));i++){
      const q=x+d*.13+i*.19;
      if(q+d*.12<x+d*.94)plate('woodgray',q,q+.022,y+.1,start-.07,.038);
     }
    }
   }
  });
 }
 function garden(w,b,y,B,detail){
  const r=b.r,c=b.c,kind=b.kind,pav=kind==='pavilion',court=kind==='court',j=kind==='garden2'?2:1;
  const H=y+b.H,ey=H-(j===1?1.42:1.72),base=y+.33;
  apron(w,b,base,B,'granite');
  const walls=pav?null:shrink(r,c,.978),holes=b.holes;
  if(walls){w.block('lime',walls,base,ey,holes);w.loft('red',r,base,r,base+.31);w.loft('red',r,ey-.17,r,ey)}
  const floor2=j===2?base+(ey-base)*.5:base;
  if(!pav){
   if(j===2){
    windows(w,r,base,floor2,detail,true);w.loft('red',r,floor2-.08,r,floor2+.13);
   }
   windows(w,r,floor2,ey-.25,detail,true);
   for(const h of holes)windows(w,h,base,ey-.2,detail,true);
  }else{
   for(const p of shrink(r,c,.78)){
    w.block('red',circle(p,.086,.086,6),base,ey);
   }
  }
  // For the multi-ring hall, preserve a true opening and cover the ring by attached side ridges.
  if(court&&holes.length){
   const h=holes[0],C=avg(h);
   w.cap('tile',r,ey,holes);
   edges(r).forEach(([a,b])=>{
    const A=lerp(a,C,.13),B=lerp(b,C,.13),p=lerp(a,C,.38),q=lerp(b,C,.38);
    const upper=[A,B,q,p];if(upper.every(P=>pin(P,r)&&!holes.some(H=>pin(P,H)))){
     w.loft('tile',upper,ey,[lerp(A,p,.35),lerp(B,q,.35),lerp(q,B,.35),lerp(p,A,.35)],H);
    }
   });
  }else pitch(w,'tile',r,holes,c,ey,H,true);
  if(detail)for(const [a,b]of edges(r)){
   const n=Math.floor(len(a,b)/.58);
   for(let i=0;i<n;i++){
    const p=lerp(a,b,(i+.5)/n),q=lerp(p,c,.25);
    w.rod('red',p3(p,ey+.09),p3(q,ey+(H-ey)*.2),.043,5);
   }
  }
 }
 function japanese(w,b,y,B,detail){
  const r=b.r,c=b.c,kind=b.kind,main=kind==='hall',prince=kind==='prince',four=kind==='four';
  const H=y+b.H,ey=H-(main?1.8:1.59),base=y+(main?.4:.55);
  apron(w,b,base,B,kind==='service'?'grit':'granite');
  w.block(main?'grit':kind==='service'?'concrete':'wood',shrink(r,c,.973),base,ey);
  if(main){
   for(let i=0;i<3;i++){
    const y1=mix(base,ey,i/3),y2=mix(base,ey,(i+1)/3);
    windows(w,r,y1,y2,detail,true);w.loft('grit',r,y2-.18,r,y2);
   }
   w.block('slate',r,ey,H);
  }else{
   windows(w,r,base,ey,detail,false);
   if(prince||four)for(const [a,b]of edges(r)){
    const W=w.graph(r,a,b);if(!W||W.L<3)continue;
    const {L,P,plate}=W,N=Math.ceil(L/2.7);
    plate('woodgray',0,L,ey-.24,ey+.03,.017);
    for(let i=0;i<N;i++){
     const p=P((i+.5)*L/N,base,.055);
     w.block('woodgray',circle([p[0],p[2]],.082,.082,6),base,ey-.05);
    }
   }
   if(four){
    // Existing shared outer shell; divide the long axis into four roof bays without extra footprints.
    const [a,b]=edges(r).sort((u,v)=>len(...v)-len(...u))[0],L=len(a,b),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-d[1],d[0]],to=q=>[(q[0]-c[0])*d[0]+(q[1]-c[1])*d[1],(q[0]-c[0])*n[0]+(q[1]-c[1])*n[1]],back=(s,t)=>[c[0]+s*d[0]+t*n[0],c[1]+s*d[1]+t*n[1]],box=bounds(r.map(to));
    const slice=(p,v,dir,grid)=>grid.flatMap((a,i)=>{
     const b=grid[(i+1)%grid.length],A=dir*(a[0]-p)>=0,B=dir*(b[0]-p)>=0;
     return A?(B?[a]:[a,[p,mix(a[1],b[1],(p-a[0])/(b[0]-a[0]))]]):(B?[[p,mix(a[1],b[1],(p-a[0])/(b[0]-a[0]))]]:[]);
    });
    for(let i=0;i<4;i++){
     const rr=slice(mix(box[0],box[2],(i+1)/4),1,-1,slice(mix(box[0],box[2],i/4),1,1,r.map(to))).map(p=>back(...p));
     if(rr.length>2)pitch(w,'slate',rr,[],avg(rr),ey,H-(i%2*.15),false);
    }
   }else pitch(w,'slate',r,[],c,ey,H,prince);
  }
 }
 function ruin(w,b,s,y){
  const r=b.r,c=b.c,G=p=>terrain(s,p),rim=sample(r,3.3);
  // No enclosed floors, tunnels, pit markers, ramps or navigable connections are invented.
  const levels=rim.map(G).sort((a,b)=>a-b),steps=4,Z=bounds(r);
  const terrace=p=>{
   const v=(p[1]-Z[1])/Math.max(1,Z[3]-Z[1]),i=Math.min(steps-1,Math.max(0,Math.floor(v*steps)));
   return Math.max(G(p)+.29,levels[Math.round(i*(levels.length-1)/(steps-1))]+.19);
  };
  w.loft('shade',rim,p=>G(p)-.18,rim,terrace);
  // Individual open pads: triangulation does not bridge hillsides with a uniform roof.
  for(const [a,b2]of edges(rim)){
   const p=lerp(a,c,.12),q=lerp(b2,c,.12),T=[a,b2,q,p];
   if(T.map(G).every(Number.isFinite))w.cap('ruin',T,terrace);
  }
  edges(rim).forEach(([a,b2],j)=>{
   if(j%8===3||j%9===4)return;
   const h=Math.min(b.H*.74,1.12+(j%7)*.44),T=terrace(a),U=terrace(b2),p=lerp(a,c,.044),q=lerp(b2,c,.044);
   w.quad(j%5===1?'moss':'ruin',p3(a,T),p3(b2,U),p3(b2,U+h),p3(a,T+h));
   w.quad('shade',p3(p,T),p3(q,U),p3(q,U+h),p3(p,T+h));
   w.quad('grit',p3(a,T+h),p3(b2,U+h),p3(q,U+h),p3(p,T+h));
   if(j%3===0){
    const O=lerp(lerp(a,b2,.40),c,.15),v=G(O);if(!Number.isFinite(v))return;
    w.block('ruin',circle(O,.43,.40,5),v-.03,v+.93+j%6*.71);
   }
  });
 }
 function gardenSetting(w,s){
  const G=p=>terrain(s,p);
  for(const {r,c}of s.water){
   const g=[c,...sample(r,4)].map(G);
   if(!g.every(Number.isFinite))continue;
   // Purely graphical water surface; original shorelines, bridges and paths stay in place.
   const y=p=>G(p)+.09;
   w.cap('water',r,y);
  }
  for(const {c,dims:[L,D,H]}of s.rock){
   const clusters=[[-.37,.06,.83],[-.17,-.20,.98],[.04,.08,1],[.24,-.12,.78],[.40,.10,.64]];
   clusters.forEach(([x,z,f],j)=>{
    const q=[c[0]+x*L,c[1]+z*D],r=circle(q,L*(.145+(j%3)*.025),D*(.42-(j%3)*.045),8,j*.48),GZ=[q,...r].map(G);
    if(!GZ.every(Number.isFinite))return;
    if(s.buildings.some(b=>r.some(p=>pin(p,b.r))))return;
    const y=Math.max(...GZ),R1=shrink(r,[q[0]-.28,q[1]+.24],.84),R2=shrink(R1,[q[0]-.14,q[1]-.2],.48),p=shrink(R2,q,.31);
    w.loft(j===2?'grit':'granite',r,Math.min(...GZ)-.10,R1,y+f*H*.42);
    w.loft('granite',R1,y+f*H*.42,R2,y+f*H*.81);
    w.loft(j%2?'moss':'grit',R2,y+f*H*.81,p,y+f*H);w.cap(j%2?'moss':'grit',p,y+f*H);
   });
  }
 }
 const panel=document.createElement('details');panel.id='ntpculture-panel';panel.className='county-audit';
 panel.innerHTML=`<summary>新北五處文化地標｜鶯歌、板橋、瑞芳</summary>
 <div style="display:flex;flex-wrap:wrap;gap:6px"><select id="ntpculture-select" aria-label="新北文化地標定位" style="flex:1;min-width:140px;max-width:100%"></select><button type="button" id="ntpculture-go">前往</button></div>
 <label style="display:flex;gap:6px;min-height:36px;align-items:center"><input id="ntpculture-enabled" type="checkbox" checked>精細建物及遺構</label>
 <label style="display:flex;gap:6px;min-height:36px;align-items:center"><input id="ntpculture-setting" type="checkbox" checked>林園池景與假山</label>
 <small id="ntpculture-info" style="color:#ccebef;display:block;line-height:1.55"></small>
 <div role="status" id="ntpculture-status" style="font-size:12px;color:#f3d8a6;margin:5px 0"></div>
 <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" id="ntpculture-parking">附近停車定位</button><button type="button" id="ntpculture-google">Google 3D 對照</button></div>
 <small>周邊道路、車站、路外停車與設施沿用新北市圖層。<a href="./data/ntpculture/README.md" target="_blank" rel="noopener" style="color:#9edbf2">來源與限制</a></small>`;
 document.getElementById('county-layer-status').after(panel);
 const el=k=>document.getElementById('ntpculture-'+k),sel=el('select'),toggle=el('enabled'),setting=el('setting');
 for(const [k,title]of Object.entries(labels))sel.add(new Option(title,k));
 function focus(k='art'){
  if(!Object.hasOwn(foci,k))k='art';
  const [lon,lat,h,targetAbove,x,z,terrainHint]=foci[k];sel.value=k;panel.open=true;el('info').textContent=desc[k];
  if(k==='ruinslook'){
   const R=foci.ruins;
   go({lon:R[0],lat:R[1],height:R[2],targetAbove:11,terrainHint:R[6],cameraPoint:[lon,lat],eyeAboveGround:7});
  }else go({lon,lat,height:h*(innerWidth<650?1.13:1),targetAbove,approach:[x,z],terrainHint});
 }
 el('info').textContent=desc.art;
 sel.onchange=el('go').onclick=()=>focus(sel.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('parking').onclick=()=>{
  const s=parent(sel.value),row=s.parking.find(v=>v[0]===sel.value)||s.parking[0];if(!row)return;
  const [,no,district,n,lon,lat,kind,d]=row,f=foci[sel.value];
  el('info').textContent='新北市交通局停車座標｜'+district+'・'+n+'（'+no+'）約 '+d+' 公尺。'+(kind==='underground'?'地下停車，不建地面量體。':'')+'僅供定位，非入口或即時空位。';
  go({lon,lat,height:88,targetAbove:2});
 };
 function dispose(g){if(g){g.removeFromParent();for(const o of g.children)o.geometry.dispose()}return null}
 function group(s,name){
  const g=new Group();g.name=name;g.position.set(s.o[0],0,s.o[1]);return g;
 }
 const draw=(g,s,b,B,y,detail)=>{
  const w=writer(g);
  if(b.kind==='art'||b.kind==='arts')art(w,b,y,B,detail);
  else if(b.kind==='library')library(w,b,y,B,detail);
  else if(s.key==='lin')garden(w,b,y,B,detail);
  else if(s.key==='ruins')ruin(w,b,s,y);
  else japanese(w,b,y,B,detail);
  w.finish();
 };
 let rev=0,next=0,vs=[],status='';
 function update(force=false){
  const now=performance.now();if(now<next&&!force)return;next=now+220;
  const t=m.controls.target,dist=m.camera.position.distanceTo(t),render=toggle.checked&&state.buildings&&document.querySelector('[data-ntpcity="buildings"]')?.checked!==false;
  const view=dist<1600&&!m.studio?.rail?.isolated,c=[t.x,t.z],old=vs.map(b=>b.id).join();vs=[];
  for(const s of regions){
   const near=view&&len(c,s.o)<=Math.min(515,dist*.77+168),detail=dist<255;
   let count=0;
   for(const b of s.buildings){
    const H=near&&render?b.probes.map(p=>terrain(s,p)):[];
    const show=H.length&&H.every(Number.isFinite),hash=show?H.map(a=>Math.round(a*30)).join(',')+'|'+detail:'';
    if(hash!==b.hash||show&&!b.group){
     b.group=dispose(b.group);
     if(show){
      const g=group(s,b.name+'｜公開外觀');const ranks=H.toSorted((a,b)=>a-b),lowest=ranks[0],floor=ranks[Math.floor((ranks.length-1)*.72)];
      g.userData={id:b.id,datum:floor,bottom:lowest-.26,samples:ranks.length};draw(g,s,b,lowest,floor,detail);
      if(g.children.length){b.group=g;root.add(g)}
     }
     b.hash=hash;
    }
    if(b.group){vs.push(b);count++}
   }
   s.count=count;
   if(s.key==='lin'){
    const H=near&&setting.checked?[...s.water.flatMap(a=>a.r),...s.rock.map(r=>r.c)].map(p=>terrain(s,p)):[];
    const hash=H.length&&H.every(Number.isFinite)?H.map(y=>Math.round(y*30)).join('|'):'';
    if(hash!==s.hash||hash&&!s.aux){
     s.aux=dispose(s.aux);
     if(hash){const g=group(s,'林園｜原池岸與假山外觀示意'),w=writer(g);gardenSetting(w,s);w.finish();if(g.children.length){root.add(g);s.aux=g}}
     s.hash=hash;
    }
   }
  }
  root.visible=!!root.children.length;
  if(old!==vs.map(b=>b.id).join())rev++;
  const picked=parent(sel.value),txt=render?(picked.count?'已載入 '+picked.count+' 個地上外框或遺構。':view&&len(c,picked.o)<515?'等候可靠地形，暫不遮罩原圖。':'靠近所選地標才載入。'):'精細地標暫不顯示，保留原圖層。';
  if(status!==txt){status=txt;el('status').textContent=txt}
 }
 toggle.onchange=setting.onchange=()=>update(true);
 const canonical=x=>String(x).replace(/^(?:osm)?[-_:]?(?:relation|way)[-_:]?/,'').replace(/[^0-9]/g,'');
 function maskRow(row){
  if(!vs.length||!row.pts?.length)return false;
  const id=canonical(row.id),closest=vs.filter(b=>row.x>=b.box[0]-2&&row.x<=b.box[2]+2&&row.z>=b.box[1]-2&&row.z<=b.box[3]+2);
  if(closest.some(b=>canonical(b.id)===id))return true;
  const body=b=>pin([row.x,row.z],b.world[0])&&!b.world.slice(1).some(h=>pin([row.x,row.z],h));
  return closest.some(b=>{
   if(!body(b))return false;
   const [a,z,A,Z]=row.box||bounds(row.pts);
   if((A-a)*(Z-z)<.5)return false;
   let hit=0,total=0;
   for(let i=0;i<7;i++)for(let j=0;j<7;j++){
    const p=[mix(a,A,(i+.5)/7),mix(z,Z,(j+.5)/7)];if(!pin(p,row.pts)||(row.holes||[]).some(h=>pin(p,h)))continue;
    total++;if(pin(p,b.world[0])&&!b.world.slice(1).some(h=>pin(p,h)))hit++;
   }
   return total>0&&hit/total>.72;
  });
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected:sel.value,active:vs.map(b=>b.id),details:regions.map(s=>({key:s.key,n:s.count||0,garden:!!s.aux})),visible:root.visible,revision:rev})};
}
globalThis.A21NtpCultureLandmarks={install};
})();
