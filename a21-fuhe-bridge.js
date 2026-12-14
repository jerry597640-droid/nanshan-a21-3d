/* A21 · 永福橋旁的三跨紅拱為水管橋，遠方公路橋才是福和橋。
 * © OpenStreetMap contributors, ODbL, ways 106484923, 647667495, 1130601788, 1535773103,
 * 1226116241, 1227085219, 458894215, 461670758, 461670760. No image textures.
 * Original visual reconstruction, not survey or utility data. Native vehicle decks and markings untouched.
 * 文化部 https://tcmb.culture.tw/zh-tw/detail?id=188952&indexCode=Culture_Place
 * 北水處 https://waterpark.water.gov.taipei/News_Content.aspx?n=713FED9C4D8BF1F2&s=63A048DD16F6CA2A&sms=DA15A9580AAF492F */
(()=>{
'use strict';
const siteData={"bleachers":[[121.5266534,25.0125377],[121.5267649,25.0122725],[121.5265684,25.0124302],[121.5265518,25.0124478],[121.5265363,25.0124663],[121.526522,25.0124855],[121.526509,25.0125055],[121.5264974,25.0125261],[121.5264871,25.0125474],[121.5264782,25.0125691],[121.5264708,25.0125913],[121.5264648,25.0126138],[121.5264603,25.0126367],[121.5264573,25.0126597],[121.5264558,25.0126828],[121.5264558,25.012706],[121.5264574,25.0127292],[121.5264604,25.0127522],[121.526465,25.012775],[121.526471,25.0127976],[121.5264785,25.0128197],[121.5264874,25.0128415],[121.5264977,25.0128627],[121.5265094,25.0128833],[121.5265224,25.0129033],[121.5265367,25.0129225],[121.5266543,25.0128452],[121.5266365,25.0128201],[121.526622,25.0127934],[121.5266109,25.0127653],[121.5266034,25.0127362],[121.5265995,25.0127065],[121.5265994,25.0126767],[121.5266031,25.012647],[121.5266104,25.0126179],[121.5266214,25.0125898],[121.5266358,25.0125629]],"grass":[[121.5266858,25.007384],[121.5266585,25.0074331],[121.5266406,25.0074857],[121.5266324,25.0075402],[121.5266343,25.0075952],[121.5266461,25.0076491],[121.5266675,25.0077006],[121.526698,25.0077481],[121.5267367,25.0077905],[121.5267826,25.0078265],[121.5268344,25.0078552],[121.5268907,25.0078757],[121.52695,25.0078876],[121.5270106,25.0078905],[121.5270709,25.0078843],[121.5271293,25.0078691],[121.5271841,25.0078455],[121.5272339,25.007814],[121.5272772,25.0077756],[121.5273131,25.0077312],[121.5277729,25.0070488],[121.5278001,25.0069997],[121.5278181,25.0069471],[121.5278263,25.0068926],[121.5278244,25.0068377],[121.5278126,25.0067837],[121.5277912,25.0067323],[121.5277607,25.0066847],[121.5277219,25.0066423],[121.5276761,25.0066063],[121.5276243,25.0065777],[121.527568,25.0065571],[121.5275087,25.0065452],[121.5274481,25.0065424],[121.5273878,25.0065486],[121.5273294,25.0065637],[121.5272746,25.0065873],[121.5272248,25.0066188],[121.5271814,25.0066572],[121.5271456,25.0067017]],"tennis":[[121.5278651,25.0071517],[121.5276818,25.0074237],[121.5278515,25.0075176],[121.5280348,25.0072456]],"basketball":[[121.5278803,25.0071291],[121.5282146,25.007314],[121.5283132,25.0071676],[121.5283907,25.0070527],[121.5284778,25.006923],[121.5281437,25.0067381],[121.5278905,25.007114]],"pipes":[[[121.5258393,25.0091101],[121.5282843,25.0115243]],[[121.5258782,25.0090823],[121.5283246,25.0114929]]],"lawns":[[[121.5301476,25.0126174],[121.5301619,25.0126081],[121.5301775,25.0126007],[121.5301941,25.0125954],[121.5302114,25.0125924],[121.530229,25.0125916],[121.5302465,25.0125931],[121.5302636,25.0125968],[121.5302799,25.0126027],[121.5302952,25.0126107],[121.530309,25.0126206],[121.5303211,25.0126321],[121.5303869,25.0125727],[121.5303715,25.0125593],[121.5303634,25.0125484],[121.5303473,25.0125393],[121.5303218,25.012535],[121.530295,25.0125374],[121.5302762,25.0125447],[121.5302555,25.0125484],[121.5302273,25.0125484],[121.5301998,25.0125459],[121.5301783,25.0125532],[121.5301569,25.0125666],[121.5301354,25.01258],[121.5301193,25.0125897]],[[121.5301355,25.0128046],[121.5301225,25.0127929],[121.5301116,25.0127798],[121.5301027,25.0127653],[121.5300961,25.0127499],[121.530092,25.0127338],[121.5300904,25.0127174],[121.5300914,25.0127009],[121.5300948,25.0126847],[121.5301008,25.0126691],[121.530109,25.0126544],[121.5301195,25.0126409],[121.5300918,25.0126183],[121.5300563,25.0126565],[121.5300348,25.0126845],[121.5300362,25.0126991],[121.5300402,25.0127203],[121.5300402,25.0127331],[121.5300047,25.0128121],[121.5300047,25.0128279],[121.5300107,25.0128425],[121.5300241,25.0128607],[121.5300362,25.0128692],[121.530055,25.0128789],[121.5300737,25.0128874],[121.5300932,25.0128552]],[[121.5301615,25.0127805],[121.5301442,25.0127625],[121.5301328,25.012741],[121.5301282,25.0127175],[121.5301307,25.0126938],[121.5301402,25.0126715],[121.5301558,25.0126523],[121.5301766,25.0126377],[121.530201,25.0126286],[121.5302271,25.0126258],[121.5302531,25.0126294],[121.5302771,25.0126392],[121.5302973,25.0126545]]],"track":[[[121.5266771,25.0073796],[121.5271374,25.0066967],[121.5271739,25.0066513],[121.5272185,25.0066118],[121.5272696,25.0065795],[121.5273259,25.0065552],[121.5273859,25.0065397],[121.5274478,25.0065333],[121.52751,25.0065362],[121.5275709,25.0065484],[121.5276287,25.0065696],[121.527682,25.006599],[121.527729,25.006636],[121.5277688,25.0066795],[121.5278002,25.0067284],[121.5278222,25.0067812],[121.5278343,25.0068367],[121.5278362,25.0068931],[121.5278278,25.0069491],[121.5278093,25.0070031],[121.5277816,25.0070532],[121.5273213,25.0077362],[121.5272847,25.0077815],[121.5272402,25.007821],[121.5271891,25.0078533],[121.5271328,25.0078776],[121.5270728,25.0078932],[121.5270109,25.0078996],[121.5269487,25.0078966],[121.5268878,25.0078844],[121.52683,25.0078633],[121.5267767,25.0078338],[121.5267296,25.0077968],[121.5266899,25.0077533],[121.5266585,25.0077045],[121.5266365,25.0076516],[121.5266244,25.0075962],[121.5266225,25.0075397],[121.5266309,25.0074837],[121.5266493,25.0074297]],[[121.5266685,25.0073752],[121.5271291,25.0066916],[121.5271664,25.0066453],[121.5272121,25.0066048],[121.5272646,25.0065716],[121.5273224,25.0065467],[121.527384,25.0065308],[121.5274475,25.0065243],[121.5275114,25.0065272],[121.5275739,25.0065398],[121.5276332,25.0065615],[121.5276878,25.0065916],[121.5277361,25.0066296],[121.527777,25.0066743],[121.5278092,25.0067245],[121.5278317,25.0067787],[121.5278442,25.0068356],[121.5278462,25.0068935],[121.5278375,25.006951],[121.5278185,25.0070065],[121.5277902,25.0070576],[121.5273296,25.0077413],[121.5272922,25.0077875],[121.5272466,25.007828],[121.5271941,25.0078612],[121.5271363,25.0078861],[121.5270748,25.0079021],[121.5270112,25.0079086],[121.5269473,25.0079056],[121.5268848,25.007893],[121.5268255,25.0078714],[121.5267709,25.0078412],[121.5267225,25.0078032],[121.5266817,25.0077585],[121.5266495,25.0077084],[121.526627,25.0076541],[121.5266145,25.0075973],[121.5266125,25.0075393],[121.5266212,25.0074818],[121.5266401,25.0074263]],[[121.5266598,25.0073708],[121.5271209,25.0066866],[121.5271589,25.0066394],[121.5272058,25.0065978],[121.5272597,25.0065638],[121.5273189,25.0065383],[121.527382,25.0065219],[121.5274472,25.0065152],[121.5275127,25.0065183],[121.5275768,25.0065311],[121.5276376,25.0065534],[121.5276937,25.0065843],[121.5277432,25.0066233],[121.5277851,25.0066691],[121.5278181,25.0067206],[121.5278413,25.0067762],[121.5278541,25.0068346],[121.5278561,25.006894],[121.5278472,25.006953],[121.5278278,25.0070099],[121.5277989,25.007062],[121.5273378,25.0077463],[121.5272997,25.0077934],[121.5272529,25.007835],[121.527199,25.007869],[121.5271398,25.0078945],[121.5270767,25.007911],[121.5270115,25.0079177],[121.526946,25.0079145],[121.5268819,25.0079017],[121.5268211,25.0078795],[121.526765,25.0078485],[121.5267154,25.0078095],[121.5266736,25.0077637],[121.5266406,25.0077123],[121.5266174,25.0076566],[121.5266046,25.0075983],[121.5266026,25.0075388],[121.5266115,25.0074798],[121.5266308,25.0074229]],[[121.5266511,25.0073664],[121.5271126,25.0066816],[121.5271514,25.0066334],[121.5271995,25.0065908],[121.5272547,25.0065559],[121.5273154,25.0065298],[121.5273801,25.0065131],[121.5274469,25.0065062],[121.527514,25.0065093],[121.5275797,25.0065225],[121.5276421,25.0065453],[121.5276995,25.006577],[121.5277503,25.0066169],[121.5277933,25.0066639],[121.5278271,25.0067167],[121.5278509,25.0067737],[121.5278639,25.0068336],[121.527866,25.0068945],[121.5278569,25.006955],[121.527837,25.0070133],[121.5278076,25.0070664],[121.527346,25.0077514],[121.5273072,25.0077994],[121.5272592,25.007842],[121.527204,25.0078769],[121.5271433,25.007903],[121.5270786,25.0079198],[121.5270118,25.0079267],[121.5269447,25.0079235],[121.526879,25.0079103],[121.5268166,25.0078876],[121.5267592,25.0078558],[121.5267083,25.0078159],[121.5266654,25.0077689],[121.5266316,25.0077162],[121.5266078,25.0076591],[121.5265948,25.0075993],[121.5265927,25.0075383],[121.5266018,25.0074779],[121.5266216,25.0074195]],[[121.5266425,25.007362],[121.5271044,25.0066765],[121.5271439,25.0066275],[121.5271932,25.0065838],[121.5272497,25.0065481],[121.5273119,25.0065213],[121.5273782,25.0065042],[121.5274466,25.0064971],[121.5275153,25.0065003],[121.5275827,25.0065138],[121.5276465,25.0065372],[121.5277054,25.0065697],[121.5277574,25.0066106],[121.5278014,25.0066587],[121.5278361,25.0067128],[121.5278604,25.0067712],[121.5278738,25.0068326],[121.527876,25.006895],[121.5278667,25.0069569],[121.5278462,25.0070167],[121.5278162,25.0070708],[121.5273543,25.0077564],[121.5273147,25.0078053],[121.5272656,25.0078489],[121.527209,25.0078847],[121.5271468,25.0079115],[121.5270806,25.0079287],[121.5270121,25.0079358],[121.5269433,25.0079325],[121.5268761,25.007919],[121.5268122,25.0078957],[121.5267533,25.0078631],[121.5267012,25.0078222],[121.5266573,25.0077741],[121.5266226,25.0077201],[121.5265983,25.0076616],[121.5265849,25.0076004],[121.5265827,25.0075378],[121.526592,25.0074759],[121.5266124,25.0074161]],[[121.5266338,25.0073576],[121.5270962,25.0066715],[121.5271364,25.0066215],[121.5271868,25.0065769],[121.5272447,25.0065403],[121.5273084,25.0065128],[121.5273763,25.0064953],[121.5274463,25.0064881],[121.5275167,25.0064913],[121.5275856,25.0065052],[121.527651,25.0065291],[121.5277112,25.0065623],[121.5277645,25.0066042],[121.5278096,25.0066535],[121.5278451,25.0067089],[121.52787,25.0067687],[121.5278837,25.0068315],[121.5278859,25.0068954],[121.5278764,25.0069589],[121.5278554,25.0070201],[121.5278249,25.0070752],[121.5273625,25.0077615],[121.5273222,25.0078113],[121.5272719,25.0078559],[121.527214,25.0078925],[121.5271503,25.00792],[121.5270825,25.0079376],[121.5270124,25.0079448],[121.526942,25.0079415],[121.5268731,25.0079276],[121.5268077,25.0079038],[121.5267475,25.0078705],[121.5266941,25.0078286],[121.5266491,25.0077793],[121.5266136,25.007724],[121.5265887,25.0076641],[121.526575,25.0076014],[121.5265728,25.0075374],[121.5265823,25.0074739],[121.5266032,25.0074127]]]};
const pi=Math.PI,cos=Math.cos,sin=Math.sin,lerp=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t);
const vertex=(p,y)=>[p[0],y,p[1]];
function install(api,{go}){
 const {manager:m,Vector3,Group,BufferGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial}=api;
 const pr=p=>api.geoToWorld(...p),root=new Group(),span=new Group(),garden=new Group();
 root.name='新店溪｜永福橋與兩岸河濱';span.name='永福橋｜東南側三跨紅拱水管橋';garden.name='古亭及福和｜眺景坐階與運動場';
 root.add(span,garden);m.scene.add(root);root.visible=false;
 const A=pr([121.5261387,25.0096575]),B=pr([121.5279563,25.0114083]);
 const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L;
 const screen=([x,z])=>[(x-A[0])*ux+(z-A[1])*uz,(z-A[1])*ux-(x-A[0])*uz];
 const xy=(s,t)=>[A[0]+s*ux-t*uz,A[1]+s*uz+t*ux];
 const tracks=siteData.pipes.map(w=>w.map(t=>screen(pr(t))));
 const off=(s,id)=>{const [a,b]=tracks[id];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])};
 const pts={site:[121.52702,25.01026,202,-1.34,-1.22,8],arches:[121.527115,25.010312,63,1.66,.66,11],fuhe:[121.527494,25.007265,130,.38,-1.1,3],guting:[121.526568,25.012629,60,-1.22,.64,2],water:[121.5300543,25.0125518,43,1.1,-.92,5]};
 function paint(group){
  const colors=new Map();
  function tri(c,a,b,d){if(![...a,...b,...d].every(Number.isFinite))return;if(!colors.has(c))colors.set(c,[]);colors.get(c).push(...a,...b,...d)}
  function quad(c,a,b,d,e){tri(c,a,b,d);tri(c,a,d,e)}
  function tube(c,a,b,w,d=w,n=4,caps=false){
   const u=new Vector3(...b).sub(new Vector3(...a));if(u.lengthSq()<1e-8)return;u.normalize();
   const r=u.clone().cross(new Vector3(0,1,0));if(r.lengthSq()<.0001)r.set(ux,0,uz);r.normalize();
   const k=u.clone().cross(r).normalize(),W=(n===4?Math.SQRT2:1)*w*.5,H=(n===4?Math.SQRT2:1)*d*.5;
   const ring=a=>Array.from({length:n},(_,j)=>{const t=2*pi*(j+(n===4?.5:0))/n;return new Vector3(...a).addScaledVector(r,W*cos(t)).addScaledVector(k,H*sin(t)).toArray()});
   const s=ring(a),t=ring(b);for(let i=0;i<n;i++){let j=(i+1)%n;quad(c,s[i],s[j],t[j],t[i]);if(caps){tri(c,a,s[i],s[j]);tri(c,b,t[i],t[j])}}
  }
  function polygon(c,P,H,h){
   const vv=[P,...H].flat();for(const f of api.triangulate(P,H))tri(c,...f.map(i=>vertex(vv[i],h(vv[i]))))
  }
  function finish(){for(const [color,v] of colors){if(!v.length)continue;const g=new BufferGeometry();
   g.setAttribute('position',new Float32BufferAttribute(v,3));g.computeVertexNormals();g.computeBoundingSphere();
   const o=new Mesh(g,new MeshStandardMaterial({color,side:2,roughness:.74,metalness:.07}));o.receiveShadow=true;group.add(o)}}
  return {tri,quad,tube,polygon,finish}
 }
 let sample=[],state={},anchor=[],db,last=0,selected='site',dem;
 const ground=p=>m.region.ground(...p);
 function clear(g){for(const o of [...g.children]){o.removeFromParent();o.geometry?.dispose();o.material?.dispose()}}
 // Match the host's viaductPath: interpolate absolute endpoint grades (DEM + lift), NOT DEM sampled under each cross section.
 function pipeBridge(ways){
  const chain=[];
  for(const l of ways){
   const P=l.pts.map((p,i)=>[...screen(p),ground(p)+l.lift[i]]);
   if(P.some(t=>!t.every(Number.isFinite)))return;
   for(let i=1;i<P.length;i++){
    let a=P[i-1],b=P[i];if(a[0]>b[0])[a,b]=[b,a];
    if(b[0]-a[0]<.02||Math.max(Math.abs(a[1]),Math.abs(b[1]))>2.7)continue;
    chain.push([a,b,l.width])
   }
  }
  chain.sort((a,b)=>a[0][0]-b[0][0]);
  const row=s=>{const v=chain.find(([a,b])=>s>=a[0]-.0002&&s<=b[0]+.0002);if(!v)return null;
   const [a,b,w]=v,t=(s-a[0])/(b[0]-a[0]);return [...lerp(a,b,t),w]};
  const start=12,spanLength=80,end=start+3*spanLength;
  const stations=[1,...chain.flatMap(pair=>[pair[0][0],pair[1][0]]).filter(s=>s>1&&s<L-1),...Array.from({length:97},(_,j)=>start+2.5*j),L-1];
  const keys=[...new Set(stations)].sort((a,b)=>a-b).filter((s,i,T)=>!i||s-T[i-1]>.001);
  const samples=keys.map(row);
  if(samples.some(r=>!r||!r.every(Number.isFinite)))return;
  const gap=Math.min(...samples.map(([s,z,h,w])=>off(s,0)-z-w/2-1.66));if(gap<1)return;
  const q=paint(span),red=0xac2835,hi=0xe5524e,dark=0x7c2534,cyan=0x539eb0,steel=0x62808a,rail=0xc8d7d6,bearing=0x46525a;
  const at=(s,i,h=0,t=0,y=row(s)[2])=>vertex(xy(s,off(s,i)+t),y+h);
  const center=(s,h)=>vertex(xy(s,(off(s,0)+off(s,1))/2),h);
  for(let i=0;i<2;i++){
   const side=i?1:-1;
   for(let j=1;j<keys.length;j++){
    const a=keys[j-1],b=keys[j];
    q.tube(cyan,at(a,i,-.62),at(b,i,-.62),2.4,2.4,12,j===1||j===keys.length-1);
    q.tube(steel,at(a,i,-1.66),at(b,i,-1.66),.69,.37);
    for(const h of [.01,.48])q.tube(rail,at(a,i,h,side*1.43),at(b,i,h,side*1.43),.078,.09)
   }
   for(let j=0;j<67;j++){
    const s=1+j*(L-2)/66;
    q.tube(steel,at(s,i,-1.14,1.42*side),at(s,i,.52,1.42*side),.097);
    if(j%3===0)q.tube(steel,at(s-.13,i,-.62),at(s+.13,i,-.62),2.53,2.53,12)
   }
  }
  // Symmetrical visual bays; actual member profiles and arch rise are approximate.
  let hangers=0,piers=0;
  for(let b=0;b<3;b++){
   const s0=start+spanLength*b,s1=s0+spanLength,y0=row(s0)[2],y1=row(s1)[2];
   const arch=(i,t,h=0)=>at(s0+t*spanLength,i,h+.35+12.9*4*t*(1-t),0,(1-t)*y0+t*y1);
   for(let i=0;i<2;i++){
    for(let k=1;k<=48;k++){
     const a=(k-1)/48,c=k/48;
     q.tube(red,arch(i,a),arch(i,c),.53,.87);
     q.tube(hi,arch(i,a,.434),arch(i,c,.434),.61,.095);
     q.tube(dark,arch(i,a,-.425),arch(i,c,-.425),.61,.094)
    }
    for(let j=1;j<14;j++){
     const t=j/14,s=s0+spanLength*t,p=arch(i,t,-.25);
     q.tube(dark,at(s,i,.31),p,.224,.225);hangers++;
     q.tube(red,at(s,i,.64,-1.24),at(s,i,.64,1.24),.24,.26)
    }
   }
   for(let j=1;j<8;j++){
    q.tube(red,arch(0,j/8),arch(1,j/8),.29,.38);
    if(j>1)q.tube(dark,arch(j%2,(j-1)/8),arch((j+1)%2,j/8),.106,.11)
   }
  }
  for(let j=0;j<=3;j++){
   const s=start+j*spanLength,y=row(s)[2],mid=center(s,y),floor=ground([mid[0],mid[2]]);
   if(!Number.isFinite(floor))return;
   q.tube(steel,at(s,0,-1.91,-1.63),at(s,1,-1.91,1.63),2.12,.86,4,true);
   for(const i of [0,1])q.tube(bearing,at(s,i,-1.72),at(s,i,-1.25),1.22,1.1);
   if(y-2.1>floor){
    q.tube(0xa7a49b,center(s,floor-.48),center(s,y-2.13),2.64,2.76,8,true);
    q.tube(0xb7b7ad,at(s,0,-2.5,-.86),at(s,1,-2.5,.86),1.91,.63,4,true);
    piers++
   }
  }
  sample=[12,52,92,132,172,212,252].map(s=>{const [_,w,y]=row(s);return vertex(xy(s,w),y)});
  state={arches:3,ribs:6,piers,hangers,activeWays:ways.length,offsetMin:gap,sections:keys.length,referencePoints:sample};
  q.finish()
 }

 function banks(){
  const q=paint(garden),map=v=>v.map(pr),b=map(siteData.bleachers),surface=(p,y=.16)=>vertex(p,ground(p)+y);
  const rows=siteData.track.map(map),P=map(siteData.grass),edge=rows.at(-1);
  q.polygon(0x72a064,P,[],p=>ground(p)+.156);
  q.polygon(0xba6c4e,edge,[P],p=>ground(p)+.178);
  for(const line of [P,...rows])for(let i=0;i<line.length;i++){
   const a=line[i],c=line[(i+1)%line.length];
   q.tube(0xeee2c8,surface(a,.216),surface(c,.216),.078,.024)
  }
  function court(set,n,tennis){
   const p=map(set),[a,b,c,d]=tennis?p:[p[0],p[1],p[4],p[5]];
   const M=(x,y)=>lerp(lerp(a,b,x),lerp(d,c,x),y),f=(x,y,h=.263)=>surface(M(x,y),h),white=0xf3e7ce;
   q.polygon(tennis?0x438565:0x408c74,p,[],P=>ground(P)+.172);
   const line=(x1,y1,x2,y2)=>q.tube(white,f(x1,y1),f(x2,y2),.107,.024);
   const w=tennis?.333:.355,sw=tennis?.272:.148;
   for(let i=0;i<n;i++){
    const y=(i+.5)/n;
    q.quad(tennis?0x609492:0xc77965,f(.5-w,y-sw,.204),f(.5+w,y-sw,.204),f(.5+w,y+sw,.204),f(.5-w,y+sw,.204));
    for(const k of [1,-1]){
     line(.5-w,y+k*sw,.5+w,y+k*sw);line(.5+k*w,y-sw,.5+k*w,y+sw);
     if(tennis){
      line(.5-w,y+k*.205,.5+w,y+k*.205);line(.5+k*.18,y-.205,.5+k*.18,y+.205);
      line(.32,y,.68,y);
      q.tube(0x5b655c,f(.5,y+k*.312,.19),f(.5,y+k*.312,1.28),.095)
     }else{
      const x=.5+k*w;
      q.quad(0x6a947f,f(x,y-.048,.224),f(x,y+.048,.224),f(x-k*.142,y+.048,.224),f(x-k*.142,y-.048,.224));
      line(x-k*.142,y-.048,x-k*.142,y+.048);
      q.tube(0x405060,f(x+k*.027,y,.19),f(x+k*.027,y,3.61),.164);
      q.tube(0x587084,f(x+k*.027,y,3.61),f(x-k*.028,y,3.61),.154);
      q.tube(white,f(x-k*.028,y-.018,3.68),f(x-k*.028,y+.018,3.68),.13,1.05)
     }
    }
    if(tennis)q.tube(0xdadcd6,f(.5,y-.312,1.15),f(.5,y+.312,1.15),.09,.105);
    else for(let j=0;j<18;j++){
     const s=j*2*pi/18,t=(j+1)*2*pi/18;
     line(.5+.046*cos(s),y+.036*sin(s),.5+.046*cos(t),y+.036*sin(t))
    }
    line(.5,y-sw,.5,y+sw)
   }
  }
  court(siteData.tennis,1,true);court(siteData.basketball,3,false);
  const row=(i,k,h)=>surface(lerp(b[2+i*2],b[i?37-i:0],k/8),h);
  for(let j=0;j<11;j++)for(let k=0;k<8;k++){
   const a=k*.244+.17;
   q.quad(k%2?0xc7bdab:0xd4c9b8,row(j,k,a),row(j+1,k,a),row(j+1,k+1,a),row(j,k+1,a));
   q.quad(0x898982,row(j,k+1,-.03),row(j+1,k+1,-.03),row(j+1,k+1,a),row(j,k+1,a))
  }
  q.polygon(0xc7c2aa,[b[1],b[2],b[0]],[],p=>ground(p)+.167);
  for(const g of siteData.lawns)q.polygon(0x749965,map(g),[],p=>ground(p)+.163);
  q.finish()
 }
 const matches=l=>l.name==='永福橋'&&l.kind===3&&!!(l.flags&2)&&l.pts?.length>1&&l.pts.length===l.lift?.length;
 function update(force=false){
  const now=performance.now();if(!force&&now<last)return;last=now+385;
  const t=m.controls.target,pos=m.camera.position,d=pos.distanceTo(t),dist=Math.hypot(t.x-A[0],t.z-A[1]);
  root.visible=!!m.region?.ready&&!!m.region.dem&&!m.studio?.rail?.isolated&&dist<1440&&d<2950;
  if(!root.visible)return;
  if(db!==m.region.struct||dem!==m.region.dem){
   clear(span);if(dem!==m.region.dem)clear(garden);
   state={};sample=[];db=m.region.struct;dem=m.region.dem;
   anchor=(db||[]).filter(c=>c.ways?.some(matches))
  }
  if(!garden.children.length)banks();
  garden.visible=m.region.road?.visible!==false;
  const enabled=!!m.region.crossings?.visible&&anchor.length>0&&anchor.every(c=>m.region.held?.has(c.id));
  const sources=enabled?anchor.flatMap(c=>c.ways.filter(matches)):[];
  const active=enabled&&sources.every(l=>l.deckActive!==false);
  if(active&&!span.children.length)pipeBridge(sources);
  span.visible=active&&span.children.length>0;
 }
 function focus(id='site'){
  selected=Object.hasOwn(pts,id)?id:'site';
  const [lon,lat,height,x,z,targetAbove]=pts[selected];
  go({lon,lat,height,approach:[x,z],targetAbove});return true
 }
 return {root,update,focus,inspect:()=>({selected,visible:root.visible,arch:!!(root.visible&&span.visible&&span.children.length),parks:!!(root.visible&&garden.visible&&garden.children.length),cells:anchor.length,...state})}
}

// The public museum is an arcuate shell with two entrance pavilions. No interior layout.
function draw(api,{b,q,ground,height,project,rect}){
 if(b.variant!=='yf-museum'||b.p?.length!==67)return false;
 const P=b.p,grade=p=>height(...p)??ground,Y=Math.max(ground,...P.map(grade));
 const cream=0xe1d1ae,white=0xeee4cd,stone=0x9e937e,flute=0xbba889,glass=0x34525c,bronze=0x755845,green=0x4a8175,copper=0x315f5b,slate=0x596a6a;
 const at=(p,h)=>vertex(p,Y+h),xy=(a,t,w)=>[a[0]+t[0]*w,a[1]+t[1]*w];
 const vec=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);return [x/l,z/l]};
 const pad=(c,p,l,h,r,t,u)=>q.solid(c,rect(p,r,t,u),()=>Y+h,()=>Y+l);
 const post=(c,p,r,l,h,n=12)=>q.solid(c,Array.from({length:n},(_,i)=>[p[0]+r*cos(i*2*pi/n),p[1]+r*sin(i*2*pi/n)]),()=>Y+h,()=>Y+l);
 function column(p,theta){
  post(stone,p,.42,.49,.87);post(white,p,.34,.83,1.13);post(cream,p,.274,1.1,6.04);
  post(flute,p,.345,5.78,5.95);post(white,p,.42,5.95,6.17);
  pad(white,p,6.13,6.44,.97,.92,theta);
  // Twin scroll discs turn out from each capital.
  const U=[cos(theta),sin(theta)],V=[-U[1],U[0]];
  for(const s of [-1,1]){
   const center=xy(xy(p,U,s*.34),V,.34);
   const spiral=(angle,r)=>at(xy(center,U,r*cos(angle)),6.026+r*sin(angle));
   for(let j=0;j<12;j++){
    const t=j*pi/6,u=t+pi/6;
    q.quad(white,spiral(t,.20),spiral(t,.09),spiral(u,.09),spiral(u,.20))
   }
  }
 }
 function arch(p,X,Z,r,y0,yt,z,door){
  const pt=(x,h,d=0)=>at(xy(xy(p,X,x),Z,z+d),h),sill=yt-r;
  const block=(c,l,w,h,u,f)=>q.quad(c,pt(l,h,f),pt(w,h,f),pt(w,u,f),pt(l,u,f));
  block(door?bronze:glass,-r,r,y0,sill,.035);
  for(const i of [-1,1])block(white,i*r-.115,i*r+.115,y0,sill,.09);
  for(const j of [-.5,0,.5])block(door?stone:bronze,j*r-.032,j*r+.032,y0,sill,.071);
  for(let k=1;k<4;k++)block(bronze,-r,r,y0+(sill-y0)*k/4-.036,y0+(sill-y0)*k/4+.036,.075);
  block(white,-r-.17,r+.17,sill-.1,sill+.09,.12);
  const polar=(v,t,h)=>pt(v*cos(t),sill+v*sin(t),h);
  for(let j=0;j<14;j++){
   const a=j*pi/14,d=a+pi/14;
   q.tri(glass,pt(0,sill,.055),polar(r,a,.055),polar(r,d,.055));
   q.quad(j%2?cream:white,polar(r,a,.09),polar(r+.234,a,.09),polar(r+.234,d,.09),polar(r,d,.09));
   if(j%2===1)q.tri(bronze,pt(0,sill,.091),polar(r,a-.027,.091),polar(r,a+.027,.091))
  }
 }
 // Retain the 67-vertex footprint. Recess the long, concave side under its colonnade.
 q.solid(stone,P,()=>Y+.53,p=>grade(p)-.238);
 const front=[10,9,8,7,6,5,4,3,0,66,65,64,63,62,61,60,59].map(i=>P[i]);
 const inward=[-.69,.724],out=[.69,-.724],wall=front.map(p=>xy(p,inward,2.21));

 const mass=[...wall,...P.slice(11,59).reverse()];
 q.solid(cream,mass,()=>Y+6.3,()=>Y+.5);
 q.solid(white,P,()=>Y+6.84,()=>Y+6.36);
 q.solid(flute,P,()=>Y+7.06,()=>Y+6.84);
 const lines=front.map((p,i)=>[p,front[i+1]]).slice(0,-1);
 for(const [i,[a,b2]] of lines.entries()){
  const m=lerp(a,b2,.5),X=vec(a,b2),Z=[X[1],-X[0]],t=Math.atan2(-X[1],-X[0]);
  if(i%2===0&&i!==8)column(xy(a,Z,.108),t);
  if(i===7||i===8)continue;
  arch(xy(m,inward,2.21),X,Z,Math.min(.83,Math.hypot(a[0]-b2[0],a[1]-b2[1])*.36),1.11,5.72,.02,false)
 }
 column(front[16],Math.atan2(-.89,-.39));column(P[0],Math.atan2(-.69,-.724));
 arch(xy(lerp(P[0],P[3],.5),inward,2.21),vec(P[3],P[0]),out,1.14,.58,5.82,.09,true);
 const back=[24,27,28,29,30,31,32,33,35,36,37,38,39,40,41,42,43,45,46].map(i=>P[i]);
 for(let i=1;i<back.length;i++){
  const a=back[i-1],b2=back[i],X=vec(a,b2);
  if(Math.hypot(a[0]-b2[0],a[1]-b2[1])<1.9)continue;
  arch(lerp(a,b2,.5),X,[-X[1],X[0]],.81,1.21,5.41,.084,false)
 }
 // Continuous shallow, curved service roof follows both concentric swept walls.
 for(let j=1;j<back.length;j++){
  const a=back[j-1],c=back[j],b1=xy(a,out,12.6),d=xy(c,out,12.6),m=lerp(a,b1,.55),n=lerp(c,d,.55);
  q.quad(slate,at(a,7.08),at(c,7.08),at(n,8.13),at(m,8.13));
  q.quad(0x73817d,at(b1,7.08),at(d,7.08),at(n,8.13),at(m,8.13))
 }
 // Corner portal directions are taken from the surveyed outline, not the camera.
 for(const [a,c] of [[P[14],P[13]],[P[55],P[56]]]){
  let X=vec(a,c),Z=[X[1],-X[0]];
  if(Z[0]*out[0]+Z[1]*out[1]<0){X=X.map(x=>-x);Z=Z.map(x=>-x)}
  const O=lerp(a,c,.5),Q=(s,t)=>xy(xy(O,X,s),Z,t),V=(s,t,h)=>at(Q(s,t),h),rot=Math.atan2(X[1],X[0]);
  const C=Q(0,-3.58);
  pad(cream,C,6.94,8.71,7.25,7.3,rot);pad(white,C,8.55,8.92,7.78,7.89,rot);
  arch(O,X,Z,1.23,.55,5.57,.15,true);
  for(const s of [-1,1]){
   for(const v of [1.97,2.76])column(Q(v*s,.44),rot+pi);
   for(const z of [-6.6,-.49]){
    const t=Q(3.04*s,z);post(white,t,.29,8.75,9.74);post(copper,t,.15,9.74,10.22)
   }
  }
  q.tri(white,V(-3.72,.54,6.72),V(3.72,.54,6.72),V(0,.54,8.64));
  q.tri(flute,V(-2.91,.62,6.94),V(2.91,.62,6.94),V(0,.62,8.29));
  for(const s of [-1,1])q.quad(white,V(0,.72,8.48),V(3.94*s,.72,6.46),V(3.94*s,.72,6.77),V(0,.72,8.79));
  post(white,C,3.24,8.87,9.32,24);
  const D=(t,j,r=0)=>at([C[0]+cos(t)*(3.19*cos(j)+r),C[1]+sin(t)*(3.19*cos(j)+r)],9.31+3.81*sin(j));
  for(let i=0;i<32;i++)for(let j=0;j<8;j++){
   const a=i*pi/16,b=(i+1)*pi/16,y=j*pi/16,h=(j+1)*pi/16;
   if(j===7)q.tri(green,D(a,y),D(b,y),D(a,h));else q.quad(i%2?green:0x578f81,D(a,y),D(b,y),D(b,h),D(a,h));
   if(i%2===0)q.quad(copper,D(a,y,.034),D(a+.027,y,.034),D(a+.027,h,.034),D(a,h,.034));
  }
  post(copper,C,.59,12.96,13.37);post(green,C,.32,13.34,13.94);post(bronze,C,.095,13.9,14.6)
 }
 return true
}
globalThis.A21FuheBridge={install,draw}
})();

