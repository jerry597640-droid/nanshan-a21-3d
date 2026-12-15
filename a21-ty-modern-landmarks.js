/* 原 A21 桃園公共藝文建築。© OpenStreetMap contributors (ODbL).
 * Original procedural exteriors, not downloaded imagery or surveyed engineering geometry. */
(()=>{
'use strict';
const footprints={"library":[[1396499206,[[121.2999244,25.0181291],[121.2999388,25.0180665],[121.3000845,25.017821],[121.3002172,25.0176185],[121.3005411,25.0177878],[121.300569,25.0178249],[121.3005903,25.0178787],[121.3006253,25.0179007],[121.3006173,25.0179178],[121.3004665,25.0182028],[121.3004175,25.0182891],[121.3003488,25.0182571]]],[1396499204,[[121.2996248,25.0183729],[121.2996557,25.0182918],[121.2996907,25.0183043],[121.2997045,25.0182722],[121.299711,25.0182572],[121.299729,25.0182536],[121.29972,25.0182167],[121.2997341,25.0181783],[121.2997521,25.0181292],[121.2998005,25.0180437],[121.2999244,25.0181291],[121.2999388,25.0180665],[121.3000845,25.017821],[121.3002172,25.0176185],[121.3005411,25.0177878],[121.300569,25.0178249],[121.3005903,25.0178787],[121.3006253,25.0179007],[121.3006173,25.0179178],[121.3004665,25.0182028],[121.3004175,25.0182891],[121.3003687,25.0183633],[121.3003119,25.0184469],[121.3002471,25.0185809],[121.3001682,25.0187363],[121.2997709,25.0185648],[121.2996764,25.0185187],[121.2996569,25.0184668],[121.2996553,25.0184272],[121.2996593,25.0183827]]]],"ink":[[781737594,[[121.2181107,25.0207578],[121.218317,25.020603],[121.2183816,25.0206596],[121.2183775,25.0207899],[121.2183441,25.020822],[121.2183983,25.0208692],[121.2184942,25.0207975],[121.2186213,25.0209429],[121.21854,25.0210203],[121.2185713,25.02106],[121.2186436,25.0210085],[121.2187945,25.0212877],[121.2186838,25.0213508],[121.2186146,25.0212429],[121.2185117,25.0212359],[121.2184459,25.0211047],[121.2185379,25.0210694],[121.2185109,25.0210411],[121.2184963,25.0210524],[121.218317,25.0208428],[121.2182337,25.0208862]]]],"kids":[[1036022673,[[121.205739,25.0051456],[121.2060968,25.0048421],[121.2067834,25.005504],[121.2064103,25.0058187]]]],"main":[[1036022671,[[121.2059893,25.0038128],[121.2063639,25.0035077],[121.2072711,25.0027166],[121.2074709,25.0029115],[121.2073832,25.0031596],[121.2069769,25.0036463],[121.208574,25.0048263],[121.2082624,25.0051911],[121.2082969,25.0055454],[121.208005,25.005793],[121.2079146,25.005798],[121.206,25.0039022]]]],"expo":[[1204095228,[[121.1997569,25.0037423],[121.1998851,25.0025436],[121.2006288,25.0026088],[121.200604,25.0028583],[121.2005248,25.0036359],[121.2005008,25.0038076]]],[1256493507,[[121.2005248,25.0036359],[121.200604,25.0028583],[121.2011213,25.0029016],[121.2010423,25.0036792]]]],"conch":[[1051415452,[[121.0147829,24.9896476],[121.0151184,24.9896375],[121.0154134,24.9896287],[121.015677,24.9899788],[121.0153854,24.9899781],[121.0150384,24.9899773],[121.0149887,24.9899201],[121.0149573,24.9899082],[121.0149302,24.9898843],[121.0149267,24.9898389],[121.0149051,24.9898074],[121.0148602,24.9897805],[121.014842,24.9897323]]]]};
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

const conchWalk=[[[121.0163778,24.9900954],[121.0162114,24.9901034],[121.0160265,24.9901122],[121.0159187,24.9901576],[121.0157086,24.9901631],[121.0156176,24.9900359],[121.0155561,24.9900042],[121.015484,24.9899981],[121.0153854,24.9899781],[121.0153664,24.9900723],[121.0153505,24.9901143],[121.0152898,24.9901445],[121.0151328,24.990183],[121.0150213,24.9902202],[121.0149249,24.9902786],[121.0148058,24.990313],[121.0147284,24.990313],[121.0146601,24.9902972],[121.0146025,24.9903095],[121.0145297,24.9903219],[121.014472,24.9902607],[121.0144075,24.9901177],[121.0144007,24.9900455],[121.0143119,24.9900029],[121.0142914,24.989875],[121.0142675,24.9898088],[121.0142603,24.989789],[121.014211,24.9897354],[121.0141473,24.9896955],[121.0141071,24.9897079],[121.0140725,24.9897469],[121.0140358,24.9897883],[121.0139956,24.9898846],[121.0139447,24.9899506],[121.0138833,24.9899857],[121.0138218,24.9899774],[121.0137816,24.9899417],[121.0136094,24.9898592],[121.0134774,24.9898406],[121.0133765,24.989864],[121.0132953,24.9899025],[121.0132013,24.9900091],[121.0131398,24.9901294],[121.0131004,24.9902312],[121.0130731,24.9902621],[121.0130329,24.9902552],[121.0130131,24.9902043],[121.0128432,24.9897952],[121.0128159,24.9897766],[121.0126638,24.9898303]],[[121.0144007,24.9900455],[121.0144424,24.9899795],[121.0144857,24.9899176],[121.0145327,24.9898653],[121.014607,24.989875],[121.0146973,24.9898887],[121.014799,24.9898825],[121.0149267,24.9898389]]];
const sites={
 library:['桃園市立圖書館新總館',[121.3002,25.01808],147,16,[.69,1.06],'8 層圖書館、5 層影城及共同裙樓，外側木色格柵、玻璃和綠螺旋露台。地下停車沿用原圖；不畫成地面停車樓。'],
 ink:['橫山書法藝術館',[121.21842,25.02097],106,6,[-.7,.92],'五座墨色硯台量體，帶斜面屋頂、深色金屬格柵及灰白基座；保留原公園、水岸與行人動線。'],
 kids:['桃園市兒童美術館',[121.20635,25.00532],127,6,[-.90,1.04],'青塘園旁的藝術山丘：白色抬升屋緣、折返戶外階梯、植栽露台與分格玻璃。前景白橋是既有青塘園跨湖景觀橋，沿用原路網、不另疊橋面。它不是跨高鐵南路、已竣工待開放的兩館連通空橋；本館模型也與兒美館分開。'],
 main:['桃園市立美術館本館｜施工定位',[121.20722,25.00427],230,3,[.77,1.17],'施工場址參考位置，未開放；勾選可看施工地界示意。市府公開設計不代表實際完工外觀。'],
 expo:['桃園會展中心',[121.20019,25.00315],206,8,[.62,1.02],'展覽館棟紅色金屬板、會議中心棟黑白幾何帷幕與玻璃入口；旁側 A19 站及原停車圖資不變。'],
 conch:['永安海螺文化體驗園區',[121.0152,24.98982],123,4,[.69,1.05],'雙層白色海螺曲面、鏤空採光、低層連續玻璃，港口道路、防波設施、漁港及停車保留原圖。']
};
// At the coast the older regional DEM flattens the public park to sea level.
 // Feather this site only into the same national DEM used by the map, parking and paths.
function terrainWeight(api,x,z){
 if(!globalThis.A21CountyLayers?.ids?.includes('ty'))return 0;
 const [a,b]=api.geoToWorld(...sites.conch[1]);
 const t=clamp((685-Math.hypot(a-x,b-z))/410,0,1);return t*t*(3-2*t);
}
const materialDefs={
 ivory:[0xe9e5d9,.09,.70],white:[0xebedf0,.11,.76],soffit:[0xd9d0bc,.07,.76],concrete:[0xb6b2a6,.06,.9],deepConcrete:[0x8d8c86,.08,.89],pale:[0xc6cacc,.30,.69],
 glass:[0x455c6a,.33,.34],glassLight:[0x62888b,.31,.38],glassSmoke:[0x3e4e52,.25,.43],glassWarm:[0x927757,.22,.6],clear:[0x96b8bd,.12,.40,.56],
 mullion:[0xb5bbbb,.40,.72],metal:[0x737d80,.48,.67],darkSteel:[0x43464a,.43,.70],black:[0x24282c,.27,.71],wood:[0xa47b45,.12,.78],woodShade:[0x81613d,.08,.85],
 grass:[0x82945f,.00,.94],leaf:[0x637f56,.01,.95],darkLeaf:[0x496a4f,.02,.93],earth:[0x918875,.08,.9],
 ink0:[0x474849,.25,.83],ink1:[0x393b40,.30,.79],ink2:[0x535552,.27,.82],inkRoof:[0x565a5d,.29,.76],
 red:[0xc53051,.30,.72],redLite:[0xce4159,.28,.76],redDark:[0xb62647,.33,.71],whiteTile:[0xd9dbdb,.31,.72],silverTile:[0xb6bbbf,.35,.71],greyTile:[0x8a9296,.33,.74],blackTile:[0x5c646a,.39,.72],
 shell0:[0xe7e1d1,.09,.74],shell1:[0xd7cebd,.10,.80],shell2:[0xede6d6,.05,.77],bronze:[0x9a775f,.22,.79]
};
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids?.includes('ty'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,LineSegments,LineBasicMaterial}=api;
 const banner=document.getElementById('county-layer-status');if(!banner)return null;
 const root=new Group();root.name='桃園公共藝文地標｜原 A21 精細模型';root.visible=false;m.scene.add(root);
 const world=q=>api.geoToWorld(...q),origins=Object.fromEntries(Object.entries(sites).map(([k,v])=>[k,world(v[1])]));
 const MESHKEYS=['library','ink','kids','expo','conch'];
 const src=Object.fromEntries(Object.entries(footprints).map(([s,arr])=>[s,arr.map(([id,r])=>({s,id,r:r.map(world)}))]));
 const local=(s,p)=>p.map((v,i)=>v-origins[s][i]),foot=(s,i=0)=>src[s][i].r.map(p=>local(s,p));
 const defs=MESHKEYS.flatMap(s=>src[s]).map(o=>({...o,box:bbox(o.r),area:ringArea(o.r)}));
 const real=(x,z)=>{const v=grade(x,z);return v&&Number.isFinite(v.y)&&(v.key?.endsWith(':dem')||(v.key==='regional'&&terrainWeight(api,x,z)<.005&&m.region?.surface?.visible))?v.y:NaN};
 const sample=(s,p)=>real(p[0]+origins[s][0],p[1]+origins[s][1]);
 const localGrade=(s,y)=>(x,z)=>{const h=sample(s,[x,z]);return Number.isFinite(h)?h:y};
 const mats=Object.fromEntries(Object.entries(materialDefs).map(([k,[color,metalness,roughness,opacity=1]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2,opacity,transparent:opacity<1,depthWrite:opacity===1})]));
 const lineMats=Object.fromEntries(Object.entries({seam:0x797a75,wood:0x9f7849,ink:0x24282d,glass:0xc3cecb,shell:0xb7aa96,red:0x932444,warning:0xffb157}).map(([k,color])=>[k,new LineBasicMaterial({color,transparent:true,opacity:k==='warning'?.95:.62})]));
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

 const colorSet=['whiteTile','silverTile','greyTile','blackTile'];
 const offset=(r,t)=>{const c=avg(r);return r.map(p=>blend(p,c,t))};
 const rbox=(P,u,v,a,b)=>[P(u,v),P(a,v),P(a,b),P(u,b)];
 function axes(r,a,c){
  const d=r[c].map((x,i)=>x-r[a][i]),L=Math.hypot(...d),u=d.map(x=>x/L),v=[-u[1],u[0]],dot=(p,q)=>p[0]*q[0]+p[1]*q[1],F=bbox(r.map(p=>[dot(p,u),dot(p,v)]));
  return Object.assign((x,z)=>[mix(F[0],F[2],x)*u[0]+mix(F[1],F[3],z)*v[0],mix(F[0],F[2],x)*u[1]+mix(F[1],F[3],z)*v[1]],{uv:p=>[(dot(p,u)-F[0])/(F[2]-F[0]),(dot(p,v)-F[1])/(F[3]-F[1])]});
 }
 function group(s,n,y){const g=new Group();g.name=n;g.userData={site:s,sourceGround:y};g.position.set(origins[s][0],y,origins[s][1]);return g}
 function ground(s,y){const h=localGrade(s,y);return (x,z)=>Math.min(-.16,h(x,z)-y-.16)}
 function slats(b,k,a,c,low,high,pitch=.85,wide=.06,margin=.05){
  const N=Math.max(1,Math.floor(dist(a,c)/pitch));for(let i=0;i<N;i++){
   const p=blend(a,c,mix(margin,1-margin,(i+.50)/N)),A=at(p,low),B=at(p,high);
   if(B[1]>A[1]+.12)b.tube(k,A,B,wide,4);
  }
 }
 function edge(r,i){return [r[i],r[(i+1)%r.length]]}
 function support(b,r,t,k='mullion'){for(const p of r)b.tube(k,at(p,t[0]),at(p,t[1]),t[2],6)}
 function underside(b,k,r,fn,t=.25){const low=(x,z)=>fn(x,z)-t;b.tess(k,r,low,4.5);b.wall(k,r,low,fn)}
 function plant(b,p,y,n,t){
  b.tube('woodShade',at(p,y),at(p,y+n*.82),n*.045,5);
  const r=oval(p[0],p[1],n*.50,n*.44,7,t);
  for(let i=0;i<r.length;i++){const j=(i+1)%r.length;b.tri(i%3?'leaf':'darkLeaf',at(p,y+n*1.26),at(r[i],y+n*.78),at(r[j],y+n*.78));b.tri('darkLeaf',at(r[i],y+n*.78),at(p,y+n*.44),at(r[j],y+n*.78))}
 }
 function thinEdge(b,k,r,lo,ht){b.wall(k,r,lo,ht);b.path('mullion',r,ht,.055,true)}
 function linearSeed(i,j){return ((i*347+j*577+13)%997)/997}
 const builds={};
 builds.library=y=>{
  const s='library',g=group(s,'桃園新總館｜綠螺旋與低反射木紋帷幕',y),b=make(g),L=foot(s),A=foot(s,1),gnd=ground(s,y);
  // OSM maps the common podium and the tall library separately. Western cinema follows only
  // the portion of the continuous podium that lies behind the library tower.
  const cinema=[...A.slice(0,10),A[10],A[20],...A.slice(21)];
  b.prism('deepConcrete',A,gnd,.55);
  b.wall('glassSmoke',A,.52,3.62);b.prism('ivory',A,3.62,4.67);
  for(let j=0;j<A.length;j++){const [p,q]=edge(A,j);slats(b,'metal',p,q,.53,3.68,2.35,.060)}
  const C=offset(cinema,.038);
  b.wall('glassSmoke',C,4.67,8.45);
  b.prism('soffit',C,8.45,24.0,'pale');
  b.wall('glassWarm',offset(C,-.009),10.15,12.40);
  for(let j=0;j<C.length;j++){
   const [p,q]=edge(C,j);if(dist(p,q)<5)continue;
   slats(b,'woodShade',p,q,12.68,22.9,.84,.061);
   b.line('seam',at(p,18.2),at(q,18.2));b.line('seam',at(p,21.6),at(q,21.6));
  }
  b.prism('pale',offset(C,.12),24,24.5);
  const co=avg(L),P=axes(L,1,3);
  for(let level=0;level<8;level++){
   const floor=.55+level*4.46,top=floor+4.46;
   const head=offset(L,level*.007),fac=offset(L,.05+level*.009);
   b.wall('glassLight',fac,floor+.20,top-.62);
   for(let i=0;i<fac.length;i++){
    const [a,c]=edge(fac,i);if(dist(a,c)<1.3)continue;
    const N=Math.max(1,Math.round(dist(a,c)/1.65));
    for(let j=0;j<N;j++){
     const p=blend(a,c,(j+.12)/N),q=blend(a,c,(j+.91)/N),k=j%7===0?'glassWarm':(j+level*3+i)%9===0?'glass':'glassLight';
     b.panel(k,blend(p,co,-.003),blend(q,co,-.003),floor+.23,top-.65);
     const r=blend(p,co,-.014);b.tube('wood',at(r,floor+.23),at(r,top-.53),.105,4);
    }
   }
   const terrace=head.map((p,i)=>{
    const [a,c]=P.uv(p),selector=.5+.5*Math.cos(i*.79-level*.86+a*.8-c*.6);
    return blend(p,co,.006-.044*selector);
   });
   b.wall('ivory',terrace,top-.79,top);
   b.cap('ivory',terrace,top,[fac]);
   for(let i=0;i<terrace.length;i++){
    const [a,c]=edge(terrace,i),w=dist(a,c);
    if(w<8||(i+level*2)%7>2)continue;
    const strip=[blend(a,c,.14),blend(a,c,.89)].map(q=>blend(q,co,.010));
    const inside=strip.map(q=>blend(q,co,.035));
    b.cap('grass',[...strip,inside[1],inside[0]],top+.08);
    thinEdge(b,'clear',strip,top+.14,top+1.07);
    if(level>0&&level<7)plant(b,blend(strip[0],inside[1],.66),top+.08,1.4+(i%3)*.24,i);
   }
  }
  const roofY=.55+8*4.46, roof=offset(L,.09), skylight=oval(...P(.43,.52),8.2,6.3,24);
  b.cap('ivory',roof,roofY+.13,[skylight]);b.wall('woodShade',skylight,roofY-2.9,roofY+.15);b.path('metal',skylight,roofY+.22,.24,true);
  b.cap('glass',offset(skylight,.018),roofY-.42);
  const lawnA=rbox(P,.15,.16,.62,.31),lawnB=rbox(P,.28,.67,.78,.82);
  if(lawnA.every(p=>inRing(p,roof)))b.cap('grass',lawnA,roofY+.21);
  if(lawnB.every(p=>inRing(p,roof)))b.cap('grass',lawnB,roofY+.21);
  b.finish();Object.assign(g.userData,{levels:8,cinemaLevels:5,features:['木色格柵','玻璃帷幕','交錯綠露台','共構裙樓','影城']});return g;
 };
 builds.ink=y=>{
  const s='ink',g=group(s,'橫山書法藝術館｜五硯台、暗色方屋與湖岸基座',y),b=make(g),r=foot(s),gnd=ground(s,y),P=axes(r,12,0);
  b.prism('concrete',r,gnd,2.12,'soffit');
  for(let i=0;i<r.length;i++){
   const [a,c]=edge(r,i);if(i%3===0)b.panel('glassSmoke',blend(a,avg(r),-.012),blend(c,avg(r),-.012),.32,1.75);
   if(i%3===0)slats(b,'metal',a,c,.3,1.79,1.2,.048);
  }
  // Pavilion breaks use observed, open footprint recesses; the shell subdivision and pitch remain visual.
  // Build all five faceted pavilions independently.
  const polygons=[
   [r[0],r[1],r[2],r[3],r[4],r[20]],
   [blend(r[20],r[19],.02),r[4],r[5],blend(r[18],r[19],.36),r[19]],
   [r[5],r[6],r[7],r[8],r[9],r[17],r[18]],
   [r[9],r[10],blend(r[10],r[11],.51),blend(r[14],r[13],.28),r[14],r[15]],
   [blend(r[10],r[11],.51),r[11],r[12],r[13],blend(r[14],r[13],.28)]
  ];
  for(let j=0;j<polygons.length;j++){
   const f=offset(polygons[j],.038),F=axes(f,0,1),H=[11.8,8.25,9.9,8.8,12.7][j],K='ink'+(j%3);
   const roof=(x,z)=>H-2.25*F.uv([x,z])[1]+.84*F.uv([x,z])[0];
   b.wall(K,f,2.1,roof);b.cap('inkRoof',f,roof);b.path('darkSteel',f,(x,z)=>roof(x,z)+.016,.048,true);
   for(let i=0;i<f.length;i++){
    const [p,q]=edge(f,i),N=Math.floor(dist(p,q)/.65);if(N<3)continue;
    for(let n=1;n<N;n++){
     const a=blend(blend(p,q,n/N),avg(f),-.0025);
     b.line('ink',at(a,2.33),at(a,(x,z)=>roof(x,z)-.07));
    }
    if((i<3&&j%2===0)||(i===0&&j%2===1)){
     const A=blend(blend(p,q,j%2===0?.17:.10),avg(f),-.009),B=blend(blend(p,q,j%2===0?.49:.88),avg(f),-.009);
     const low=j%2===0?4.05:3.21,high=j%2===0?(x,z)=>roof(x,z)-.75:4.16;
     b.panel(j%2===0?'glassSmoke':'glassWarm',A,B,low,high);slats(b,'darkSteel',A,B,low,high,.42,.048);
    }
   }
  }
  b.finish();Object.assign(g.userData,{pavilions:5,features:['斜硯屋頂','墨黑格柵','低層清水混凝土','黃銅色長窗']});return g;
 };
 builds.kids=y=>{
  const s='kids',g=group(s,'青埔兒童美術館｜白色斜坡、階梯式綠台與玻璃展館',y),b=make(g),r=foot(s),gnd=ground(s,y);
  // South-west low terrace, north-east high section, inferred from published site photographs.
  const P=axes(r,1,2),f=(x,z)=>3.4+18.15*clamp(P.uv([x,z])[0],0,1);
  b.prism('concrete',r,gnd,.48);
  // Photo-confirmed white vertical screen on the western long slope edge;
  // leave the dark central glazed wedge and low glass plinth exposed.
  const west=[0,1,2,3].map(j=>{const [p,q]=edge(r,j);return {j,x:(p[0]+q[0])/2,span:Math.abs(P.uv(p)[0]-P.uv(q)[0])}}).filter(e=>e.span>.5).sort((a,b)=>a.x-b.x)[0]?.j;
  for(let j=0;j<4;j++){
   const [a,c]=edge(offset(r,.039),j),N=Math.max(2,Math.ceil(dist(a,c)/2.65));
   if(j===west){
    const M=Math.ceil(dist(a,c)/.32);
    for(let i=0;i<M;i++){
     const t=(i+.5)/M,d=blend(a,c,t),u=P.uv(d)[0];
     if(u>.30&&u<.49)continue;
     const hi=f(...d)-.70;
     if(hi<1.75)continue;
     const p=blend(d,avg(r),-.007),q=blend(blend(a,c,Math.min(1,t+.7/M)),avg(r),-.007);
     b.panel('white',p,q,1.42,hi);
    }
   }
   for(let i=0;i<N;i++){
    const p=blend(a,c,i/N),q=blend(a,c,(i+1)/N),h=(x,z)=>Math.max(2.3,f(x,z)-.55);
    b.panel(j%2?'glassLight':'glass',p,q,.48,h);b.tube('white',at(p,.45),at(p,h),.118,5);
    if(i%4<3&&j!==1)b.panel('clear',blend(p,avg(r),-.007),blend(q,avg(r),-.007),2.2,h);
    const seam=blend(p,q,.23);b.line('glass',at(seam,1.07),at(seam,h));
    for(const yb of [3.45,6.8,10.15,13.5,16.85]){
     if(Math.min(h(...p),h(...q))<yb+.13)break;
     b.tube('mullion',at(p,yb),at(q,yb),.048,5);
    }
   }
  }
  const roof=(x,z)=>f(x,z)+.36;
  // Alternating cutback landings, grass strips and white canopy side beam. This is not a solid wedge.
  for(let j=0;j<15;j++){
   const u=.022+j*.062,a=u+.061,N=.07+.075*((j+1)%4);
   const R=rbox(P,u,N,a,.96),H=roof(...P(u+.023,.62))-.23;
   b.prism(j%3===1?'deepConcrete':'ivory',R,H-.16,H,j%3===1?'grass':'soffit');
   // Keep the modeled climb as linked roof-local tread flights rather
   // than cliff-like parapets spanning across the whole terrace.
   if(j<14){
    const pathV=j%2===0?.73:.18,loV=Math.max(N+.018,pathV);
    const hiV=Math.min(.91,loV+.14);
    const rise=18.15*.062;
    for(let t=0;t<6;t++){
     const u1=a-.004+t*.062/6,u2=a-.004+(t+1)*.062/6;
     const h=H+rise*(t+1)/6;
     b.prism('ivory',rbox(P,u1,loV,u2,hiV),h-.18,h,'soffit');
    }
    const landing=Math.max(N+.015,.15);
    b.prism('ivory',rbox(P,u+.007,landing,u+.017,.91),H+.015,H+.045,'soffit');
    for(const v of [loV,hiV]){
     b.tube('mullion',at(P(a-.004,v),H+.98),at(P(a+.058,v),H+rise+.98),.041,5);
     for(const t of [0,3,6]){
      const pp=P(a-.004+t*.062/6,v),y0=H+rise*t/6;
      b.tube('mullion',at(pp,y0+.03),at(pp,y0+.98),.032,5);
     }
    }
   }
   for(let k=0;k<4;k++){
    const v=.22+k*.175;if(v<N+.06||Math.abs(v-(j%2===0?.73:.18))<.115)continue;
    const U=rbox(P,u+.005,v,a-.004,v+.14);b.cap('grass',U,H+.022);
    if(j%3===1)plant(b,P(u+.029,v+.041),H+.023,1.15,(j+k)*.7);
   }
  }
  const sideA=rbox(P,.015,.014,.98,.097),sideB=rbox(P,.015,.927,.98,.984);
  b.tess('white',sideA,roof,3.4);b.tess('white',sideB,roof,3.4);underside(b,'white',sideA,roof,.50);underside(b,'white',sideB,roof,.50);
  for(const v of [.05,.953]){
   b.path('mullion',Array.from({length:13},(_,i)=>P(.04+i*.075,v)),(x,z)=>roof(x,z)+1.025,.061);
   for(let j=0;j<13;j++){const p=P(.04+j*.075,v);b.tube('mullion',at(p,roof),at(p,(x,z)=>roof(x,z)+1.025),.052,5)}
  }
  // Small above-terrace educational pavilions, differentiated in white masonry and glazing.
  for(const [u,v,a,c,h] of [[.46,.35,.66,.56,4.18],[.63,.67,.794,.88,4.0]]){
   const Q=rbox(P,u,v,a,c),B=roof(...P(u,v))-.3,H=roof(...P(a,c))+h;
   b.prism('white',Q,B,H);
   const [p,q]=edge(Q,0),A=blend(p,avg(Q),-.012),D=blend(q,avg(Q),-.012);
   b.panel('glass',A,D,B+.68,H-.94);slats(b,'mullion',A,D,B+.67,H-.95,1.17,.052);
  }
  b.finish();Object.assign(g.userData,{steps:15,flights:14,treads:84,features:['白斜屋面','折返戶外階梯','露台植栽','分格玻璃帷幕','青塘園原水岸保留'],bridgeBuilt:false});return g;
 };
 builds.expo=y=>{
  const s='expo',g=group(s,'桃園會展中心｜紅色展館、幾何帷幕與玻璃門廳',y),b=make(g),gnd=ground(s,y),A=foot(s),C=foot(s,1),hA=21.9,hC=32.2;
  for(const [r,H] of [[A,hA],[C,hC]])b.prism('deepConcrete',r,gnd,.54);
  // The common wall geometry between exhibition and conference is baked out below.
  for(let j=0;j<A.length;j++){
   const [p,q]=edge(A,j);if(j===3)continue;
   const a=blend(p,avg(A),.002),c=blend(q,avg(A),.002);
   b.panel('glassSmoke',a,c,.55,4.9);slats(b,'darkSteel',a,c,.57,4.91,3.2,.085);
   const cols=Math.max(1,Math.round(dist(p,q)/2.36)),rows=8;
   for(let i=0;i<cols;i++)for(let n=0;n<rows;n++){
    const aa=blend(p,q,(i+.012)/cols),cc=blend(p,q,(i+.988)/cols);
    b.panel(linearSeed(i,n+j*4)>.82?'redLite':linearSeed(i*2,n+j*6)<.1?'redDark':'red',aa,cc,mix(4.6,hA,(n+.012)/rows),mix(4.6,hA,(n+.987)/rows));
   }
  }
  b.cap('pale',A,hA);b.wall('red',A,hA,hA+.31);b.path('pale',A,hA+.32,.084,true);
  const aRoof=offset(A,.11),PA=axes(aRoof,0,1);
  for(let j=0;j<4;j++){
   const R=rbox(PA,.22+j*.16,.23,.262+j*.16,.76);if(R.every(p=>inRing(p,aRoof)))b.prism('whiteTile',R,hA,hA+.24+j*.04);
  }
  for(let j=0;j<4;j++){
   if(j===3)continue;
   const [p,q]=edge(C,j),a=blend(p,avg(C),.006),c=blend(q,avg(C),.006);
   b.panel('glass',a,c,.54,Hmid());slats(b,'mullion',a,c,.54,Hmid(),2.75,.082);
   const K=Math.max(4,Math.round(dist(p,q)/2.64));
   for(let i=0;i<K;i++)for(let n=0;n<10;n++){
    const t=(i+.5)/K,v=(n+.5)/10,cut=(t-.52)**2*5+(v-.36)**2*4;
    if((j===0&&cut<.57)||(j===1&&v<.29&&t>.27&&t<.72))continue;
    const mat=col=>j===0&&cut<.86?colorSet[2+Math.floor(col*2)]:colorSet[Math.floor(col*2.81)];
    const AA=at(blend(p,q,(i+.018)/K),mix(3.96,hC,(n+.023)/10)),BB=at(blend(p,q,(i+.984)/K),mix(3.96,hC,(n+.023)/10));
    const CC=at(blend(p,q,(i+.984)/K),mix(3.96,hC,(n+.982)/10)),DD=at(blend(p,q,(i+.018)/K),mix(3.96,hC,(n+.982)/10));
    if((i+n)%2){b.tri(mat(linearSeed(i,n)),AA,BB,CC);b.tri(mat(linearSeed(i+2,n+3)),AA,CC,DD)}
    else {b.tri(mat(linearSeed(i,n)),AA,BB,DD);b.tri(mat(linearSeed(i+2,n+3)),BB,CC,DD)}
   }
  }
  function Hmid(){return hC-.15}
  b.panel('whiteTile',C[3],C[0],hA,hC);b.cap('pale',C,hC);
  const PC=axes(C,1,0),plantRoof=rbox(PC,.16,.17,.80,.76);b.prism('whiteTile',plantRoof,hC,hC+.71);
  for(const f of [.23,.49,.68]){
   const Q=rbox(PC,f,.23,f+.109,.52);b.prism('greyTile',Q,hC+.72,hC+2.0);
  }
  const canopy=rbox(PC,.29,.87,.67,.999);b.prism('white',canopy,3.81,4.09);
  support(b,[PC(.31,.96),PC(.64,.96)],[.51,3.88,.18],'white');
  b.finish();Object.assign(g.userData,{halls:2,features:['紅色展覽館','几何會議棟','玻璃門廳','低層外廊']});return g;
 };
 builds.conch=y=>{
  const s='conch',g=group(s,'永安海螺｜雙層曲殼、向海開口與玻璃底座',y),b=make(g),r=foot(s),gnd=ground(s,y),c=[-1.6,.15];
  const P=axes(r,0,2),R=offset(r,.045),G=offset(r,.15);
  const walklines=conchWalk.map(w=>w.map(p=>local(s,world(p))));
  const walk=(p,span=2.15)=>walklines.some(w=>w.slice(1).some((q,i)=>segment(p,w[i],q)<span));
  const slab=(x,z)=>{const H=sample(s,[x,z]);return (Number.isFinite(H)?H-y:0)+.06};
  b.wall('concrete',r,gnd,slab);b.tess('soffit',r,slab,4.5);
  // Two public footways pass beneath the mapped shell perimeter. Keep their mouths
  // open at the same grade instead of covering them with the building facade.

  const shellY=(x,z)=>{
   const [u,v]=P.uv([x,z]);
   return 4.7+5.75*Math.exp(-(((u-.40)/.34)**2+((v-.72)/.54)**2))+1.6*Math.sin((u*.68+v*.61)*pi);
  };
  for(let j=0;j<G.length;j++){
   const [a,c]=edge(G,j),N=Math.ceil(dist(a,c)/1.68);
   const hi=(x,z)=>Math.min(5.12,shellY(x,z)-2.15);
   if(j===7||j===8||j===9)continue;
   for(let i=0;i<N;i++){
    const p=blend(a,c,i/N),q=blend(a,c,(i+1)/N);
    if(walk(blend(p,q,.5),2.85))continue;
    const u=blend(p,avg(G),-.006),v=blend(q,avg(G),-.006);
    b.panel('glassSmoke',p,q,slab,hi);b.panel('clear',u,v,(x,z)=>slab(x,z)+.15,(x,z)=>hi(x,z)-.10);
    b.tube('bronze',at(p,slab),at(p,hi),.072,5);
   }
  }
  // Arc-length sample, smoothing the openly documented shell outline while keeping it on the site.
  const n=102,curve=[],lens=R.map((p,i)=>dist(p,R[(i+1)%R.length])),sum=lens.reduce((a,b)=>a+b,0);
  for(let k=0;k<n;k++){
   let L=k/n*sum,i=0;while(i<lens.length-1&&L>lens[i]){L-=lens[i];i++}
   curve.push(blend(R[i],R[(i+1)%R.length],L/lens[i]));
  }
  const cr=curve.map((p,i)=>blend(p,blend(curve[(i+n-2)%n],curve[(i+2)%n],.5),.56));
  const nRad=14;
  // A genuine opening and overlapping white shells, not a textured opaque box.
  const radial=cr.map((q,i)=>{
   const angle=Math.atan2(q[1]-c[1],q[0]-c[0]),cut=(10.3*4.45)/Math.hypot(4.45*Math.cos(angle),10.3*Math.sin(angle));
   const u=along(c,q,Math.min(cut,dist(c,q)*.45));
   return Array.from({length:nRad+1},(_,j)=>blend(q,u,j/nRad));
  });
  function surface(i,j,low=false,under=false){
   const p=radial[i%n][j],t=j/nRad,a=Math.atan2(p[1]-c[1],p[0]-c[0]);
   const y0=(low?2.31:0)+(1.55+(low?.15:.35)*Math.sin(a+.93))*Math.sin(t*pi*.9)
        +.71*Math.sin(a*1.45-.8)*t+(low?0:shellY(...p));
   return at(p,low?3.5+y0*.60-(under?.23:0):y0-(under?.37:0));
  }
  for(let i=0;i<n;i++){
   const I=(i+1)%n;
   for(let j=0;j<nRad;j++){
    const v=j/nRad,angle=Math.atan2(radial[i][j][1],radial[i][j][0]);
    const slot=angle>-2.72&&angle<-.86&&v>.62+.21*Math.sin(angle*1.65);
    if(!slot){
     b.quad((i%8<3&&j<3)?'shell2':'shell0',surface(i,j),surface(I,j),surface(I,j+1),surface(i,j+1));
     b.quad('shell1',surface(i,j,false,true),surface(i,j+1,false,true),surface(I,j+1,false,true),surface(I,j,false,true));
     if(j===nRad-1||j===0)b.quad('soffit',surface(i,j),surface(I,j),surface(I,j,false,true),surface(i,j,false,true));
     if(j%4===1&&i%2===0)b.line('shell',surface(i,j),surface(I,j));
    }
    if(j>1&&j<10&&angle>-.82&&angle<2.40){
     b.quad('shell2',surface(i,j,true),surface(I,j,true),surface(I,j+1,true),surface(i,j+1,true));
     if(j===2||j===9)b.quad('shell1',surface(i,j,true),surface(I,j,true),surface(I,j,true,true),surface(i,j,true,true));
    }
   }
  }
  for(const p of [P(.19,.58),P(.48,.78),P(.74,.67),P(.83,.36)]){
   if(!inRing(p,r)||walk(p,2.78))continue;
   b.tube('bronze',at(p,.42),at(p,(x,z)=>Math.min(shellY(x,z)-.32,4.85)),.17,8);
  }
  // low seating/circulation along the model only; original coastline and adjoining bridge untouched
  const bench=P(.39,.79),B=RBoxInside(bench);
  function RBoxInside(p){return oval(...p,2.6,1.15,12)}
  if(B.every(p=>inRing(p,r)&&!walk(p,2.4)))b.prism('soffit',B,slab,.52);
  b.finish();Object.assign(g.userData,{shells:2,openFootways:2,features:['白色上下曲殼','採光開孔','玻璃底樓','褐銅色輔件']});return g;
 };
 builds.main=y=>{
  const s='main',g=group(s,'桃園市立美術館本館｜施工地界示意，不是完工 3D',y),b=make(g),r=foot(s);
  for(let j=0;j<r.length;j++){
   const [a,c]=edge(r,j),N=Math.max(1,Math.ceil(dist(a,c)/5.8));
   for(let i=0;i<N;i++){
    const p=blend(a,c,i/N),q=blend(a,c,(i+.53)/N);
    const h=(x,z)=>{const z1=sample(s,[x,z]);return (Number.isFinite(z1)?z1-y:0)+.42};
    b.line('warning',at(p,h),at(q,h));
   }
  }
  b.finish();Object.assign(g.userData,{planned:true,source:'OSM construction landuse; official city design cited',finishedModel:false});return g;
 };
 const panel=document.createElement('details');panel.className='detail3d-local-panel';panel.id='tymodern-panel';
 panel.innerHTML='<summary>桃園近代藝文與公共建築</summary><div style="display:flex;flex-wrap:wrap;gap:.4rem"><select id="tymodern-select" aria-label="桃園近代藝文地標定位" style="min-width:0;flex:1 1 170px"></select><button id="tymodern-go" type="button" style="min-height:36px">前往</button><button id="tymodern-google" type="button" style="min-height:36px">Google 3D 對照</button></div><label style="display:flex;gap:.35rem;align-items:center;min-height:34px"><input id="tymodern-model" type="checkbox" checked>精細外觀模型</label><label style="display:flex;gap:.35rem;align-items:center;min-height:34px"><input id="tymodern-planned" type="checkbox">本館施工地界示意</label><small id="tymodern-status" role="status" style="display:block;color:#a5e4e1;line-height:1.55"></small><small id="tymodern-info" style="display:block;color:#ffddb3;line-height:1.55"></small><small><a id="tymodern-design" href="https://opc.tycg.gov.tw/News_Content.aspx?n=9330&amp;s=989701" target="_blank" rel="noopener" style="color:#a5d8ff" hidden>主館官方設計</a> <a href="./data/ty-modern-landmarks/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">資料來源與限制</a></small>';
 banner.after(panel);
 const $=id=>document.getElementById('tymodern-'+id),S=$('select');
 for(const [id,[label]] of Object.entries(sites))S.add(new Option(label,id));
 S.value='library';$('info').textContent=sites.library[5];
 function focus(key='library'){
  const k=Object.hasOwn(sites,key)?key:'library';
  const [name,[lon,lat],height,targetAbove,approach,info]=sites[k];
  panel.open=true;S.value=k;$('info').textContent=info;$('design').hidden=k!=='main';
  go({lon,lat,height:height*(innerWidth<600?1.13:1),targetAbove,approach});return true;
 }
 $('go').onclick=()=>focus(S.value);S.onchange=()=>focus(S.value);
 $('google').onclick=()=>document.getElementById('native-google3d')?.click();
 $('model').onchange=()=>update(true);$('planned').onchange=()=>update(true);
 const loaded=new Map(),stamps=new Map();
 // Two exact old Taoyuan StudioMass records decoded from data/studio/county-ty-v1.bin.
 // Confirm both part identity and matrix centre before changing a local instance.
 const legacy=[
  {site:'library',key:'t:-25920,0',x:-27360,z:1440,mode:4,count:20,slot:1,at:[-26704.8,1900.3]},
  {site:'ink',key:'t:-34560,0',x:-34560,z:1440,mode:4,count:21,slot:19,at:[-34925.8,1611.9],detail:{first:[-34902,1573.2],last:[-34909.1,1585.1],count:21,h:16}}
 ];
 const suppressed=new Map(),suppressFine=new Map();
 const tiny=api.Vector3?new api.Vector3(.0001,.0001,.0001):null;
 const nearPoint=(p,q)=>p&&q&&Math.hypot(p[0]-q[0],p[1]-q[1])<.18;
 function syncLegacy(){
  const parts=m.studio?.mass?.parts||[];
  for(const [mesh,{layer,index,mat}] of suppressed)if(!mesh.parent||!loaded.has(layer)){
   if(mesh.parent){mesh.setMatrixAt(index,mat);mesh.instanceMatrix.needsUpdate=true}
   suppressed.delete(mesh);
  }
  for(const [obj,{layer,base,replacement}] of suppressFine)if(!obj.parent||!loaded.has(layer)||obj.geometry!==replacement){
   if(obj.parent&&obj.geometry===replacement)obj.geometry=base;else base.dispose();
   if(obj.parent)replacement.dispose();suppressFine.delete(obj);
  }
  for(const K of legacy){
   if(!loaded.has(K.site))continue;
   const p=parts.find(o=>o.key===K.key&&o.x===K.x&&o.z===K.z&&o.mode===K.mode&&o.count===K.count);
   if(!p)continue;
   const mesh=p.mesh;
   if(tiny&&mesh?.parent&&!suppressed.has(mesh)){
    const mat=mesh.matrix.clone();mesh.getMatrixAt(K.slot,mat);
    if(nearPoint([mat.elements[12],mat.elements[14]],K.at)){
     mesh.setMatrixAt(K.slot,mat.clone().scale(tiny));mesh.instanceMatrix.needsUpdate=true;
     suppressed.set(mesh,{layer:K.site,index:K.slot,mat});
    }
   }
   const obj=p.detail,rows=obj?.userData.domeRows,F=K.detail;
   if(!F||!obj?.parent||!rows?.length||suppressFine.has(obj))continue;
   const rem=rows.filter(r=>r.pts?.length!==F.count||Math.abs(r.h-F.h)>.1||!nearPoint(r.pts[0],F.first)||!nearPoint(r.pts.at(-1),F.last));
   if(rem.length!==rows.length-1)continue;
   const base=obj.geometry,replacement=api.buildGeometry(rem,(x,z)=>m.region.ground(x,z));
   replacement.deleteAttribute('unitPanel');obj.geometry=replacement;
   suppressFine.set(obj,{layer:K.site,base,replacement});
  }
 }

 const probes=Object.fromEntries(Object.entries(src).map(([k,p])=>[k,[origins[k],...p.flatMap(d=>d.r)]]));
 const clear=g=>{g.traverse(o=>o.geometry?.dispose());g.removeFromParent()};
 let REV=0,next=0,msg='';
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+335;
  const t=m.controls.target,D=m.camera.position.distanceTo(t),on=state.buildings;
  let waiting=0;
  for(const k of [...MESHKEYS,'main']){
   const [x,z]=origins[k],zone=county.activeViewport?.(...sites[k][1]),checked=$(k==='main'?'planned':'model').checked;
   const wants=on&&checked&&zone!==false&&Math.hypot(t.x-x,t.z-z)<(k==='expo'?760:k==='main'?390:610)&&D<1190;
   const Y=wants?probes[k].map(p=>real(...p)):[];
   const sig=Y.length&&Y.every(Number.isFinite)?Y.map(y=>Math.round(y*5)).join(','):'';
   if(wants&&!sig)waiting++;
   if((stamps.get(k)||'')===sig)continue;
   const old=loaded.get(k);if(old){clear(old);loaded.delete(k)}
   if(sig){const gr=builds[k](Y[0]);gr.userData.sampleGround=[Math.min(...Y),Math.max(...Y)];root.add(gr);loaded.set(k,gr)}
   if(k!=='main'&&!!old!==!!sig)REV++;
   stamps.set(k,sig);
  }
  syncLegacy();
  root.visible=loaded.size>0;
  const size=[...loaded.keys()].filter(k=>k!=='main').length;
  const status=(size?'精細模型已載入 '+size+' 組；保留原道路、停車與設施。':waiting?'等待現有地形，避免模型飄浮。':'靠近地標即載入。')+($('planned').checked?' 本館為施工定位，非完工模型。':'');
  if(status!==msg){msg=status;$('status').textContent=status}
 }
 function maskRow(row){
  if(!root.visible||!row?.pts?.length)return false;
  const pt=[row.x,row.z],rp=row.pts;
  if(!pt.every(Number.isFinite))return false;
  for(const v of defs){
   if(!loaded.has(v.s))continue;
   if(String(row.id).replace(/^[wr]/,'')===String(v.id))return true;
   const [l,t,r,b]=v.box;
   if(pt[0]<l-1||pt[0]>r+1||pt[1]<t-1||pt[1]>b+1)continue;
   if(!inRing(pt,v.r)&&near(pt,v.r)>1)continue;
   const area=ringArea(rp);
   if(area<24||area>v.area*1.24)continue;
   if(rp.filter(p=>inRing(p,v.r)||near(p,v.r)<=1.40).length>=Math.ceil(rp.length*.90))return true;
  }
  return false;
 }
 return{root,focus,update,maskRow,revision:()=>REV,stats:()=>({selected:S.value,active:[...loaded.keys()],planned:$('planned').checked,legacySuppressed:suppressed.size+ suppressFine.size,site:Object.fromEntries([...loaded].map(([k,g])=>[k,g.userData]))})};
}
globalThis.A21TyModernLandmarks={install,sites,terrainWeight};
})();
