/* Keelung · National Museum of Marine Science & Technology
   Same A21 Three.js scene. OSM (ODbL) perimeters, authored exterior approximations.
   No embedded third-party imagery or interior layouts. See data/klnmmst/README.md. */
(()=>{
'use strict';
const raw={"edu":{"id":"w197731370","p":[121.7981557,25.1402841],"ring":[[121.7977501,25.1402054],[121.7978393,25.14014],[121.7979795,25.1401085],[121.7984617,25.1401228],[121.7984587,25.1403824],[121.7984585,25.1404991],[121.7982623,25.1404949],[121.7982401,25.1404668],[121.7982248,25.1404473],[121.7979502,25.140452],[121.7979286,25.1403677],[121.7978664,25.1403211],[121.7977594,25.1402829]]},"main":{"id":"w197731371","p":[121.7984,25.140835],"ring":[[121.7975401,25.1408724],[121.7976854,25.1406747],[121.7978929,25.1407273],[121.7979873,25.140725],[121.7979929,25.1406623],[121.7984593,25.1406678],[121.7984627,25.1405065],[121.7984699,25.1401231],[121.7991947,25.1401285],[121.7991928,25.1402506],[121.7990401,25.1402469],[121.7990372,25.1403664],[121.7989174,25.1403665],[121.7989147,25.1406719],[121.7992463,25.140673],[121.7992304,25.140996],[121.7982929,25.1409886],[121.7982919,25.1410972],[121.7978975,25.141092],[121.7979122,25.1409779],[121.797699,25.1409707],[121.7977265,25.1408823]]},"admin":{"id":"w197731372","p":[121.7993851,25.1404178],"ring":[[121.7989238,25.1405166],[121.7989245,25.1403731],[121.7990449,25.1403736],[121.7990455,25.1402509],[121.7992247,25.1402533],[121.7994017,25.1402557],[121.7997784,25.1402539],[121.7997753,25.1403853],[121.7997768,25.1405825],[121.7991087,25.1405789],[121.7990703,25.1405198]]},"archive":{"id":"w197731374","p":[121.7977329,25.1412804],"ring":[[121.7974047,25.1411878],[121.7980624,25.1411911],[121.7980625,25.1412679],[121.797945,25.1412731],[121.7977298,25.1414776],[121.7975054,25.1412654],[121.797408,25.1412615]]},"discover":{"id":"w253279089","p":[121.7954,25.14082],"ring":[[121.7938875,25.1399699],[121.7940458,25.1397877],[121.794232,25.1398059],[121.7944704,25.1399573],[121.7943702,25.1400483],[121.7945141,25.1401814],[121.7952381,25.1406091],[121.7952859,25.1405646],[121.7956481,25.1408366],[121.7956275,25.1408746],[121.795484,25.1411395],[121.7952658,25.1409431],[121.7950792,25.1407751],[121.7951025,25.140705],[121.7940938,25.1399964]]},"theater":{"id":"w253279113","p":[121.7968391,25.1404603],"ring":[[121.7964572,25.1406446],[121.7964736,25.1403202],[121.7967407,25.1403352],[121.7968009,25.1402324],[121.7973928,25.1402455],[121.7973858,25.1404081],[121.7972296,25.1404031],[121.7970898,25.1403987],[121.7968202,25.1407378],[121.7967602,25.1407331],[121.796753,25.1407882],[121.796557,25.1407795],[121.7965639,25.1406493]]},"link":{"id":"w294956335","p":[121.8031868,25.1448494],"ring":[[121.8028399,25.1446845],[121.8028684,25.1446411],[121.803021,25.1447232],[121.8030367,25.1446992],[121.8031327,25.1447509],[121.8031148,25.1447781],[121.8031757,25.1448108],[121.8031918,25.1447836],[121.8032922,25.1448358],[121.8032768,25.144861],[121.8033338,25.1448916],[121.803346,25.1448729],[121.8034427,25.1449249],[121.8034216,25.144957],[121.8035266,25.1450134],[121.8035021,25.1450508],[121.8033893,25.1449901],[121.8033687,25.1450215],[121.8032802,25.1449739],[121.8033052,25.1449359],[121.8032406,25.1449012],[121.8032165,25.1449379],[121.8031222,25.1448872],[121.803144,25.1448541],[121.8030806,25.14482],[121.803061,25.1448499],[121.8029633,25.1447974],[121.8029859,25.1447629]]},"tides":{"id":"w294956338","p":[121.8029327,25.1445287],"ring":[[121.8027324,25.1445674],[121.8028814,25.1443356],[121.8030994,25.1444504],[121.8030318,25.1445556],[121.8031033,25.1445932],[121.8030208,25.1447206]]},"tiden":{"id":"w294956339","p":[121.8037481,25.1448949],"ring":[[121.8034461,25.1448601],[121.8035159,25.1447488],[121.8035368,25.1447596],[121.803555,25.1447306],[121.8035325,25.144719],[121.8035727,25.144654],[121.8036986,25.1447095],[121.8040332,25.1449083],[121.8040662,25.1449295],[121.804003,25.1450337],[121.8038888,25.1449706],[121.8038673,25.1450051],[121.8038998,25.1450227],[121.8038587,25.1450794],[121.8036711,25.1451004],[121.8035893,25.1450494],[121.8036867,25.1449094],[121.8037236,25.1449284],[121.8037465,25.1448918],[121.8036089,25.144821],[121.8035506,25.1449138]]},"station":{"id":"w685152140","p":[121.8033195,25.1447158],"ring":[[121.8031732,25.1447088],[121.8032419,25.1446033],[121.8034659,25.1447228],[121.8033972,25.1448283]]}};
const source='https://www.nmmst.gov.tw/',plan=source+'other/B42-pf.pdf#page=',tide=source+'other/wd-20260902102835.pdf#page=3';
const cam={
 main:['海科館｜北火主題館',[121.79843,25.14065],133,11,[1.02,1.33],'原北部火力發電廠改建。深色開口牆、玻璃翼、折線陽台與屋頂採光帶。',plan+7],
 campus:['八斗子｜主題館區全景',[121.79679,25.14045],334,8,[.23,1.20],'西起八斗子漁港旁的區域探索館，向東為海洋劇場與主題館；道路、停車、設施沿用基隆街廓。',source+'chhtml/content/702'],
 theater:['8K 海洋劇場',[121.796828,25.140478],74,10,[1.2,.95],'三片捲浪形屋面、深淺魚鱗抿石子立面及入口遮陽架。',source+'chhtml/content/453'],
 discover:['區域探索館',[121.795335,25.14080],75,8,[1.08,.97],'向外傾斜的金屬感端牆與觀景窗，帶狀平台架高，保留原停車區與通道。',plan+10],
 edu:['教育中心',[121.79813,25.14029],64,5,[-.7,1.26],'低層量體、橫向窗帶、綠化屋頂與分格光電板。地下停車場不鋪到地面。',plan+7],
 admin:['行政中心',[121.79939,25.14043],65,6,[.75,1.28],'沿北寧路一側的低層辦公量體，淺色水平遮陽與植栽帶。',plan+7],
 archive:['研究典藏中心',[121.79773,25.14128],65,6,[.57,-1.09],'主題館西北側的折角館舍，依公開外框與屋頂形狀示意。',source+'other/B1474-pf.pdf#page=8'],
 tide:['潮境智能海洋館',[121.803314,25.144769],113,6,[.70,1.27],'位於另一處海岸基地。南棟、北棟及架高空橋相連，前方另有原工作站。',tide],
 tides:['潮境｜南棟',raw.tides.p,49,6,[.68,1.21],'臨海一側的淺灰牆、頂層窗帶與連續天窗。',tide],
 link:['潮境｜互動空橋',raw.link.p,69,10,[.77,1.46],'空橋依原有鋸齒形外框架高，三組突出量體不封住下方空間。',tide],
 tiden:['潮境｜北棟',raw.tiden.p,57,6,[.89,1.18],'海側水平窗帶與深灰屋面，保留折角及入口內凹。',tide],
 station:['潮境｜原工作站',raw.station.p,44,4,[.88,1.20],'原潮境工作站為低層館舍，並非海科館火車站。',source+'other/B10363-wc.pdf#page=7']
};
const palette={
 basalt:[0x39393d,.17,.72],graphite:[0x535559,.32,.49],shadow:[0x232b31,.12,.6],glass:[0x537884,.35,.2],glow:[0x94afb2,.26,.26],
 warm:[0xcca566,.15,.37],stone:[0xb6b4aa,.08,.87],white:[0xe2e1d9,.12,.68],gray:[0x8e908c,.1,.83],alum:[0xb9c7c8,.42,.43],
 light:[0xd3d6d2,.31,.52],solar:[0x385263,.21,.28],copper:[0xa68b66,.4,.6],turf:[0x728258,.03,.96],hedge:[0x49684e,.02,.89],sea:[0x39709c,.15,.49]
};
const mix=(a,b,t)=>a+(b-a)*t,Q=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)],pt=([x,z],y)=>[x,y,z],norm=([a,b])=>{const r=Math.hypot(a,b)||1;return[a/r,b/r]},size=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),sum=(a,b,t=1)=>[a[0]+b[0]*t,a[1]+b[1]*t],rand=i=>(((Math.sin(i*133.541)*15141.71)%1)+1)%1;
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
const centroid=r=>r.reduce((s,p)=>sum(s,p,1/r.length),[0,0]);
const bb=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const area=r=>Math.abs(r.reduce((s,a,i)=>{const p=r[(i+1)%r.length];return s+(a[0]-r[0][0])*(p[1]-r[0][1])-(p[0]-r[0][0])*(a[1]-r[0][1])},0))*.5;
function inside(p,r){let flip=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [x,z]=r[i],[X,Z]=r[j];if((z>p[1])!==(Z>p[1])&&p[0]<x+(X-x)*(p[1]-z)/(Z-z))flip=!flip}return flip;
}
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids?.includes('kl'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Raycaster,Vector2}=api;
 const root=new Group();root.name='八斗子｜國立海洋科技博物館';root.visible=false;m.scene.add(root);
 const mats=Object.fromEntries(Object.entries(palette).map(([k,[color,metalness,roughness]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2})]));
 const entries=Object.entries(raw).map(([key,d])=>{
  const p=api.geoToWorld(...d.p),world=d.ring.map(q=>api.geoToWorld(...q)),r=world.map(q=>sum(q,p,-1));
  const local=(x,z)=>{const a=grade(x+p[0],z+p[1]);return a&&/:dem$/.test(a.key)&&Number.isFinite(a.y)?a.y:NaN};
  return {key,p,r,id:d.id,world,bounds:bb(world),local,group:null,sig:''};
 });
 const sites=Object.fromEntries(entries.map(v=>[v.key,v]));
 function split(r,s=3.2){
  return r.flatMap((a,i)=>{const c=r[(i+1)%r.length],n=Math.ceil(size(a,c)/s);return Array.from({length:n},(_,j)=>Q(a,c,j/n))});
 }
 for(const v of entries)v.check=[[0,0],...split(v.r,5)];
 function bld(g){
  const buf={};
  function tri(k,...p){const a=p.flat();
   if(a.some(x=>!Number.isFinite(x)))return;
   const [x,y,z]=p[0],u=p[1].map((v,i)=>v-p[0][i]),v=p[2].map((v,i)=>v-p[0][i]);
   if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-7)return;
   (buf[k]??=[]).push(...a);
  }
  const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const P=(p,h)=>pt(p,typeof h==='function'?h(...p):h);
  function face(k,a,b,l,h,o=[0,0]){const A=sum(a,o),B=sum(b,o);quad(k,P(A,l),P(B,l),P(B,h),P(A,h))}
  function roof(k,r,h){for(const ids of api.triangulate(r))tri(k,...ids.map(i=>P(r[i],h)))}
  function skin(k,r,l,h){for(let i=0;i<r.length;i++)face(k,r[i],r[(i+1)%r.length],l,h)}
  function prism(k,r,l,h,cap=k){skin(k,r,l,h);roof(cap,r,h)}
  function bar(k,a,b,wx,wy=wx,N=4){
   const v=b.map((n,i)=>n-a[i]),d=Math.hypot(...v);if(d<.005)return;
   const u=v.map(n=>n/d),c=Math.abs(u[1])>.88?[1,0,0]:[0,1,0];
   const C=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],o=C(u,c),n=Math.hypot(...o),D=o.map(s=>s/n),E=C(D,u);
   const at=(a,i)=>{const t=(i+.5)*Math.PI*2/N;return a.map((s,j)=>s+wx*.707*D[j]*Math.cos(t)+wy*.707*E[j]*Math.sin(t))};
   for(let i=0;i<N;i++){const j=(i+1)%N;quad(k,at(a,i),at(a,j),at(b,j),at(b,i))}
  }
  function skinCollar(k,r,l,h,amount){
   const c=centroid(r),d=r.map(p=>sum(p,norm(sum(p,c,-1)),amount));
   skin(k,d,l,h);
   for(let i=0;i<r.length;i++){const j=(i+1)%r.length;quad(k,pt(d[i],h),pt(d[j],h),pt(r[j],h),pt(r[i],h))}return d;
  }
  function lip(k,r,y,w=.12){
   for(let i=0;i<r.length;i++)bar(k,pt(r[i],y),pt(r[(i+1)%r.length],y),w,w);
  }
  function flush(){
   for(const [k,a]of Object.entries(buf)){
    if(!a.length)continue;
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(a,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[k]);mesh.name=g.name+'｜'+k;mesh.receiveShadow=true;mesh.castShadow=false;g.add(mesh);
   }
  }
  return {tri,quad,face,roof,skin,prism,bar,lip,skinCollar,flush};
 }
 function normalTo(a,b,r){const u=norm(sum(b,a,-1)),v=[u[1],-u[0]];return inside(sum(Q(a,b,.5),v,.15),r)?v.map(n=>-n):v}
 function build(b,v,y){
  const {r,key:k}=v,n=r.length;
  const ground=(x,z)=>v.local(x,z)-y,ring=(...idx)=>idx.map(i=>r[i]);
  const edge=(p,fn)=>p.forEach((a,i)=>fn(a,p[(i+1)%p.length],i,normalTo(a,p[(i+1)%p.length],p)));
  const post=(mat,p,lo,hi,w=.42)=>b.bar(mat,pt(p,lo),pt(p,hi),w,w,8);
  // Sample the exact triangles of the displayed DEM along all perimeter walls.
  // Only the skirt bends; roof and floor reference levels stay horizontal.
  function base(p,top,mat='gray'){
   b.skin(mat,split(p,2.2),(x,z)=>Math.min(top-.10,ground(x,z)-.45),top);
  }
  function block(p,h,mat,cap='stone',foot=.9){
   base(p,foot);b.prism(mat,p,foot,h,cap);b.lip('light',p,h+.05,.16);
  }
  function band(a,c,out,lo,hi,mat='glass',spacing=2.25,off=.05,bars=true){
   const count=Math.max(1,Math.round(size(a,c)/spacing)),q=t=>sum(Q(a,c,t),out,off);
   b.face(mat,q(0),q(1),lo,hi);
   if(!bars)return;
   for(let j=0;j<=count;j++){
    const p=sum(q(j/count),out,.042);
    b.bar('graphite',pt(p,lo),pt(p,hi),.082);
   }
   for(const h of [lo,hi])b.bar('alum',pt(q(0),h),pt(q(1),h),.13);
  }
  function panels(p,h,rows,skin='stone',st=4.25){
   edge(p,(a,c,i,u)=>{
    const L=size(a,c);if(L<2)return;
    const jn=Math.max(1,Math.round(L/st)),q=(j,off=.08)=>sum(Q(a,c,j/jn),u,off);
    for(let j=0;j<jn;j++)for(let f=0;f<rows;f++){
     const l=1.7+f*(h-2)/rows,d=(h-2)/rows;
     b.face((i+j+f*3)%6===0?'warm':'shadow',q(j+.28),q(j+.72),l+d*.14,l+d*.65);
     b.bar(skin,pt(q(j+.24,.14),l+d*.14),pt(q(j+.77,.14),l+d*.14),.14,.24);
    }
   });
  }
  function cells(x,z,w,d,h,nx,nz,mat='solar'){
   const p=rect(x,z,w,d);b.prism('graphite',p,h,h+.26,mat);
   for(let i=1;i<nx;i++){const a=x-w/2+w*i/nx;b.bar('alum',[a,h+.296,z-d/2],[a,h+.296,z+d/2],.057)}
   for(let i=1;i<nz;i++){const a=z-d/2+d*i/nz;b.bar('alum',[x-w/2,h+.296,a],[x+w/2,h+.296,a],.057)}
  }
  function glazed(p,h){
   block(p,h,'glass','light',4.4);
   edge(p,(a,c,i,u)=>{
    if(size(a,c)<3.5)return;
    band(a,c,u,4.5,h-.85,'glass',2.35);
    for(let j=1;j<=6;j++){
     const z=4.5+j*(h-5.5)/6,offset=j%2===0?.32:.14;
     b.bar(j%2?'graphite':'light',pt(sum(a,u,offset),z),pt(sum(c,u,offset),z),j%2?.12:.35,j%2?.13:.79);
    }
   });
   b.skinCollar('white',p,h-.92,h+.12,.21);
  }
  if(k==='main'){
   // The preserved power-plant halls run east–west. The linking mass and low
   // administrative wing run south, NOT a solid 7-storey slab across the site.
   const west=[r[0],r[1],r[2],r[19],r[20],r[21]];
   const hall=[r[2],r[3],r[4],r[5],[5.7,-17.1],r[16],r[17],r[18],r[19]];
   const east=[[51.9,-17.5],r[15],r[14],r[13]];
   const mid=[r[5],r[13],[51.9,-17.5],[5.7,-17.1]];
   const spine=[r[5],r[6],[6.7,52.2],r[12],r[13]];
   const front=[[6.7,52.2],r[7],r[8],r[9],r[10],r[11],r[12]];
   block(west,17,'basalt','gray');panels(west,17,3,'graphite',5);
   glazed(hall,31.4);glazed(east,32.7);
   block(mid,34.2,'graphite','light');
   block(spine,30.6,'basalt','gray');panels(spine,30.6,5,'graphite',6.1);
   // Small, regular openings in the perforated metal and an inset public doorway.
   edge(spine,(a,c,i,u)=>{if(i!==2)return;
    for(let j=1;j<15;j++){
     const q=sum(Q(a,c,j/15),u,.028);b.bar('graphite',pt(q,1),pt(q,30.5),.035)
    }
    band(Q(a,c,.11),Q(a,c,.39),u,1,7.7,'glass',1.58,.17);
   });
   block(front,10.7,'light','turf');
   edge(front,(a,c,i,u)=>{if(i===1){band(a,c,u,2.2,5.75,'shadow');b.bar('white',pt(a,6),pt(c,6),.73,1.1)}});
   // Two lower glazed strips leave the protected museum bridge endpoint visible.
   cells(28.9,.1,36.4,23,34.2,14,9,'glow');cells(-19.4,1.1,43,21.9,31.4,17,9);
   for(const [x,z,w,d,h] of [[-29,-21.4,30,7,31.4],[69,-1,18,20,32.7]]){
    blockRoof(rect(x,z,w,d),h,h+2.2);
   }
   for(let j=0;j<3;j++){
    const a=[85.1,-11+j*10.7];b.prism('stone',rect(...a,3.55,4.5),ground(...a)-.45,34,'white');
    for(let zz=7;zz<34;zz+=5)b.lip('gray',rect(...a,3.61,4.57),zz,.097)
   }
   // Dark, lower landing on the north end of the existing cross-road footbridge.
   const top=rect(44.8,57.4,12.4,11.4);b.prism('basalt',top,10.65,18.3,'gray');panelsHigh(top,10.8,18.2);
   const ramp=rect(44.8,70.6,5.5,15.1);b.prism('glass',ramp,10.67,12.18,'glow');b.lip('alum',ramp,12.25,.18);
   // Balcony curves downward between the glazed bays.
   for(const [x1,x2,z,h]of [[-40,4,19.3,31.4],[52,84,18.42,32.7]]){
    const q=t=>[mix(x1,x2,t),z],H=t=>h*.58-3.1*Math.sin(Math.PI*t);
    for(let j=0;j<25;j++){
     const a=j/25,c=(j+1)/25,p=q(a),P=q(c),u=[p[0],z+1.9],U=[P[0],z+1.9];
     b.quad('light',pt(p,H(a)),pt(P,H(c)),pt(U,H(c)),pt(u,H(a)));
     b.bar('white',pt(u,H(a)),pt(U,H(c)),.42);b.bar('alum',pt(u,H(a)+1.1),pt(U,H(c)+1.1),.095);
     post('graphite',u,H(a),H(a)+1.12,.068)
    }
   }
  }
  function panelsHigh(p,lo,hi){edge(p,(a,c,i,u)=>{if(size(a,c)<2.1)return;band(Q(a,c,.22),Q(a,c,.78),u,lo+1,hi-1.4,'shadow',2.55)})}
  function blockRoof(p,lo,h){b.prism('stone',p,lo-.04,h,'white');b.lip('light',p,h,.14)}
  if(k==='edu'||k==='admin'){
   const h=k==='edu'?10.9:11.2;
   block(r,h,'stone','turf');
   edge(r,(a,c,i,u)=>{
    if(size(a,c)<4)return;
    for(const h0 of [2.2,6.25])band(a,c,u,h0,h0+2.78,'glass',2.58);
    for(let j=0;j<5;j++){
     const H=j*1.87+2.15,q=t=>sum(Q(a,c,t),u,.16);
     b.bar('white',pt(q(0),H),pt(q(1),H+.63),.34,.44)
    }
   });
   if(k==='edu'){
    cells(7,-4,30,17,h,13,6);b.prism('hedge',rect(3,11,42,2),h,h+.45,'turf');
   }else{
    for(const z of [-8.9,9.1]){
     b.prism('light',rect(6,z,58,6),h,h+.35,'turf');b.prism('hedge',rect(5,z,55,2.8),h+.35,h+.91,'turf')
    }
    b.prism('white',rect(3,0,61,4),h,h+.62,'glow');
   }
  }
  if(k==='archive'){
   block(r,12.7,'gray','stone');
   for(const h of [4,8.3,11.6])b.lip('light',r,h,.26);
   edge(r,(a,c,i,u)=>{if(size(a,c)>6.1)band(a,c,u,8.3,10.5,'glass',2.9)});
   for(const j of [.58,.71,.83]){
    const s=r.map(p=>sum([0,2],sum(p,[0,2],-1),j));b.lip('white',s,12.9,.27)
   }
  }
  if(k==='theater'){
   block(r,8.2,'graphite','gray');
   edge(r,(a,c,i,u)=>{
    if(size(a,c)>7.5)band(a,c,u,1.35,7.9,'glass',3.7)
   });
   // A continuous section in three folded silver bays, curling down to the plaza.
   const Z=[-32,-27,-19,-10,-3,2,5.1,7.8,9.5,10.6,11.2,11.4],H=[31.6,31.2,29.5,26.7,24.2,22.6,21.5,20.1,18.1,15.9,13,10.4];
   const height=z=>{const i=Z.findIndex(t=>t>=z);return i<1?H[0]:mix(H[i-1],H[i],(z-Z[i-1])/(Z[i]-Z[i-1]))};
   const xx=[-36.6,-23.3,-10,3.3];
   for(let s=0;s<3;s++){
    const a=xx[s],c=xx[s+1];for(let j=1;j<Z.length;j++){
     const x=[a,H[j-1],Z[j-1]],y=[a,H[j],Z[j]],X=[c,H[j-1],Z[j-1]],Y=[c,H[j],Z[j]];
     b.quad(s===1?'alum':'light',x,y,Y,X);b.bar('graphite',x,y,.14);if(s===2)b.bar('white',X,Y,.12);
     if(!s||s===2){
      const q=!s?a:c;b.quad('gray',[q,8.16,Z[j-1]],[q,8.16,Z[j]],[q,H[j],Z[j]],[q,H[j-1],Z[j-1]]);
     }
    }
   }
   b.face('graphite',[xx[0],Z[0]],[xx[3],Z[0]],8.15,H[0]);
   b.face('shadow',[xx[0],Z.at(-1)],[xx[3],Z.at(-1)],8.15,H.at(-1));
   // Staggered bevelled strips model the aggregate scales without texture downloads.
   for(const s of [-1,1])for(let j=0;j<17;j++){
    const l=8.48+j*1.38,x=s<0?xx[0]-.04:xx[3]+.04;
    for(let i=0;i<13;i++){
     const z=-31.8+i*3.64-(j%2)*1.82,end=Math.min(z+3.56,11.05);
     if(z<Z[0]||z>=end||height(end)<l+1.23)continue;
     const o=s*(.22+.21*rand(i*17+j)),mat=['stone','gray','light','white'][(j*7+i*3+(i*j)%5)%4];
     b.quad(mat,[x,l+1.24,z],[x,l+1.24,end],[x+o,l+.2,end],[x+o,l+.2,z]);
     b.quad('gray',[x+o,l+.2,z],[x+o,l+.2,end],[x,l,end],[x,l,z])
    }
   }
   const a=r[7],c=r[8],u=norm([.84,-.57]),q=(t,d)=>sum(Q(a,c,t),u,d);
   for(let j=0;j<=15;j++){
    const f=j/15;b.bar('alum',pt(q(f,-3),9.6),pt(q(f,3),10.1),.36,.29);
    if(!(j%2)){const p=q(f,-.3);post('alum',p,ground(...p)-.45,9.85,.51)}
   }
   for(let d=-2;d<3;d+=.74)b.bar('graphite',pt(q(0,d),9.85+d*.08),pt(q(1,d),9.85+d*.08),.22,.16);
   b.face('sea',q(0,.15),q(1,.15),5.74,6.9);
   for(let j=1;j<8;j++){
    const p=Q(r[3],r[4],j/8);b.bar('alum',pt(p,1.2),pt(p,8.4),.85,.65)
   }
  }
  if(k==='discover'){
   // Two end masses and a raised promenade. Do not extrude the entire OSM
   // polygon through the parking lot and its service lane.
   const west=ring(0,1,2,3,4,14),east=ring(6,7,8,9,10,11,12,13),walk=ring(4,5,6,13,14);
   block(west,7.45,'stone','gray');panels(west,7.45,1,'white',5);
   b.prism('gray',walk,6.58,7.43,'stone');b.roof('gray',walk,6.58);
   for(const h of [7.46,8.42])b.lip('alum',walk,h,.15);
   for(const i of [0,.19,.37,.6,.97]){
    const a=Q(r[14],r[13],i);post('gray',a,ground(...a)-.45,6.75,.9)
   }
   const anchor=[-10,9],lower=east.map(a=>sum(anchor,sum(a,anchor,-1),.69));
   block(lower,7.6,'shadow','gray');b.roof('gray',lower,7.6);
   const at=(i,t)=>Q(lower[i],east[i],t),h=t=>7.6+t*13.4;
   for(let i=0;i<east.length;i++){
    const j=(i+1)%east.length,count=Math.ceil(size(east[i],east[j])/1.35);
    const q=(u,t)=>pt(Q(at(i,t),at(j,t),u),h(t));
    for(let e=0;e<count;e++){
     const a=e/count,c=(e+1)/count;
     for(let l=0;l<3;l++){
      const m=l/3,n=(l+1)/3,glass=(i===2||i===3||i===4)&&l===2&&e>=2&&e<count-2||l===1&&e%8<2;
      b.quad(glass?'glass':['gray','stone','light','alum'][Math.floor(rand(i*151+l*37+e)*4)],q(a,m),q(a,n),q(c,n),q(c,m));
     }
    }
    b.bar('white',q(0,1),q(1,1),.34)
   }
   b.roof('graphite',east,21);
   for(const f of [.27,.57,.88]){const p=Q(lower[3],lower[4],f);post('white',p,ground(...p)-.4,7.7,.5)}
  }
  if(k==='tides'||k==='tiden'||k==='station'){
   const h=k==='tides'?15.5:k==='tiden'?14.7:6.9;
   block(r,h,'stone','light');
   edge(r,(a,c,i,u)=>{
    const L=size(a,c);if(L<3.6)return;
    if(L>8){
     band(Q(a,c,.08),Q(a,c,.92),u,h-4.65,h-1.3,'glass',2.26);
     if(k!=='station')band(Q(a,c,.26),Q(a,c,.78),u,2,5.15,'shadow',1.87)
    }
    for(let j=1;j<=Math.floor(L/3.5);j++){
     const p=sum(Q(a,c,j/(Math.floor(L/3.5)+1)),u,.032);
     b.bar('gray',pt(p,1),pt(p,h-4.8),.057)
    }
   });
   const lp=k==='station'?[r[0],r[1],r[2],r[3]]:k==='tides'?[r[0],r[1],r[2],r[3]]:null;
   if(lp)for(let i=0;i<6;i++){
    const j=(i+.55)/6,p=Q(lp[1],lp[2],j),q=Q(lp[0],lp[3],j);
    b.bar('white',pt(Q(p,q,.15),h+.44),pt(Q(p,q,.86),h+.44),1.04,.68)
   }
   if(k==='tiden')b.skinCollar('graphite',r,h-.94,h+.08,.12);
  }
  if(k==='link'){
   // The labelled south/north wings flank the high-level connector. Run the
   // short return to the north wing above the walking path, with no road pier.
   const bridge=r;
   const lift=1.95;
   b.prism('light',bridge,lift,lift+4.68,'white');b.roof('gray',bridge,lift);
   edge(bridge,(a,c,i,u)=>{if(size(a,c)>4)band(a,c,u,lift+.42,lift+3.9,'glow',2.04)});
   for(let i=0;i<3;i++){
    const p=Q(r[0],r[15],[.26,.49,.73][i]);post('gray',p,ground(...p)-.47,lift,.75)
   }
   for(const p of [[r[12],r[13],[31.4,-1.5],[27.9,.68]],[r[0],r[1],[-31.8,24.7],[-34.8,26.2]]]){
    b.prism('glass',p,lift,lift+4.3,'light');b.roof('gray',p,lift);b.lip('alum',p,lift+.39,.25)
   }
  }
 }
 const panel=document.createElement('details');panel.id='klnmmst-panel';panel.className='county-audit';
 panel.innerHTML='<summary>基隆｜國立海洋科技博物館</summary><div style="display:flex;gap:.32rem;flex-wrap:wrap;margin:.3rem 0;align-items:center"><select id="klnmmst-select" aria-label="定位海科館館舍" style="width:auto;min-width:100px;flex:1"></select><button id="klnmmst-go" type="button" style="min-height:36px">前往</button><button id="klnmmst-google" type="button" style="min-height:36px">Google 3D 對照</button></div><label style="display:flex;gap:.4rem;align-items:center;min-height:36px"><input type="checkbox" id="klnmmst-toggle" checked style="width:16px;height:16px;accent-color:#77c4b0">顯示海科館近景外觀</label><small id="klnmmst-info" style="display:block;line-height:1.6;color:#e4ece9"></small><small id="klnmmst-status" role="status" style="display:block;color:#f4d59d"></small><small>高度、材質與顏色為示意。<a id="klnmmst-source" rel="noopener" target="_blank" style="color:#95d8fa">館方資料</a>・<a href="./data/klnmmst/README.md" rel="noopener" target="_blank" style="color:#95d8fa">圖資說明</a></small>';
 document.getElementById('county-layer-status')?.after(panel);
 const e=id=>panel.querySelector('#klnmmst-'+id),sel=e('select'),check=e('toggle');
 for(const k of Object.keys(cam))sel.add(new Option(cam[k][0],k));
 let settle=null,enabled=true,selected='main',revision=0,last=0,waiting=0,shown=0;
 function show(k){
  selected=k;sel.value=k;e('info').textContent=cam[k][5];e('source').href=cam[k][6]
 }
 function focus(id='main'){
  const k=Object.hasOwn(cam,id)?id:'main';show(k);panel.open=true;
  const [,g,h,targetAbove,approach]=cam[k],a=grade(...api.geoToWorld(...g));
  const height=h*(innerWidth<650?1.49:1);
  // The first frame can still see the previous city's camera elevation clamp.
  // Settle only an untouched named view, once, on the actual displayed DEM.
  settle={p:api.geoToWorld(...g),height,targetAbove,approach,until:performance.now()+30000};
  go({lon:g[0],lat:g[1],height,targetAbove,approach,terrainHint:Number.isFinite(a?.y)?a.y:undefined});return true;
 }
 show('main');sel.onchange=e('go').onclick=()=>focus(sel.value);
 e('google').onclick=()=>document.getElementById('native-google3d')?.click();
 check.onchange=()=>{enabled=check.checked;update(true)};
 function drop(v){
  if(!v.group)return;
  for(const mesh of v.group.children)mesh.geometry.dispose();
  v.group.removeFromParent();v.group=null;v.sig='';revision++;
 }
 function update(force=false){
  const now=performance.now();if(!force&&now<last)return;last=now+210;
  const t=m.controls.target,dist=m.camera.position.distanceTo(t),allowed=county.ids.includes('kl')&&enabled&&state.buildings&&!m.studio?.rail?.isolated&&dist<1460;
  if(settle&&enabled){
   const {p:[x,z],targetAbove,height,approach:[dx,dz],until}=settle,g=grade(x,z);
   if(now>until)settle=null;
   else if(Math.hypot(t.x-x,t.z-z)<.3&&g&&/:dem$/.test(g.key)&&Number.isFinite(g.y)){
    const y=g.y+targetAbove;
    t.set(x,y,z);m.camera.position.set(x+height*dx,y+height,z+height*dz);m.controls.update();settle=null;
   }
  }
  const radius=Math.min(innerWidth<650?460:592,dist*.85+203);
  waiting=0;shown=0;
  for(const v of entries){
   const dx=t.x-v.p[0],dz=t.z-v.p[1];
   if(!allowed||Math.hypot(dx,dz)>radius){drop(v);continue}
   const ys=v.check.map(p=>v.local(...p));
   if(!ys.every(Number.isFinite)){drop(v);waiting++;continue}
   const sig=ys.map(z=>Math.round(z*20)).join(':');
   if(!v.group||v.sig!==sig){
    const low=Math.min(...ys),high=Math.max(...ys);
    const y=v.key==='link'?high:Math.max(0,low+(high-low)*.41);
    const g=new Group();g.name=cam[v.key][0];g.position.set(v.p[0],y,v.p[1]);
    const b=bld(g);build(b,v,y);b.flush();
    if(g.children.length){
     drop(v);v.group=g;v.sig=sig;root.add(g);revision++;
     v.stats={source:v.id,grade:grade(...v.p).key,low,high,base:y,triangles:g.children.reduce((s,c)=>s+c.geometry.attributes.position.count/3,0)};
    }
   }
   if(v.group)shown++;
  }
  root.visible=shown>0;
  const msg=!enabled?'已關閉海科館精細外觀。':!state.buildings?'請勾選原圖台的建物圖層。':waiting?'待實際地形載入，暫不放置未貼地模型。':shown?'近景顯示 '+shown+' 組外觀。':'選擇館舍或拉近八斗子。';
  if(e('status').textContent!==msg)e('status').textContent=msg;
 }
 function maskRow(row){
  if(!root.visible||!row?.pts?.length)return false;
  const p=row.pts[0],id=String(row.id??'').replace(/^(?:osm-|way\/|w)/,'');
  for(const v of entries){
   if(!v.group)continue;
   const [a,b,c,d]=v.bounds;
   if(p[0]<a-1.4||p[0]>c+1.4||p[1]<b-1.4||p[1]>d+1.4)continue;
   if(id===v.id.slice(1))return true;
   // Tile sources can drop IDs. Require a two-way perimeter match, never
   // remove nearby buildings just because they lie inside a parcel or bbox.
   const near=(r,s)=>r.every(q=>s.some(p=>size(q,p)<1.3));
   if(near(row.pts,v.world)&&near(v.world,row.pts))return true;
  }
  return false;
 }
 const ray=new Raycaster(),canvas=m.renderer.domElement;
 let start=null;
 canvas.addEventListener('wheel',()=>{settle=null},{passive:true});
 canvas.addEventListener('pointerdown',ev=>{settle=null;if(ev.isPrimary!==false)start=[ev.clientX,ev.clientY]});
 canvas.addEventListener('pointerup',ev=>{
  if(!start||!root.visible||ev.isPrimary===false)return;
  const gap=size(start,[ev.clientX,ev.clientY]);start=null;if(gap>5)return;
  const b=canvas.getBoundingClientRect();ray.setFromCamera(new Vector2(2*(ev.clientX-b.left)/b.width-1,1-2*(ev.clientY-b.top)/b.height),m.camera);
  const hit=ray.intersectObjects(root.children,true)[0];if(!hit)return;
  const item=entries.find(v=>v.group===hit.object.parent);
  if(item){show(item.key);panel.open=true}
 });
 return {root,focus,update,maskRow,revision:()=>revision,stats:()=>({enabled,visible:root.visible,selected,waiting,shown,revision,active:Object.fromEntries(entries.filter(v=>v.group).map(v=>[v.key,v.stats]))})};
}
globalThis.A21KlNmmst={install,places:cam,boundaries:raw};
})();
