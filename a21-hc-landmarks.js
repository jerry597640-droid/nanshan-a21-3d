/* A21 public architecture: nine Hsinchu City landmarks. First-party references in data/hc-landmarks/README.md.
 * © OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright
 * Native Three.js exterior approximations, not a reconstruction of Google geometry. */
(()=>{
'use strict';
const atlas={
 eternal:['永恆之丘（大坪頂納骨塔）',156,10,[.81,1.01],'木紋清水模、五層錯疊斜牆與中央天井；依建築師公布 21.6 m 模型，保留周邊原有停車與道路。'],
 school:['關埔國小',200,4,[.71,.99],'田中央設計的開放式低樓層校舍；綠、黃、深灰色群落與覆蓋廊道。只建公開外觀，各棟高度示意。'],
 tra:['新竹火車站',128,6,[.21,-1.12],'德式梯形山牆、拱門、八角時計塔與深色坡屋頂；保留原臺鐵軌道、月台和站前道路。'],
 gate:['竹塹城迎曦門',62,2,[.83,1.02],'石砌門台、留空的中央拱道、紅柱與燕尾翹脊的重簷；維持東門圓環通行。'],
 hall:['新竹州廳',114,7,[.93,.79],'ㄇ字平面、雙柱門廊、兩側小塔樓、紅磚和日式黑瓦；只呈現公開古蹟外觀。'],
 art:['新竹市美術館（原新竹市役所）',74,5,[-.38,1.17],'二層紅磚白飾帶、日式黑瓦與中央車寄，保留長方窗比例。'],
 image:['新竹市影像博物館（有樂館）',79,5,[.75,1.02],'三道拱門、幾何飾帶、淺黃白色洗石子，後部保留樸素材質與戲院量體。'],
 water:['新竹水道取水口展示館',89,3,[.85,1.02],'只建市定古蹟第一、第二唧筒室的公開展館外觀；不含設備、管線或地下空間。'],
 zoo:['新竹市立動物園大象門',88,4,[.71,-.97],'公開入口的洗石子門柱、灰綠象頭與蹲獅，及園內公開景觀的辨識模型。'],
};
const shades={cream:[0xe3dbcc,.91],creamDark:[0xbab1a2,.92],sand:[0xc3b796,.92],stone:[0x9b988c,.97],stoneDark:[0x79776b,.97],concrete:[0xb1a69b,.91],cast:[0xb6afa4,.96],castDark:[0x776e65,.96],timber:[0x8c7360,.95],line:[0xbcb1a4,.92],bronze:[0x66807a,.84],copper:[0x496f67,.7],glass:[0x698e96,.47],wood:[0x7e6254,.85],dark:[0x3a3c36,.91],brick:[0x995747,.95],brickLite:[0xae6b59,.96],joint:[0xb18c7d,.97],tile:[0x474d4f,.83],tileLight:[0x636668,.87],rust:[0xaa5237,.91],rustDark:[0x7f4032,.89],red:[0x9d3e34,.84],green:[0x879d75,.9],mint:[0xa7ba92,.9],yellow:[0xc2af5c,.86],schoolGray:[0x788077,.92],grass:[0x759071,.98],water:[0x71969a,.48],black:[0x292d2c,.94],white:[0xf0ede5,.89]};

const geo={"eternal":{"origin":[120.92712951343692,24.780827308709856],"parts":[{"id":"w1013253850","role":"main","rings":[[[120.9267878,24.7806907],[120.9270854,24.7804907],[120.9274712,24.780964],[120.9271737,24.7811639],[120.9267878,24.7806907]]],"origin":[0.0,0.0],"axes":[0.5965009880698955,-0.8026123418136792],"replace":true}]},"school":{"origin":[121.01464904481281,24.78891931116649],"parts":[{"id":"w1230260813","role":"classB","rings":[[[121.014125,24.7885329],[121.0141362,24.7882419],[121.0142426,24.7882251],[121.0142463,24.7881757],[121.014172,24.7881262],[121.0142302,24.7880375],[121.0143267,24.7880981],[121.0145247,24.7883127],[121.0146373,24.7885262],[121.0145089,24.7885547],[121.0143748,24.7882834],[121.0142951,24.7883065],[121.0142611,24.7885238],[121.0143018,24.7886071],[121.0145548,24.7886487],[121.0146125,24.7887473],[121.0146363,24.788906],[121.0147568,24.7890709],[121.014862,24.7890987],[121.0150572,24.7893915],[121.0151065,24.7893422],[121.0151065,24.7892774],[121.0149469,24.7890524],[121.0148417,24.7890216],[121.0147025,24.7887735],[121.0148467,24.7887273],[121.0149367,24.7889369],[121.0150029,24.7889292],[121.0151744,24.7891511],[121.015171,24.7892297],[121.0152355,24.7893113],[121.0152745,24.7893175],[121.0152745,24.7893822],[121.0152338,24.7893807],[121.015227,24.7894485],[121.0151268,24.7894439],[121.0149629,24.7895582],[121.0149339,24.7896095],[121.0148356,24.7896288],[121.0146615,24.7896701],[121.0146452,24.7896192],[121.0145975,24.7895886],[121.0145537,24.7895789],[121.0145436,24.7895483],[121.0145146,24.7895309],[121.0145088,24.7894815],[121.0146638,24.7895147],[121.0148182,24.7895157],[121.0149333,24.7894438],[121.0148064,24.7892292],[121.0147003,24.7892164],[121.0147008,24.7892822],[121.0145779,24.7892771],[121.0145421,24.7890284],[121.0144802,24.7889733],[121.0144926,24.7889239],[121.0145643,24.7888846],[121.0145086,24.7888093],[121.0144666,24.7888306],[121.0144035,24.7887318],[121.0143354,24.7887318],[121.0141956,24.7887857],[121.0141683,24.7887722],[121.014125,24.7885329]]],"origin":[0.0,0.0],"axes":[0.576022146432003,-0.8174340871408948],"replace":true},{"id":"r16809441","role":"classC","rings":[[[121.0133947,24.7890022],[121.0134094,24.7889255],[121.0135104,24.7889321],[121.013538,24.7888688],[121.0137087,24.7888201],[121.0138484,24.7887804],[121.0138723,24.7886369],[121.0140064,24.7886553],[121.0140211,24.7888437],[121.0139293,24.7888521],[121.0139917,24.7889438],[121.0139311,24.7889922],[121.0139201,24.789204],[121.0139991,24.7894358],[121.013946,24.7894623],[121.0139054,24.7894825],[121.0138962,24.7895542],[121.0137566,24.7895692],[121.0136647,24.7895075],[121.0136611,24.7894191],[121.0136188,24.7893174],[121.0135894,24.7893291],[121.0135288,24.7892023],[121.013459,24.7891206],[121.0134535,24.7890105],[121.0133947,24.7890022]],[[121.0135986,24.7891239],[121.0136849,24.789219],[121.013775,24.7893991],[121.0138154,24.7894041],[121.0138374,24.7893641],[121.0138191,24.789259],[121.0137621,24.789194],[121.0137952,24.7891339],[121.0138099,24.7890606],[121.0137841,24.7889805],[121.013696,24.7890272],[121.013628,24.7890405],[121.0135986,24.7891239]]],"origin":[-89.73443151641902,-20.112184075389994],"axes":[0.4379735693688763,-0.8989878489358385],"replace":true},{"id":"w1230260811","role":"classD","rings":[[[121.0134259,24.7885969],[121.0134516,24.7884952],[121.0135729,24.7884668],[121.0136225,24.7883784],[121.0137162,24.7883551],[121.0137529,24.7884401],[121.0138191,24.7884151],[121.0138282,24.78828],[121.0139146,24.7882767],[121.0139311,24.7884118],[121.0138466,24.7884184],[121.0138778,24.7885218],[121.0137107,24.7887587],[121.0137087,24.7888201],[121.013538,24.7888688],[121.0136078,24.7887537],[121.0135545,24.7886636],[121.0134259,24.7885969]]],"origin":[-97.65219130316893,40.127839587419345],"axes":[0.8855203591403189,0.4646005742011095],"replace":true},{"id":"w1230260814","role":"gym","rings":[[[121.0138721,24.7896852],[121.0139992,24.7895397],[121.013946,24.7894623],[121.0139991,24.7894358],[121.014048,24.7894749],[121.014163,24.7894717],[121.014281,24.7893972],[121.0143358,24.789491],[121.0144653,24.7894608],[121.0145088,24.7894815],[121.0145146,24.7895309],[121.0144442,24.7895211],[121.0142902,24.7895866],[121.0142015,24.7896264],[121.0141015,24.7896395],[121.0140519,24.7897207],[121.0139454,24.789765],[121.0138721,24.7896852]]],"origin":[-51.15511201823608,-71.46824343343505],"axes":[0.9115515426930324,0.4111858278369434],"replace":true}]},"tra":{"origin":[120.97164143377853,24.801596332085374],"parts":[{"id":"w293504390","role":"main","rings":[[[120.9709971,24.8013039],[120.9710652,24.8012121],[120.9710792,24.8011931],[120.9712804,24.8013077],[120.9715485,24.8014604],[120.9716978,24.8015454],[120.972279,24.8018764],[120.972263,24.8019016],[120.9722459,24.8019286],[120.9722171,24.8019118],[120.9721517,24.8019829],[120.9718048,24.8017789],[120.9716948,24.8017112],[120.9715183,24.8016079],[120.97138,24.8015269],[120.9712019,24.801422],[120.9709971,24.8013039]]],"origin":[0.0,0.0],"axes":[0.848139253074381,-0.5297733547418472],"replace":true}]},"gate":{"origin":[120.97025599999999,24.804210850000004],"parts":[{"id":"w288147742","role":"main","rings":[[[120.9702083,24.8041562],[120.9703014,24.8041546],[120.9703037,24.8042655],[120.9702106,24.8042671],[120.9702083,24.8041562]]],"origin":[0.0,0.0],"axes":[0.018905939062171907,-0.9998212667613035],"replace":true}]},"hall":{"origin":[120.96904596294556,24.806804162236116],"parts":[{"id":"w288160281","role":"main","rings":[[[120.9685619,24.8071609],[120.968858,24.8067781],[120.9687979,24.8067397],[120.9688516,24.8066702],[120.9689099,24.8067074],[120.9692071,24.8063231],[120.9697186,24.8066491],[120.9696461,24.8067429],[120.9692701,24.8065033],[120.9690556,24.8067807],[120.9691226,24.8068234],[120.969062,24.8069019],[120.9689964,24.80686],[120.9687769,24.8071438],[120.9689949,24.8072827],[120.968915,24.8073859],[120.9685619,24.8071609]]],"origin":[0.0,0.0],"axes":[0.6825095299072076,0.7308766938313483],"replace":true}]},"art":{"origin":[120.97013599032368,24.80629147758541],"parts":[{"id":"w297545846","role":"main","rings":[[[120.9699881,24.8062628],[120.9700601,24.8061718],[120.9702857,24.8063197],[120.9702074,24.8064107],[120.9699881,24.8062628]]],"origin":[0.0,0.0],"axes":[0.8039609363841375,-0.594682110684642],"replace":true}]},"image":{"origin":[120.96946026898284,24.804828576494035],"parts":[{"id":"w340642668","role":"main","rings":[[[120.9692876,24.8048233],[120.9693909,24.804687],[120.9696316,24.8048322],[120.9695311,24.804971],[120.9692876,24.8048233]]],"origin":[0.0,0.0],"axes":[0.8325842652466655,-0.5538984033770724],"replace":true}]},"water":{"origin":[120.99353347381609,24.8056255980737],"parts":[{"id":"inferredA","role":"houseA","rings":[[[120.99359035491943,24.805663637665297],[120.99361717700958,24.805697723988597],[120.99362790584564,24.80568798504004],[120.99351525306702,24.80554677019996],[120.99345624446869,24.805590595512367],[120.99354207515717,24.805697723988597],[120.99359035491943,24.805663637665297]]],"origin":[0.0,0.0],"axes":[0.5882105688742996,-0.8087078129117913],"replace":false},{"id":"inferredB","role":"houseB","rings":[[[120.99382102489471,24.805488336425974],[120.99387466907501,24.805522422797477],[120.99391758441925,24.805463989012022],[120.99386394023895,24.80543477210896],[120.99382102489471,24.805488336425974]]],"origin":[33.92864795048922,16.37658798860331],"axes":[0.5563977471724498,0.8309160889893893],"replace":false}]},"zoo":{"origin":[120.97968,24.80153],"parts":[{"id":"n7394842247","role":"arch","rings":[[[120.97963631374901,24.801511255542877],[120.97972804144018,24.801525611797278],[120.97972368625099,24.801548744457122],[120.97963195855982,24.80153438820272],[120.97963631374901,24.801511255542877]]],"origin":[0.0,0.0],"axes":[0.9855847669418192,-0.16918234887907221],"replace":false},{"id":"w791027393","role":"fountain","rings":[[[120.9797129,24.8013655],[120.9797165,24.8013527],[120.9797245,24.8013417],[120.9797359,24.8013335],[120.9797496,24.8013291],[120.9797641,24.8013288],[120.9797779,24.8013328],[120.97979,24.801341],[120.9797984,24.8013523],[120.9798022,24.8013655],[120.9798011,24.801379],[120.979795,24.8013915],[120.9797848,24.8014015],[120.9797715,24.8014078],[120.9797566,24.8014098],[120.9797419,24.8014072],[120.9797293,24.8014007],[120.9797196,24.8013908],[120.979714,24.8013786],[120.9797129,24.8013655]]],"origin":[7.833919558350999,17.823098093466072],"axes":[0.9957859317102823,0.09170811418781293],"replace":false}]}};
const tau=2*Math.PI, hypot=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]), mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const boxOf=p=>[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))];
const area=p=>Math.abs(p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))*.5;
const circle=(x,z,r,n=24,rot=0,s=1)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(rot+i*tau/n),z+s*r*Math.sin(rot+i*tau/n)]);
const rect=(x,z,w,h)=>[[x-w/2,z-h/2],[x+w/2,z-h/2],[x+w/2,z+h/2],[x-w/2,z+h/2]];
function inside([x,z],rr){let b=false;for(let i=0,j=rr.length-1;i<rr.length;j=i++){const [a,h]=rr[i],[c,e]=rr[j];if((h>z)!==(e>z)&&x<(c-a)*(z-h)/(e-h)+a)b=!b}return b}
function edgeDistance(p,rr){let d=Infinity;for(let i=0;i<rr.length;i++){const a=rr[i],b=rr[(i+1)%rr.length],s=hypot(a,b);if(!s)continue;const t=((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(s*s);d=Math.min(d,hypot(p,mix(a,b,Math.min(Math.max(t,0),1))))}return d}
const avg=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0]);
const sweep=(r,step=4)=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.max(1,Math.ceil(hypot(a,b)/step));return Array.from({length:n},(_,k)=>mix(a,b,k/n))});
function install(api,{go,grade,state,hsr}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Raycaster,Vector2}=api;
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('hc'))return county?.ids.includes('hs')&&hsr?{focus(k){if(k!=='hsr')return false;hsr.focus('1030',false);return true;},update(){},revision:()=>0,maskRow:()=>false}:null;
 const root=new Group();root.name='新竹市｜九處公共地標精細外觀';root.visible=false;m.scene.add(root);
 const mat=Object.fromEntries(Object.entries(shades).map(([k,[color,roughness]])=>[k,new MeshStandardMaterial({color,roughness,metalness:/bronze|copper/.test(k)?.24:0,side:2,polygonOffset:/joint|line/.test(k),polygonOffsetFactor:-1,polygonOffsetUnits:-1})]));
 const ground=(x,z)=>{const y=grade(x,z);return Number.isFinite(y?.y)&&!String(y.key).endsWith(':flat')?y.y:NaN};
 const parts=Object.entries(geo).flatMap(([key,entry])=>{
  const [x,z]=api.geoToWorld(...entry.origin);
  return entry.parts.map((p,i)=>{
   const r=p.rings.map(rr=>rr.slice(0,-1).map(q=>api.geoToWorld(...q)).map(([a,b])=>[a-x,b-z]));
   const ox=p.origin[0],oz=p.origin[1],[u,w]=p.axes;
   const P=(a,b)=>[ox+a*u-b*w,oz+a*w+b*u],U=([a,b])=>[(a-ox)*u+(b-oz)*w,-(a-ox)*w+(b-oz)*u];
   const box=boxOf(r[0].map(U));
   return {key,i,name:atlas[key][0],x,z,r:r[0],holes:r.slice(1),id:p.id,role:p.role,stamp:'',group:null,base:null,probe:sweep(r[0],6),count:0,P,U,box,ox,oz,area:area(r[0]),replace:p.replace!==false}
  })
 });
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

 function local(p,b){
  const [a,e,c,d]=p.box,w=c-a,D=d-e,x0=(a+c)/2,z0=(e+d)/2,{P}=p;
  const v=(x,y,z)=>{const [a,c]=P(x,z);return [a,y,c]},R=(x,z,w,d)=>rect(x,z,w,d).map(q=>P(...q)),
   C=(x,z,r,n=24,s=1)=>circle(x,z,r,n,0,s).map(q=>P(...q));
  const box=(k,x,z,w,d,lo,hi,t=k)=>b.prism(k,R(x,z,w,d),lo,hi,t);
  const beam=(k,x,y,z,X,Y,Z,t)=>b.beam(k,v(x,y,z),v(X,Y,Z),t);
  const disk=(k,x,z,rs,n=20)=>{const H=rs.map(([rx,rz,y])=>[C(x,z,1,n).map(q=>{const [a,c]=p.U(q);return P(x+(a-x)*rx,z+(c-z)*rz)}),y]);for(let i=1;i<H.length;i++)b.link(k,H[i-1][0],H[i-1][1],H[i][0],H[i][1]);b.mesh(k,H.at(-1)[0],H.at(-1)[1])};
  const strip=(k,x,z,w,d,y)=>b.mesh(k,R(x,z,w,d),y);
  function hip(x,z,W,L,y,h,k='tile',style='hip',tiles=true){
   if(W<.3||L<.3)return;
   const E=R(x,z,W,L),G=R(x,z,W*(style==='gable'?1:.70),Math.max(.01,L*.016));
   b.link(k,E,y,G,y+h);b.mesh(k,G,y+h);
   for(let i=0;i<4;i++)b.beam('tileLight',b.v(E[i],y),b.v(E[(i+1)%4],y),.11);
   beam('tileLight',x-W*(style==='gable'?.5:.35),y+h+.035,z,x+W*(style==='gable'?.5:.35),y+h+.035,z,.15);
   if(tiles)for(let i=1,n=Math.min(Math.floor(W/.6),48);i<n;i++){const u=i/n-.5;for(const j of [-1,1])beam('tileLight',x+W*u,y+.025,z+j*L*.496,x+W*.70*u,y+h+.026,z+j*L*.008,.04)}
  }
  function walls(wall,sill,style,ys,opts={}){
   const bot=opts.bot??.17,top=opts.top??ys.at(-1)+2.85;
   b.wall(wall,p.r,bot,top);
   for(let i=0;i<p.r.length;i++){
    let u=p.r[i],v=p.r[(i+1)%p.r.length];const cen=avg(p.r),tx=(u[0]+v[0])/2,tz=(u[1]+v[1])/2;
    if(inside([tx+(v[1]-u[1])*.008,tz-(v[0]-u[0])*.008],p.r)) [u,v]=[v,u];
    const f=b.facade(u,v);if(f.L<2.2)continue;
    if(opts.detail?.(u,v)===false)continue;
    for(const y of [bot+.52,...ys.map(y=>y+2.20),top-.23])f.pan(sill,0,f.L,y,y+.16,.048);
    if(opts.brick)for(let y=bot+.30;y<top-.18;y+=.31)f.pan('joint',0,f.L,y,y+.012,.010);
    const n=Math.max(1,Math.min(28,Math.round(f.L/(opts.pitch??2.85))));
    for(let j=0;j<n;j++){
     const m=(j+.5)*f.L/n,size=Math.min(f.L/n*.53,opts.ww??1.31);
     for(const y of ys){
      if(style==='arch'){f.arch('glass',m,size,y,y+1.26,.40,.045);f.archTrim(sill,m,size,y,y+1.26,.40,.054,.13)}
      else {
       f.pan(sill,m-size*.56,m+size*.56,y-.10,y+1.75,.031);
       f.pan('glass',m-size*.47,m+size*.47,y,y+1.59,.045);
       f.pan(opts.mullion??'dark',m-.036,m+.036,y,y+1.59,.056);
       for(const l of [0,.56,1.59])f.pan(opts.mullion??sill,m-size*.52,m+size*.52,y+l-.032,y+l+.032,.059);
      }
     }
    }
   }
  }
  return {a,e,c,d,w,D,x0,z0,v,R,C,box,beam,disk,strip,hip,walls,P};
 }
 function eternal(p,b){
  const {w,D,x0,z0,R,box,beam}=local(p,b),u=Math.min(w,D),N=5;
  const sq=(t,z=0)=>R(x0,z0+z,w*t,D*t),h0=.13;
  b.wall('castDark',p.r,-.8,h0+.24);
  for(let i=0;i<N;i++){
   const y0=h0+i*3.72,yy=y0+3.40,t0=.71+(i===0?.07:i*.009),t1=.83+i*.036;
   const a=sq(t0,i*.12),c=sq(t1,i*.12);
   b.link(i%2?'concrete':'cast',a,y0,c,yy);
   const t=i===4?.985:t1-.015;
   b.link('line',c,yy,sq(t,i*.12),yy+.16);
   b.mesh('castDark',sq(t,i*.12),yy+.16,[sq(t0-.012,i*.12)]);
   if(i<4){
    const f=sq(t0,i*.12),g=sq(t0+.003,i*.12);
    b.link('castDark',g,yy-.38,f,yy+.38);
   }
   for(let j=0;j<4;j++){
    const cc=c[j],dd=c[(j+1)%4],aa=a[j],bb=a[(j+1)%4];
    for(let q=.11;q<.96;q+=.095){
     const start=mix(aa,bb,q),end=mix(cc,dd,q);
     const h=hypot(start,end);if(h<.03)continue;
     b.beam(i%2?'castDark':'line',b.v(mix(start,end,.12),y0+.39),b.v(mix(start,end,.97),yy-.08),.025);
    }
   }
  }
  // Butterfly-like upper edge and open top lightwell, no funerary interior.
  b.link('concrete',sq(.985,.48),18.30,sq(1.026,.48),21.60);
  const roof=sq(1.026,.48),hole=R(x0,z0,u*.19,u*.19);
  b.link('tile',roof,21.6,hole,19.95);b.wall('castDark',hole,18.60,19.95);
  for(const x of [-1,1])for(const y of [-1,1])beam('line',x0+x*u*.096,19.97,z0+y*u*.096,x0+x*w*.512,21.61,z0+y*D*.512,.09);
  const z=z0+D*.39;
  box('castDark',x0,z,w*.35,2.2,.09,4.0);
  box('glass',x0,z+1.04,w*.26,.115,.25,3.65);
  for(let i=-3;i<=3;i++)box('concrete',x0+i*w*.041,z+1.12,.17,.2,.26,3.69);
 }
 function school(p,b){
  const {w,D,x0,z0,box,walls,beam,R}=local(p,b);
  const h=p.role==='gym'?12.9:p.role==='classB'?10.6:p.role==='classC'?8.8:p.role==='classD'?6.5:8.2;
  const colors={gym:'schoolGray',classB:'mint',classC:'yellow',classD:'green'};const skin=colors[p.role]||'mint';
  walls(skin,'cream','square',[1.0,4.25,...(h>9.5?[7.35]:[])],{top:h,pitch:p.role==='gym'?4.8:3.2,ww:2.06,mullion:'schoolGray'});
  b.mesh(p.role==='gym'?'schoolGray':'green',p.r,h,[...p.holes]);
  for(let i=0;i<p.r.length;i++){const a=p.r[i],c=p.r[(i+1)%p.r.length];b.beam('cream',b.v(a,h+.02),b.v(c,h+.02),.18);b.beam('schoolGray',b.v(a,3.05),b.v(c,3.05),.16)}
  if(p.role!=='gym'&&w>12&&D>7){
   const roofPatch=R(x0,z0,w*.32,D*.18);
   if(roofPatch.every(pt=>inside(pt,p.r)))b.prism('schoolGray',roofPatch,h-.01,h+1.2,'cream');
  }
 }
 function tra(p,b){
  const {w,D,x0,z0,a,c,box,hip,walls,P,strip,beam}=local(p,b);
  walls('cream','creamDark','arch',[1.54,5.30],{top:8.4,ww:1.81,pitch:4.05});
  b.mesh('tileLight',p.r,8.43,p.holes);
  // The source station is long and jogged; a contained ridge follows each continuous run.
  const roofBox=(u,dZ,L,W)=>{const rr=rect(u,dZ,L,W).map(q=>P(...q));if(rr.every(t=>inside(t,p.r)))hip(u,dZ,L,W,8.40,3.50,'tile','hip')};
  for(let i=-2;i<=2;i++)roofBox(x0+w*.166*i,z0,w*.166,D*.75);
  // Station front faces the road, with a distinct stepped Dutch/German gable and clock lantern.
  const front=frontFace(p);const F=b.facade(front[0],front[1]);const m=F.L*.51;
  for(let j=-1;j<=1;j++){const k=m+j*2.55;F.arch('dark',k,2.17,.25,3.34,1.06,.115);F.archTrim('creamDark',k,2.17,.25,3.34,1.06,.132,.24);}
  for(const r of [-1,1]){const v=F.q(m+r*3.95,0,1.25);b.block('creamDark',v[0],v[2],1.04,1.04,.19,5.1)}
  const place=F.q(m,0,-2.75);const [tx,tz]=p.U([place[0],place[2]]);
  for(let i=0;i<6;i++)box('cream',tx,tz,8.72-i*1.06,7.05-i*.51,8.25+i*.63,9.04+i*.63,'creamDark');
  box('creamDark',tx,tz,5.04,5.04,11.45,14.4);
  const shot=RClock(tx,tz);
  function RClock(tx,tz){
   const {disk}=local(p,b);disk('tile',tx,tz,[[3.22,3.22,13.68],[2.12,2.12,16.25],[1.43,1.43,17.7]],8);
   disk('cream',tx,tz,[[1.37,1.37,17.66],[1.37,1.37,19.30]],8);
   disk('copper',tx,tz,[[1.73,1.73,19.23],[1.14,1.14,20.22],[.52,.52,21.58],[.09,.09,22.56]],8);
   // Clock faces at the four public elevations.
   for(let i=0;i<4;i++){
    const aa=i*Math.PI/2,z1=Math.cos(aa),x1=Math.sin(aa),X=tx+x1*1.45,Z=tz+z1*1.45;
    const point=(a,r)=>[X+z1*r*Math.cos(a),18.46+r*Math.sin(a),Z-x1*r*Math.cos(a)];
    const f=([x,y,z])=>{const [a,c]=P(x,z);return [a,y,c]};
    for(let i=0;i<24;i++)b.tri('white',f([X,18.46,Z]),f(point(i*tau/24,.46)),f(point((i+1)*tau/24,.46)));
    for(const [a,r] of [[.35,.32],[1.9,.26]]){const v=point(a,r);beam('dark',X,18.46,Z,v[0],v[1],v[2],.036)}
   }
  }
 }
 function frontFace(p){
  // Favours a substantial public facing edge, never a point or rear traffic aisle.
  const [fx,fz]=atlas[p.key][3],r=p.r;
  let winner=null,best=-Infinity;
  for(let i=0;i<r.length;i++){
   let a=r[i],c=r[(i+1)%r.length],d=hypot(a,c);if(d<1.1)continue;
   const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;
   if(inside([mx+(c[1]-a[1])*.008,mz-(c[0]-a[0])*.008],r))[a,c]=[c,a];
   const out=[(c[1]-a[1])/d,(a[0]-c[0])/d],score=(out[0]*fx+out[1]*fz)*Math.min(24,d)+.14*(mx*fx+mz*fz);
   if(score>best){winner=[a,c];best=score}
  }
  return winner||[r[0],r[1]];
 }
 function gate(p,b){
  const {w,D,x0,z0,P,v,box,beam,R}=local(p,b);
  const W=w*.5,L=D*.5,pc=(x,y,z)=>v(x0+x,y,z0+z);
  const H=5.75,aw=Math.min(1.38,W*.57),sh=2.54,ah=1.26;
  // Two opposing masonry faces and the curved tunnel roof, genuinely open at street level.
  for(const s of [-1,1]){
   const z=L*s;
   for(const m of [-1,1])b.quad('stone',pc(m*W,-1.25,z),pc(m*aw,-1.25,z),pc(m*aw,sh,z),pc(m*W,sh,z));
   for(let i=0;i<25;i++){
    const t=i*Math.PI/25,q=(i+1)*Math.PI/25,Q=t=>pc(Math.cos(t)*aw,sh+Math.sin(t)*ah,z),S=t=>pc(Math.cos(t)*aw+Math.cos(t)*.17,sh+Math.sin(t)*(ah+.17),z+s*.035);
    b.quad('stone',Q(t),Q(q),pc(aw*Math.cos(q),H,z),pc(aw*Math.cos(t),H,z));
    b.quad('stoneDark',Q(t),S(t),S(q),Q(q));
   }
   for(const m of [-1,1])b.quad('stone',pc(m*W,sh,z),pc(m*aw,sh,z),pc(m*aw,H,z),pc(m*W,H,z));
   for(let i=0;i<13;i++){
    const y=.27+i*.414;
    for(const u of [-1,1])beam('stoneDark',x0+u*(y<sh?aw+.02:y>4.04?0:aw+.08),y,z0+z+s*.014,x0+u*W,y,z0+z+s*.014,.021)
   }
  }
  for(let i=0;i<24;i++){
   const a=i*Math.PI/24,e=(i+1)*Math.PI/24;
   b.quad('stoneDark',pc(Math.cos(a)*aw,sh+Math.sin(a)*ah,-L),pc(Math.cos(e)*aw,sh+Math.sin(e)*ah,-L),pc(Math.cos(e)*aw,sh+Math.sin(e)*ah,L),pc(Math.cos(a)*aw,sh+Math.sin(a)*ah,L));
  }
  for(const s of [-1,1]){
   b.quad('stone',pc(W*s,-1.25,-L),pc(W*s,-1.25,L),pc(W*s,H,L),pc(W*s,H,-L));
   b.quad('stoneDark',pc(aw*s,-1.25,-L),pc(aw*s,-1.25,L),pc(aw*s,sh,L),pc(aw*s,sh,-L));
  }
  box('stone',x0,z0,w*1.012,D*1.012,H-.19,H);
  box('stone',x0,z0,w*.91,D*.91,H,H+.21);
  const outer=R(x0,z0,w*.93,D*.94),inner=R(x0,z0,w*.79,D*.79);
  b.wall('rustDark',outer,H,H+.52);b.wall('rustDark',inner,H+.2,H+.52);b.mesh('rust',outer,H+.52,[inner]);
  box('cream',x0,z0,w*.57,D*.50,H+.16,8.89);
  for(const s of [-1,1])for(let j=-2;j<=2;j++){
   const x=x0+j*w*.145,z=z0+j*D*.132;
   box('red',x,z0+s*D*.326,.24,.25,H+.2,9.14);
   box('red',x0+s*w*.365,z,.24,.25,H+.2,9.14);
  }
  function eaves(W,L,y,h){
   const outer=R(x0,z0,W,L),mid=R(x0,z0,W*.81,L*.78),up=R(x0,z0,W*.43,L*.44),hi=R(x0,z0,W*.36,L*.018);
   b.link('rustDark',outer,y+.075,mid,y+h*.11);b.link('rust',mid,y+h*.11,up,y+h*.65);b.link('rust',up,y+h*.65,hi,y+h);
   for(let i=0;i<4;i++){
    const j=(i+1)%4;
    for(let k=0;k<12;k++){
      const a=k/12,p=mix(outer[i],outer[j],a),q=mix(mid[i],mid[j],a),r=mix(up[i],up[j],a);
      b.beam('rustDark',b.v(p,y+.085),b.v(q,y+h*.11+.016),.035);b.beam('rustDark',b.v(q,y+h*.11+.017),b.v(r,y+h*.65+.015),.035);
    }
   }
   const A=hi[0],B=hi[1];b.beam('rustDark',b.v(A,y+h+.10),b.v(B,y+h+.10),.14);
   for(const s of [-1,1])beam('rust',x0+s*W*.16,y+h+.10,z0,x0+s*W*.22,y+h+.47,z0,.14);
  }
  eaves(w*.96,D*.96,9.03,1.02);
  box('red',x0,z0,w*.48,D*.443,9.63,10.38);
  eaves(w*.73,D*.74,10.35,1.63);
 }
 function hall(p,b){
  const {w,D,x0,z0,P,R,box,hip,walls,beam}=local(p,b);
  // Entire source U footprint kept; small roof runs are inset and clipped to selected parts.
  walls('brick','stone','arch',[1.37,5.55],{top:8.80,pitch:3.72,brick:true,ww:1.37});
  b.mesh('tile',p.r,8.79,p.holes);
  const inRoof=(x,z,W,L)=>R(x,z,W,L).every(k=>inside(k,p.r));
  for(const s of [-1,1]){
   let pos=x0+s*w*.383,dep=D*.76,wd=w*.185,step=z0;
   if(inRoof(pos,step,wd,dep))hip(pos,step,wd,dep,8.77,3.6,'tile');
  }
  const f=b.facade(...frontFace(p));
  const origin=f.q(f.L*.49,0,-4),[tx,tz]=p.U([origin[0],origin[2]]);
  for(let i=-3;i<=3;i++){
   const xx=tx+i*w*.104,L=w*.104,depth=D*.20;
   if(inRoof(xx,tz,L,depth))hip(xx,tz,L,depth,8.8,2.63,'tile','gable');
  }
  const px=Math.min(9,f.L*.43);
  if(f.L>5){
   const M=f.L*.49;
   f.arch('dark',M,Math.min(px,3.08),.11,4.2,.58,.03);f.archTrim('stone',M,Math.min(px,3.08),.11,4.2,.58,.06,.15);
   const pod=f.q(M,0,.79),[vx,vz]=p.U([pod[0],pod[2]]);
   box('stone',vx,vz,px,2.35,.07,.34);
   for(const s of [-1,1]){const Q=f.q(M+s*px*.37,0,1.01);b.block('stoneDark',Q[0],Q[2],.60,.60,.23,5.8);const w=f.q(M+s*(px*.51+1),0,-.96),[x,z]=p.U([w[0],w[2]]);
    box('brick',x,z,3.2,4.12,6.45,11.73,'stone');
    hip(x,z,3.54,4.42,11.72,1.61,'tile');
   }
   box('stone',vx,vz,px+.13,2.47,5.72,6.28);
  }
 }
 function art(p,b){
  const {w,D,x0,z0,P,box,hip,walls,beam}=local(p,b);
  walls('brick','creamDark','square',[1.34,4.91],{top:7.59,pitch:2.86,brick:true,ww:1.08,mullion:'creamDark'});
  hip(x0,z0,w+.65,D+.5,7.54,3.10,'tile');
  const front=b.facade(...frontFace(p)),M=front.L*.49,pc=(x,d)=>front.q(x,0,d);
  if(front.L>7){
   const wid=Math.min(6.34,front.L*.30),e=pc(M,1.14),[x,z]=p.U([e[0],e[2]]);
   box('cream',x,z,wid+.18,2.59,3.97,4.39);
   box('stone',x,z,wid+.31,2.62,-.08,.22);
   for(const s of [-1,1]){
    const q=pc(M+s*wid*.42,1.84),[a,c]=p.U([q[0],q[2]]);
    box('creamDark',a,c,.41,.42,.24,4.01);
   }
   front.arch('dark',M,2.18,.32,2.77,.45,.074);front.archTrim('cream',M,2.18,.32,2.77,.45,.10,.14);
   hip(x,z,wid+.28,2.97,4.36,1.04,'tile');
  }
 }
 function image(p,b){
  const {w,D,x0,z0,R,walls,hip,box}=local(p,b);
  walls('sand','stoneDark','square',[1.22,5.25],{top:9.15,pitch:3.42,ww:1.01});
  b.mesh('tile',p.r,9.15);
  const F=b.facade(...frontFace(p)),M=F.L*.50,step=Math.min(3.34,F.L*.186),arw=step*.78;
  for(let j=-1;j<=1;j++){
   const x=M+j*step;
   F.arch('sand',x,arw*1.05,.21,3.17,.64,.067);F.arch('dark',x,arw,.25,3.13,.62,.079);F.archTrim('cream',x,arw,.25,3.13,.62,.085,.105);
   F.pan('cream',x-arw*.52,x+arw*.52,4.17,4.29,.09);
  }
  for(let i=-2;i<=2;i++){
   const x=M+i*step*.65;
   for(const y of [5.03,7.48])F.pan('cream',x-.57,x+.57,y,y+.08,.06);
   F.pan('cream',x-.57,x+.57,8.42,8.84,.085);
   F.pan('stoneDark',x-.20,x+.20,8.51,8.75,.092);
  }
  F.pan('cream',0,F.L,9.06,9.40,.092);
  F.pan('sand',Math.max(0,M-step*2.06),Math.min(F.L,M+step*2.06),9.40,9.80,.065);
 }
 function water(p,b){
  const {w,D,x0,z0,box,walls,hip,beam}=local(p,b);
  const A=p.role==='houseA', H=A?7.18:5.38;
  walls('stone','creamDark','square',[1.07,...(A?[5.22]:[])],{top:H,pitch:A?4.1:2.4,ww:A?1.52:1.07,mullion:'wood'});
  if(A){b.mesh('castDark',p.r,H);b.wall('stoneDark',p.r,H-.02,H+.36)}
  else hip(x0,z0,w+.28,D+.31,H,1.50,'tile');
  const F=b.facade(...frontFace(p)),q=F.L*.51;
  if(F.L>4){
   F.pan('wood',q-.93,q+.93,.13,3.56,.087);
   F.pan('glass',q-.73,q+.73,.39,3.35,.098);
   F.pan('wood',q-.035,q+.035,.35,3.43,.102);
   F.pan('cream',q-1.02,q+1.02,3.62,3.74,.089);
  }
 }
 function zoo(p,b){
  const {w,D,x0,z0,R,P,v,box,beam,disk,C}=local(p,b);
  if(p.role==='fountain'){
   const r=Math.min(w,D)*.50,open=C(x0,z0,r*.86),outer=C(x0,z0,r);
   b.wall('stone',outer,-.55,.48);b.wall('stoneDark',open,.15,.48);b.mesh('stone',outer,.48,[open]);b.mesh('water',open,.32);
   disk('stone',x0,z0,[[r*.23,r*.23,.15],[r*.23,r*.23,.69],[r*.11,r*.11,.93],[r*.09,r*.09,1.17]],20);
   return;
  }
  if(p.role==='gazebo'){
   b.prism('stoneDark',p.r,-.4,1.34);
   const outer=C(x0,z0,Math.min(w,D)*.5,16);const top=C(x0,z0,1.1,16);
   b.link('dark',outer,1.34,top,4.02);
   for(let i=0;i<16;i++){b.beam('stoneDark',b.v(outer[i],1.32),b.v(top[i],4.03),.06)}
   return;
  }
  const pillars=[-w*.31,w*.31];
  for(const s of [-1,1]){
   const x=x0+s*w*.31,z=z0-.19;
   box('stoneDark',x,z,1.6,1.36,-.45,.25);
   box('stone',x,z,1.43,1.22,.24,3.41);
   box('creamDark',x,z,1.52,1.29,3.31,3.57);
   box('stone',x,z,1.56,1.33,3.56,3.79);
   box('stone',x+s*1.46,z,1.68,1.47,-.37,2.10);
   box('stoneDark',x+s*1.46,z,1.79,1.53,2.06,2.25);
   // Sculptural silhouettes only: cast grey-green elephant heads, ears, curved trunks and crouched lions.
   disk('bronze',x,z+.61,[[.34,.27,2.29],[.43,.34,2.76],[.46,.36,3.12],[.32,.32,3.37],[.13,.12,3.48]],16);
   for(const k of [-1,1])disk('bronze',x+k*.42,z+.64,[[.20,.095,2.49],[.21,.13,2.91],[.23,.13,3.20],[.12,.10,3.36]],12);
   let xw=x,zs=z+.90,y=2.79;
   for(let i=1;i<=13;i++){
    const a=i*.14,t=x+Math.sin(a)*s*.25,T=z+.91+.46*Math.sin(a),Y=2.80-.58*Math.sin(a*.79);
    beam('bronze',xw,y,zs,t,Y,T,.144-(i-1)*.005);xw=t;y=Y;zs=T;
   }
   const u=x+s*1.46,uZ=z+.4;
   disk('bronze',u,uZ,[[.44,.32,2.21],[.44,.31,2.45],[.31,.24,2.67],[.12,.13,2.89]],14);
   disk('bronze',u,uZ+.23,[[.28,.25,2.63],[.31,.25,2.89],[.15,.13,3.03]],12);
  }
  for(const s of [-1,1])box('stoneDark',x0+s*w*.455,z0,1.04,.78,-.40,1.18);
 }
 const position=Object.fromEntries(Object.entries(geo).map(([id,e])=>[id,api.geoToWorld(...e.origin)]));
 let selected='eternal',rev=0,next=0;
 const panel=document.createElement('details');
 panel.innerHTML='<summary>新竹市｜公共建築與古蹟</summary><select aria-label="新竹地標"></select><p></p><button type="button">Google 3D 對照</button>';
 document.getElementById('county-layer-status').after(panel);
 const sel=panel.querySelector('select'), note=panel.querySelector('p');
 for(const [k,d] of Object.entries(atlas))sel.add(new Option(d[0],k));
 const shapes={eternal,school,tra,gate,hall,art,image,water,zoo};
 function focus(k='eternal'){
  if(k==='hsr'&&county.ids.includes('hs')&&hsr){hsr.focus('1030',false);return true}
  if(!Object.hasOwn(atlas,k))return false;
  selected=k;sel.value=k;panel.open=true;const [,d,targetAbove,approach,tip]=atlas[k],[lon,lat]=geo[k].origin;
  note.textContent=tip;go({lon,lat,height:d*(innerWidth<550?1.18:1),targetAbove,approach});return true;
 }
 sel.onchange=()=>focus(sel.value);
 panel.querySelector('button').onclick=()=>document.getElementById('native-google3d')?.click();
 function update(){
  const now=performance.now();if(now<next)return;next=now+500;
  const t=m.controls.target,near=state.buildings!==false&&m.camera.position.distanceTo(t)<1160;
  for(const p of parts){
   const on=near&&Math.hypot(t.x-p.x,t.z-p.z)<570;
   const ys=on?p.probe.map(q=>ground(p.x+q[0],p.z+q[1])):[];
   const y=on&&ys.length&&ys.every(Number.isFinite)?Math.max(...ys):null;
   if(y!==null&&p.group&&Math.abs(y-p.base)<.15)continue;
   if(p.group){p.group.traverse(o=>o.geometry?.dispose());p.group.removeFromParent();p.group=null;rev++}
   if(y===null)continue;
   const g=new Group();g.name=p.name;g.position.set(p.x,y,p.z);
   const f=maker(g);
   if(!['gate','zoo'].includes(p.key)){
    f.wall('stoneDark',p.r,(x,z)=>{const h=ground(p.x+x,p.z+z);return Number.isFinite(h)?Math.min(-.05,h-y-.14):-.16},.08);
   }
   shapes[p.key](p,f);p.count=f.flush();root.add(g);p.group=g;p.base=y;rev++;
  }
  root.visible=root.children.length>0;
 }
 function maskRow(r){
  if(!root.visible||!r?.pts?.length)return false;
  const id=String(r.id??'').replace(/^(osm-|[wr])/,'');
  return parts.some(p=>p.group&&p.replace&&(String(p.id).replace(/^[wr]/,'')===id ||
   (()=>{const q=r.pts.map(([x,z])=>[x-p.x,z-p.z]),a=area(q);return a>6&&a/p.area>.90&&a/p.area<1.10&&q.every(v=>inside(v,p.r)||edgeDistance(v,p.r)<1.25)&&p.r.every(v=>inside(v,q)||edgeDistance(v,q)<1.25)})()));
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected,visible:root.visible,models:parts.filter(p=>p.group).map(({key,id,count,base})=>({key,id,count,base}))})};
}
globalThis.A21HcLandmarks={install,atlas,geo};
})();
