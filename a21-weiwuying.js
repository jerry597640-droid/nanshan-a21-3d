/* A21 Three.js｜衛武營國家藝術文化中心
 * Original parametric exterior by A21: not survey/BIM; no Google meshes or textures.
 * Materials, approximate profiles and sizes are editable below.
 * © OpenStreetMap contributors for the publicly mapped footprint and driveway coordinates. */
(()=>{
'use strict';
const openGeometry={"203360692":[[[120.3411332,22.6225903],[120.3431431,22.6219034],[120.3436707,22.6232484],[120.3416233,22.6239255],[120.3411332,22.6225903]]],"312018415":[[[120.3405583,22.6218557],[120.3405809,22.6216215],[120.3406561,22.6213759],[120.3407075,22.6212773],[120.3407651,22.6211902],[120.3408857,22.6210802],[120.34113,22.6209767],[120.3413431,22.6209256],[120.3415007,22.6209099],[120.3418285,22.6209686],[120.3422926,22.6210974],[120.3425309,22.6212259],[120.3425831,22.6212763],[120.3425943,22.6213151],[120.3426138,22.6214823],[120.3423515,22.6217043],[120.3421593,22.6217405],[120.3417344,22.6217236],[120.3414971,22.6217751],[120.3412464,22.6219111],[120.3409862,22.622155],[120.3407919,22.6222969],[120.3406553,22.6222661],[120.3405752,22.6220452]]],"1190768699":[[120.3408564,22.6235198],[120.3407936,22.6232754],[120.3407981,22.6231565],[120.3408156,22.6230972]],"1190768700":[[120.3436116,22.6221919],[120.343669,22.6222127],[120.3437299,22.6222526],[120.3437669,22.6222947],[120.3437974,22.6223601],[120.343844,22.6224513]],"1190768701":[[120.3411305,22.6230739],[120.3411804,22.6231239],[120.3412327,22.6232252],[120.3412558,22.6233256],[120.3412338,22.6234133],[120.3412056,22.6234759],[120.3411826,22.6235163],[120.3411302,22.6235991]],"1190768702":[[120.3437544,22.622554],[120.3436373,22.6225373],[120.3435742,22.6225179],[120.3435222,22.6224843],[120.343469,22.6224258],[120.3434407,22.6223521],[120.3434371,22.6223215]]};
const anchor=[120.3423926,22.6229169];
const campus=openGeometry[203360692][0].slice(0,-1);
const lots=[
 ['westIn','三多一路｜地下停車場入口',[120.3408156,22.6230972],1190768699],
 ['westOut','三多一路｜地下停車場出口',[120.3411305,22.6230739],1190768701],
 ['eastIn','國泰路二段｜地下停車場入口',[120.3434371,22.6223215],1190768702],
 ['eastOut','國泰路二段｜地下停車場出口',[120.3436116,22.6221919],1190768700],
];
const venues={
 all:['衛武營全景',anchor,185,12,[.84,1.05],'鋁板曲面屋頂及玻璃帶；四個廳院、開放榕樹廣場與南側戶外劇場。','觀察金屬屋面的波峰、裙緣與天窗。'],
 north:['北廣場與玻璃帶',[120.342066,22.623342],155,10,[-.41,-1.25],'三多一路方向：觀察樹冠大廳玻璃帶、北廣場與人行動線。'],
 banyan:['榕樹廣場｜近地視角',[120.342105,22.622682],96,4,[.58,1.15],'目標為廳院間共通的半戶外公共空間；開口保持通透，不是封閉大廳。'],
 theatre:['戶外劇場與中央草坪',[120.342105,22.622372],130,10,[.13,1.25],'南側屋面下降並續接戶外階梯看台及公園草坪。'],
 park:['衛武營都會公園・中央草坪',[120.341565,22.621558],160,5,[.14,1.1],'草坪沿用公開輪廓；周邊道路、步道、植栽和設施沿用高雄市圖層。'],
 metro:['捷運 O10｜6 號出口',[120.3413039,22.6241571],83,3,[.42,1.02],'橘線衛武營站 6 號出口，站體／出入口沿用原 A21 高雄捷運層。'],
 northlot:['都會公園｜北區地面停車場',[120.337566,22.623676],110,3,[.1,1.1],'此處為地面停車，外框及道路沿用高雄市圖層；非即時車位。'],
};
for(const [k,n,g]of lots)venues[k]=[n,g,79,4,[.4,1.15],'官方標明場館 B1／B2 停車；只呈現地面車道口，無地上停車樓或即時車位。'];
const halls=[
 // normalized u,v, barrel bottom radius, tapered shell, type (from Archasia public 1F plan)
 ['play','戲劇院',-.67,.023,.242,.385,'steel'],
 ['opera','歌劇院',-.025,-.19,.280,.473,'steel'],
 ['recital','表演廳',.72,-.52,.198,.205,'steelWarm'],
 ['concert','音樂廳',.665,.38,.231,.382,'steelWarm'],
];
const C={
 aluminum:[0xe3e6e3,.26,.43],silver:[0xd7ddd9,.29,.43],panel:[0xe9ebe5,.24,.45],seam:[0xbdc7c3,.25,.67],
 steel:[0xc0c6c0,.22,.54],steelWarm:[0xc9c7bf,.21,.57],soffit:[0xd8d9cf,.22,.57],
 glass:[0x4d716b,.25,.28],glassLight:[0x60857d,.25,.34],steelDark:[0x394e4c,.3,.47],blackGlass:[0x405655,.28,.31],
 stone:[0xbebdb4,0,.92],plaza:[0xd1d1cb,0,.89],basalt:[0x8e938e,0,.88],stairs:[0xc3c4b8,.04,.85],
 warm:[0xe6d6a8,.06,.47],lawn:[0x879b60,0,.97],grass:[0x73894b,0,.95],grassLight:[0x889b5e,0,.94],
 leaf:[0x496747,0,.92],leafLight:[0x5d784a,0,.89],trunk:[0x746658,0,.93],
 pBlue:[0x397399,.13,.56],pWhite:[0xf1f1e3,0,.59],dark:[0x4f5352,0,.92],
};
const PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),mix=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const box=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const area=r=>Math.abs(r.reduce((s,a,i)=>{const p=r[(i+1)%r.length];return s+a[0]*p[1]-p[0]*a[1]},0)*.5);
function inside(p,r){
 let q=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[x,z]=r[j];
  if((b>p[1])!==(z>p[1])&&p[0]<a+(x-a)*(p[1]-b)/(z-b))q=!q;
 }
 return q;
}
function install(api,{go,grade,state,kmr}){
 if(!globalThis.A21CountyLayers?.ids.includes('kh'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Raycaster,Vector2,LineBasicMaterial,LineSegments}=api;
 const root=new Group(),main=new Group(),guide=new Group();
 root.name='衛武營｜原 A21 3D 近景';main.name='衛武營｜場館外觀';guide.name='衛武營｜地面出入口與園區標記';root.add(main,guide);m.scene.add(root);
 const [px,pz]=api.geoToWorld(...anchor);
 const pts=campus.map(p=>api.geoToWorld(...p)),bb=box(pts),A=area(pts);
 const toLocal=ll=>{const [x,z]=api.geoToWorld(...ll);return [x-px,z-pz]};
 const [sw,se,ne,nw]=campus.map(toLocal);
 function xy(u,v){
  let x=u,z=v;
  // 3 m corner softening and the cut-back over the south-facing amphitheatre.
  const r=clamp((Math.abs(x)-.952)/.048,0,1)*clamp((Math.abs(z)-.935)/.065,0,1);
  x*=1-r*.014;z*=1-r*.021;
  z-=.145*Math.exp(-Math.pow((x+.105)/.305,4))*Math.pow(Math.max(0,z),7);
  return lerp(lerp(nw,ne,(x+1)/2),lerp(sw,se,(x+1)/2),(z+1)/2);
 }
 const G=(u,v,x,z,a,b)=>Math.exp(-(((u-x)/a)**2+((v-z)/b)**2));
 function roof(u,v){
  const p=17.3+20.1*G(u,v,-.04,-.29,.43,.56)+13.6*G(u,v,.63,.23,.31,.55)+9.8*G(u,v,-.67,-.17,.325,.56)
   -14.4*G(u,v,-.125,1,.313,.25)-13.3*G(u,v,-.59,-1,.297,.28)-3.9*G(u,v,1.015,-.09,.23,.36);
  return clamp(p,2.6,37.42);
 }
 const soffit=(u,v)=>roof(u,v)-(1.72+1.55*(1-Math.pow(Math.max(Math.abs(u),Math.abs(v)),1.9)));
 const uv=(u,v,h)=>{const [x,z]=xy(u,v);return[x,h,z]};
 const mats=Object.fromEntries(Object.entries(C).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,roughness,metalness,side:2})]));
 const lines=new LineBasicMaterial({color:0x72867a,transparent:true,opacity:.30});
 function builder(group){
  const data={},strokes=[];
  const tri=(k,...p)=>(data[k]??=[]).push(...p.flat());
  const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const p3=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
  const surface=(k,ring,y,holes=[])=>{
   const verts=[...ring,...holes.flat()];
   for(const ids of api.triangulate(ring,holes))tri(k,...ids.map(i=>p3(verts[i],y)));
  };
  const wall=(k,ring,lo,hi)=>{ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length];quad(k,p3(p,lo),p3(q,lo),p3(q,hi),p3(p,hi))})};
  const prism=(k,ring,lo,hi,cap=k)=>{wall(k,ring,lo,hi);surface(cap,ring,hi)};
  const line=(a,b)=>strokes.push(...a,...b);
  const bands=(k,a,b,r)=>{const dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz)||1;
   const x=-dz*r/d,z=dx*r/d;
   quad(k,[a[0]+x,a[1],a[2]+z],[b[0]+x,b[1],b[2]+z],[b[0]-x,b[1],b[2]-z],[a[0]-x,a[1],a[2]-z]);
  };
  function flush(){
   for(const [k,p]of Object.entries(data)){
    if(!p.length)continue;
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[k]);mesh.name=group.name+'｜'+k;mesh.receiveShadow=true;group.add(mesh);
   }
   if(strokes.length&&LineSegments){
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(strokes,3));
    const mesh=new LineSegments(geo,lines);mesh.name=group.name+'｜板縫示意';group.add(mesh);
   }
  }
  return{tri,quad,surface,prism,wall,flush,line,bands};
 }
 function group(parent,n,key){
  const g=new Group();g.name=n;g.userData.place=key;parent.add(g);return g;
 }
 const ground=(x,z)=>{const g=grade(x,z);return g&&Number.isFinite(g.y)&&!g.key.endsWith(':flat')?g.y:NaN};
 const cy=(p,h)=>[p[0],h,p[1]];
 const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 const ellipse=(u,v,a,b,n=32)=>Array.from({length:n},(_,i)=>xy(u+a*Math.cos(i*2*PI/n),v+b*Math.sin(i*2*PI/n)));
 const collect=(n,b,fn)=>{
  for(let i=0;i<n;i++)fn(i/n,(i+1)/n);
 };
 function roofMesh(g){
  const N=64,M=48,U=i=>i*2/N-1,V=j=>j*2/M-1;
  // Open light courts that are prominent in the design team's roof photographs.
  // Their shapes/sizes (and smaller flush skylights) are visual approximations.
  const cuts=[[13,17,12,16],[39,44,18,22]];
  const cut=(i,j)=>cuts.some(([a,b,c,d])=>i>=a&&i<b&&j>=c&&j<d);
  for(const underside of [false,true]){
   const positions=[],indexes=[];
   const zAt=underside?soffit:roof;
   for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const u=U(i),v=V(j);positions.push(...uv(u,v,zAt(u,v)))}
   for(let j=0;j<M;j++)for(let i=0;i<N;i++){
    if(cut(i,j))continue;const a=j*(N+1)+i,b=a+1,c=b+N+1,d=c-1;
    indexes.push(...(underside?[a,b,d,b,c,d]:[a,d,b,b,d,c]));
   }
   const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(positions,3));geo.setIndex(indexes);geo.computeVertexNormals();geo.computeBoundingSphere();
   const mesh=new Mesh(geo,mats[underside?'soffit':'aluminum']);mesh.name=underside?'榕樹廣場｜曲面金屬下腹':'屋面｜淺銀鋁板雙曲面';mesh.receiveShadow=true;g.add(mesh);
  }
  const b=builder(g);
  for(const path of [t=>[-1+2*t,-1],t=>[1,-1+2*t],t=>[1-2*t,1],t=>[-1,1-2*t]])collect(72,b,(t,s)=>{
   const a=path(t),c=path(s),[u,v]=path((t+s)/2),y=roof(...a),z=roof(...c);
   const glazed=v<-.99&&(u<-.77||u>-.31)||v>.99&&(u>.31||u<-.73)||u>.99&&(v<-.55||v>.25)||u<-.99&&v<-.33;
   const sill=(p,h)=>glazed?h-5.15:soffit(...p)-.18;
   const bottom=(p,h)=>glazed?h-5.75:soffit(...p)-.48;
   if(glazed){
    b.quad(Math.round(t*72)%5===0?'glassLight':'glass',uv(...a,y-.75),uv(...c,z-.75),uv(...c,sill(c,z)),uv(...a,sill(a,y)));
    b.line(uv(...a,y-.75),uv(...a,sill(a,y)));
    if(Math.round(t*72)%4===0)b.line(uv(...a,sill(a,y)),uv(...c,z-.75));
   }
   b.quad('silver',uv(...a,y),uv(...c,z),uv(...c,glazed?z-.75:sill(c,z)),uv(...a,glazed?y-.75:sill(a,y)));
   b.quad('steel',uv(...a,sill(a,y)),uv(...c,sill(c,z)),uv(...c,bottom(c,z)),uv(...a,bottom(a,y)));
  });
  for(const [a,bx,c,d]of cuts){
   const sides=[[[a,c],[bx,c]],[[bx,c],[bx,d]],[[bx,d],[a,d]],[[a,d],[a,c]]];
   for(const [p,q]of sides)collect(10,b,(t,s)=>{
    const [i,j]=lerp(p,q,t),[k,l]=lerp(p,q,s),x=[U(i),V(j)],z=[U(k),V(l)];
    b.quad('silver',uv(...x,roof(...x)+.15),uv(...z,roof(...z)+.15),uv(...z,soffit(...z)-.2),uv(...x,soffit(...x)-.2));
   });
  }
  for(let i=2;i<N;i+=3)for(let j=0;j<M;j++){
   if(cut(i,j)||cut(i-1,j))continue;
   const u=U(i),v=V(j),n=V(j+1);
   b.line(uv(u,v,roof(u,v)+.044),uv(u,n,roof(u,n)+.044));
  }
  for(let j=3;j<M;j+=4)for(let i=0;i<N;i++){
   if(cut(i,j)||cut(i,j-1))continue;
   if((i+Math.floor(j/4)%2)%4===0)continue;
   const u=U(i),n=U(i+1),v=V(j);
   b.line(uv(u,v,roof(u,v)+.046),uv(n,v,roof(n,v)+.046));
  }
  for(const [u,v,rx,rz]of [[-.55,-.44,.038,.034],[-.38,-.48,.022,.028],[.055,-.32,.081,.045],[.12,.12,.035,.038],[.38,-.47,.028,.044],[.62,.205,.059,.039],[.71,.43,.024,.036],[-.43,.32,.025,.039],[-.25,-.69,.025,.030],[.51,.48,.028,.043]]){
   const r=Array.from({length:14},(_,i)=>[u+rx*Math.cos(i*PI/7),v+rz*Math.sin(i*PI/7)]);
   for(let k=0;k<r.length;k++){
    const p=r[k],q=r[(k+1)%r.length];
    b.tri('glassLight',uv(u,v,roof(u,v)+.18),uv(...q,roof(...q)+.17),uv(...p,roof(...p)+.17));
   }
  }
  b.flush();
 }
 function hallBody(parent,row){
  const [key,name,u,v,a,c,sheet]=row,g=group(parent,name+'｜曲面鋼板廳院外觀',key),b=builder(g);
  const ring=(i,f)=>{
   const a0=i*PI/24,dx=Math.cos(a0),dz=Math.sin(a0);
   const p=u+Math.sign(dx)*Math.pow(Math.abs(dx),.83)*a*f;
   const q=v+Math.sign(dz)*Math.pow(Math.abs(dz),.84)*c*f;
   return [p,q];
  };
  const H=[[-.30,.92],[.75,.91],[3.20,.83],[5.15,.82],[6.9,.84],[.40,.89],[.63,.95],[.82,1.00],[1,1.08]];
  function at(i,[h,f]){
   const r=ring(i,f),top=soffit(...r)+.48;
   return uv(...r,h<=1&&h>=.35&&h!==.75?mix(7.2,top,h):Math.min(h,top-.12));
  }
  for(let i=0;i<48;i++)for(let j=0;j<H.length-1;j++){
   const glass=(j===2||j===3)&&i>=0&&i<=23;
   b.quad(glass?(i%6===0?'glassLight':'blackGlass'):sheet,at(i,H[j]),at(i+1,H[j]),at(i+1,H[j+1]),at(i,H[j+1]));
   if(glass)b.line(at(i,H[j]),at(i,H[j+1]));
   if(j===5||j===7)b.line(at(i,H[j]),at(i+1,H[j]));
  }
  b.flush();
 }
 function stage(parent){
  const g=group(parent,'戶外劇場｜放射階梯與屋頂銜接','theatre'),b=builder(g);
  const N=28,R=22;
  const uvAt=(f,t)=>{
   const theta=(t-.5)*2;
   const u=-.125+Math.sin(theta*.89)*mix(.185,.385,f);
   const v=mix(1.11,.57,f)+.13*Math.pow(Math.abs(theta),2);
   return [u,v];
  };
  const edge=(f,t,h)=>uv(...uvAt(f,t),h);
  for(let j=0;j<R;j++){
   const f=j/R,g0=(j+1)/R,lo=.14+j*.465,hi=lo+.465;
   collect(N,b,(t,s)=>{
    b.quad(j%5===0?'stone':'stairs',edge(f,t,lo),edge(f,s,lo),edge(g0,s,lo),edge(g0,t,lo));
    b.quad('basalt',edge(g0,t,lo),edge(g0,s,lo),edge(g0,s,hi),edge(g0,t,hi));
   });
  }
  // Green side banks link the sculpted stepped seating to the more elevated roof edges.
  for(const side of [-1,1])collect(28,b,(t,s)=>{
   function bank(f,q){
    const p=uvAt(f,side===1?1:0),x=p[0]+side*(.11*Math.sin(PI*f*.66)+.055)*q,z=p[1]+.035*q;
    return uv(x,z,mix(.15+f*10.23,Math.min(soffit(x,z)+.51,14),q*.94));
   }
   b.quad('grass',bank(t,0),bank(s,0),bank(s,1),bank(t,1));
   b.line(bank(t,0),bank(s,0));
  });
  b.flush();
 }
 function buildMain(y){
  const g=group(main,'衛武營國家藝術文化中心｜單一波浪屋頂','all');
  g.position.set(px,y,pz);
  const shell=group(g,'波浪屋面｜銀白鋁板、玻璃帶與鋼板下腹','all');roofMesh(shell);
  const deck=group(g,'榕樹廣場｜可穿越的半戶外廣場','banyan'),b=builder(deck);
  const edge=[xy(-1,-1),xy(1,-1),xy(1,1),xy(-1,1)];
  b.prism('basalt',edge,(x,z)=>Math.min(.10,(ground(px+x,pz+z)||y)-y)-.85,.145,'plaza');
  // Crown Hall exterior service band and the smaller lobby mass; not auditorium interiors.
  const back=[xy(-.94,-.95),xy(.94,-.95),xy(.94,-.73),xy(.08,-.68),xy(-.94,-.68)];
  b.prism('steel',back,.145,4.20,'stone');
  const foyer=ellipse(-.729,.706,.125,.143,32);
  b.prism('blackGlass',foyer,.145,5.75,'silver');
  for(const p of [[-.345,.57],[.226,.62],[-.32,.25],[.30,.07],[-.015,.51],[-.944,.48],[.932,.10],[-.127,-.611]]){
   const [u,v]=p;const y1=Math.max(3.8,soffit(u,v)-1.05),r=ellipse(u,v,.025,.031,20);
   b.prism('warm',r,y1-.12,y1);
  }
  b.flush();
  for(const v of halls)hallBody(g,v);
  stage(g);
  return g;
 }
 function site(){
  const guideStatus=[];
  for(const [key,name,ll,way]of lots){
   const p=toLocal(ll),gy=ground(px+p[0],pz+p[1]);
   if(!Number.isFinite(gy))continue;
   const g=group(guide,name,key);g.position.set(px+p[0],gy,pz+p[1]);
   const b=builder(g);
   const route=openGeometry[way].map(toLocal),r=route.reduce((p,q)=>Math.hypot(q[0]-(toLocal(ll)[0]),q[1]-(toLocal(ll)[1]))>3?q:p,route[0]);
   let theta=Math.atan2(r[0]-p[0],r[1]-p[1]);if(!Number.isFinite(theta))theta=0;
   g.rotation.y=theta;
   // Only a small portal reference sign beside each GPS point. Do not model B1/B2 as above-ground floors.
   const edge=key.endsWith('Out')?-1:1;
   for(const x of [edge*2.1,edge*2.86])b.prism('steelDark',rect(x,.45,.11,.15),-.30,2.53);
   b.prism('pBlue',rect(edge*2.48,.45,1.02,.20),1.32,2.62);
   for(const z of [.548,.351])for(const [x,y,dx,dy]of [[-.24,1.56,.10,.79],[-.24,2.27,.52,.09],[-.24,1.92,.52,.10],[.20,1.98,.08,.32]]){
    const a=edge*2.48+x;
    b.quad('pWhite',[a,y,z],[a+dx,y,z],[a+dx,y+dy,z],[a,y+dy,z]);
   }
   b.flush();guideStatus.push(key);
  }
  const y=ground(px,pz),r=openGeometry[312018415][0].map(toLocal);
  if(Number.isFinite(y)&&r.every(p=>Number.isFinite(ground(px+p[0],pz+p[1])))){
   const g=group(guide,'中央草坪｜公開外框','park');g.position.set(px,y,pz);
   const b=builder(g);
   for(const ids of api.triangulate(r)){
    const [a,c,d]=ids.map(i=>r[i]),N=8;
    const u=(i,j)=>[a[0]+(c[0]-a[0])*i/N+(d[0]-a[0])*j/N,a[1]+(c[1]-a[1])*i/N+(d[1]-a[1])*j/N];
    const p=(i,j)=>{const [x,z]=u(i,j);return [x,(ground(px+x,pz+z)||y)-y+.13,z]};
    for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){
     b.tri('grassLight',p(i,j),p(i+1,j),p(i,j+1));
     if(i+j<N-1)b.tri('grassLight',p(i+1,j),p(i+1,j+1),p(i,j+1));
    }
   }
   b.flush();guideStatus.push('park');
  }
  return guideStatus;
 }
 const panel=document.createElement('details');panel.id='weiwuying-panel';panel.className='county-audit';
 panel.innerHTML='<summary>衛武營｜曲面場館、榕樹廣場與停車</summary><div style="display:flex;flex-wrap:wrap;gap:.35rem"><select id="wwy-select" aria-label="衛武營定位" style="min-width:0;flex:1 1 160px"></select><button type="button" id="wwy-go" style="min-height:36px">前往</button><button type="button" id="wwy-google" style="min-height:36px">Google 3D 對照</button></div><div style="display:flex;flex-wrap:wrap;gap:.65rem"><label style="display:flex;align-items:center;gap:.35rem;min-height:34px"><input id="wwy-model" type="checkbox" checked>場館細模</label><label style="display:flex;align-items:center;gap:.35rem;min-height:34px"><input id="wwy-guides" type="checkbox" checked>草坪與車道口</label></div><small id="wwy-status" role="status" style="display:block;color:#a5e4e1;line-height:1.55"></small><small id="wwy-info" style="display:block;color:#ffdb98;line-height:1.55"></small><small><a href="./data/weiwuying/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">資料來源與模型限制</a> ・ <a href="https://venuehire.npac-weiwuying.org/traffic-guide/parking-info" target="_blank" rel="noopener" style="color:#a5d8ff">官方停車圖</a></small>';
 document.getElementById('county-layer-status').after(panel);
 const $=n=>document.getElementById('wwy-'+n);
 const select=$('select');
 for(const [k,[t]]of Object.entries(venues))select.add(new Option(t,k));
 for(const [k,n,u,v]of halls){const [x,z]=xy(u,v);venues[k]=[n+'｜廳院外部',api.worldToGeo(px+x,pz+z),96,6,[.35,1.15],n+'外部量體，以公開平面圖與照片作視覺定位；沒有廳院內部。'];select.add(new Option(n+'｜廳院外部',k))}
 function focus(requested='all'){
  const k=Object.hasOwn(venues,requested)?requested:'all';
  const [name,[lon,lat],distance,above,approach,detail]=venues[k];
  select.value=k;panel.open=true;$('info').textContent=detail;
  if(k==='metro'&&kmr)kmr.focus('O10');
  const h=k==='all'&&innerWidth<=560?272:distance;
  if(k==='banyan'){
   const [x,z]=xy(-.14,1.45);
   go({lon,lat,height:h,targetAbove:above,terrainHint:8,cameraPoint:api.worldToGeo(px+x,pz+z),eyeAboveGround:5});
  }else go({lon,lat,height:h,targetAbove:above,terrainHint:8,approach});
 }
 $('go').onclick=()=>focus(select.value);select.onchange=()=>focus(select.value);
 $('google').onclick=()=>document.getElementById('native-google3d')?.click();
 $('info').textContent=venues.all[5];
 $('model').onchange=$('guides').onchange=()=>update(true);
 const canvas=m.renderer.domElement,ray=new Raycaster();
 let pointer=null;
 canvas.addEventListener('pointerdown',e=>{if(e.isPrimary!==false)pointer=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{
  const start=pointer;pointer=null;
  if(e.isPrimary===false||!start||!root.visible||Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>5)return;
  const r=canvas.getBoundingClientRect();ray.setFromCamera(new Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),m.camera);
  const meshes=[];root.traverseVisible(o=>{if(o.isMesh)meshes.push(o)});
  const key=ray.intersectObjects(meshes,false)[0]?.object?.parent?.userData.place;
  const item=venues[key];if(!item)return;
  select.value=key;panel.open=true;$('info').textContent=item[0]+'｜'+item[5];
 });
 function clear(g){
  for(const c of [...g.children]){c.traverse(o=>o.geometry?.dispose());c.removeFromParent()}
 }
 let next=0,key='',markerKey='',active=false,revision=0,markerInfo=[],height=NaN,txt='';
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+185;
  const t=m.controls.target,range=m.camera.position.distanceTo(t),dist=Math.hypot(t.x-px,t.z-pz);
  root.visible=dist<960&&range<1950;
  const wants=root.visible&&$('model').checked&&state.buildings;
  const wantsMarkers=root.visible&&$('guides').checked;
  const samples=wants?[ground(px,pz),...pts.map(p=>ground(...p))]:[];
  const reliable=wants&&samples.every(Number.isFinite);
  const k=reliable?samples.map(v=>Math.round(v*10)).join('/'):'';
  if(k!==key){key=k;clear(main);if(reliable){
   height=samples[0];buildMain(height);
  }else height=NaN}
  if(active!==reliable){active=reliable;revision++}
  const markerSamples=wantsMarkers?[ground(px,pz),...lots.map(l=>ground(...api.geoToWorld(...l[2])))]:[];
  const mk=markerSamples.length&&markerSamples.some(Number.isFinite)?markerSamples.map(x=>Math.round(x*10)).join('/'):'';
  if(mk!==markerKey){markerKey=mk;clear(guide);markerInfo=mk?site():[]}
  const t0=active?'場館細模已載入｜建物輪廓只替換衛武營場館；周邊沿用高雄市圖層。':wants?'等待可用地形，未放置漂浮模型。':'靠近場館以載入細節，可切換場館與導覽。';
  if(t0!==txt){txt=t0;$('status').textContent=t0}
 }
 function maskRow(row){
  if(!active||!row?.pts?.length)return false;
  if(String(row.id).replace(/^[wr]/,'')==='203360692')return true;
  if(row.x<bb[0]||row.x>bb[2]||row.z<bb[1]||row.z>bb[3])return false;
  const A1=area(row.pts);
  if(A1<8||A1>A*1.16||!inside([row.x,row.z],pts))return false;
  // Only mapped pieces within this building’s validated envelope; not the open park or road surfaces.
  return row.pts.filter(p=>pts.every((a,i)=>cross(a,pts[(i+1)%4],p)<2.5*225)).length>=Math.ceil(row.pts.length*.94);
 }
 return{root,focus,update,maskRow,revision:()=>revision,stats:()=>({active,visible:root.visible,main:main.children.length,markerInfo:[...markerInfo],datum:height,selected:select.value,halls:halls.length}),campus};
}
globalThis.A21Weiwuying={install,venues};
})();
