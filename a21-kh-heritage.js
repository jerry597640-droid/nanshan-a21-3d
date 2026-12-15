/* A21 高雄文化與街廓｜Three.js 龍虎塔、新舊地形與果貿。
 * Geometry from open public data and manually authored details, not Google.
 * © OpenStreetMap contributors. Attribution and limitations: data/khheritage/README.md. */
(()=>{
'use strict';
const data={"lotus":{"parts":[["81161399","虎塔",7,[120.2924445,22.6803848],[[120.2923655,22.6803914],[120.2923848,22.6804329],[120.2924072,22.680424],[120.2924246,22.6804336],[120.2924268,22.6804561],[120.2924512,22.6804541],[120.2924756,22.6804521],[120.2924735,22.6804297],[120.2924888,22.6804173],[120.2925125,22.6804224],[120.292518,22.6804003],[120.2925235,22.6803783],[120.2924997,22.6803733],[120.2924917,22.680356],[120.2925042,22.6803367],[120.2924622,22.6803135],[120.2924496,22.6803329],[120.2924293,22.6803345],[120.2924133,22.6803175],[120.2923764,22.6803473],[120.2923925,22.6803644],[120.2923881,22.6803823]]],["81161400","龍塔",7,[120.2925139,22.6805677],[[120.2924349,22.6805742],[120.2924542,22.6806158],[120.2924766,22.6806068],[120.292494,22.6806165],[120.2924962,22.680639],[120.292545,22.6806349],[120.2925429,22.6806125],[120.2925582,22.6806002],[120.292582,22.6806052],[120.2925929,22.6805611],[120.2925691,22.6805561],[120.2925611,22.6805388],[120.2925736,22.6805195],[120.2925526,22.6805079],[120.2925316,22.6804963],[120.292519,22.6805157],[120.2924987,22.6805174],[120.2924827,22.6805004],[120.2924644,22.6805152],[120.2924458,22.6805301],[120.2924619,22.6805473],[120.2924575,22.6805652]]],["1120989224","龍口",1,[120.2924296,22.6805434],[[120.2923557,22.6805801],[120.2923606,22.6805925],[120.2923655,22.6806049],[120.2924071,22.6805888],[120.2924366,22.6805656],[120.2924458,22.6805301],[120.2924644,22.6805152],[120.2924827,22.6805004],[120.292538,22.6804891],[120.292481,22.6804823],[120.2924299,22.6805132],[120.2924192,22.6805474],[120.2923959,22.6805653]]],["1120989225","虎口",1,[120.2923838,22.6804644],[[120.292302,22.6804604],[120.2923072,22.680472],[120.2923123,22.6804838],[120.29236,22.6804734],[120.2924135,22.6804778],[120.2924599,22.6804753],[120.2924756,22.6804521],[120.2924512,22.6804541],[120.2924268,22.6804561],[120.2923994,22.6804515],[120.2923684,22.6804478],[120.2923315,22.6804518]]]],"lines":{"81161402":[[120.292246,22.680495],[120.2921646,22.6805266],[120.2921635,22.6805417],[120.2922732,22.6806223],[120.2922955,22.6806144]],"592379017":[[120.2925505,22.6804794],[120.292531,22.6804227]],"812382052":[[120.2918378,22.6806973],[120.2918552,22.6806962],[120.2918729,22.6807],[120.2919248,22.6807356],[120.2919389,22.680621],[120.2920389,22.6806958],[120.2920514,22.6805739],[120.2921554,22.6806551],[120.2921635,22.6805417]],"1120989227":[[120.2922955,22.6806144],[120.2923606,22.6805925]],"1120989229":[[120.2923072,22.680472],[120.292246,22.680495]],"1263192651":[[120.292518,22.6804003],[120.2925238,22.6804018]],"1263192652":[[120.2925238,22.6804018],[120.292531,22.6804227]],"1263192653":[[120.2925576,22.6805],[120.2925505,22.6804794]],"1263192654":[[120.2925526,22.6805079],[120.2925576,22.6805]]},"foci":{"lotus":[120.29245,22.68049,68,12,-1.02,1.26,13.8]},"parking":[["93480359","OSM 停車範圍 93480359",[120.2918252,22.6798319]],["1593452487","OSM 停車範圍 1593452487",[120.2920389,22.6821398]]],"lotids":["93480359","1593452487"]},"consulate":{"parts":[["205060859","打狗英國領事館官邸",2,[120.2669853,22.6187957],[[120.2668817,22.6187517],[120.2669761,22.6189292],[120.2670551,22.6188933],[120.2670026,22.6187946],[120.2670839,22.6187577],[120.2670421,22.618679],[120.2669776,22.6187083]]],["263949136","打狗英國領事館文化園區(山下辦公室)",1,[120.2673552,22.6178192],[[120.2672488,22.6179296],[120.2673385,22.6179471],[120.2673622,22.6178433],[120.2674579,22.6178619],[120.2674831,22.6177513],[120.2673906,22.6177334],[120.2672978,22.6177152]]]],"lines":{"263949128":[[120.2670128,22.6185126],[120.2670019,22.6184491],[120.2670177,22.6184086],[120.2670725,22.6183988],[120.2671318,22.6184325],[120.2671381,22.6183323],[120.2671625,22.6182977]],"459137018":[[120.267523,22.6176157],[120.2675108,22.6176734],[120.2674444,22.6179866],[120.2673874,22.6180422],[120.2673434,22.6181474],[120.2673076,22.6181775],[120.2672809,22.6182039],[120.267218,22.6182752],[120.2671625,22.6182977]],"459137020":[[120.2671625,22.6182977],[120.267145,22.6182503],[120.2671733,22.6181702]],"459137021":[[120.2672809,22.6182039],[120.2671733,22.6181702],[120.2671964,22.6180797],[120.267229,22.617899],[120.2672893,22.6176462],[120.2675108,22.6176734]]},"foci":{"consulate":[120.26699,22.61854,116,12,-0.29,1.1,20.6],"residence":[120.2669853,22.6187957,49,5,-0.9,1.25,22.3],"office":[120.2673552,22.6178192,58,5,0.45,1.31,5.1]},"parking":[["775991484","國立中山大學西子灣停車場",[120.2661488,22.6189701]],["958433194","OSM 停車範圍 958433194",[120.2684495,22.6179516]]],"lotids":["775991484","958433194"]},"guomao":{"parts":[["327363331","果貿社區管理委員會",1,[120.2884298,22.6709933],[[120.2882914,22.670979],[120.2884235,22.6711217],[120.2885681,22.6710077],[120.2884361,22.670865]]],["232498275","果貿國宅1棟",12,[120.2870468,22.6712032],[[120.286789,22.6707938],[120.2867869,22.6709101],[120.2868023,22.6710345],[120.2868377,22.6711568],[120.2868885,22.6712791],[120.2869526,22.6713871],[120.2870343,22.6715033],[120.2871182,22.671595],[120.2871911,22.6716725],[120.2873922,22.6714707],[120.287264,22.6713361],[120.2871602,22.6711731],[120.2871182,22.6710814],[120.2871118,22.6710562],[120.2871104,22.6710529],[120.2871099,22.6710514],[120.2871096,22.67105],[120.2871093,22.6710485],[120.287109,22.671045],[120.2870939,22.6709855],[120.2870851,22.6708816],[120.2870829,22.6707797]]],["327363318","果貿國宅2棟",12,[120.2869443,22.6701776],[[120.2867947,22.6703299],[120.2868102,22.6703506],[120.2870764,22.6703506],[120.2870904,22.6703325],[120.2870946,22.6700222],[120.2870848,22.6700041],[120.2868116,22.6700067],[120.2867961,22.6700235]]],["232498260","果貿國宅3棟",12,[120.287194,22.6694852],[[120.2867277,22.6696223],[120.2868015,22.6698612],[120.2869397,22.6698275],[120.2871145,22.6697577],[120.2872658,22.6696566],[120.2873859,22.6695579],[120.2874693,22.6694519],[120.2875502,22.6693316],[120.287592,22.6692305],[120.2876207,22.6691414],[120.2873206,22.6690788],[120.2872945,22.6691558],[120.2872658,22.6692281],[120.2872189,22.6693147],[120.2871615,22.6693749],[120.2870989,22.6694327],[120.2870232,22.6694856],[120.2869632,22.6695169],[120.2868876,22.6695603],[120.2868191,22.6695952]]],["232498261","果貿國宅4棟",12,[120.287837,22.6690109],[[120.2876163,22.6689903],[120.2877589,22.6692024],[120.2880577,22.6690314],[120.287915,22.6688193]]],["232498263","果貿國宅5棟",12,[120.2883568,22.6689334],[[120.2880781,22.6686993],[120.2880757,22.6687251],[120.2883926,22.6692685],[120.2884138,22.6692766],[120.2886395,22.6691667],[120.2886427,22.6691444],[120.288314,22.6685936],[120.2882905,22.6685884],[120.288138,22.6686666]]],["232498264","果貿國宅6棟",12,[120.2887751,22.6696374],[[120.2884897,22.6694166],[120.2888206,22.6699823],[120.2888469,22.6699893],[120.2890572,22.6698908],[120.289067,22.6698709],[120.2887312,22.6692942],[120.288703,22.6692855],[120.2884905,22.6693857]]],["232498265","果貿國宅7棟",12,[120.2894475,22.6707526],[[120.2891218,22.6705286],[120.2891294,22.6705507],[120.2892089,22.6706733],[120.2893166,22.6708223],[120.2894322,22.6709743],[120.2895474,22.6710965],[120.2895684,22.6711059],[120.2895877,22.6711032],[120.2897823,22.670913],[120.2896698,22.670799],[120.2895494,22.6706557],[120.2894496,22.6705301],[120.2893641,22.6704],[120.2891369,22.6705127]]],["232498257","果貿國宅8棟",17,[120.2878014,22.6699183],[[120.2873051,22.6701996],[120.2875972,22.6702126],[120.2876259,22.6701283],[120.287678,22.6700561],[120.2877485,22.6700007],[120.2878476,22.6699694],[120.2879389,22.6699574],[120.2880146,22.6699718],[120.2880954,22.6700056],[120.2881555,22.6700705],[120.2883916,22.6698951],[120.288346,22.6698373],[120.2883015,22.6698082],[120.2881815,22.6697456],[120.2880459,22.6696998],[120.2879024,22.6696782],[120.2877433,22.6697046],[120.2875998,22.6697576],[120.2874876,22.6698298],[120.2873882,22.6699398],[120.2873493,22.6700007],[120.2873311,22.6700585],[120.2873076,22.6701235]]],["232498259","果貿國宅9棟",17,[120.2880205,22.6705818],[[120.2875031,22.6706205],[120.2876352,22.6707214],[120.2877375,22.6707747],[120.2878848,22.670796],[120.2880204,22.6707772],[120.2881271,22.670749],[120.28823,22.6707025],[120.2883267,22.6706393],[120.2884018,22.6705637],[120.2884681,22.6704816],[120.2885061,22.6703825],[120.2882185,22.6703127],[120.2882084,22.6703594],[120.2881762,22.6704096],[120.2881331,22.6704474],[120.2880657,22.6704886],[120.2879876,22.6705134],[120.2879169,22.6705158],[120.2878463,22.6705101],[120.2877764,22.670482],[120.2877113,22.6704377]]],["232498278","果貿國宅10棟",15,[120.2887305,22.670831],[[120.288728,22.6706399],[120.288522,22.6708075],[120.28874,22.6710358],[120.2888148,22.6709749],[120.2887678,22.6709257],[120.2888327,22.670873],[120.2888828,22.6709254],[120.288953,22.6708683],[120.2888187,22.6707277]]],["232498279","果貿國宅11棟",15,[120.2890635,22.6711853],[[120.2888013,22.6711131],[120.2890996,22.6714287],[120.2891952,22.6713518],[120.289136,22.6712892],[120.2891686,22.671263],[120.2892339,22.6713321],[120.2893251,22.6712587],[120.2890197,22.6709356],[120.2889338,22.6710047],[120.2890025,22.6710773],[120.2889595,22.671112],[120.2888917,22.6710403]]],["232498277","果貿國宅12棟",15,[120.2882256,22.6712297],[[120.2882184,22.6710099],[120.2879889,22.6712034],[120.2882547,22.6714717],[120.288326,22.6714142],[120.2882513,22.6713388],[120.2883311,22.6712715],[120.2884001,22.6713412],[120.2884799,22.6712739]]],["232498280","果貿國宅13棟",15,[120.2885659,22.6716641],[[120.2882762,22.671608],[120.288584,22.671934],[120.2886852,22.6718527],[120.2886168,22.6717802],[120.2886866,22.6717241],[120.2887557,22.6717974],[120.2888549,22.6717176],[120.2885521,22.671397],[120.2884482,22.6714805],[120.2885107,22.6715467],[120.2884429,22.6716012],[120.2883746,22.6715289]]]],"lines":{},"foci":{"guomao":[120.28809,22.67034,208,15,-0.66,1.14,26.1],"court":[120.287932,22.670242,82,15,0.14,1.85,30.2]},"parking":[["1276780888","OSM 停車範圍 1276780888",[120.2885684,22.6710925]],["1585689272","OSM 停車範圍 1585689272",[120.2876294,22.6695766]],["1585689273","OSM 停車範圍 1585689273",[120.2875925,22.6708371]],["1585689274","OSM 停車範圍 1585689274",[120.2878338,22.6708817]],["1585689275","OSM 停車範圍 1585689275",[120.2882773,22.670852]]],"lotids":["1276780888","1585689272","1585689273","1585689274","1585689275"],"parks":{"232498274":[[120.2877596,22.6702297],[120.2877734,22.6701797],[120.2878038,22.6701364],[120.2878478,22.6701045],[120.2879005,22.6700874],[120.2879574,22.670087],[120.2880112,22.6701038],[120.2880561,22.6701359],[120.2880871,22.6701798],[120.2881009,22.6702307],[120.2880958,22.6702829],[120.2880725,22.6703307],[120.2880335,22.6703689],[120.2879832,22.6703932],[120.2879279,22.6704009],[120.2878728,22.6703918],[120.2878239,22.6703667],[120.2877863,22.6703285],[120.2877641,22.6702812]],"327363315":[[120.2875338,22.6695539],[120.2875952,22.6694435],[120.2876576,22.6693191],[120.2881364,22.6690605],[120.2879493,22.668776],[120.2880243,22.6687314],[120.2885761,22.6697129],[120.2885068,22.6697495],[120.2883641,22.6696179],[120.2881659,22.6695209],[120.2880074,22.6695081],[120.2878152,22.6695008],[120.2876745,22.6695337],[120.2875655,22.6695904]],"327363316":[[120.2885665,22.671301],[120.288748,22.6711611],[120.2890799,22.6715276],[120.2888984,22.6716675]]}}};
const palette={
 tile:[0xb05d30,.13,.66],amber:[0xf2b847,.2,.57],red:[0xa82c29,.14,.68],
 brick:[0xa7553c,.08,.83],coral:[0xbf876c,.06,.89],pale:[0xd5c1a2,.07,.87],
 mortar:[0xb1aea1,.03,.86],stone:[0x7b7773,.04,.93],glass:[0x354955,.2,.45],
 dark:[0x332a26,.06,.87],bamboo:[0x3e5145,.1,.58],ivory:[0xf2e4be,.05,.84],
 gold:[0xd8993a,.19,.62],grass:[0x556e47,.04,.86],
 jade:[0x508e5a,.16,.59],stripe:[0x394432,.04,.88],
 turquoise:[0x4f8387,.19,.56],clay:[0x935c45,.04,.88]
};
const labels={lotus:'左營龍虎塔',consulate:'打狗英國領事館文化園區',residence:'山上官邸',office:'山下辦公室與巡捕區',guomao:'果貿社區',court:'果貿第 8、9 棟與中庭'};
const descriptions={
 lotus:'2025 年修復後外觀：七層雙塔、橙瓦紅柱、龍虎塑像與九曲橋。模型尺度與水位為示意。',
 consulate:'國定古蹟：山上官邸、山下辦公室及相連古道。紅磚、拱廊與斜瓦頂；山下巡捕區依調查規模作外部示意。',
 residence:'山上官邸的紅磚拱廊、四坡頂與石基，不含室內。',
 office:'山下辦公室四坡瓦頂、拱廊，巡捕區僅作外觀示意，未確認其獨立外框。',
 guomao:'1985 年國宅，13 棟公開外框及管理會；陽台、牆面與樓高為外觀示意，7 棟樓數未核實。',
 court:'第 8、9 棟按 OSM 雙弧輪廓建模，保留中央公園；不含住戶資料。'
};
const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t));
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const edges=r=>r.map((p,i)=>[p,r[(i+1)%r.length]]);
const inward=(r,o,t)=>r.map(p=>lerp(o,p,t));
const samples=(r,step)=>edges(r).flatMap(([a,b])=>{
 const n=Math.max(1,Math.ceil(len(a,b)/step));
 return Array.from({length:n},(_,j)=>lerp(a,b,j/n));
});
const circle=(c,x,y,n=12,start=0)=>Array.from({length:n},(_,i)=>{
 const a=start+i*2*Math.PI/n;return [c[0]+Math.cos(a)*x,c[1]+Math.sin(a)*y];
});
const p3=([x,z],y)=>[x,y,z],bounds=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
function pin([x,z],r){
 let q=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const a=r[i],b=r[j];
  if((a[1]>z)!==(b[1]>z)&&x<a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))q=!q;
 }
 return q;
}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids.includes('kh'))return null;
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial}=api;
 const root=new Group();root.name='高雄｜龍虎塔、打狗英國領事館與果貿社區';root.visible=false;m.scene.add(root);
 const mats=Object.fromEntries(Object.entries(palette).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2})]));
 const project=p=>api.geoToWorld(...p);
 const sites=Object.entries(data).map(([id,v])=>{
  const origin=project(v.foci[id].slice(0,2)),local=p=>{const [x,z]=project(p);return [x-origin[0],z-origin[1]]};
  const parts=v.parts.filter(row=>row[0]!=='').map(([osm,title,f,point,r])=>{
   const ring=r.map(local),probes=samples(ring,5),c=local(point);
   return {osm,title,f,ring,c,probes,world:r.map(project),box:bounds(r.map(project))};
  });
  return {...v,id,origin,parts,paths:Object.fromEntries(Object.entries(v.lines).map(([k,r])=>[k,r.map(local)])),foci:v.foci};
 });
 const sitesByID=new Map(sites.map(s=>[s.id,s]));
 const focuses=Object.assign({},...sites.map(s=>s.foci));
 const home=k=>sitesByID.get(k)||sitesByID.get(['residence','office'].includes(k)?'consulate':'guomao');
 function writer(group){
  const vs={};
  function tri(k,a,b,c){(vs[k]??=[]).push(...a,...b,...c)}
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  function cap(k,r,y){
   const at=p=>p3(p,typeof y==='function'?y(p):y);
   for(const [a,b,c]of api.triangulate(r))tri(k,at(r[a]),at(r[b]),at(r[c]));
  }
  function loft(k,r,y,R,Y){
   const at=(p,i,h)=>p3(p,typeof h==='function'?h(p,i):h);
   for(let j=0;j<r.length;j++){const n=(j+1)%r.length;quad(k,at(r[j],j,y),at(r[n],n,y),at(R[n],n,Y),at(R[j],j,Y))}
  }
  function prism(k,r,y,Y){loft(k,r,y,r,Y);cap(k,r,Y)}
  function box(k,a,b,y,h,w){
   const d=len(a,b);if(d<.03)return;
   const n=[(b[1]-a[1])*w/d/2,(a[0]-b[0])*w/d/2],at=(p,s)=>[p[0]+n[0]*s,p[1]+n[1]*s];
   prism(k,[at(a,1),at(b,1),at(b,-1),at(a,-1)],y,y+h);
  }
  function ellipsoid(k,at,y,along,side,h,rotation=0,n=10){
   const row=v=>Array.from({length:n},(_,i)=>{
    const a=i*2*Math.PI/n,x=along*Math.cos(a)*Math.cos(v),z=side*Math.sin(a)*Math.cos(v);
    return [at[0]+x*Math.cos(rotation)-z*Math.sin(rotation),at[1]+z*Math.cos(rotation)+x*Math.sin(rotation)];
   });
   let R=row(-Math.PI/2);
   for(let i=1;i<=6;i++){
    const v=(i/6-.5)*Math.PI,U=row(v);
    loft(k,R,y+h*Math.sin(v-Math.PI/6),U,y+h*Math.sin(v));R=U;
   }
  }
  function finish(){
   for(const [key,list]of Object.entries(vs)){
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(list,3));g.computeVertexNormals();g.computeBoundingSphere();
    const mesh=new Mesh(g,mats[key]);mesh.name=group.name+'｜'+key;mesh.receiveShadow=true;group.add(mesh);
   }
  }
  return {tri,quad,cap,loft,prism,box,ellipsoid,finish};
 }
 function eaves(w,k,r,c,y,top){
  // Retain the visual L plan: distinct hips on the principal roof, wing and porch.
  const i1=inward(r,c,.72),i2=inward(r,c,.37),i3=inward(r,c,.09),d=top-y;
  w.loft(k,r,y,i1,y+.36*d);w.loft(k,i1,y+.36*d,i2,y+.69*d);w.loft(k,i2,y+.69*d,i3,top);w.cap(k,i3,top);
 }
 function pagoda(w,b,F,base,bottom,detail){
  const c=b.c,ori=Math.atan2(b.ring[0][1]-c[1],b.ring[0][0]-c[0])+.05;
  w.prism('mortar',b.ring,bottom,base+.32);
  for(let j=0;j<7;j++){
   const scale=1-j*.085,step=3.75-j*.13,y=base+.32+j*3.75-.065*j*(j-1),r=7.04*scale;
   const cir=d=>circle(c,d,d,12,ori),lip=cir(r*1.03),shaft=cir(r*.68),ey=y+step*.71;
   w.prism('stone',cir(r*.97),y,y+.19);
   w.prism('amber',shaft,y+.19,ey+.10);
   const H=cir(r*.95);
   H.forEach((p,k)=>{
    const q=H[(k+1)%H.length],u=shaft[k],v=shaft[(k+1)%shaft.length];
    w.prism('red',circle(lerp(c,p,.90),.235*scale,.235*scale,7),y+.19,ey);
    w.box('red',p,q,y+.72*scale,.095,.09);
    if(detail){
     for(let n=1;n<5;n++)w.prism('red',circle(lerp(p,q,n/5),.043,.043,5),y+.18,y+.71*scale);
     const a=lerp(lerp(u,v,.25),c,-.013),bb=lerp(lerp(u,v,.75),c,-.013);
     w.box('glass',a,bb,y+.92*scale,step*.37,.09);
    }
   });
   const rimY=(p,k)=>ey-.11+(k%2?.01:.22)*scale;
   w.loft('ivory',lip,(p,i)=>rimY(p,i)-.14,lip,rimY);
   w.loft('tile',lip,rimY,cir(r*.80),ey+.16*scale);
   w.loft('tile',cir(r*.80),ey+.16*scale,cir(r*.41),ey+.88*scale);
   if(detail)for(const [p,q]of edges(lip)){
    for(let i=1;i<5;i++){
     const a=lerp(p,q,i/5),u=lerp(c,a,.4);
     w.box('clay',a,u,ey+.05*scale,.026,.04);
    }
   }
  }
  const crest=base+7*3.75-.065*7*6,at=dy=>circle(c,dy,dy,10);
  w.prism('amber',at(1.33),crest-.5,crest);
  w.loft('gold',at(.38),crest,at(.22),crest+1.05);
  w.ellipsoid('gold',c,crest+1.2,.35,.35,.35);
 }
 function gate(w,b,base,bottom,detail){
  const dragon=b.osm==='1120989224',c=b.c,body=dragon?'jade':'gold',edge='ivory';
  // Head points towards the mapped approach rather than following a generic tower axis.
  const a0=b.ring[0],rot=Math.atan2(a0[1]-c[1],a0[0]-c[0]),fur=(s,n)=>[c[0]+Math.cos(rot)*s-Math.sin(rot)*n,c[1]+Math.sin(rot)*s+Math.cos(rot)*n];
  const shaft=inward(b.ring,c,.87),lenB=Math.max(...b.ring.map(p=>len(p,c))),h=dragon?3.6:3.15;
  w.prism('mortar',b.ring,bottom,base+.16);
  w.loft(body,shaft,base+.19,inward(shaft,c,.68),base+h*.64);
  w.loft(body,inward(shaft,c,.68),base+h*.64,inward(shaft,c,.38),base+h*.82);
  w.cap(body,inward(shaft,c,.38),base+h*.82);
  const head=fur(lenB*.35,0),sn=fur(lenB*.50,0);
  w.ellipsoid(body,head,base+h*.8,1.34,1.15,1.16,rot);
  w.ellipsoid('dark',sn,base+h*.48,.92,.87,.58,rot);
  w.ellipsoid(body,fur(lenB*.48,0),base+h*.25,1.15,1.07,.24,rot);
  w.ellipsoid(dragon?'turquoise':'ivory',fur(lenB*.52,0),base+h*.68,1.13,.98,.27,rot);
  for(const n of [-1,1]){
   w.ellipsoid(edge,fur(lenB*.45,n*.83),base+h*.96,.35,.24,.26,rot);
   w.ellipsoid('dark',fur(lenB*.51,n*.88),base+h*.96,.18,.2,.14,rot);
   w.ellipsoid(dragon?'gold':'gold',fur(lenB*.13,n*.82),base+h*1.13,.34,.27,.46,rot);
   for(let j=0;j<3;j++){
    const p=fur(lenB*.54-j*.20,n*.70),y=base+h*.54;
    w.loft('ivory',circle(p,.10,.10,5),y,circle(p,.032,.032,5),y-.29);
    if(dragon&&detail)w.box('gold',fur(lenB*.54,n*.65),fur(lenB*.70,n*(.91+j*.2)),base+h*.65+j*.10,.035,.06);
   }
  }
  if(detail){
   for(let j=0;j<6;j++){
    const p=fur(-.25-j*.37,0),y=base+h*.69-j*.08;
    w.ellipsoid(dragon?'gold':'stripe',p,y,.1,.7,.17,rot);
   }
  }
 }
 function arcade(w,r,c,y,Y,wall=1.3,inside=.80,brick='brick',detail=true){
  w.prism('dark',inward(r,c,inside),y,Y);
  for(const [a,b]of edges(r)){
   const L=len(a,b),n=Math.max(1,Math.round(L/2.35)),S=L/n;
   if(L<.22)continue;
   const U=[(b[0]-a[0])/L,(b[1]-a[1])/L],P=(s,h,off=0)=>[a[0]+s*U[0]-off*U[1],h,a[1]+s*U[1]+off*U[0]];
   const column=Math.min(.43,S*.24),y0=y+wall;
   for(let j=0;j<n;j++){
    const x=j*S;
    w.box(brick,lerp(a,b,x/L),lerp(a,b,(x+column)/L),y,Y-y,.34);
    const R=(S-column)/2,mid=x+column+R,Ry=Math.min(R,(Y-y0)*.81),cuts=detail?12:7;
    for(let k=0;k<cuts;k++){
     const A=Math.PI*k/cuts,B=Math.PI*(k+1)/cuts,X=mid+R*Math.cos(A),Z=mid+R*Math.cos(B),u=y0+Ry*Math.sin(A),v=y0+Ry*Math.sin(B);
     w.quad(brick,P(X,u),P(Z,v),P(Z,Y),P(X,Y));
     w.quad(brick,P(X,u,.23),P(Z,v,.23),P(Z,Y,.23),P(X,Y,.23));
     w.quad('clay',P(X,u),P(Z,v),P(Z,v,.23),P(X,u,.23));
     if(detail)w.quad(k%3?'coral':'clay',P(X,u,-.012),P(Z,v,-.012),P(Z,v+.13,-.012),P(X,u+.13,-.012));
    }
    if(detail)for(let k=1;k<7;k++){
     const h=y+k*(Y-y)/7;
     w.quad('clay',P(x,h,-.178),P(x+column,h,-.178),P(x+column,h+.022,-.178),P(x,h+.022,-.178));
    }
   }
  }
 }
 function consulate(w,b,base,bottom,detail){
  const r=b.ring,c=b.c,upper=b.osm==='205060859',lo=upper?.48:.72,k=upper?'brick':'brick';
  const y=base+lo,Y=y+(upper?5.12:3.78);
  w.prism('stone',r,bottom,y);
  if(upper){
   const a=y+2.25;
   arcade(w,r,c,y,a,1.02,.76,k,detail);w.prism('clay',r,a,a+.30);
   arcade(w,r,c,a+.30,Y,1.16,.77,k,detail);
  }else arcade(w,r,c,y,Y,1.37,.79,k,detail);
  w.prism('clay',r,Y,Y+.14);
  // Separate the perpendicular L-plan wings without drawing any new outer boundary.
  // The inland lower wing expresses the survey's rear patrol area, not an additional building.
  if(r.length===7){
   const notch=r[upper?3:2],along=r[upper?4:3],A=r[0],B=r[upper?1:6],
         ex=along[0]-notch[0],ez=along[1]-notch[1],ux=B[0]-A[0],uz=B[1]-A[1],
         q=((notch[0]-A[0])*ez-(notch[1]-A[1])*ex)/(ux*ez-uz*ex);
   if(q>.05&&q<.95){
    const split=lerp(A,B,q),wings=upper?[[split,r[1],r[2],r[3]],[r[0],split,r[3],r[4],r[5],r[6]]]:
      [[r[0],r[1],r[2],split],[split,r[2],r[3],r[4],r[5],r[6]]];
    wings.forEach((wing,i)=>{
     const center=wing.reduce((a,p)=>[a[0]+p[0]/wing.length,a[1]+p[1]/wing.length],[0,0]),hi=Y+(upper?2.67:i===0?2.28:2.789);
     eaves(w,i===0&&!upper?'clay':'tile',wing,center,Y+.14,hi);
    });
   }else eaves(w,'tile',r,c,Y+.14,Y+2.67);
  }else eaves(w,'tile',r,c,Y+.14,Y+2.67);
  if(detail){
   for(const [a,b] of edges(r)){
    const L=len(a,b),n=Math.ceil(L/1.15);
    for(let i=0;i<n;i++){
     const B=lerp(a,b,i/n),C=lerp(B,c,.28);
     w.box('clay',B,C,Y+.19,.027,.032);
    }
   }
  }
 }
 function housing(w,b,base,bottom,detail){
  const r=b.ring,c=b.c,lower=b.osm==='327363331',semicircle=['232498257','232498259'].includes(b.osm),h=lower?4.7:3.10*b.f,baseH=lower?.22:3.4,top=base+h,baseMark=base+baseH;
  w.prism('stone',r,bottom,base+.33);
  w.prism('clay',r,base+.33,baseMark);
  w.prism('pale',r,baseMark,top);
  w.loft('coral',r,top,r,top+.55);w.cap('mortar',r,top+.55);
  if(!lower){
   const inset=inward(r,c,.72);
   // Avoid spanning the concave centre: roof screen strips are edge-based.
   for(const [a,d]of edges(inset)){
    const p=lerp(a,d,.2),q=lerp(a,d,.8);
    if([p,q,lerp(p,q,.5)].every(u=>pin(u,r)))w.box('stone',p,q,top+.62,.66,.42);
   }
  }
  for(const [a,d]of edges(r)){
   const L=len(a,d);
   if(L<.4)continue;
   const U=[(d[0]-a[0])/L,(d[1]-a[1])/L],P=(s,y,off)=>[a[0]+s*U[0]-off*U[1],y,a[1]+s*U[1]+off*U[0]];
   const panel=(k,x,X,y,Y,f)=>w.quad(k,P(x,y,f),P(X,y,f),P(X,Y,f),P(x,Y,f));
   const n=Math.max(1,Math.round(L/(detail?3.5:5.4))),u=L/n;
   for(let j=0;j<n;j++){
    const x=j*u;
    if(L>3)panel('glass',x+.37,x+u*.83,base+.8,baseMark-.18,-.035);
    if(!lower)for(let f=1;f<b.f;f++){
     const y=baseMark+(h-baseH)*(f-1)/(b.f-1);
     if(L>2.2)panel('glass',x+.33,x+u*(detail?.70:.76),y+.83,y+2.38,-.063);
     if(detail||semicircle)panel('coral',x+u*.78,x+u*.93,y,y+2.80,-.084);
    }
   }
   for(let f=1;f<b.f;f++){
    const y=baseMark+(h-baseH)*(f-1)/(b.f-1);
    panel(semicircle?'stone':'ivory',0,L,y,y+(semicircle?.27:.17),-.133);
    if((detail||semicircle)&&f%2===0)panel('mortar',0,L,y+.43,y+.64,-.091);
   }
  }
 }
 function zoneGround(s,p){
  const a=grade(s.origin[0]+p[0],s.origin[1]+p[1]);
  return a&&Number.isFinite(a.y)&&!a.key.endsWith(':flat')?a.y:NaN;
 }
 function walk(w,line,found,width,slab,rail='stone',steps=false){
  for(let j=1;j<line.length;j++){
   const a=line[j-1],b=line[j],D=len(a,b),A=found(a,j-1),B=found(b,j);
   if(![A,B].every(Number.isFinite)||D<.04)continue;
   const along=[(b[0]-a[0])/D,(b[1]-a[1])/D],n=[along[1]*width*.5,-along[0]*width*.5];
   const off=(p,k)=>[p[0]+k*n[0],p[1]+k*n[1]],N=steps?Math.max(1,Math.min(60,Math.max(Math.ceil(Math.abs(A-B)/.32),Math.ceil(D/.85)))):Math.max(1,Math.ceil(D/3.7));
   for(let i=0;i<N;i++){
    const s=i/N,t=(i+1)/N,pa=lerp(a,b,s),pb=lerp(a,b,t),u=mix(A,B,s),v=mix(A,B,t),Y=steps?v:u;
    const p=off(pa,1),q=off(pa,-1),r=off(pb,-1),rr=off(pb,1);
    w.quad(slab,p3(p,Y),p3(q,Y),p3(r,v),p3(rr,v));
    w.quad(rail,p3(p,u-.14),p3(p,Y),p3(rr,v),p3(rr,v-.14));
    w.quad(rail,p3(q,u-.14),p3(q,Y),p3(r,v),p3(r,v-.14));
    if(steps&&Math.abs(u-v)>.03)w.quad(rail,p3(p,u-.13),p3(q,u-.13),p3(q,Y),p3(p,Y));
    if(!steps){
     for(const U of [1,-1]){
      const p=off(pa,U),q=off(pb,U);
      w.quad('ivory',p3(p,u),p3(q,v),p3(q,v+.22),p3(p,u+.22));
      w.quad('red',p3(p,u+.56),p3(q,v+.56),p3(q,v+.68),p3(p,u+.68));
      w.prism('red',circle(p,.115,.115,5),u,u+.74);
     }
    }
   }
   if(!steps)w.prism('mortar',circle(b,width*.49,width*.49,14),B-.16,B);
  }
 }
 function nearStreets(s){
  const g=new Group();g.name=labels[s.id]+'｜公開步道及附屬設施外觀';g.position.set(s.origin[0],0,s.origin[1]);return g;
 }
 const element=document.createElement('details');element.id='khheritage-panel';element.className='county-audit';
 element.innerHTML=`<summary>高雄文化地標｜龍虎塔、英國領事館、果貿</summary>
 <div style="display:flex;flex-wrap:wrap;gap:6px"><select id="khheritage-select" aria-label="高雄文化地標定位" style="flex:1;min-width:142px;max-width:100%"></select><button type="button" id="khheritage-go">前往</button></div>
 <label style="display:flex;gap:6px;min-height:36px;align-items:center"><input id="khheritage-exterior" type="checkbox" checked>地標精細外觀</label>
 <label style="display:flex;gap:6px;min-height:36px;align-items:center"><input id="khheritage-walks" type="checkbox" checked>古道、九曲橋與公園細節</label>
 <small id="khheritage-info" style="display:block;color:#c9e9eb;line-height:1.55"></small>
 <div id="khheritage-status" role="status" style="font-size:12px;color:#f4dba6;margin:5px 0"></div>
 <div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" id="khheritage-lot">附近停車定位</button><button type="button" id="khheritage-google">Google 3D 對照</button></div>
 <small>道路、街廓、停車沿用高雄市圖層。<a href="./data/khheritage/README.md" target="_blank" rel="noopener" style="color:#9edbf2">來源與限制</a></small>`;
 document.getElementById('county-layer-status').after(element);
 const el=k=>document.getElementById('khheritage-'+k),sel=el('select'),exterior=el('exterior'),walks=el('walks');
 for(const k in labels)sel.add(new Option(labels[k],k));
 const summaries={lotus:'七層雙塔與龍虎口',consulate:'紅磚官邸及山下辦公區',guomao:'十三棟與管理會外框'};
 function focus(k='lotus'){
  if(!Object.hasOwn(focuses,k))k='lotus';
  const [lon,lat,h,targetAbove,x,z,terrainHint]=focuses[k];sel.value=k;element.open=true;el('info').textContent=descriptions[k];
  go({lon,lat,height:h*(innerWidth<=650?1.13:1),targetAbove,approach:[x,z],terrainHint});
 }
 el('info').textContent=descriptions.lotus;
 sel.onchange=el('go').onclick=()=>focus(sel.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('lot').onclick=()=>{
  const s=home(sel.value),f=focuses[sel.value];
  const p=s.parking.map(v=>[len(project(v[2]),project(f.slice(0,2))),v]).sort((a,b)=>a[0]-b[0])[0];
  if(!p)return;
  const [lon,lat]=p[1][2];el('info').textContent='附近停車定位｜'+p[1][1]+'，約 '+Math.round(p[0])+' 公尺。僅圖資定位，不等於入口、開放或即時車位。';
  go({lon,lat,height:83,terrainHint:f[6],targetAbove:1});
 };
 function dispose(obj){
  if(obj){obj.removeFromParent();for(const m of obj.children)m.geometry.dispose()}
  return null;
 }
 const valid=a=>a.every(Number.isFinite);
 const ids=new Set(),all=[];
 let maskVersion=0,timeout=0,message='';
 function update(force=false){
  const now=performance.now();if(now<timeout&&!force)return;timeout=now+180;
  const t=m.controls.target,range=m.camera.position.distanceTo(t),globalBuilding=state.buildings&&document.querySelector('[data-khcity="buildings"]')?.checked!==false;
  const vis=range<1380&&!m.studio?.rail?.isolated,near=(s)=>vis&&len(s.origin,[t.x,t.z])<=Math.min(600,range*.72+160);
  const old=all.map(b=>b.osm).join(',');all.length=0;ids.clear();
  for(const s of sites){
   const shown=near(s),G=p=>zoneGround(s,p),bld=shown&&globalBuilding&&exterior.checked,path=shown&&walks.checked;
   const detail=range<335, bInfo=s.parts.map(b=>{
    if(!bld&&!path)return null;
    const A=b.probes.map(G);
    return valid(A)?{lo:Math.min(...A),hi:A.sort((a,b)=>a-b)[Math.floor(.70*(A.length-1))],peak:Math.max(...A)}:null
   });
   const key=bld?bInfo.map(e=>e?[e.lo,e.hi,e.peak].map(h=>Math.round(h*30)).join('_'):'?').join('|')+'|'+detail:'';
   let lotusTop=10;
   if(s.id==='lotus'&&bInfo.every(Boolean))lotusTop=Math.max(...bInfo.map(q=>q.peak))+.12;
   if(s.key!==key||key&&!s.build){
    s.build=dispose(s.build);s.active=[];
    if(key&&bInfo.some(Boolean)){
     const g=nearStreets(s);g.name=labels[s.id]+'｜經比對公開外框';
     const w=writer(g);
     s.parts.forEach((b,i)=>{
      const q=bInfo[i];if(!q)return;
      if(s.id==='lotus'&&!bInfo.every(Boolean))return;
      const base=s.id==='lotus'?lotusTop:q.hi,bottom=q.lo-.35;
      if(s.id==='lotus'){
       if(b.f===7)pagoda(w,b,7,base,bottom,detail);
       else gate(w,b,base,bottom,detail);
      }else if(s.id==='consulate')consulate(w,b,base,bottom,detail);
      else housing(w,b,base,bottom,detail);
      s.active.push(b);
     });
     w.finish();root.add(g);s.build=g;
    }
    s.key=key;
   }
   if(s.active?.length)for(const b of s.active){all.push(b);ids.add('w'+b.osm)}
   const lines=Object.values(s.paths).flat(),parkPts=Object.values(s.parks||{}).flat().map(p=>{const [x,z]=project(p);return [x-s.origin[0],z-s.origin[1]]});
   const checked=path?[...lines,...parkPts].map(G):[],outOK=path&&checked.length&&valid(checked)&&(s.id!=='lotus'||bInfo.every(Boolean));
   const auxKey=outOK?(checked.map(y=>Math.round(y*30)).join('|')+'|'+Math.round(lotusTop*30)):'';
   if(s.auxKey!==auxKey||auxKey&&!s.aux){
    s.aux=dispose(s.aux);s.walkSegments=0;
    if(auxKey){
     const g=nearStreets(s),w=writer(g);
     if(s.id==='lotus'){
      const lakeHeight=G(s.paths['812382052'][0])+.30;
      for(const [id,r]of Object.entries(s.paths)){
       const main=['812382052','81161402'].includes(id),approach=['1120989227','1120989229'].includes(id);
       const points=main?r.slice(1).flatMap((b,i)=>{
        const a=r[i],n=Math.max(1,Math.ceil(len(a,b)/2.2));
        return Array.from({length:n},(_,j)=>lerp(a,b,j/n));
       }).concat([r[r.length-1]]):r;
       const deck=p=>Math.max(lakeHeight+.20,G(p)+.38);
       const gradeProfile=(p,i)=>main?deck(p):approach&&i===0?deck(p):lotusTop+.11;
       const steps=approach||['1263192652','1263192653'].includes(id);
       const width=main?2.42:1.44;
       walk(w,points,gradeProfile,width,'tile','mortar',steps);s.walkSegments+=r.length-1;
      }
     }else if(s.id==='consulate'){
      for(const r of Object.values(s.paths)){walk(w,r,p=>G(p)+.27,1.35,'clay','stone',true);s.walkSegments+=r.length-1}
     }else{
      // Graphic details fitted wholly inside existing public park polygons: no invented lots.
      for(const [id,r]of Object.entries(s.parks||{})){
       const ring=r.map(p=>{const [x,z]=project(p);return [x-s.origin[0],z-s.origin[1]]}),o=ring.reduce((a,p)=>[a[0]+p[0]/ring.length,a[1]+p[1]/ring.length],[0,0]);
       if(!pin(o,ring))continue;
       if(id==='327363316'){
        const cor=inward(ring,o,.79);
        if(cor.every(p=>pin(p,ring))){
         w.cap('clay',cor,p=>G(p)+.12);
         for(const [a,b]of edges(cor))w.box('ivory',a,b,Math.max(G(a),G(b))+.13,.025,.09);
        }
       }else{
        const rr=circle(o,id==='232498274'?6.5:4,id==='232498274'?6.5:4,22);
        if(rr.every(p=>pin(p,ring))&&rr.map(G).every(Number.isFinite)){
         const below=p=>G(p)+.13,above=p=>G(p)+.48;
         w.loft('stone',rr,below,rr,above);w.cap('grass',rr,above);
         const inr=inward(rr,o,.89);w.loft('ivory',rr,above,inr,p=>G(p)+.51);s.walkSegments+=rr.length;
        }
       }
      }
     }
     w.finish();
     if(g.children.length){root.add(g);s.aux=g}
    }
    s.auxKey=auxKey;
   }
  }
  root.visible=!!root.children.length;
  if(old!==all.map(b=>b.osm).join(','))maskVersion++;
  const selected=home(sel.value),n=selected.active?.length||0;
  const msg=!globalBuilding?'高雄市建物層已關閉。':!exterior.checked?'精細外觀已關閉，保留原圖層。':n?summaries[selected.id]+'已載入（'+n+' 個外框）。':near(selected)?'等待可靠地形，暫不遮罩原圖。':'接近所選地標後載入。';
  if(message!==msg){el('status').textContent=msg;message=msg}
 }
 exterior.onchange=walks.onchange=()=>update(true);
 function maskRow(row){
  if(!ids.size||!row.pts?.length)return false;
  const id=String(row.id);
  if(ids.has(id)||ids.has('w'+id))return true;
  for(const b of all){
   const [x,z,X,Z]=b.box,px=row.x,pz=row.z;
   if(px<x||px>X||pz<z||pz>Z||!pin([px,pz],b.world))continue;
   const [u,v,U,V]=row.box||bounds(row.pts);
   if((U-u)*(V-v)<1)continue;
   let n=0,hit=0;
   for(let j=0;j<7;j++)for(let k=0;k<7;k++){
    const a=[mix(u,U,(j+.5)/7),mix(v,V,(k+.5)/7)];
    if(!pin(a,row.pts)||(row.holes||[]).some(r=>pin(a,r)))continue;
    n++;if(pin(a,b.world))hit++;
   }
   if(n&&hit/n>=.73)return true;
  }
  return false;
 }
 return {root,focus,update,maskRow,revision:()=>maskVersion,stats:()=>({selected:sel.value,active:[...ids],details:sites.map(s=>[s.id,s.active?.length||0,s.walkSegments||0]),revision:maskVersion,visible:root.visible})};
}
globalThis.A21KhHeritage={install};
})();
