/* Original A21 Five North Taipei landmark exteriors; only loaded with 北區.
 * Public OSM footprints (ODbL), design/reference links in data/tp-north-landmarks/README.md.
 * All unverified dimensions illustrative, never derived from Google models. */
(()=>{
'use strict';
const atlas={
 tpac:['臺北表演藝術中心',162,18,[1.17,.47],'北藝核心玻璃立方、東側銀色懸臂球劇場，以及南、北兩個不同的懸挑劇場。26 公尺是 Arup 記載的懸臂伸出尺度，不是球直徑。'],
 moon:['農禪寺水月道場',104,5,[.56,1.15],'80 公尺荷花池、兩側清水模、金色垂直帷幕及玻璃纖維混凝土鏤空長廊。鏤孔示意、不複製經文。'],
 beitou:['臺北市立圖書館北投分館',68,4,[-.53,-.91],'北投溪側木構外廊與光明路入口。折斜屋頂區分光電板、排水帶及綠屋面；材質、尺寸和分格為外觀示意。'],
 tfam:['臺北市立美術館',153,10,[-.49,-1.09],'高而潘設計，灰白井形管狀懸臂、約 15 公尺挑高玻璃大廳；留下中庭與兩處公開圖資開口。未畫擴建或室內展間。'],
 grand:['圓山大飯店',206,27,[-.64,1.20],'14 層主樓、金瓦曲面重簷、紅色廊柱、入口門樓及後棟屋頂近似。保留車道與停車，不建立任何地下或內部通道。'],
};

const geo={"tpac":{"origin":[121.5242091,25.0851095],"parts":[{"id":449040993,"rings":[[[121.523738,25.0853518],[121.5237662,25.0851932],[121.5237965,25.0850228],[121.5238318,25.0848239],[121.5240164,25.0848508],[121.5240728,25.0845336],[121.5244984,25.0845957],[121.524442,25.0849129],[121.5245615,25.0849303],[121.5245496,25.0849969],[121.5245948,25.0850081],[121.5246358,25.0850273],[121.5246714,25.0850538],[121.5247002,25.0850864],[121.5247209,25.0851237],[121.5247325,25.0851641],[121.5247347,25.0852058],[121.5247272,25.085247],[121.5247104,25.0852859],[121.524685,25.0853208],[121.5246522,25.0853501],[121.5246134,25.0853727],[121.5245702,25.0853874],[121.5245247,25.0853936],[121.5244795,25.0853913],[121.5244676,25.0854582],[121.5242628,25.0854283],[121.5242186,25.0856769],[121.5240119,25.0856468],[121.5238981,25.0856302],[121.5239423,25.0853816],[121.5239225,25.0853787],[121.523738,25.0853518]]],"origin":[5.5227,-1.4426],"axes":[0.9874015,-0.1582349]}]},"moon":{"origin":[121.4953065,25.1229417],"parts":[{"id":499643791,"rings":[[[121.4951558,25.1227297],[121.4954539,25.1227277],[121.4954572,25.1231537],[121.4951592,25.1231556],[121.4951558,25.1227297]]],"origin":[-0.0,0.0047],"axes":[0.9999751,0.007053]},{"id":499643796,"rings":[[[121.4950981,25.1219914],[121.4955059,25.1219911],[121.4955067,25.1227158],[121.4954663,25.1227159],[121.4954663,25.1226472],[121.4951354,25.1226474],[121.4951355,25.1227301],[121.4950988,25.1227301],[121.4950981,25.1219914]]],"origin":[-0.4129,64.3709],"axes":[0.9999996,0.0008628]}]},"beitou":{"origin":[121.5062625,25.1364543],"parts":[{"id":256190306,"rings":[[[121.5059762,25.1364924],[121.5059874,25.1364637],[121.5061486,25.1363814],[121.5061675,25.1363718],[121.5063213,25.1362689],[121.5065262,25.1365779],[121.5060653,25.1365326],[121.5059762,25.1364924]]],"origin":[-1.9678,-7.5846],"axes":[0.8560693,0.516861]}]},"tfam":{"origin":[121.5246372,25.0719999],"parts":[{"id":11736180,"rings":[[[121.5240209,25.071624],[121.5241099,25.0716001],[121.5241113,25.0715997],[121.5241006,25.0715674],[121.5241428,25.071556],[121.5241528,25.0715862],[121.5241691,25.0715817],[121.5241798,25.0715788],[121.5243577,25.0715307],[121.5243625,25.0715349],[121.5244301,25.0714721],[121.5245046,25.0714526],[121.5245219,25.0715071],[121.5245437,25.0715014],[121.5245726,25.0715919],[121.5243934,25.0716388],[121.5243855,25.0716141],[121.5241859,25.0716824],[121.5242264,25.0718193],[121.5243087,25.0718045],[121.5243043,25.0717834],[121.5243865,25.0717621],[121.5243936,25.0717871],[121.5245529,25.0717467],[121.5245179,25.0716274],[121.5249203,25.0715302],[121.5249406,25.0716083],[121.5249592,25.071602],[121.524982,25.0717378],[121.5250563,25.071721],[121.5250742,25.0717858],[121.5250023,25.0718021],[121.525055,25.0719931],[121.5251285,25.0719765],[121.5251475,25.0720455],[121.525078,25.0720612],[121.5251328,25.0722598],[121.5250493,25.0722786],[121.5250269,25.0721974],[121.5249633,25.0722118],[121.5250401,25.0724904],[121.5249994,25.0724997],[121.5250023,25.0725102],[121.524708,25.072577],[121.5247041,25.0725629],[121.5246617,25.0725726],[121.5245877,25.0723061],[121.5245385,25.0723173],[121.5245584,25.0723888],[121.5244654,25.07241],[121.5244116,25.0722163],[121.5243853,25.0722295],[121.5243147,25.0722384],[121.5242649,25.0722526],[121.5242438,25.0721921],[121.5242113,25.0722014],[121.5241999,25.0721688],[121.5242305,25.0721601],[121.5240209,25.071624]],[[121.5242717,25.0719621],[121.5242875,25.0720139],[121.5243603,25.0719972],[121.5243459,25.0719452],[121.5242717,25.0719621]],[[121.5243085,25.0720837],[121.5243294,25.072151],[121.5243986,25.0721353],[121.5243798,25.0720676],[121.5243085,25.0720837]]],"origin":[1.2189,-1.0498],"axes":[0.9580486,0.2866057]}]},"grand":{"origin":[121.5262778,25.0785923],"parts":[{"id":25202548,"rings":[[[121.5256799,25.0785577],[121.5257604,25.0785446],[121.5260043,25.0784616],[121.5259527,25.0783432],[121.5259426,25.0783197],[121.5263188,25.0781821],[121.5263184,25.0782067],[121.5263735,25.0783205],[121.5266204,25.0782328],[121.5266856,25.0781898],[121.5267127,25.0782984],[121.5268353,25.0785912],[121.5269049,25.0786885],[121.5267656,25.0787202],[121.5262375,25.078911],[121.5260023,25.078996],[121.5258947,25.0790551],[121.5258751,25.0789571],[121.5257359,25.078643],[121.5256799,25.0785577]]],"origin":[-1.3934,3.4075],"axes":[0.9289343,0.3702446]},{"id":10098399,"rings":[[[121.5259128,25.0791992],[121.5259436,25.0791964],[121.5260276,25.0791615],[121.5260268,25.0791539],[121.5260353,25.0791483],[121.5260014,25.079066],[121.5259891,25.0790464],[121.5260268,25.0790346],[121.5263195,25.0789222],[121.5263072,25.0788902],[121.5264797,25.0788288],[121.5264944,25.0788622],[121.5266369,25.0788106],[121.5266453,25.0788204],[121.5266669,25.0788134],[121.5266754,25.0788357],[121.5267162,25.0788211],[121.52669,25.078752],[121.5267732,25.0787234],[121.526851,25.0787067],[121.5269103,25.0786948],[121.5269103,25.0786878],[121.5268687,25.0786271],[121.5268963,25.0786191],[121.5269319,25.0787241],[121.5268772,25.0787499],[121.5268849,25.0787848],[121.5268649,25.0787932],[121.5270189,25.0791615],[121.5270466,25.0791532],[121.527079,25.0791364],[121.5270805,25.0791643],[121.5270851,25.0791867],[121.5271269,25.0791805],[121.5271591,25.0791629],[121.5271576,25.0791797],[121.5272069,25.0793066],[121.5272223,25.0793276],[121.5271831,25.0793337],[121.5271545,25.0793471],[121.5271591,25.0793736],[121.5271807,25.0793904],[121.5271468,25.0793959],[121.52725,25.0796234],[121.5273208,25.0795983],[121.5273378,25.0795843],[121.5273393,25.0796052],[121.5273547,25.0796415],[121.5273686,25.0796597],[121.5273455,25.079661],[121.5272762,25.0796876],[121.5275088,25.0802178],[121.5273963,25.0802596],[121.5271822,25.0797615],[121.5271129,25.079781],[121.5269727,25.0794615],[121.5269188,25.0794838],[121.5268987,25.0794922],[121.5268941,25.0794643],[121.5268741,25.0794183],[121.5268556,25.0794043],[121.5268726,25.0793987],[121.5268433,25.0793262],[121.5268279,25.0793318],[121.5268248,25.0793053],[121.5268109,25.079262],[121.5267847,25.0792355],[121.5268371,25.0792341],[121.5268818,25.0792146],[121.5268448,25.0791085],[121.5268279,25.0791127],[121.5268156,25.0790918],[121.5267663,25.0791127],[121.526757,25.0791043],[121.5267231,25.0791113],[121.5267,25.0790513],[121.526546,25.0791085],[121.5265675,25.0791713],[121.5264689,25.0792076],[121.5264412,25.0791434],[121.5262209,25.0792243],[121.5263037,25.0794263],[121.5263141,25.0794371],[121.5262979,25.0794408],[121.5260967,25.0795145],[121.5260592,25.0795278],[121.5260538,25.0795083],[121.5259298,25.0792194],[121.5259128,25.0791992]]],"origin":[46.0513,-112.1249],"axes":[0.91531,0.4027502]},{"id":533223270,"rings":[[[121.5255738,25.0771523],[121.5256182,25.0771353],[121.5257058,25.0771019],[121.5258637,25.0770415],[121.5258705,25.0770594],[121.5257125,25.0771189],[121.525624,25.0771523],[121.5255815,25.0771683],[121.5255738,25.0771523]]],"origin":[-55.9819,164.6893],"axes":[0.9221028,0.3869451]}]}};
const shades={
 libraryRim:[0x83705f,.83],libraryRoof:[0x686760,.91],libraryGutter:[0x62615b,.86],libraryShingle:[0x847e70,.9],libraryGreen:[0x758651,.95],libraryGreenLite:[0x81935c,.95],libraryPV:[0x405360,.52],libraryPVLite:[0x506271,.58],libraryPVTrim:[0xa39f90,.67],libraryFoundation:[0x74766c,.96],libraryShadow:[0x594639,.96],librarySoffit:[0x826246,.96],libraryMasonry:[0x686359,.94],libraryTimber:[0x9b6c47,.91],libraryTimberLite:[0xb68c62,.9],librarySlat:[0x615246,.91],libraryWindow:[0x47736f,.60],
 aluminum:[0xbec7cc,.51],silver:[0xd5dade,.43],glass:[0x81a6b2,.33],darkGlass:[0x415a66,.7],shade:[0x364a51,.78],orange:[0xda703a,.83],bronze:[0xa38654,.89],gold:[0xd59b37,.81],tile:[0xd68632,.77],tileRib:[0xab6327,.64],white:[0xeee9df,.91],gray:[0xbbbbb2,.96],stone:[0x92989a,.92],cream:[0xdfd9c7,.96],mortar:[0xc8c6b9,.93],dark:[0x58554a,.94],wood:[0xa47447,.95],woodFace:[0xbd9164,.94],veranda:[0x775c40,.94],roof:[0x768161,.95],grass:[0x657552,.95],pv:[0x384b57,.53],mint:[0x839995,.82],water:[0x8ca9a0,.36],waterEdge:[0xabb8a8,.61],red:[0xaa3439,.72],redLight:[0xbf5050,.75],decor:[0x588689,.62],
};
const tau=2*Math.PI, hypot=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]), mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const boxOf=p=>[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))];
const area=p=>Math.abs(p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))*.5;
const circle=(x,z,r,n=24,rot=0,s=1)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(rot+i*tau/n),z+s*r*Math.sin(rot+i*tau/n)]);
const rect=(x,z,w,h)=>[[x-w/2,z-h/2],[x+w/2,z-h/2],[x+w/2,z+h/2],[x-w/2,z+h/2]];
function inside([x,z],rr){let b=false;for(let i=0,j=rr.length-1;i<rr.length;j=i++){const [a,h]=rr[i],[c,e]=rr[j];if((h>z)!==(e>z)&&x<(c-a)*(z-h)/(e-h)+a)b=!b}return b}
function edgeDistance(p,rr){let d=Infinity;for(let i=0;i<rr.length;i++){const a=rr[i],b=rr[(i+1)%rr.length],s=hypot(a,b);if(!s)continue;const t=((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(s*s);d=Math.min(d,hypot(p,mix(a,b,Math.min(Math.max(t,0),1))))}return d}
const avg=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0]);
const sweep=(r,step=4)=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.max(1,Math.ceil(hypot(a,b)/step));return Array.from({length:n},(_,k)=>mix(a,b,k/n))});
function install(api,{go,grade,state}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Raycaster,Vector2}=api;
 if(!globalThis.A21CountyLayers?.ids.includes('tpe')||!globalThis.A21CountyLayers.taipeiZones.includes('north'))return null;
 const root=new Group();root.name='臺北北區｜五處地標細模';root.visible=false;m.scene.add(root);
 const mat=Object.fromEntries(Object.entries(shades).map(([k,[color,roughness]])=>[k,new MeshStandardMaterial({color,roughness,metalness:/aluminum|silver|gold/.test(k)?.24:0,side:2,...(k==='light'?{emissive:0xffc277,emissiveIntensity:.32}:{}),...(k.startsWith('water')?{metalness:.23}:{}),...(k==='glass'?{transparent:true,opacity:.72}:{} )})]));
 const ground=(x,z)=>{const y=grade(x,z);return Number.isFinite(y?.y)&&!String(y.key).endsWith(':flat')?y.y:NaN};
 const parts=Object.entries(geo).flatMap(([key,entry])=>{
  const [x,z]=api.geoToWorld(...entry.origin);
  return entry.parts.map((p,i)=>{
   const r=p.rings.map(rr=>rr.slice(0,-1).map(q=>api.geoToWorld(...q)).map(([a,b])=>[a-x,b-z]));const ox=p.origin[0],oz=p.origin[1],[u,w]=p.axes;
   const P=(a,b)=>[ox+a*u-b*w,oz+a*w+b*u],U=([a,b])=>[(a-ox)*u+(b-oz)*w,-(a-ox)*w+(b-oz)*u];
   const box=boxOf(r[0].map(U));return {key,i,name:atlas[key][0],x,z,r:r[0],holes:r.slice(1),id:p.id,stamp:'',group:null,base:null,probe:sweep(r[0],6),count:0,P,U,box,ox,oz,area:area(r[0]),wet:key==='moon'&&i===1}
  })
 });
 const focusLL={...Object.fromEntries(Object.entries(geo).map(([k,v])=>[k,v.origin])),moon:[121.495304,25.12263],grand:[121.526193,25.07854]};
 function maker(g){
  const store={};let count=0;
  const v=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
  const tri=(k,...p)=>{if(!p.flat().every(Number.isFinite))throw Error('non-finite landmark vertex');(store[k]??=[]).push(...p.flat());count++};
  const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const mesh=(k,rr,y,holes=[])=>{const p=[...rr,...holes.flat()];for(const ix of api.triangulate(rr,holes))tri(k,...ix.map(i=>v(p[i],y)))};
  const wall=(k,rr,bot,top)=>rr.forEach((a,i)=>{const b=rr[(i+1)%rr.length];quad(k,v(a,bot),v(b,bot),v(b,top),v(a,top))});
  const link=(k,rr,a,ss,b)=>rr.forEach((p,i)=>{const j=(i+1)%rr.length;quad(k,v(p,a),v(rr[j],a),v(ss[j],b),v(ss[i],b))});
  const prism=(k,rr,a,b,t=k)=>{wall(k,rr,a,b);mesh(t,rr,b)};
  const block=(k,x,z,w,d,bot,top)=>prism(k,rect(x,z,w,d),bot,top);
  const beam=(k,a,b,w)=>{const d=Math.hypot(b[0]-a[0],b[2]-a[2]),u=d?-(b[2]-a[2])*w/(2*d):w/2,v0=d?(b[0]-a[0])*w/(2*d):0;
   if(!d){block(k,a[0],a[2],w,w,Math.min(a[1],b[1]),Math.max(a[1],b[1]));return}
   const a0=[a[0]-u,a[1]+w/2,a[2]-v0],a1=[a[0]+u,a[1]+w/2,a[2]+v0],b0=[b[0]-u,b[1]+w/2,b[2]-v0],b1=[b[0]+u,b[1]+w/2,b[2]+v0],dn=([x,y,z])=>[x,y-w,z];
   quad(k,a0,a1,b1,b0);quad(k,a0,b0,dn(b0),dn(a0));quad(k,a1,b1,dn(b1),dn(a1));quad(k,dn(b0),dn(b1),dn(a1),dn(a0))
  };
  function profile(k,x,z,rings,n=24,spin=0){const pp=rings.map(([r,y])=>[circle(x,z,r,n,spin),y]);for(let i=1;i<pp.length;i++)link(k,pp[i-1][0],pp[i-1][1],pp[i][0],pp[i][1]);mesh(k,pp.at(-1)[0],pp.at(-1)[1])}
  const band=(k,a,b,h,w,u=.025)=>{beam(k,[a[0],h,a[1]],[b[0],h,b[1]],w)};
  function facade(a,b){
   const L=hypot(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,n=[dz,-dx];
   const q=(u,y,d)=>[a[0]+dx*u+n[0]*d,y,a[1]+dz*u+n[1]*d];
   const pan=(k,i,u,y,h,d)=>quad(k,q(i,y,d),q(u,y,d),q(u,h,d),q(i,h,d));
   function arch(kind,x,w,bottom,shoulder,r,d){
    const left=x-w/2,right=x+w/2;
    if(shoulder>bottom)pan(kind,left,right,bottom,shoulder,d);
    for(let i=0;i<12;i++){const t=i*Math.PI/12,s=(i+1)*Math.PI/12;tri(kind,q(x,shoulder,d),q(x+.5*w*Math.cos(t),shoulder+r*Math.sin(t),d),q(x+.5*w*Math.cos(s),shoulder+r*Math.sin(s),d))}
   }
   function archTrim(kind,x,w,bottom,shoulder,r,d,t=.18){
    for(const s of [-1,1]){const u=x+s*w/2;pan(kind,u+t*.5,u-t*.5,bottom,shoulder,d)}
    for(let i=0;i<12;i++){const T=i*Math.PI/12,S=(i+1)*Math.PI/12;const p=(ang,o)=>q(x+(w/2+o)*Math.cos(ang),shoulder+(r+o)*Math.sin(ang),d);quad(kind,p(T,0),p(T,t),p(S,t),p(S,0))}
   }
   return {q,pan,arch,archTrim,L}
  }
  const flush=()=>{for(const [k,p]of Object.entries(store)){
   const g0=new BufferGeometry();g0.setAttribute('position',new Float32BufferAttribute(p,3));g0.computeVertexNormals();g0.computeBoundingBox();g0.computeBoundingSphere();
   const o=new Mesh(g0,mat[k]);o.receiveShadow=true;o.name=k;g.add(o)
  } return count};
  return {v,tri,quad,mesh,wall,link,prism,block,beam,profile,band,facade,flush}
 }
 function attach(v0,base,which){
  const g=new Group();g.name=v0.name;g.position.set(v0.x,base,v0.z);g.userData.tpnorthland=v0.key;
  const a=maker(g);
  which(a,v0,base,g);
  v0.count=a.flush();return g;
 }
 const datum=(v0,base,x,z)=>ground(x+v0.x,z+v0.z)-base;
 function repose(v0,base,a,rr,cap,layer='stone'){const r0=sweep(rr,2.5);a.wall(layer,r0,(x,z)=>datum(v0,base,x,z)-.13,cap)}
 const S=(a,v,x0,z0,x1,z1)=>[v.P(x0,z0),v.P(x1,z0),v.P(x1,z1),v.P(x0,z1)];
 const rooftop=(a,v,kind,x,z,r,L,H,low=0)=>a.profile(kind,...v.P(x,z),[[r,low],[r,L],[r*.96,H]],16);
 function trimEdge(a,p,q,y,k='mortar',w=.12){a.beam(k,a.v(p,y),a.v(q,y),w)}
 function sphere(a,v,c,r,k='aluminum'){
  const f=(u,w)=>{const p=v.P(c[0]+r[0]*Math.cos(u)*Math.sin(w),c[2]+r[2]*Math.sin(u)*Math.sin(w));return a.v(p,c[1]+r[1]*Math.cos(w))};
  const M=80,N=38;
  for(let j=0;j<N;j++)for(let i=0;i<M;i++){
   const u=i*tau/M,z=(i+1)*tau/M,p=j*Math.PI/N,q=(j+1)*Math.PI/N;
   a.quad(k,f(u,p),f(z,p),f(z,q),f(u,q));
   if(i%4===0&&j>1&&j<N-2)a.beam('silver',f(u,p),f(u,q),.031)
  }
 }
 function bands(a,v,r,y0,y1,k='glass',dx=2.3,h=3.32){
  const orient=Math.sign(r.reduce((sum,[x,z],i)=>sum+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0));
  for(let i=0;i<r.length;i++){
   let p=r[i],q=r[(i+1)%r.length];if(orient<0)[p,q]=[q,p];
   const f=a.facade(p,q),n=Math.max(1,Math.round(f.L/dx)),L=f.L/n;
   for(let b=0;b<n;b++){
    for(let y=y0;y<y1-.2;y+=h){
     const l=b*L,r0=l+L,lo=y+.18,hi=Math.min(y+h-.16,y1-.04);
     if(k==='glass'){
      const A=f.q(l,lo,.10),B=f.q(l+.27*L,lo,.22),C=f.q(l+.5*L,lo,.27),D=f.q(l+.75*L,lo,.22),E=f.q(r0,lo,.10);
      for(const [p0,q0]of [[A,B],[B,C],[C,D],[D,E]]){a.quad(b%7===0?'silver':k,p0,q0,[q0[0],hi,q0[2]],[p0[0],hi,p0[2]])}
     }else if(hi>lo)f.pan(k,l+.047,r0-.047,lo,hi,.065);
     if(hi>lo)f.pan('shade',l-.026,l+.026,lo-.12,hi+.14,.115);
     f.pan('mortar',l,r0,y+.01,y+.11,.09);
    }
   }
  }
 }
 function tpac(a,v,base){
  const plot=S(a,v,-42,-31,26,24);
  const gradeY=(x,z)=>datum(v,base,x,z)+.07;
  a.mesh('gray',plot,gradeY);
  for(let x=-41;x<24;x+=2.9)for(let z=-29;z<22;z+=9){a.mesh((Math.floor((z+29)/9)+Math.floor((x+41)/2.9))%5?'gray':'shade',S(a,v,x,z,x+1.15,z+7.8), (u,w)=>gradeY(u,w)+.02)}
  const body=S(a,v,-30,-32.6,25.95,26.0);
  a.prism('shade',body,9.6,54);bands(a,v,body,10.1,53.7,'glass',1.55,4.38);
  a.prism('silver',body,53.75,54.18,'stone');
  const roof=S(a,v,-28,-29,11,24);a.wall('mortar',roof,54.03,54.83);
  for(const [x,z,w,d,e]of [[-17,2,14,8,3.1],[3,15,5,9,1.55],[-5,-11,7,9,1.95]])a.prism('gray',S(a,v,x-w/2,z-d/2,x+w/2,z+d/2),54.15,54.15+e);
  for(const [x,z]of [[-24,-23],[-24,16],[16,-19],[16,15],[-4,2]]){const p=v.P(x,z),D=S(a,v,x-.87,z-.81,x+.87,z+.81);
   a.prism('mortar',D,gradeY(...p)-.08,10.2);
  }
  const west=S(a,v,-47.5,-32.8,-29.95,25.4);a.prism('silver',west,13,42,'aluminum');bands(a,v,west,17,26,'darkGlass',2.2,4.05);
  const north=S(a,v,-27.45,-61.0,5.16,-32.6);
  a.prism('aluminum',north,21.8,47.2);bands(a,v,north,33,44,'shade',2.35,3.51);
  const south=S(a,v,-29.3,25.92,14.04,60.95);
  a.prism('aluminum',south,12.55,38.2);
  bands(a,v,south,14.0,21.3,'darkGlass',3.11,2.74);
  for(let z=28;z<60;z+=1.1){trimEdge(a,v.P(-29.32,z),v.P(14.12,z),38.23,'silver',.027)}
  for(const [x,z,zz]of [[-8,-47,-57],[-8,45,54]]){const q=v.P(x,z),p=v.P(x,zz);a.beam('gray',a.v(p,gradeY(...p)+.12),a.v(q,z>0?13:22),1.0)}
  const neck=S(a,v,23.5,-16.9,34,8.9);a.prism('silver',neck,15.0,40.7);
  sphere(a,v,[28.4,29.0,-3.8],[20.0,21.8,21.88]);
  const j=v.P(43.6,-2.3),p=v.P(23.9,6),q=v.P(27.2,-16.4);
  for(const u of [p,q])a.beam('silver',a.v(j,gradeY(...j)-.05),a.v(u,17.2),1.28);
  const g=S(a,v,-1.1,-29.0,9.2,-27);a.prism('orange',g,9.5,12.4);
 }
 function moon(a,v,base){
  if(v.wet){
   const rr=v.r,e=sweep(rr,4),gy=(x,z)=>datum(v,base,x,z);
   const Y=Math.max(...e.map(q=>gy(...q)))+.055;
   a.mesh('water',rr,Y-.011);
   const c=avg(rr),re=rr.map(p=>mix(c,p,1.026)),cap=Y+.20;
   a.link('gray',re,cap,rr,cap);
   a.wall('stone',sweep(re,3),(x,z)=>gy(x,z)-.11,cap);
   for(const side of [-1,1]){
    const x=side*22.54,z0=-39,z1=39,width=side>0?3.13:2.35,U=S(a,v,x-width/2,z0,x+width/2,z1);
    a.prism('mortar',U,Y-.35,cap+.03);
    if(side===1)for(let z=z0;z<z1-2;z+=2.62){
     const A=v.P(x-.47,z+.08),B=v.P(x-.47,z+2.55),f=a.facade(A,B),y=cap+.18;
     f.pan('cream',0,f.L,y,y+.27,.04);f.pan('cream',0,f.L,y+2.38,y+2.7,.04);
     for(let u=0;u<f.L;u+=.61)f.pan('cream',u,u+.14,y+.26,y+2.41,.06);
     for(let j=0;j<8;j++){const x0=.08+(j*.77)%2.35,h=.34+(j*.577)%1.68;f.pan('cream',x0,x0+.38,y+h,y+h+.095,.10);f.pan('cream',x0+.17,x0+.24,y+h-.19,y+h+.30,.105)}
    }
   }
   for(const [x,z,r]of [[-10,-23,1.6],[11,-19,1.4],[-13,0,1.4],[12,11,1.3],[-8,30,1.1],[7,35,1.4]]){
    const [px,pz]=v.P(x,z);for(let j=0;j<5;j++){const f=j*tau/5,qx=px+r*.57*Math.cos(f),qz=pz+r*.57*Math.sin(f);a.mesh('grass',circle(qx,qz,.39+.1*(j%3),9),Y+.005)}
   }return
  }
  const r=v.r;
  repose(v,base,a,r,.45,'mortar');a.prism('mortar',r,.45,.84);
  const shell=S(a,v,-14.78,-23.42,14.78,21.7),insideR=S(a,v,-13.17,-20.83,13.17,20.1);
  a.prism('gray',insideR,.76,11.6);bands(a,v,insideR,.9,11.43,'darkGlass',3.0,4.1);
  a.prism('gray',shell,11.72,12.92,'mortar');
  for(const x of [-14.03,14.03])for(let z=-21;z<22;z+=6.37)a.prism('gray',S(a,v,x-.55,z-.33,x+.55,z+.33),.64,11.81);
  for(let x=-12.3;x<12.73;x+=.37){
   const q=v.P(x,20.21),p=v.P(x+.035*Math.sin(x),20.61);
   a.quad('gold',a.v(q,1.2),a.v(p,1.2),a.v(p,10.9),a.v(q,10.9));
  }
  for(const side of [-1,1]){
   const f=a.facade(v.P(side*14.68,-21.3),v.P(side*14.68,21.45)),L=f.L;
   for(let x=0;x<L-1;x+=2.14){f.pan('gray',x,x+2.0,1.02,1.64,.18);f.pan('gray',x,x+2.0,10.1,11.58,.18);
    for(let q=0;q<3;q++)for(let j=0;j<4;j++){const h=2.2+j*1.48+.38*(q%2),u=x+.20+.62*q;f.pan('gray',u,u+.14,h,h+.91,.19);f.pan('gray',u,u+.52,h+.36,h+.51,.195)}
   }
  }
 }
 function beitou(a,v,base){
  const r=v.r,uv=r.map(v.U),[x0,,x1]=v.box,ctr=avg(r);
  const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const xs=(l,h,step)=>Array.from({length:Math.ceil((h-l)/step)+1},(_,i)=>lerp(l,h,i/Math.ceil((h-l)/step)));
  function sideAt(x){
   const zs=[];
   for(let i=0;i<uv.length;i++){const [a,z]=uv[i],[b,w]=uv[(i+1)%uv.length];
    if(Math.abs(b-a)<.001){if(Math.abs(x-a)<.002)zs.push(z,w);continue}
    if(x>=Math.min(a,b)-.000001&&x<=Math.max(a,b)+.000001)zs.push(lerp(z,w,(x-a)/(b-a)))
   }
   return [Math.min(...zs),Math.max(...zs)]
  }
  const eave=x=>x< -10?lerp(2.58,9.27,(x-x0)/(-10-x0)):lerp(9.27,11.64,(x+10)/(x1+10));
  const roofY=(x,t)=>{
   const grade=clamp((x-x0)/13,0,1);
   return eave(x)+grade*(t<=.41?-1.38*t/.41:-1.38+2.32*(t-.41)/.59);
  };
  const RP=(x,t)=>{const [u,w]=sideAt(x);return v.P(x,lerp(u,w,t))};
  const R=(x,t,dy=0)=>a.v(RP(x,t),roofY(x,t)+dy);
  const yAt=p=>{const [x,z]=v.U(p),[u,w]=sideAt(x);return roofY(x,clamp((z-u)/Math.max(.0001,w-u),0,1))};
  const distinct=[...new Set([...uv.map(p=>p[0]),-11,-10,-8,19,...xs(x0,x1,2.25)])].sort((a,b)=>a-b);
  // Asymmetric fold: the north-facing photovoltaic plane and the larger planted slope
  // align to the same public outline instead of placing a rectangular green mat on top.
  for(let i=1;i<distinct.length;i++){
   const l=distinct[i-1],h=distinct[i];
   for(const [t,u,k] of [[0,.027,'libraryRim'],[.027,.413,'libraryRoof'],[.413,.467,'libraryGutter'],[.467,.515,'libraryShingle'],[.515,.926,'libraryGreen'],[.926,.978,'libraryShingle'],[.978,1,'libraryRim']]){
    const mat=k==='libraryGreen'&&(h< -6.5||l>19.0)?'libraryShingle':k;
    a.quad(mat,R(l,t),R(h,t),R(h,u),R(l,u));
   }
   for(const t of [0,1]){
    a.quad('libraryRim',R(l,t,-.24),R(h,t,-.24),R(h,t),R(l,t));
    a.beam('libraryRim',R(l,t,.051),R(h,t,.051),.064)
   }
  }
  for(const x of [x0,x1]){
   const T=[0,.41,1];
   for(let j=1;j<T.length;j++)if(hypot(RP(x,T[j-1]),RP(x,T[j]))>.05)a.quad('libraryRim',R(x,T[j-1],-.24),R(x,T[j],-.24),R(x,T[j]),R(x,T[j-1]));
  }
  // Artwork is procedural only; individual panel and turf placement are not survey data.
  for(let x=-9.2;x+1.49<19.85;x+=1.58){
   const h=x+1.49;
   for(const [t,u] of [[.055,.142],[.151,.238],[.247,.334],[.343,.395]]){
    const [L,W]=sideAt(x);if((W-L)*(u-t)<.57)continue;
    a.quad('libraryPVTrim',R(x,t,.074),R(h,t,.074),R(h,u,.074),R(x,u,.074));
    const p=x+.055,q=h-.055,s=t+.003,w=u-.003;
    a.quad(((Math.round((x+10)/1.58)+Math.round(t*100))%7===0)?'libraryPVLite':'libraryPV',R(p,s,.092),R(q,s,.092),R(q,w,.092),R(p,w,.092));
    for(let n=1;n<=3;n++)a.beam('libraryPVTrim',R(lerp(p,q,n/4),s,.101),R(lerp(p,q,n/4),w,.101),.013)
   }
  }
  for(let x=-2.4;x<18.3;x+=2.99){
   const t=.60+.28*(.5+.5*Math.sin(x*1.4)),p=RP(x,t),y=roofY(x,t);
   const k=Math.sin(8.1*x)>0?'libraryGreenLite':'libraryGreen';
   a.mesh(k,circle(...p,.27,7),y+.024)
  }
  const sky=[RP(10.4,.714),RP(12.34,.712),RP(12.34,.783),RP(10.4,.786)];
  a.prism('libraryShingle',sky,(x,z)=>yAt([x,z])+.04,(x,z)=>yAt([x,z])+.33,'libraryPVTrim');
  a.mesh('darkGlass',sky.map(p=>mix(avg(sky),p,.79)),(x,z)=>yAt([x,z])+.35);
  // The glass line is inset from the upper slabs on the creek side. The west end
  // stays solid, and the east end is full-height glass with visible wood mullions.
  const stepIn=(p,d)=>mix(p,ctr,Math.min(.32,d/Math.max(hypot(p,ctr),.1)));
  const core=r.map(p=>stepIn(p,2.58)), deck=r.map(p=>stepIn(p,.91));
  const cap=(x,z)=>yAt([x,z])-.251;
  repose(v,base,a,r,.545,'libraryFoundation');
  a.wall('libraryShadow',core,.48,cap);
  const sign=Math.sign(r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0));
  const orient=(r,i)=>sign<0?[r[(i+1)%r.length],r[i]]:[r[i],r[(i+1)%r.length]];
  const cv=(f,u,y,d)=>f.q(u,y,d);
  const elevations=[.58,4.14,7.69];
  function glass(f,l,h,lo,hi,d,wood=true){
   if(h-l<.08)return;const H=(u,y)=>{const [x,,z]=f.q(u,0,d);return Math.min(y,cap(x,z)-.12)};
   const L=H(l,hi),R=H(h,hi);
   if(L<=lo+.16||R<=lo+.16)return;
   a.quad('libraryWindow',cv(f,l,lo,d),cv(f,h,lo,d),cv(f,h,R,d),cv(f,l,L,d));
   a.beam('libraryTimber',cv(f,l,lo,d+.024),cv(f,l,L,d+.024),wood?.115:.077);
   a.beam('libraryTimberLite',cv(f,l,L,d+.025),cv(f,h,R,d+.025),.071);
   a.beam('libraryTimberLite',cv(f,l,lo+.73,d+.028),cv(f,h,lo+.73,d+.028),.047)
  }
  for(let i=0;i<r.length;i++){
   const [p,q]=orient(core,i),F=a.facade(p,q),s=F.L/Math.max(1,Math.ceil(F.L/1.90));
   const [b,e]=orient(deck,i),D=a.facade(b,e),isCreek=i===5||i===6,isEntry=i===2||i===3,isEnd=i===4;
   const masonry=(t)=>{const p=F.q(t,0,0),x=v.U([p[0],p[2]])[0];return x< -8.0||(!isCreek&&!isEntry&&!isEnd)};
   for(let u=0,j=0;u<F.L-.08;u+=s,j++){
    const l=u+.075,h=Math.min(u+s-.04,F.L-.013);
    if(masonry((l+h)/2)){
     const p=F.q(l,0,.014),q=F.q(h,0,.014),H=Math.min(cap(p[0],p[2]),cap(q[0],q[2]));
     if(H>.72)F.pan('libraryMasonry',l,h,.63,H,.014);
     for(let y=1.32;y<H-.14;y+=.83)F.pan('libraryTimber',l-.056,h+.020,y,y+.041,.021);
     if(i!==0&&j%3===0&&H>3.6)glass(F,l+.18,h-.18,2.34,3.34,.034,false);
     continue
    }
    if(isEnd){
     glass(F,l,h,.64,11.72,.024);
     for(const y of [3.93,7.53])if(Math.min(cap(...pXZ(F.q(l,0,.02))),cap(...pXZ(F.q(h,0,.02))))>y+.1)
      a.beam('libraryTimber',cv(F,l,y,.051),cv(F,h,y,.051),.21);
    }else for(let j=0;j<elevations.length;j++){
     if(j===2&&!isCreek)continue;
     const lo=elevations[j]+.20;
     glass(F,l,h,lo,lo+2.91,.034)
    }
   }
   if(!isCreek&&!isEntry)continue;
   const n=Math.max(1,Math.ceil(D.L/2.09));
   for(let j=0;j<n;j++){
    const l=j*D.L/n,h=(j+1)*D.L/n;
    const PL=mix(b,e,j/n),PR=mix(b,e,(j+1)/n),IL=mix(p,q,j/n),IR=mix(p,q,(j+1)/n);
    const C=[PL,PR,IR,IL],H=Math.min(...C.map(w=>cap(...w)));
    for(const baseY of (isCreek?[4.10,7.67]:[4.10])){
     if(H<baseY+1.17)continue;
     a.prism('librarySoffit',C,baseY-.33,baseY,'libraryTimber');
     for(const o of [-.20,-.09,.20,.38,.58,.78,1.02])a.beam(o===1.02?'libraryTimberLite':'librarySlat',cv(D,l,baseY+o,.052),cv(D,h,baseY+o,.052),o===1.02?.086:.035);
     a.beam('libraryTimber',cv(D,l,baseY,.027),cv(D,l,baseY+1.04,.027),.071);
     // Soffit bays and projecting timber brise-soleil are visible from the park path.
     if(j%2===0){
      a.beam('libraryTimber',a.v(IL,baseY-.33),a.v(PL,baseY-.33),.129);
      const cp=mix(PL,IL,.20);
      if(H>baseY+1.50)a.beam('libraryTimber',a.v(cp,baseY+.94),a.v(cp,Math.min(H,baseY+3.4)),.167)
     }
    }
   }
  }
  function pXZ([x,,z]){return [x,z]}
  // The south-facing entrance is drawn from the outside only; no route or interior.
  const entry=[v.P(7.1,13.54),v.P(15.85,13.62),v.P(15.85,17.64),v.P(7.1,17.59)];
  if(entry.every(p=>inside(p,r))){
   a.prism('libraryFoundation',entry,.40,.665,'libraryTimber');
   const canopy=entry.map(p=>mix(avg(entry),p,1.03));a.prism('librarySoffit',canopy,3.64,3.92,'libraryRoof');
   for(const t of [.08,.39,.72,.94]){const p=mix(entry[2],entry[3],t);a.beam('libraryTimber',a.v(p,.66),a.v(p,3.68),.151)}
  }
 }
 function tfam(a,v,base){
  const r=v.r,h=v.holes;
  // Ground-level ring is separate from upper suspended bars; the courts stay open.
  const court0=S(a,v,-8.5,-15.0,17.4,12.4),court1=S(a,v,-24,-9.4,-19.6,11.1),wh=[...h,court0,court1];
  repose(v,base,a,r,1.12,'stone');a.mesh('mortar',r,1.12,wh);
  for(const q of h)a.wall('stone',q,-.22,1.15);
  const clipPlace=rr=>rr.every(p=>inside(p,r)||edgeDistance(p,r)<.04);
  const B=(x0,z0,x1,z1,Y,H,k='white',glazing=false)=>{
   const q=S(a,v,x0,z0,x1,z1);if(!clipPlace(q))return;
   if(glazing){a.prism('shade',q,Y,H,'white');bands(a,v,q,Y+.09,H-.08,'glass',1.42,(H-Y)/3)}
   else{a.prism(k,q,Y,H);const d=avg(q);for(const t of [H-.21,Y+.35])for(let i=0;i<4;i++)trimEdge(a,mix(d,q[i],1.004),mix(d,q[(i+1)%4],1.004),t,'mortar',.052)}
  };
  // Grey-white prestressed tube forms in distinct widths/heights (exterior layout approximate).
  B(-43.9,19.9,-8.9,30.0,6.9,14.8);
  B(-44,-7,-36,45,5.45,13.2);
  B(-27,-16,-12,26.0,10.6,18.8);
  B(-24.3,23.8,37.9,30.12,11.6,20.7);
  B(27.2,-27.1,37.55,41.1,11.7,20.75);
  B(-16.0,-17.25,38.95,-11.1,17.1,22.62);
  B(-12.3,-58.8,19.2,-33.65,6.0,14.85);
  B(-14.1,-32.7,22.42,-18.0,3.25,18.25,'white',true);
  B(-21.0,21.45,-7.85,29.67,1.24,8.63,'white',true);
  B(17.56,-16.85,24.91,10.5,1.3,17.3,'white',true);
  B(-33.85,49.45,-13.25,57.75,3.4,8.5,'white',true);
  B(7.0,35.0,37.88,42.05,1.34,9.64,'white',true);
  B(27.2,13.65,46.45,17.91,6.7,11.6);
  B(21.6,-9.6,27.18,34.1,5.91,11.55);
  // Repeated narrow supports sit outside courts and do not fill the north entry.
  for(const [x,z,y]of [[-44,4,10.1],[-43,35,11],[-29,21,11.3],[-20,29.2,13],[-11,-11.6,13],[23,-14.4,12.15],[36,-7.0,13],[36,27,12.2],[-1,-53,10],[-33,51,8.0]]) {
   const q=S(a,v,x-.33,z-.38,x+.33,z+.38);if(!clipPlace(q))continue;a.prism('gray',q,.72,y)
  }
  for(const x of [-7.8,16.7]){
   const i=S(a,v,x-.06,-13.65,x+.06,10.6);a.wall('stone',i,1.12,1.75)
  }
 }
 const paintRoof=(a,v,x,z,W,D,eave,rise,colour='tile')=>{
  const P=(u,w,o=0)=>{
   const uu=u-.5, sway=.19*Math.pow(Math.abs(2*uu),5)+.24*Math.pow(Math.abs(w),5)*Math.pow(Math.abs(2*uu),4);
   const y=eave+rise*Math.pow(1-Math.abs(w),1.82)+rise*sway+o,p=v.P(x+W*uu,z+D*w*.5);return a.v(p,y)
  };
  const N=Math.max(18,Math.ceil(W/2.7)),M=12;
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
   const u=i/N,w=j*2/M-1,U=(i+1)/N,W0=(j+1)*2/M-1;
   a.quad(j===0||j===M-1?'gold':colour,P(u,w),P(U,w),P(U,W0),P(u,W0))
  }
  // Separate roof ribs, dark green underside fascia, gold ridge and upturned corners.
  for(let i=0;i<=N*2;i++){
   const u=i/(N*2);for(let j=0;j<M;j+=2){
    const w=j*2/M-1,W0=(j+2)*2/M-1;a.beam('tileRib',P(u,w,.044),P(u,W0,.044),.048)
   }
   if(i%2===0)for(const w of [-1,1]){const U=Math.min(1,(i+2)/(N*2));a.quad('decor',P(u,w,-.32),P(U,w,-.32),P(U,w,-.012),P(u,w,-.012))}
  }
  for(let i=0;i<28;i++)a.beam('gold',P(i/28,0,.19),P((i+1)/28,0,.19),.21);
  for(const u of [0,1])for(const w of [-1,1]){
   const p=P(u,w,.12),q=P(u,w,.92);a.beam('gold',p,q,.21)
  }
 };
 function grand(a,v,base){
  if(v.i===2){
   const gg=(x,z)=>datum(v,base,x,z); // open gateway; no infill of the original road
   for(const x of [-14.8,-7.1,7.1,14.8]){
    const q=v.P(x,0),y=gg(...q);
    a.profile('stone',...q,[[.76,y],[.59,y+.76]],16);a.profile('red',...q,[[.35,y+.74],[.35,y+5.88]],17)
   }
   a.prism('red',S(a,v,-15.7,-.6,15.7,.6),5.28,6.34);
   paintRoof(a,v,0,0,31.4,2.5,6.41,1.86);paintRoof(a,v,0,0,15.8,2.6,9.32,1.75);
   return
  }
  if(v.i===1){
   // Wing corridors and traditional roofs only over validated sections. No hidden spaces or internal routing.
   const r=v.r,p=v.P(0,0),y=(x,z)=>datum(v,base,x,z);
   const H=5.9;
   a.wall('mortar',sweep(r,4),(x,z)=>y(x,z)-.12,(x,z)=>y(x,z)+H);
   a.mesh('gray',r,(x,z)=>y(x,z)+H);
   for(const [x,z,w,d,h] of [[-21.1,75.0,33,17,8.2],[13.0,71.4,28.5,20.5,8.4],[36.3,45.2,20.5,18,8.15],[40.2,-16.0,17.0,24,7.81]]){
    if(!w||!d)continue;
    const p=v.P(x,z);const Y=y(...p);if(!inside(p,r)||!Number.isFinite(Y))continue;
    const C=S(a,v,x-w/2,z-d/2,x+w/2,z+d/2),K=S(a,v,x-w*.46,z-d*.45,x+w*.46,z+d*.45);
    if(K.filter(p=>inside(p,r)).length<2)continue;
    a.prism('red',K,Y+2.2,Y+h,'dark');bands(a,v,K,Y+4.5,Y+h,'darkGlass',2.38,3.05);
    paintRoof(a,v,x,z,w,d,Y+h+.07,2.51)
   }
   return
  }
  const r=v.r;
  repose(v,base,a,r,1.34,'stone');a.prism('mortar',r,1.34,5.9);
  const core=S(a,v,-51.7,-33.74,51.46,19.15),back=S(a,v,-51.1,-33.2,51.1,18.71),balc=S(a,v,-52.4,-34.35,52.4,19.9);
  a.prism('red',core,3.43,45.0,'red');
  const floors=11;
  for(let i=0;i<floors;i++){
   const y=5.95+i*3.38;a.prism(i%2?'redLight':'red',balc,y-.29,y+.08);
   if(i===0||i===4||i===8)a.prism('decor',balc,y-.41,y-.23);
   for(const [z,s]of [[19.17,1],[-33.79,-1]]){let F=a.facade(v.P(s>0?51.7:-51.7,z),v.P(s>0?-51.7:51.7,z));
    for(let j=0;j<F.L;j+=4.7){const u=j+.46,vv=Math.min(j+4.21,F.L-.13);if(vv<=u)continue;
     F.pan('gold',u-.06,vv+.06,y+.34,y+2.71,.037);F.pan('darkGlass',u,vv,y+.41,y+2.53,.07);
     F.pan('red',u+.5,vv-.43,y+.70,y+1.08,.48);F.pan('redLight',u-.14,u+.08,y-.05,y+3.24,1.05);
    }
   }
   const h=1.3+y;for(const x of [-51.75,51.75]){
    const f=a.facade(v.P(x,x<0?-34:19),v.P(x,x<0?19:-34));
    for(let u=.27;u+2.15<f.L;u+=4){f.pan('darkGlass',u,u+2.14,h-.68,h+.85,.08);f.pan('redLight',u-.19,u-.04,h-1.28,h+1.82,.24)}
   }
  }
  const D=S(a,v,-19.7,19.8,19.74,34.8);
  for(let x=-18.82;x<20;x+=4.63){const p=v.P(x,32.8);
   a.profile('mortar',...p,[[.78,1.27],[.59,2.33]],18);a.profile('red',...p,[[.45,2.22],[.41,10.25]],18);a.profile('gold',...p,[[.47,9.89],[.56,10.38]],16);
  }
  a.prism('red',D,10.05,10.98);
  paintRoof(a,v,0,26.92,39.6,17,10.93,2.66);
  a.prism('decor',S(a,v,-51.65,-34.35,51.6,19.55),43.25,45.65);
  paintRoof(a,v,0.04,-7.1,108.0,57.25,45.52,9.15);
  a.prism('red',S(a,v,-41.2,-23.05,41.2,8.80),48.4,54.82);
  paintRoof(a,v,0,-7.1,91.2,36.64,54.75,5.12);
 }
 const builders={tpac,moon,beitou,tfam,grand};
 const panel=document.createElement('details');panel.className='county-audit';panel.id='tpnorthland-panel';
 panel.innerHTML='<summary>臺北北區｜北藝、北美館、水月、北投圖書館、圓山</summary><div style="display:flex;flex-wrap:wrap;gap:.38rem"><select id="tpnorthland-select" aria-label="臺北北區地標" style="flex:1 1 140px;min-width:0"></select><button type="button" id="tpnorthland-go" style="min-height:39px">前往</button><button type="button" id="tpnorthland-google" style="min-height:39px">Google 3D 對照</button></div><label style="display:flex;align-items:center;gap:.48rem;min-height:36px"><input type="checkbox" id="tpnorthland-on" checked>顯示北區地標細模</label><small id="tpnorthland-status" role="status" style="display:block;color:#a5e4e1;line-height:1.5"></small><small id="tpnorthland-info" style="display:block;line-height:1.52;color:#ffe1a3"></small><small><a href="./data/tp-north-landmarks/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">資料來源及精度說明</a></small>';
 (document.getElementById('taipei-zone-panel')||document.getElementById('county-layer-status')).after(panel);
 const el=k=>document.getElementById('tpnorthland-'+k),select=el('select');
 for(const [id,[name]] of Object.entries(atlas))select.add(new Option(name,id));
 const title=k=>atlas[k][0]+'｜'+atlas[k][4];
 el('info').textContent=title('tpac');
 let beitouFocus=null;
 function focus(k='tpac'){
  beitouFocus=null;
  if(!Object.hasOwn(atlas,k))k='tpac';
  let [,height,targetAbove,approach]=atlas[k];const [lon,lat]=focusLL[k];
  if(k==='beitou'){
   const angle=new URLSearchParams(location.search).get('beitouview');
   if(angle==='roof'){height=72;targetAbove=5.1;approach=[-.21,-.31]}
   if(angle==='entry'){height=40;targetAbove=3.9;approach=[.27,1.18]}
   if(angle==='creek'){height=35;targetAbove=2.45;approach=[-.48,-1.66]}
   height*=Math.max(1,Math.min(1.82,.87/Math.max(.28,m.camera.aspect)));
   const [x,z]=api.geoToWorld(lon,lat);
   beitouFocus={x,z,h:height,t:targetAbove,a:approach,expires:performance.now()+10000};
  }
  select.value=k;panel.open=true;el('info').textContent=title(k);
  go({lon,lat,height,targetAbove,approach,terrainHint:({tpac:9,moon:5,beitou:55,tfam:7,grand:76})[k]})
 }
 el('go').onclick=()=>focus(select.value);select.onchange=()=>focus(select.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('on').onchange=()=>update(true);
 const idOf=v=>String(v).replace(/^(?:osm-|[wr])/,'');
 let rev=0,next=0,status='',waiting=0;
 const near=(v,x,z)=>Math.hypot(v.x+v.ox-x,v.z+v.oz-z)<560;
 const projected=(v,x,z)=>[x-v.x,z-v.z];
 const valid=(p,v,fuzz=.74)=>inside(p,v.r)||edgeDistance(p,v.r)<fuzz;
 const possible=(v)=>!!v.group&&!v.wet;
 function maskLegacy(id){return parts.some(v=>possible(v)&&idOf(id)===String(v.id))}
 function maskRow(row){
  if(!row?.pts?.length||row.pts.length<3||!root.visible)return false;
  if(maskLegacy(row.id))return true;
  const p=avg(row.pts),A=area(row.pts);
  for(const v of parts){
   if(!possible(v)||A>v.area*1.24||!near(v,...p))continue;
   const center=projected(v,...p),rr=row.pts.map(q=>projected(v,...q));
   const close=rr.filter(q=>valid(q,v)).length;
   // A concave wing can have an arithmetic vertex-centre outside its own ring.
   // Bidirectional edge-nearness matches the same legacy outline, not a neighbouring parcel.
   if(A>=v.area*.89&&A<=v.area*1.1&&
      rr.filter(q=>edgeDistance(q,v.r)<1.0).length>=Math.ceil(rr.length*.92)&&
      v.r.filter(q=>edgeDistance(q,rr)<1.0).length>=Math.ceil(v.r.length*.92))return true;
   if(!valid(center,v,.04)||close<Math.ceil(rr.length*.87))continue;
   // Only closely matching footprints. Protect unrelated small wings and park structures.
   if(A<v.area*.11||rr.some(q=>v.holes.some(h=>inside(q,h)))&&A<v.area*.79)continue;
   return true
  }return false
 }
 // Reversible handoff for legacy district, regional and mass-building geometry.
 // Architectural coverage of a neighbouring driveway/parking cannot remove it.
 const meshes=new Map(),massMasks=new Map(),misses=new WeakMap(),massTests=new WeakMap(),legacySources=new WeakMap();let maskTick=0,maskRev=-1;
 const nearby=(v,t)=>Math.hypot(v.x+v.ox-t.x,v.z+v.oz-t.z)<1180;
 const heights=(x,z)=>grade(x,z)?.y??m.region?.ground(x,z)??0;
 function releaseMeshes(){
  for(const [o,r]of meshes){if(o.geometry===r.g){o.geometry=r.ori;if(!o.parent)r.ori.dispose()}r.g.dispose()}
  meshes.clear();
  for(const [o,r]of massMasks)if(o.parent){for(const [i,old]of r.masks)o.setMatrixAt(i,old);o.instanceMatrix.needsUpdate=true}massMasks.clear()
 }
 function syncLegacy(t,force){
  if(maskRev!==rev||!root.visible){releaseMeshes();maskRev=rev;maskTick=0}
  const now=performance.now();if(!root.visible||!force&&now<maskTick)return;maskTick=now+430;
  const geom=(o,rows)=>{
   if(!o?.visible||!rows?.length||o.userData?.survey?.pending)return;
   const old=meshes.get(o);if(old&&o.geometry===old.g)return;
   if(old){old.g.dispose();meshes.delete(o)}
   if(misses.get(o)?.rev===rev&&misses.get(o)?.g===o.geometry)return;
   if(!rows.some(maskRow)){misses.set(o,{g:o.geometry,rev});return}
   const rest=rows.filter(r=>!maskRow(r)), ori=o.geometry,g=api.buildGeometry(rest,heights);
   if(g&&ori&&g!==ori){meshes.set(o,{ori,g});o.geometry=g}
  };
  const raw=(o)=>{
   if(!o?.visible||!o.geometry?.index||!/^(Buildings_|Regional_Polygon_)/.test(o.name))return;
   const old=meshes.get(o);if(old&&o.geometry===old.g)return;
   if(old){old.g.dispose();meshes.delete(o)}
   const G=o.geometry;if(misses.get(o)?.rev===rev&&misses.get(o)?.g===G)return;const pos=G.attributes.position,ii=G.index.array,pp=pos.array;
   const sections=parts.filter(v=>possible(v)&&nearby(v,t)).map(v=>({v,b:boxOf(v.r.map(([x,z])=>[v.x+x,v.z+z]))}));
   if(!sections.length)return;
   if(!G.boundingBox)G.computeBoundingBox();
   const {min,max}=G.boundingBox;
   if(!sections.some(({b})=>b[2]>min.x&&b[0]<max.x&&b[3]>min.z&&b[1]<max.z))return;
   const I=[];
   for(let j=0;j<ii.length;j+=3){
    const k=ii[j]*3,l=ii[j+1]*3,s=ii[j+2]*3;
    const x=(pp[k]+pp[l]+pp[s])/3,z=(pp[k+2]+pp[l+2]+pp[s+2])/3;
    if(sections.some(({v,b})=>x>=b[0]-.36&&x<=b[2]+.36&&z>=b[1]-.36&&z<=b[3]+.36&&valid(projected(v,x,z),v)&&[k,l,s].every(i=>valid(projected(v,pp[i],pp[i+2]),v,1.15))))continue;
    I.push(ii[j],ii[j+1],ii[j+2]);
   }
   if(I.length===ii.length){misses.set(o,{g:G,rev});return}
   const g=G.clone();g.setIndex(new G.index.constructor(new ii.constructor(I),1));meshes.set(o,{ori:G,g});o.geometry=g
  };
  for(const o of m.region?.urban?.children||[])if(o.parent.visible)geom(o,o.userData?.survey?.rows);
  for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible){
   const rows=r.domeSourceRows||r.buildingRows;
   rows?.length?geom(r.buildings,rows):raw(r.buildings);
  }
  for(const r of m.studio?.live?.cells?.values?.()||[])if(m.studio.live.root.visible){
   const rows=r.domeSourceRows||r.buildings;
   rows?.length?geom(r.obj,rows):raw(r.obj);
  }
  const mass=m.studio?.mass;
  if(!mass?.root?.visible)return;
  for(const p of mass.parts||[]){
   if(Math.hypot(p.x-t.x,p.z-t.z)>4100)continue;
      if(p.detail?.visible){
    let src=p.detail?.userData?.domeRows||legacySources.get(p.detail);
    if(!src){src=p.complex?.map(c=>({pts:mass.points(c),id:c.id,h:c.h,meta:c.meta}));if(src)legacySources.set(p.detail,src);}
    src?.length?geom(p.detail,src):raw(p.detail);
   }
   const o=p.mesh;if(!o?.visible||!o.isInstancedMesh)continue;
   const existing=massMasks.get(o),masks=existing?.masks||new Map();
   if(existing?.count===o.count||massTests.get(o)?.count===o.count&&massTests.get(o)?.rev===rev)continue;
   massTests.set(o,{count:o.count,rev});
   const sections=parts.filter(v=>possible(v)&&nearby(v,t));if(!sections.length)continue;
   for(const r of o.userData?.domeRows||[]){
    const rec=r.rec;if(!rec||rec.skip)continue;
    const [x,z,w,d,c,s]=rec;
    if(!parts.some(v=>possible(v)&&near(v,x,z)))continue;
    const pts=rec.ring?mass.points(rec):[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+c*u-s*v,z+s*u+c*v]);
    if(!maskRow({pts,id:rec.id}))continue;
    const matrix=o.matrix.clone();o.getMatrixAt(r.slot,matrix);masks.set(r.slot,matrix);o.setMatrixAt(r.slot,matrix.clone().scale(new api.Vector3(.00005,.00005,.00005)));
   }
   if(!o.userData?.domeRows?.length){
    const raw=o.instanceMatrix.array;
    for(let i=0;i<o.count;i++){
     if(masks.has(i))continue;
     const j=16*i,x=raw[j+12],z=raw[j+14];
     if(!sections.some(v=>near(v,x,z)&&valid(projected(v,x,z),v,.12)))continue;
     const pts=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([w,d])=>[x+w*raw[j]+d*raw[j+8],z+w*raw[j+2]+d*raw[j+10]]);
     if(!maskRow({pts}))continue;
     const matrix=o.matrix.clone();o.getMatrixAt(i,matrix);masks.set(i,matrix);o.setMatrixAt(i,matrix.clone().scale(new api.Vector3(.00005,.00005,.00005)))
    }
   }
   if(masks.size){massMasks.set(o,{masks,count:o.count});o.instanceMatrix.needsUpdate=true}
  }
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+205;
  const t=m.controls.target,range=m.camera.position.distanceTo(t),active=range<1040&&el('on').checked&&state?.buildings!==false&&!m.studio?.rail?.isolated;
  waiting=0;
  for(const v of parts){
   const want=active&&near(v,t.x,t.z),origin=[v.x+v.ox,v.z+v.oz],heights=want?[ground(...origin),...v.probe.map(q=>ground(v.x+q[0],v.z+q[1]))]:[];
   let key=heights.length&&heights.every(Number.isFinite)?heights.map(y=>Math.round(y*9)).join('/'):'';
   if(want&&!key)waiting++;
   if(key===v.stamp)continue;
   let g=null;
   if(key)try{g=attach(v,heights[0],builders[v.key])}catch(e){key='';waiting++}
   const old=!!v.group;
   if(v.group){v.group.traverse(o=>o.geometry?.dispose());v.group.removeFromParent()}
   v.base=g?heights[0]:null;v.group=g;v.stamp=key;
   if(g)root.add(g);if(old!==!!g)rev++
  }
  root.visible=root.children.length>0;
  if(beitouFocus){
   const f=beitouFocus,p=m.camera.position,y=ground(f.x,f.z);
   if(now>f.expires)beitouFocus=null;
   else if(parts.some(v=>v.key==='beitou'&&v.group)&&Number.isFinite(y)&&
     Math.hypot(t.x-f.x,t.z-f.z)<.42&&Math.abs((p.y-t.y)-f.h)<.25&&
     Math.hypot(p.x-t.x-f.h*f.a[0],p.z-t.z-f.h*f.a[1])<1.15){
    const k=y+f.t-t.y;
    if(Math.abs(k)>.14){t.y+=k;p.y+=k;m.controls.update()}
    beitouFocus=null;
   }
  }
  syncLegacy(t,force);
  const n=new Set(parts.filter(v=>v.group).map(v=>v.key)).size;
  const msg=(n?'已顯示 '+n+'／5 處近景；原道路、車道與停車照常。':el('on').checked?'請選地標或拉近北區； 原圖照常顯示。':'北區地標細模已關閉。')+(waiting?' '+waiting+' 組等候地形。':'');
  if(msg!==status){status=msg;el('status').textContent=msg}
 }
 const canvas=m.renderer.domElement,ray=new Raycaster();let drag;
 canvas.addEventListener('wheel',()=>{beitouFocus=null},{passive:true});
 canvas.addEventListener('pointerdown',e=>{beitouFocus=null;if(e.isPrimary!==false)drag=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{
  const d=drag;drag=null;if(!root.visible||!d||e.isPrimary===false||Math.hypot(e.clientX-d[0],e.clientY-d[1])>5)return;
  const R=canvas.getBoundingClientRect(),o=[];root.traverseVisible(v=>{if(v.isMesh)o.push(v)});
  ray.setFromCamera(new Vector2((2*(e.clientX-R.left))/R.width-1,1-(2*(e.clientY-R.top))/R.height),m.camera);
  const key=ray.intersectObjects(o,false)[0]?.object.parent.userData.tpnorthland;
  if(atlas[key]){select.value=key;el('info').textContent=title(key);panel.open=true}
 });
 return {root,focus,update,maskLegacy,maskRow,revision:()=>rev,stats:()=>({visible:root.visible,selected:select.value,waiting,legacyMasks:[meshes.size,massMasks.size],models:parts.filter(p=>p.group).map(p=>({key:p.key,part:p.i,id:p.id,base:p.base,triangles:p.count}))})};
}
globalThis.A21TpNorthLandmarks={install,atlas,geo};
})();
