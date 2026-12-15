/* A21 臺南舊城｜原地圖獨立手工 Three.js 近景，非測量。© OpenStreetMap contributors, ODbL. Data & methods: data/tnoldcity/README.md. */
(()=>{
'use strict';
const atlas={
 literature:['原臺南州廳（國立臺灣文學館）',[120.204392,22.991749],124,8,[.13,-1.05],'兩層洗石子與局部赭磚、銅瓦馬薩屋頂、入口門廊與圓形衛塔。立面分格與高度為示意。'],
 weather:['原臺南測候所',[120.2050365,22.9936572],61,3,[.65,1.05],'一層十八邊形，文化瓦屋頂及環形基座；中央白色風力塔約 12 m（氣象署）。'],
 spring:['河樂廣場（原中國城）',[120.194045,22.99369],126,1,[1.06,-.31],'下沉潟湖、池岸植栽、玻璃欄杆與原中國城白色遺構。池底與街道高差為視覺推估。'],
 longstory:['南埕衖事（衖 Lòng Stairs）',[120.202563,22.992958],77,10,[-.85,-.7],'八層原旅社外牆與藤本壯介外掛白色階梯、平台和露臺。外部形態示意，不畫室內或實際通行路線。']
};

const geo={"literature":{"id":161025892,"rings":[[[120.2040381,22.9917437],[120.2041516,22.9916996],[120.204159,22.9917157],[120.2042217,22.9916913],[120.2042398,22.9916569],[120.2042947,22.9916189],[120.2043423,22.9916017],[120.2043194,22.9913961],[120.204667,22.9913633],[120.2046803,22.9914825],[120.2046959,22.991481],[120.2047084,22.9915934],[120.204684,22.9915958],[120.2047132,22.9918575],[120.2047378,22.991876],[120.2047281,22.9919055],[120.2047026,22.9919165],[120.2046719,22.9919015],[120.204606,22.9919588],[120.2046355,22.9919875],[120.2045796,22.9920362],[120.2045495,22.9920069],[120.2044514,22.9920922],[120.2044376,22.9921209],[120.2044084,22.9921298],[120.204379,22.9921143],[120.2043718,22.9920858],[120.2040516,22.9919995],[120.2040483,22.9919365],[120.2040466,22.9919086],[120.2040455,22.9918889],[120.2040381,22.9917437]]],"roofs":[[[120.20407211,22.99173588],[120.20449115,22.99181219],[120.2043778,22.9920874],[120.2043764,22.99208186],[120.20405686,22.99199574],[120.20405375,22.99193624],[120.20405205,22.99190834],[120.20405095,22.99188866],[120.20404372,22.99174691]],[[120.204708,22.99186003],[120.20473154,22.99187773],[120.20472553,22.991896],[120.20471415,22.99190602],[120.20470275,22.99191094],[120.20467099,22.99189542],[120.20459833,22.9919586],[120.20462501,22.99198457],[120.20457725,22.99202665],[120.20454972,22.99199984],[120.20444684,22.9920893],[120.20443357,22.99211689],[120.204409,22.99212438],[120.20440382,22.99212165],[120.20438304,22.99210813],[120.20437768,22.99208693],[120.20448123,22.99182122],[120.20447132,22.99160456],[120.20467862,22.9915967]],[[120.20432537,22.99140053],[120.20466213,22.99136875],[120.20467543,22.99148796],[120.20469103,22.99148646],[120.20470243,22.99158899],[120.20467803,22.99159139],[120.2046795,22.99160456],[120.2043481,22.99160456]]]},"weather":{"id":203997455,"rings":[[[120.2049483,22.9936493],[120.204958,22.9936234],[120.2049764,22.993602],[120.2050015,22.9935872],[120.2050304,22.9935808],[120.20506,22.9935836],[120.205087,22.9935951],[120.2051084,22.9936141],[120.2051218,22.9936385],[120.2051258,22.993665],[120.2051204,22.9936913],[120.205106,22.9937146],[120.2050843,22.9937325],[120.2050576,22.9937429],[120.2050285,22.9937449],[120.2050004,22.9937383],[120.204976,22.9937236],[120.2049581,22.9937025],[120.2049483,22.9936767],[120.2049483,22.9936493]]]},"spring":{"id":1254850808,"rings":[[[120.1924566,22.9941467],[120.1924374,22.9940673],[120.1923713,22.9937935],[120.1925469,22.9937576],[120.192559,22.9938078],[120.1928834,22.9937414],[120.1928712,22.9936912],[120.1930233,22.9936601],[120.1932645,22.9936107],[120.1932765,22.9936603],[120.1936357,22.9935868],[120.1938568,22.9935415],[120.1938448,22.9934919],[120.1941176,22.993436],[120.194139,22.9935245],[120.1942166,22.9938458],[120.1941072,22.9938682],[120.1940934,22.9938113],[120.1936765,22.9938967],[120.1936903,22.9939535],[120.1935625,22.9939797],[120.1935488,22.9939231],[120.1931878,22.993997],[120.1924566,22.9941467]]],"axes":[[0.975609756097561,0.21951219512195122],[-0.21951219512195122,0.975609756097561]],"cuts":[[-119.0,3.0,45.9,16.25],[-22.9,3.0,34.55,16.25]],"focus":[120.19338072,22.99379833]},"longstory":{"id":null,"rings":[[[120.20246936,22.99306057],[120.2026291,22.99303294],[120.20260356,22.99291055],[120.20244382,22.99293819],[120.20246936,22.99306057]]],"axes":[[0.982424451701422,0.1866606458232702],[-0.1866606458232702,0.982424451701422]],"body":[[-11.3,-9.2],[4.6,-9.2],[4.6,-3.9],[-11.3,-3.9]]}};
const shades={
 masonry:[0xc5bca9,.97],timber:[0x523b2f,.85],rust:[0x974d3e,.92],rustLight:[0xaf6850,.94],cream:[0xd8d0bd,.91],ivory:[0xe7e5dd,.9],wJoint:[0xb2ad9f,.93],stone:[0x7e7b75,.94],darker:[0x616765,.9],roof:[0x4d625b,.74],copper:[0x50645b,.8],copperRib:[0x75877b,.76],tile:[0x535957,.83],tileRib:[0x696f6b,.82],iron:[0x7f8b88,.56],mint:[0xacc1bc,.44],darkGlass:[0x385151,.43],glass:[0x8eafac,.36],window:[0x536d6a,.55],sand:[0xcec4af,.96],lip:[0xe1dacc,.91],water:[0x558484,.32],waterDeep:[0x3f777d,.33],poolEdge:[0x94afaa,.48],light:[0xffe8ae,.72],green:[0x576d4a,.99],leaf:[0x6d855c,.96],wood:[0x51473b,.91],stucco:[0x9c9b91,.99],white:[0xefede5,.72],flight:[0xc8c9c3,.82],hairline:[0xeae9e0,.64],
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
 if(!globalThis.A21CountyLayers?.ids.includes('tn'))return null;
 const root=new Group();root.name='臺南舊城｜四處建築與地景';root.visible=false;m.scene.add(root);
 const mat=Object.fromEntries(Object.entries(shades).map(([k,[color,roughness]])=>[k,new MeshStandardMaterial({color,roughness,metalness:/copper|iron|hairline/.test(k)?.19:0,side:2,...(k==='light'?{emissive:0xffc277,emissiveIntensity:.32}:{}),...(k.startsWith('water')?{metalness:.23}:{}),...(k==='glass'?{transparent:true,opacity:.72}:{} )})]));
 const ground=(x,z)=>{const y=grade(x,z);return Number.isFinite(y?.y)&&!String(y.key).endsWith(':flat')?y.y:NaN};
 const parts={};for(const [key,[name,ll]] of Object.entries(atlas)){
  const [x,z]=api.geoToWorld(...ll),entry=geo[key],r=entry.rings.map(rr=>rr.slice(0,-1).map(p=>api.geoToWorld(...p)).map(([a,b])=>[a-x,b-z]));
  parts[key]={key,name,x,z,r:r[0],holes:r.slice(1),id:entry.id,stamp:'',group:null,base:null,probe:sweep(r[0],key==='spring'?4:6),count:0};
 }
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
  const g=new Group();g.name=v0.name;g.position.set(v0.x,base,v0.z);g.userData.tnoldcity=v0.key;
  const a=maker(g);
  which(a,v0,base,g);
  v0.count=a.flush();return g;
 }
 const datum=(v0,base,x,z)=>ground(x+v0.x,z+v0.z)-base;
 function repose(v0,base,a,rr,cap,layer='stone'){const r0=sweep(rr,2.5);a.wall(layer,r0,(x,z)=>datum(v0,base,x,z)-.13,cap)}
 function mansard(a,rr,peak,scale=1){
  const c=avg(rr),e=rr.map(p=>mix(c,p,1.008)),k=rr.map(p=>mix(c,p,.86)),hi=rr.map(p=>mix(c,p,.58));
  a.prism('cream',e,peak-.37,peak);
  a.link('copper',e,peak,k,peak+2.25*scale);a.link('roof',k,peak+2.25*scale,hi,peak+2.77*scale);a.mesh('roof',hi,peak+2.77*scale);
  for(let i=0;i<e.length;i++){
   const j=(i+1)%e.length,N=Math.floor(hypot(e[i],e[j])/.62);
   for(let n=0;n<N;n++){const f=(n+.5)/N,p=mix(e[i],e[j],f),q=mix(k[i],k[j],f);a.beam('copperRib',a.v(p,peak+.025),a.v(q,peak+2.25*scale+.035),.035)}
   if(hypot(e[i],e[j])>9){
    for(let f=.22;f<.85;f+=.27){const p=mix(e[i],e[j],f),q=mix(k[i],k[j],f),t=mix(p,q,.68);const edge=mix(e[i],e[j],f+.018);
     const u=(edge[0]-p[0]),z=(edge[1]-p[1]),d=hypot(p,edge),s=[u?.52*u/d:0,z?.52*z/d:0];
     const q0=[t[0]-s[0],t[1]-s[1]],q1=[t[0]+s[0],t[1]+s[1]],F=a.facade(q0,q1);
     F.arch('cream',F.L/2,.94,peak+1.04*scale,peak+1.65*scale,.39,.055);F.arch('darkGlass',F.L/2,.65,peak+1.16*scale,peak+1.65*scale,.23,.105)
    }
   }
  }
 }
 function literature(a,v,base){
  const rr=v.r;
  repose(v,base,a,rr,.64);a.prism('masonry',rr,.64,10.3);
  const A=Math.sign(rr.reduce((s,p,i)=>s+p[0]*rr[(i+1)%rr.length][1]-p[1]*rr[(i+1)%rr.length][0],0));
  for(let i=0;i<rr.length;i++){
   let p=rr[i],q=rr[(i+1)%rr.length];if(A<0)[p,q]=[q,p];
   if(hypot(p,q)<1)continue;
   const f=a.facade(p,q),L=f.L,N=Math.round(L/3.25);f.pan('stone',0,L,.05,1.02,.04);
   f.pan('cream',0,L,4.85,5.20,.08);f.pan('cream',0,L,9.78,10.1,.11);f.pan('cream',0,L,10.15,10.36,.18);
   if(L<2.2)continue;
   for(let k=0;k<N;k++){
    const x=L*(k+.5)/N,w=Math.min(1.46,L/N*.48);
    for(const y of [1.62,5.87]){
     f.pan(k%3===0?'rustLight':'rust',L*k/N+.19,L*(k+1)/N-.19,y-.38,y+2.48,.022);
     for(let r=0;r<8;r++){let Y=y-.37+.345*r;f.pan('rustLight',L*k/N+.2,L*(k+1)/N-.2,Y,Y+.025,.028)}
     f.arch('darkGlass',x,w,y,y+1.42,.34,.091);f.archTrim('cream',x,w,y,y+1.42,.34,.13);
     f.pan('cream',x-w/2-.14,x+w/2+.14,y-.13,y+.06,.17);f.pan('timber',x-.032,x+.032,y,y+1.62,.146);f.pan('timber',x-w/2,x+w/2,y+1.02,y+1.07,.154);
    }
    if(k)f.pan('cream',L*k/N-.108,L*k/N+.108,1.03,9.72,.105);
   }
  }
  const roofPolys=geo.literature.roofs?.map(rr=>rr.map(p=>{const [x,z]=api.geoToWorld(...p);return[x-v.x,z-v.z]}))||[rr];
  for(let i=0;i<roofPolys.length;i++)mansard(a,roofPolys[i],10.38,i===2?.76:1);
  for(const [x,z,r] of [[1.65,-38.05,3.65],[30.45,-14.55,3.65]]){
   a.profile('cream',x,z,[[r,1],[r,3.4],[r-.18,3.6],[r-.18,10.6],[r+.19,10.6],[r+.19,11.08]]);
   a.profile('roof',x,z,[[r+.15,11.07],[r*.96,12.15],[r*.77,13.15],[r*.51,14.05],[r*.18,14.66],[.21,14.82]]);
   a.profile('iron',x,z,[[.16,14.65],[.12,15.05],[.025,15.42]],12);
   const tw=circle(x,z,r-.13,24);
   for(let j=0;j<24;j+=3){
    const f=a.facade(tw[j],tw[(j+2)%24]),u=f.L*.5;
    for(const h of [2.02,6.1]){f.arch('darkGlass',u,1,h,h+1.51,.3,.09);f.archTrim('cream',u,1,h,h+1.51,.3,.14)}
   }
  }
  // Portico faces the civic circle; detached columns do not cap the public footway.
  const C=[16.2,-26.5],U=[.73,.68],N=[.68,-.73];
  const p=(u,t)=>[C[0]+u*U[0]+t*N[0],C[1]+u*U[1]+t*N[1]];
  const pp=(w,d,vv)=>[p(-w/2,vv-d/2),p(w/2,vv-d/2),p(w/2,vv+d/2),p(-w/2,vv+d/2)];
  for(let i=0;i<4;i++)a.prism('cream',pp(8.3-i*.3,4.3-i*.40,1.17),.025,.16+i*.14);
  for(const u of [-3.35,-1.12,1.12,3.35]){const [x,z]=p(u,2.48);a.profile('cream',x,z,[[.54,.59],[.54,.87],[.35,.88],[.27,4.0],[.42,4.06],[.44,4.33]],16)}
  a.prism('cream',pp(8.5,3.64,1.06),4.31,4.89);
  const A0=p(-4.18,2.9),B0=p(4.18,2.9),S=p(0,2.9);
  a.tri('cream',a.v(A0,4.9),a.v(B0,4.9),a.v(S,6.32));a.beam('cream',a.v(A0,4.98),a.v(S,6.36),.16);a.beam('cream',a.v(B0,4.98),a.v(S,6.36),.16);
 }
 function weather(a,v,base){
  const c=avg(v.r),radius=8.93,rot=.006,d=circle(c[0],c[1],radius,18,rot);
  repose(v,base,a,d,.46);a.prism('stone',d,.46,.84);a.prism('masonry',d,.84,3.22);
  const fascia=circle(c[0],c[1],radius+.36,18,rot),P=circle(c[0],c[1],3.0,18,rot);
  a.link('tile',fascia,3.42,P,5.64);
  for(let i=0;i<18;i++){
   const j=(i+1)%18,f=a.facade(d[i],d[j]);const E=f.L/2;
   const door=[0,8,9,17].includes(i)&&(i===0||i===9);
   a.prism('cream',rect(d[i][0],d[i][1],.28,.28),.74,3.28);
   f.pan('stone',0,f.L,.54,.76,.05);f.pan('cream',0,f.L,3.18,3.39,.06);
   f.arch('timber',E,door?1.47:1.15,door?.50:1.11,door?2.34:2.29,.36,.055);
   f.archTrim('cream',E,door?1.47:1.15,door?.50:1.11,door?2.34:2.29,.36,.145,.12);
   if(!door){f.pan('window',E-.46,E+.46,1.29,2.24,.099);f.pan('timber',E-.46,E+.46,1.78,1.85,.153);f.pan('timber',E-.035,E+.035,1.3,2.58,.153);f.pan('cream',E-.71,E+.71,1.04,1.14,.142)}
   for(let k=0;k<=11;k++){const x=mix(fascia[i],fascia[j],k/11),y=mix(P[i],P[j],k/11);a.beam('tileRib',a.v(x,3.50),a.v(y,5.71),k===0?.09:.035)}
   if(door){const n=f.q(E,0,.42);a.block('stone',n[0],n[2],1.88,.7,0,.32)}
  }
  a.profile('ivory',...c,[[2.35,4.45],[2.24,5.8],[2.04,9.8],[2.26,10.45],[2.34,10.61],[2.34,10.90],[2.12,11.05],[2.12,11.72]]);
  a.profile('stone',...c,[[2.13,11.71],[2.15,11.83],[2.07,11.94]]);
  a.profile('iron',...c,[[.085,11.83],[.075,12.03]],12);
  const circ=circle(...c,2.14,24);
  for(const j of [0,6,12,18]){const f=a.facade(circ[j],circ[j+1]);f.arch('darker',f.L*.5,.32,7.36,8.08,.18,.033);f.archTrim('ivory',f.L*.5,.32,7.36,8.08,.18,.054,.08)}
 }
 function rails(a,path,level,mat='iron',space=.86){
  for(let i=1;i<path.length;i++){const p=path[i-1],q=path[i],d=hypot(p,q),N=Math.max(1,Math.ceil(d/space));
   const h=typeof level==='function'?level:()=>level;
   a.beam(mat,a.v(p,h(...p)+1.00),a.v(q,h(...q)+1.00),.06);
   a.beam(mat,a.v(p,h(...p)+.16),a.v(q,h(...q)+.16),.044);
   for(let j=0;j<N;j++){const at=mix(p,q,j/N);a.beam(mat,a.v(at,h(...at)+.12),a.v(at,h(...at)+1),.041)}
  }
 }
 function steps(a,p,q,width,low,high,mat='white',railsOn=true){
  const D=hypot(p,q),u=[(q[1]-p[1])/D,-(q[0]-p[0])/D],A=p.map((x,i)=>x-u[i]*width*.5),B=p.map((x,i)=>x+u[i]*width*.5),C=q.map((x,i)=>x-u[i]*width*.5),E=q.map((x,i)=>x+u[i]*width*.5);
  const N=Math.max(3,Math.round((high-low)/.171)),dy=(high-low)/N;
  for(let i=0;i<N;i++){const T=i/N,S=(i+1)/N,r=mix(A,C,T),s=mix(B,E,T),t=mix(A,C,S),v=mix(B,E,S);a.prism(mat,[r,s,v,t],low+i*dy-.10,low+(i+1)*dy,'flight')}
  const R=Math.max(2,Math.ceil(D/.22));for(const [p0,q0] of [[A,C],[B,E]]){
   a.beam('hairline',a.v(p0,low-.13),a.v(q0,high-.13),.16);
   if(!railsOn)continue;
   a.beam('hairline',a.v(p0,low+1),a.v(q0,high+1),.046);
   for(let j=0;j<=R;j++){const t=j/R,p=mix(p0,q0,t),y=low+(high-low)*t;a.beam('hairline',a.v(p,y),a.v(p,y+1),.034)}
  }
 }
 function spring(a,v,base){
  const u=geo.spring.axes[0],s=geo.spring.axes[1];
  for(const [sector,[cx,cz,hx,hz]] of geo.spring.cuts.entries()){
  const scaleX=hx/56.1, scaleZ=hz/21.5;
  const norm=(x,z)=>[(x*u[0]+z*u[1]-cx)/scaleX,(x*s[0]+z*s[1]-cz)/scaleZ];
  const P=(x,z)=>[(cx+x*scaleX)*u[0]+(cz+z*scaleZ)*s[0],(cx+x*scaleX)*u[1]+(cz+z*scaleZ)*s[1]];
  const R=(x,z,w,h)=>rect(x,z,w,h).map(p=>P(...p));
  const rr=R(0,0,112.2,43);
  const br=sweep(rr,3.5),levels=(x,z)=>datum(v,base,x,z)+.045;
  const bottom=-3.55,wet=-3.33;
  a.wall('lip',br,bottom-.20,levels);
  const floor=rr.map(p=>mix(P(0,0),p,.99996));
  a.mesh('sand',floor,bottom-.023);
  const tor=(x,z,r1,r2,n=38,seed=.4)=>Array.from({length:n},(_,i)=>{const th=i*tau/n,r=1+.085*Math.sin(th*3+seed)+.045*Math.sin(th*7+seed);return P(x+r1*r*Math.cos(th),z+r2*r*Math.sin(th))});
  const ponds=[
   [P(-53,-5),P(-48,-12),P(-38,-15),P(-26,-16),P(-17,-13),P(-12,-9),P(-3,-10),P(7,-13),P(24,-14),P(35,-12),P(42,-11),P(47,-7),P(49,-1),P(43,6),P(28,10),P(14,10),P(2,14),P(-9,13),P(-17,10),P(-27,12),P(-43,13),P(-51,8)],
  ];
  const isles=sector?[tor(2,2,5.5,3.9,30,1.2)]:[tor(-29,2,7,4),tor(2,2,5.5,3.9,30,1.2),tor(25,1,6,3.6,32,2.8)];
  a.mesh('water',ponds[0],wet,isles);
  for(const [i,m] of isles.entries()){const c=avg(m),inner=m.map(p=>mix(c,p,.64));a.link('sand',m,wet,inner,wet+.2);a.mesh(i===2?'leaf':'green',inner,wet+.205)}
  const k=rr.map(p=>mix(P(0,0),p,.976));a.link('lip',rr,levels,k,levels);rails(a,[...k,k[0]],levels,'mint',.25);
  for(const j of [-1,1]){
   const p=P(-47,j*18),q=P(-34,j*18),e=P(37,j*18),f=P(49,j*18);const run=[p,q,e,f];
   for(let i=1;i<run.length;i++){const r=run[i-1],s0=run[i],d=hypot(r,s0),C=mix(r,s0,.5);a.prism('lip',R(norm(...C)[0],j*18,d/scaleX,3.1),bottom,bottom+.09);
    for(let v0=6;v0<d;v0+=6){const z0=mix(r,s0,v0/d);a.profile('light',...z0,[[.12,bottom],[.12,bottom+.32],[.21,bottom+.39]],8)}
   }
   for(let x=-44;x<=48;x+=9.6){const p=P(x,j*19.6);a.prism('ivory',R(x,j*19.6,1.0,1.19),bottom-.12,levels(...p)-.51)}
  }
  for(const [x,z,A,w]of [[-44,-7,2.1,.86],[-26,8,2.5,1.04],[-13,-12,1.6,.88],[9,3,2.8,1.1],[27,-8,1.55,.94],[37,8,1.05,.72],[44,-12,3.75,1.06],[49,10,3.25,1.02],[-43,12,3.9,1.15]]){
   const p=P(x,z),t=R(x,z,w,.95*w),f=t.map(p2=>mix(p,p2,.93));
   a.prism('lip',t,bottom-.11,bottom+A-.4);a.link('ivory',t,bottom+A-.4,f,bottom+A);a.mesh('ivory',f,bottom+A);
   if(A>3){const E=P(x-2.9,z),F=P(x+2.55,z);a.beam('ivory',a.v(E,bottom+A-.33),a.v(F,bottom+A-.33),.6)}
  }
  for(const [x,z,H]of [[-29,2,4.3],[2,2,5],[25,1,3.8],[-28,-19.5,5.5],[-10,19.2,4.6],[15,-20,5.3],[35,18.8,5.5],[-51,14.3,4.6],[49,-15.5,5.8]]){
   const p=P(x,z),yy=wet+.19,spin=.14*x;
   a.profile('wood',...p,[[.16,yy],[.14,yy+.7],[.115,yy+H],[.022,yy+H+.22]],9);
   for(let i=0;i<5;i++){
    const f=i*tau/5+spin,dx=Math.sin(f),dz=Math.cos(f),q=[p[0]+dx*H*.3,p[1]+dz*H*.3],a0=a.v(p,yy+H*.58),b=a.v(q,yy+H*.9);
    a.beam('wood',a0,b,.065);a.profile(i%2?'green':'leaf',...q,[[H*.15,yy+H*.79],[H*.27,yy+H*.96],[H*.1,yy+H*1.15],[.13,yy+H*1.20]],10)
   }
  }
  const h1=P(50,-14),h2=P(39,-14),h3=P(-52,14),h4=P(-42,14);
  steps(a,h2,h1,4.35,bottom+.11,levels(...h1));steps(a,h4,h3,4.35,bottom+.11,levels(...h3));
  }
 }
 function longstory(a,v,base){
  const RR=v.r,B=boxOf(RR),[x,z]=avg(RR),U=geo.longstory.axes[0],V=geo.longstory.axes[1];
  const map=(x0,z0)=>[x0*U[0]+z0*V[0],x0*U[1]+z0*V[1]];
  const G=(x,z,w,h)=>rect(x,z,w,h).map(p=>map(...p));
  const wall=geo.longstory.body.map(p=>map(...p));
  const h=25.4;
  repose(v,base,a,wall,.34);a.prism('stucco',wall,.34,h);a.prism('flight',wall,h,h+.21);a.wall('white',wall,h+.17,h+1.06);
  for(let i=0;i<wall.length;i++){
   const b=wall[i],c=wall[(i+1)%wall.length],f=a.facade(b,c),L=f.L;
   f.pan('wJoint',0,L,.32,1.18,.065);
   for(let f0=0;f0<8;f0++){
    const y=1.21+f0*3.02; f.pan('flight',0,L,y+1.89,y+2.01,.126);if(i===1&&f0===4)continue;
    for(let j=0;j<L;j+=2.48){const t=j+.51,q=Math.min(j+1.97,L-.12);if(q<t+.45)continue;
     f.pan('darker',t-.071,q+.071,y+.08,y+1.80,.045);f.pan('window',t,q,y+.16,y+1.74,.071);f.pan('hairline',(t+q)*.5-.029,(t+q)*.5+.029,y+.16,y+1.74,.098);f.pan('hairline',t,q,y+.91,y+.95,.105);
    }
   }
  }
  for(const [a0,b,w,d,y]of [[-4.51,-.35,2.2,3.8,13.33],[-1.8,-.4,2.3,3.8,17.1],[-3.5,3.15,3.4,2.4,22.26],[0.65,1.1,2.68,3.43,20.02],[2.1,-2.3,2.5,3.2,13.9],[-3.23,-2.64,3.2,2.2,7.7],[2.19,3.1,2.6,1.8,10.63],[-2.7,.75,2.8,2.2,4.72],[2.63,-1.3,2.1,1.6,2.15]]){
   const r=G(a0,b,w,d);a.prism('white',r,y-.16,y,'flight');
   if(y>3){rails(a,r.slice(0,3),y,'hairline',.16);const z0=map(a0-w*.31,b+d*.27);a.profile('light',...z0,[[.10,y-.28],[.23,y-.44],[.14,y-.65]],12)}
  }
  const itinerary=[
   [-3.88,1.65,2.9,-1.2,.22,2.27,1.43],[2.86,-.48,-2.84,.20,2.27,4.72,1.7],[-3.62,-.03,-.73,-2.5,4.72,6.45,1.57],
   [2.78,2.61,-2.59,-2.30,7.13,9.68,1.54],[-2.91,-1.98,2.42,2.83,9.7,12.23,1.55],[2.66,2.88,-3.96,.05,12.27,14.90,1.62],
   [-3.87,.19,-1.42,-.04,15.10,17.11,1.66],[-1.05,.54,2.81,2.39,17.13,19.98,1.62],[2.33,2.11,-3.84,3.27,20.05,22.25,1.44]
  ];
  for(const [x,z,u,v0,y,b,w]of itinerary)steps(a,map(x,z),map(u,v0),w,y,b);
  for(const [x,z]of [[-5.27,-3.72],[-5.2,4.2],[3.75,3.75],[3.65,-3.73]]){const q=map(x,z);a.beam('white',a.v(q,0),a.v(q,24.2),.26)}
  for(const [i,y]of [5.18,9.84,14.65,19.9,23.8].entries()){
   const [p,q]=[map(-5.55,4.07),map(3.75,4.07)];a.beam('white',a.v(p,y),a.v(q,y),i===4?.38:.2)
  }
  for(let i=0;i<12;i++){const x=-4.8+i*.76,p=map(x,3.89),q=map(x,4.01);a.beam('hairline',a.v(p,14.8),a.v(q,19.94),.048)}
 }
 // 河樂：僅對相交的國家地形底圖材質做局部側界裁切。查高函式與道路/交通參考層不改。
 const Spring=parts.spring;
 const sn=new Float32Array([Spring.x,Spring.z,...geo.spring.axes[0]]);
 const rectCut=geo.spring.cuts.map(([x,z,w,d])=>new Float32Array([x,z,w-.003,d-.003])),shapesPatched=new WeakSet(),cutState={value:0};
 const cutBB=boxOf(Spring.r.map(p=>[p[0]+Spring.x,p[1]+Spring.z]));
 function touches(a,b){return !(a[0]>b[2]||a[2]<b[0]||a[1]>b[3]||a[3]<b[1])}
 function terrainCut(on){
  cutState.value=on?1:0;
  if(!on)return;
  for(const o of m.nationalTerrain?.root?.children||[]){
   if(!o.name.startsWith('臺灣視覺地形 ')||!o.material||Array.isArray(o.material)||shapesPatched.has(o.material))continue;
   const g=o.geometry;if(!g)continue;
   if(!g.boundingBox)g.computeBoundingBox();
   const {min,max}=g.boundingBox;
   if(!touches(cutBB,[min.x+o.position.x,min.z+o.position.z,max.x+o.position.x,max.z+o.position.z]))continue;
   const material=o.material, old=material.onBeforeCompile, key=material.customProgramCacheKey();
   shapesPatched.add(material);
   material.onBeforeCompile=function(sh,r){
    old.call(this,sh,r);
    sh.uniforms.a21TnSpringActive=cutState;sh.uniforms.a21TnSpringFrame={value:sn};
    sh.uniforms.a21TnSpringA={value:rectCut[0]};sh.uniforms.a21TnSpringB={value:rectCut[1]};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 a21TnSpringXZ;').replace('#include <begin_vertex>','#include <begin_vertex>\na21TnSpringXZ = (modelMatrix * vec4(transformed,1.0)).xz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 a21TnSpringXZ;uniform vec4 a21TnSpringFrame;uniform vec4 a21TnSpringA;uniform vec4 a21TnSpringB;uniform float a21TnSpringActive;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(a21TnSpringActive > 0.5){vec2 delta=a21TnSpringXZ-a21TnSpringFrame.xy;vec2 basis=a21TnSpringFrame.zw;vec2 p=vec2(dot(delta,basis),dot(delta,vec2(-basis.y,basis.x)));if(all(lessThan(abs(p-a21TnSpringA.xy),a21TnSpringA.zw))||all(lessThan(abs(p-a21TnSpringB.xy),a21TnSpringB.zw)))discard;}');
   };
   material.customProgramCacheKey=()=>key+'|a21-tn-spring-cut-v1';
   material.needsUpdate=true;
  }
 }
 const builds={literature,weather,spring,longstory};
 const panel=document.createElement('details');panel.className='county-audit';panel.id='tnoldcity-panel';
 panel.innerHTML='<summary>臺南舊城｜州廳、測候所、河樂廣場、南埕衖事</summary><div style="display:flex;flex-wrap:wrap;gap:.4rem"><select id="tnoldcity-select" aria-label="臺南舊城細模定位" style="min-width:0;flex:1 1 135px"></select><button type="button" id="tnoldcity-go" style="min-height:38px">前往</button><button type="button" id="tnoldcity-google" style="min-height:38px">Google 3D 對照</button></div><label style="display:flex;align-items:center;gap:.45rem;min-height:36px"><input type="checkbox" id="tnoldcity-on" checked>顯示四處細模</label><small id="tnoldcity-status" role="status" style="display:block;color:#a5e4e1;line-height:1.5"></small><small id="tnoldcity-info" style="display:block;line-height:1.55;color:#ffe1a3"></small><small><a href="./data/tnoldcity/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">原始資料與精度說明</a></small>';
 (document.getElementById('tncity-panel')||document.getElementById('county-layer-status'))?.after(panel);
 const el=k=>document.getElementById('tnoldcity-'+k),select=el('select');
 for(const [id,[name]]of Object.entries(atlas))select.add(new Option(name,id));
 el('info').textContent=atlas.literature[5];
 function focus(key='literature'){
  if(!Object.hasOwn(atlas,key))key='literature';
  const [name,[lon,lat],height,targetAbove,approach,note]=atlas[key];select.value=key;el('info').textContent=name+'｜'+note;
  panel.open=true;const heightAt=({literature:22,weather:25,spring:7,longstory:19})[key];
  const xy=geo[key].focus||[lon,lat];go({lon:xy[0],lat:xy[1],height,targetAbove,approach,terrainHint:heightAt})
 }
 select.onchange=()=>focus(select.value);el('go').onclick=()=>focus(select.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('on').onchange=()=>update(true);
 let rev=0,next=0,notice='',waiting=0;
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+180;
  const t=m.controls.target,R=m.camera.position.distanceTo(t),active=el('on').checked&&R<880&&!m.studio?.rail?.isolated;
  waiting=0;root.visible=false;
  for(const v of Object.values(parts)){
   const reach=active&&Math.hypot(v.x-t.x,v.z-t.z)<640&&(v.key==='spring'||state?.buildings!==false);
   const g=reach?[ground(v.x,v.z),...v.probe.map(([u,w])=>ground(v.x+u,v.z+w))]:[],base=g[0];
   const k=g.length&&g.every(Number.isFinite)?g.map(y=>Math.round(y*27)).join('/'):'';
   if(reach&&!k)waiting++;
   if(v.stamp!==k){
    const was=!!v.group;
    if(v.group){v.group.traverse(o=>o.geometry?.dispose());v.group.removeFromParent();v.group=null;v.count=0}
    if(k){v.group=attach(v,base,builds[v.key]);v.base=base;root.add(v.group)}
    else v.base=null;
    v.stamp=k;if(was!==!!v.group)rev++;
   }
   if(v.group)root.visible=true;
  }
  terrainCut(!!Spring.group&&root.visible);
  const activeCount=root.children.length, msg=activeCount?'已顯示 '+activeCount+'／4 處；道路與停車沿用臺南市圖層。':el('on').checked?'拉近舊城或選地標定位細模。':'細模已關閉，已還原原始圖層。';
  const status=msg+(waiting?' '+waiting+' 處等候地形。':'');
  if(status!==notice){notice=status;el('status').textContent=status}
 }
 function maskRow(r){
  if(!root.visible||!r?.pts?.length)return false;
  for(const v of Object.values(parts)){
   if(v.key==='spring'||!v.group||!Number.isFinite(r.x)||!Number.isFinite(r.z)||Math.hypot(r.x-v.x,r.z-v.z)>65)continue;
   if(v.id!=null&&String(r.id).replace(/^[wr]/,'')===String(v.id))return true;
   const rp=r.pts.map(([x,z])=>[x-v.x,z-v.z]),j=[r.x-v.x,r.z-v.z];
   if(!inside(j,v.r)||area(rp)>1.26*area(v.r))continue;
   if(rp.filter(q=>(inside(q,v.r)||edgeDistance(q,v.r)<.44)&&!v.holes.some(h=>inside(q,h))).length>=Math.ceil(rp.length*.87))return true;
  }
  return false;
 }
 const can=m.renderer.domElement,ray=new Raycaster();let down;
 can.addEventListener('pointerdown',e=>{if(e.isPrimary!==false)down=[e.clientX,e.clientY]});
 can.addEventListener('pointerup',e=>{
  const p=down;down=null;if(!p||!root.visible||e.isPrimary===false||Math.hypot(e.clientX-p[0],e.clientY-p[1])>5)return;
  const q=can.getBoundingClientRect(),o=[];root.traverseVisible(c=>{if(c.isMesh)o.push(c)});
  ray.setFromCamera(new Vector2((2*(e.clientX-q.left))/q.width-1,1-(2*(e.clientY-q.top))/q.height),m.camera);
  const key=ray.intersectObjects(o,false)[0]?.object.parent.userData.tnoldcity;
  if(atlas[key]){select.value=key;el('info').textContent=atlas[key][0]+'｜'+atlas[key][5];panel.open=true}
 });
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected:select.value,visible:root.visible,waiting,cut:!!cutState.value,models:Object.values(parts).filter(v=>v.group).map(v=>({key:v.key,triangles:v.count,base:v.base})),springCut:cutBB.slice()})}
}
globalThis.A21TnOldCity={install,atlas,geo};
})();
