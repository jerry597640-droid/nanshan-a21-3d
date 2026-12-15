/* Original A21 Three.js renderer, Keelung east-side civic / heritage exteriors.
 * Geometry is authored from public OSM, NLSC positioning and official exterior references. */
(()=>{
'use strict';
const raw={"ag":{"anchor":[121.76974,25.15381],"osm":"w490829730","rings":[[[121.7693004,25.1537272],[121.7696734,25.1534807],[121.7697575,25.1535849],[121.7698423,25.1535289],[121.7699551,25.1536687],[121.7700169,25.1536278],[121.770157,25.1538015],[121.7696373,25.1541449]]],"spines":[[[121.76958561,25.15413444],[121.76967412,25.15408588],[121.77010059,25.15380668]],[[121.76938444,25.1539912],[121.76947832,25.15394021],[121.76993161,25.15364159]],[[121.76921546,25.15382125],[121.76932544,25.15377026],[121.76972508,25.15351534]]]},"hall":{"anchor":[121.76545,25.15087],"osm":"r7872747","rings":[[[121.7651777,25.1510182],[121.7653263,25.1506446],[121.7654135,25.1506053],[121.7657165,25.1507041],[121.765544,25.1511376]],[[121.765313,25.15096],[121.765482,25.1510146],[121.7655814,25.1507629],[121.7654347,25.1507154],[121.7654038,25.1507302]]],"rooftris":[[[9.4809,-29.6434],[-13.818,-9.9698],[3.2276,-16.0181]],[[-12.4765,24.9687],[-13.818,-9.9698],[-27.4644,-16.4169]],[[-1.5432,17.1258],[-12.4765,24.9687],[-3.6814,29.3221]],[[-13.818,-9.9698],[9.4809,-29.6434],[-27.4644,-16.4169]],[[-13.818,-9.9698],[-12.4765,24.9687],[-4.6598,15.4863]],[[26.8794,18.3776],[9.4809,-29.6434],[3.2276,-16.0181]],[[-12.4765,24.9687],[-1.5432,17.1258],[-4.6598,15.4863]],[[26.8794,18.3776],[3.2276,-16.0181],[13.2531,11.864]],[[13.2531,11.864],[-1.5432,17.1258],[-3.6814,29.3221]],[[-3.6814,29.3221],[26.8794,18.3776],[13.2531,11.864]]]},"house":{"anchor":[121.75828,25.14047],"osm":"w704311569","rings":[[[121.7582166,25.1404572],[121.7582417,25.1404206],[121.7583444,25.1404783],[121.7583221,25.1405109],[121.7583059,25.1405018],[121.758295,25.1405178],[121.7582329,25.1404829],[121.7582411,25.1404709]]],"extend":[[121.75818354,25.14038719],[121.75824523,25.14042118],[121.75821304,25.14047217],[121.75828546,25.14051588],[121.75834179,25.1404916],[121.75832033,25.14046489],[121.7583552,25.14044061],[121.75839007,25.14045032],[121.75841689,25.14041875],[121.75825059,25.14031677]],"modelBasis":[[121.75826937,25.14042361],[121.75821304,25.14039204],[121.75834179,25.14046246],[121.7583096,25.14040418],[121.75825059,25.14039204]],"front":[[121.75818086,25.14046489],[121.75822914,25.14048917],[121.75827742,25.14051345],[121.75833642,25.14054501],[121.75837129,25.14054987]]},"tower":{"anchor":[121.7469797,25.1327966],"osm":"w770012483","rings":[[[121.7469305,25.132856],[121.7469808,25.1326884],[121.7470367,25.1327027],[121.7469908,25.1328698],[121.746943,25.1329242]]],"walk":[[121.74696386,25.1330419],[121.74697459,25.13299333],[121.74701214,25.13286706],[121.74707383,25.1326218],[121.74713016,25.13241297],[121.74715698,25.13229884],[121.74717039,25.13226242],[121.74717307,25.13224299]],"foot":[[121.74697727,25.13283792],[121.74696654,25.13288649],[121.74702555,25.13285978],[121.7470336,25.13281364]],"land":[121.74717307,25.13224299]},"muse":{"anchor":[121.74406,25.131451],"osm":"w1549783013","rings":[[[121.7437845,25.1317511],[121.7439683,25.1316536],[121.7440208,25.1316258],[121.7441141,25.1317703],[121.7443594,25.1316405],[121.744491,25.1315703],[121.7446017,25.1315115],[121.7445724,25.1314663],[121.7443172,25.1310673],[121.7441402,25.1311604],[121.743591,25.1314501],[121.7436895,25.1316044]]],"frame":[[121.7436406,25.13144409],[121.74431115,25.13109441],[121.74458206,25.13150722],[121.7441234,25.13176948],[121.74401343,25.13161164],[121.74378544,25.1317282]],"mass":[[121.74366206,25.13143437],[121.74428433,25.13110655],[121.74444795,25.13135667],[121.74382299,25.13168691]],"top":[[121.7441234,25.13119883],[121.74427092,25.13111626],[121.74442112,25.13135181],[121.74426824,25.13143194]]}};
const cam={
 tower:['基隆塔・主普壇空中廊道',[121.747034,25.13263],103,31,16,[-1.23,.25],'橘色橋式起重機意象、步道與室內觀景盒。市府完工資料約64公尺、廊道約87公尺；設計者列47.27公尺。視覺模型採可對位的兩端與地形，不將不同高度基準當成測量值。','https://klctb.klcg.gov.tw/cp.aspx?n=7492'],
 muse:['基隆美術館・文化中心',[121.74406,25.13145],106,15,11,[-.97,1.07],'信一路181號，與文化中心同一館舍。複合館舍標稱46.8公尺；白色預鑄板、深灰擴張網、退縮玻璃與西南簷廊。通廊外部敞開，未建地下室或室內。','https://kmoa.klcg.gov.tw/cp.aspx?n=7476'],
 ag:['阿根納造船廠遺構',[121.76974,25.15381],105,7,7,[-.91,.66],'遺構外觀。保留三道可辨識跨架、外挑承梁與缺損牆；不補傳統屋頂、不設可通行入內動線。模型表面不代表安全或開放。','https://nchdb.boch.gov.tw/assets/overview/historicalBuilding/20160728000001'],
 hall:['漁會正濱大樓（原水產館）',[121.76545,25.15087],79,4,7,[-.81,1.09],'中正路391號。兩層回字形，保留中庭、黃褐十三溝面磚、洗石子基座與西南角雨庇、圓窗。非旁邊彩色街屋。','https://klctb.klcg.gov.tw/cp.aspx?n=7494'],
 house:['基隆要塞司令官邸（李宅）',[121.75828,25.14043],53,4,15,[-.65,-1.00],'中正路230號。坡上日式木造、灰瓦屋頂、雨淋板、庭院與沿街石牆。只按公開可見外觀近似建模，與要塞司令部和校官眷舍不同。','https://travel.klcg.gov.tw/TourContent.aspx?n=8103&s=1173'],
};
const aliases={museum:'muse',art:'muse',agena:'ag',shipyard:'ag',ruins:'ag',zhengbin:'hall',fishery:'hall',residence:'house',commander:'house',fort:'house'};
const opal={orange:[0xe88630,.53,.38],orangeDark:[0xad4522,.46,.49],orangePale:[0xf0a252,.42,.44],steel:[0x465359,.30,.56],iron:[0x6d7678,.32,.54],
 glass:[0x607f87,.32,.23],glaze:[0x6e8a93,.15,.29,.79],darkGlass:[0x242f36,.20,.28],paleGlass:[0x94abac,.28,.28,.66],silver:[0xbdc7c9,.44,.33],
 white:[0xe9e8e2,.04,.76],warmWhite:[0xd9d5c8,.08,.84],joint:[0xb3b5b0,.08,.89],charcoal:[0x4c5154,.12,.81],screen:[0x787d7f,.33,.65],
 concrete:[0x939086,.05,.92],cement:[0x807d72,.04,.91],stain:[0x5e601f,.02,.97],soot:[0x50554d,.03,.92],edge:[0xaca79a,.02,.89],
 sand:[0xbda989,.03,.92],brick:[0x9c8062,.05,.85],brick2:[0xab8b6b,.05,.9],stone:[0x7d7770,.07,.93],brown:[0x4f3b2d,.02,.9],grout:[0x756d59,.03,.87],
 wood:[0x855b40,.06,.83],woodDark:[0x67452e,.04,.84],glowWood:[0xb98a54,.12,.52],roof:[0x555d61,.14,.74],roofShade:[0x43494e,.12,.86],
 terracotta:[0x893f2d,.23,.68],moss:[0x677557,.02,.95],grass:[0x788f58,.02,.94],leaves:[0x526f4a,.02,.93],water:[0x658a87,.19,.43],road:[0x91938e,.04,.92]};
const mix=(a,b,t)=>a+(b-a)*t,Q=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)],pt=([x,z],y)=>[x,y,z],norm=([a,b])=>{const r=Math.hypot(a,b)||1;return[a/r,b/r]},size=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),sum=(a,b,t=1)=>[a[0]+b[0]*t,a[1]+b[1]*t],rand=i=>(((Math.sin(i*133.541)*15141.71)%1)+1)%1;
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
const centroid=r=>r.reduce((s,p)=>sum(s,p,1/r.length),[0,0]);
const bb=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const area=r=>Math.abs(r.reduce((s,a,i)=>{const p=r[(i+1)%r.length];return s+(a[0]-r[0][0])*(p[1]-r[0][1])-(p[0]-r[0][0])*(a[1]-r[0][1])},0))*.5;
function inside(p,r){let flip=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [x,z]=r[i],[X,Z]=r[j];if((z>p[1])!==(Z>p[1])&&p[0]<x+(X-x)*(p[1]-z)/(Z-z))flip=!flip}return flip;
}
const within=(p,r,e)=>inside(p,r)||r.some((a,i)=>{
 const b=r[(i+1)%r.length],X=b[0]-a[0],Z=b[1]-a[1],d=X*X+Z*Z;if(d<.04)return false;
 return size(p,Q(a,b,clamp(((p[0]-a[0])*X+(p[1]-a[1])*Z)/d,0,1)))<e;
});
function install(api,{go,grade,state,keelung}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('kl'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Raycaster,Vector2}=api;
 const root=new Group();root.name='基隆東岸｜城市地標與歷史建物';root.visible=false;m.scene.add(root);
 const mats=Object.fromEntries(Object.entries(opal).map(([k,[color,metalness,roughness,opacity]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2,...(opacity?{transparent:true,opacity,depthWrite:false}:{})})]));
 const items=Object.fromEntries(Object.entries(raw).map(([k,d])=>{
  const p=api.geoToWorld(...d.anchor),world=d.rings.map(r=>r.map(g=>api.geoToWorld(...g))),local=g=>{const a=api.geoToWorld(...g);return [a[0]-p[0],a[1]-p[1]]},r=world.map(a=>a.map(g=>sum(g,p,-1)));
  return [k,{p,world,r,local,id:d.osm,extent:bb(world[0]),area:area(r[0]),group:null,meta:{},sig:'',ground:(x,z)=>safe(p[0]+x,p[1]+z)}]
 }));
 function safe(x,z){const h=grade(x,z);return h?.key==='keelung-regional'&&Number.isFinite(h.y)?h.y:NaN}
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
 const place=(data,row)=>data.map(row.local);
 const stairs=(b,center,run,side,start,end,lo,hi,w,N,m='stone')=>{
  for(let i=0;i<N;i++){
   const a=sum(center,run,mix(start,end,i/N)),c=sum(center,run,mix(start,end,(i+1)/N)),p=[sum(a,side,-w/2),sum(c,side,-w/2),sum(c,side,w/2),sum(a,side,w/2)];
   b.prism(m,p,lo-.13,mix(lo,hi,(i+1)/N));
  }
 };
 const smallTree=(b,p,y,r,seed)=>{
  b.bar('woodDark',pt(p,y),pt(p,y+r*.95),.14);
  const bough=Array.from({length:6},(_,i)=>sum(p,[Math.cos(i*Math.PI/3),Math.sin(i*Math.PI/3)],r*.55));
  for(let i=0;i<6;i++){const j=(i+1)%6;b.tri(i%3===0?'leaves':'grass',pt(bough[i],y+r*.93),pt(bough[j],y+r*.93),pt(sum(p,[.17,.12]),y+r*1.38));b.tri(seed%2?'leaves':'moss',pt(bough[j],y+r*.93),pt(bough[i],y+r*.93),pt(p,y+r*.65))}
 };
 function tower(b,v,y){
  const line=place(raw.tower.walk,v),end=line.at(-1),peak=v.ground(...end)-y+.40;
  // The authorities quote different height references. Keep the built walk aligned to the hillside (relative terrain).
  const bottom=(x,z)=>Math.min(-.2,v.ground(x,z)-y-.25);
  const axis=norm(sum(line[5],line[1],-1)),side=[axis[1],-axis[0]],bridgeWidth=4.59;
  const center=sum(Q(line[2],line[3],.25),side,-.67);
  const T=(x,z)=>sum(sum(center,side,x),axis,z),R=(x,z,w,d)=>rect(x,z,w,d).map(([a,c])=>T(a,c));
  const podium=R(-1.6,-.7,10.8,19.3),core=R(-.6,0,6.65,16.3),screen=R(-3.76,-.15,2.20,16.55);
  b.prism('cement',podium,bottom,1.40,'concrete');
  b.prism('glass',core,1.4,peak-3.4,'steel');
  // Visible lifts/glass frame, orange-brown stair casing and diagonal exposed bracing.
  const edge=(a,c,t)=>Q(a,c,t);
  for(let i=0;i<core.length;i++){const a=core[i],c=core[(i+1)%core.length],d=size(a,c),n=Math.max(2,Math.round(d/2.25)),o=normalTo(a,c,core);
   const at=t=>sum(Q(a,c,t),o,.066);
   for(let j=0;j<=n;j++)b.bar('silver',pt(at(j/n),1.4),pt(at(j/n),peak-3.4),.093,.071);
   for(let h=3;h<peak-3.4;h+=3.25)b.bar('iron',pt(at(0),h),pt(at(1),h),.13,.115);
  }
  b.skin('terracotta',screen,2.10,peak-4);
  for(let f=0;f<3;f++){
   const a=screen[f],c=screen[f+1],n=Math.ceil(size(a,c)/.82),o=normalTo(a,c,screen);
   for(let j=0;j<n;j++)for(let h=2.55;h<peak-4.24;h+=1.48){
    const p=sum(Q(a,c,(j+.25)/n),o,.053),q=sum(Q(a,c,(j+.80)/n),o,.053);
    b.face((j+Math.floor(h))%3?'orangeDark':'orange',p,q,h,h+.105);
   }
  }
  for(const k of [-6.6,6.6]){
   const P=T(-2.95,k),Q=T(2.9,k);for(const q of [P,Q])b.bar('steel',pt(q,1.1),pt(q,peak-3.4),.45,.4);
   for(let h=3.4;h+5.9<peak-3.5;h+=5.9){b.bar('iron',pt(P,h),pt(Q,h+5.9),.22,.27);b.bar('iron',pt(Q,h),pt(P,h+5.9),.22,.27)}
  }
  const tracks=[];let total=0;
  for(let i=0;i<line.length-1;i++){
   const d=size(line[i],line[i+1]),n=Math.max(1,Math.ceil(d/4.6));
   for(let j=0;j<n;j++)tracks.push([Q(line[i],line[i+1],j/n),total+j*d/n]);total+=d;
  }
  tracks.push([line.at(-1),total]);
  // The last five metres are the junction to the existing public plaza, not an invented continuation.
  function deckY(s){return peak-Math.max(0,((s-79)/Math.max(12,total-79)))*.22}
  const under=(p,h)=>v.ground(...p)-y;
  const deckRise=4.38,section=k=>Math.sin(k*Math.PI)*.33;
  const F=(i,w,h)=>pt(sum(tracks[i][0],side,w),deckY(tracks[i][1])+h);
  for(let i=0;i<tracks.length-1;i++){
   const s0=tracks[i][1],s1=tracks[i+1][1],e=i+1,base=-deckRise,top=0,W=bridgeWidth/2; 
   const full=s0<total-4;
   const sides=[-W,W];
   b.quad('warmWhite',F(i,-W,top),F(i,W,top),F(e,W,top),F(e,-W,top));
   b.quad('concrete',F(i,-W,top-.31),F(i,W,top-.31),F(e,W,top-.31),F(e,-W,top-.31));
   for(const w of sides){
    b.quad('orangePale',F(i,w,top-.31),F(e,w,top-.31),F(e,w,top),F(i,w,top));
    b.bar('silver',F(i,w,top+.98),F(e,w,top+.98),.11,.10);
    b.bar('silver',F(i,w,top+.12),F(i,w,top+.99),.083,.08);
    for(let a=1;a<4;a++)b.bar('silver',F(i,w,.20+.18*a),F(e,w,.20+.18*a),.040,.038);
    if(!full)continue;
    b.bar('orange',F(i,w,base+.22),F(e,w,base+.22),.52,.42);
    b.bar('orange',F(i,w,top-.51),F(e,w,top-.51),.56,.44);
    b.bar('orange',F(i,w,base+.31),F(e,w,top-.6),.45,.31);
    if(i%3===0)b.bar('orangeDark',F(i,w,base+.22),F(i,w,top-.3),.31,.25);
    b.bar('steel',F(i,w,base-1.32),F(e,w,base-1.32),.20,.17);
    b.bar('steel',F(i,w,base-1.3),F(e,w,base-.1),.12,.13);
   }
   if(full){
    b.quad('iron',F(i,-W,base),F(e,-W,base),F(e,W,base),F(i,W,base));
    if(i%5===2&&s0>22&&s1<total-9){
     const G=Q(tracks[i][0],tracks[e][0],.45),n=1.35+(i%2)*.65,w=i%2?1:-1;
     const r=[sum(tracks[i][0],side,w*(W-.5)),sum(tracks[e][0],side,w*(W-.5)),sum(G,side,w*(W+n))];
     const floor=deckY(s0)+base+.22,cap=floor+2.95;
     b.prism('glaze',r,floor,cap,'orangePale');
     b.lip('orange',r,floor,.33);b.lip('silver',r,cap,.18);
     for(const j of r)b.bar('silver',pt(j,floor),pt(j,cap),.12,.13);
    }
   }
  }
  for(const i of [3,11]){
   if(i>=tracks.length)continue;
   const a=tracks[i][0],p=sum(a,side,i%2?.80:-.80),floor=under(p);
   const up=deckY(tracks[i][1])-deckRise-1.25;
   if(up-floor>4.3){
    const localFoot=rect(p[0],p[1],1.8,1.4);
    b.prism('concrete',localFoot,floor-.28,floor+.48);
    for(const s of [-1,1])b.bar('steel',pt(p,floor+.25),pt(sum(a,side,s*1.81),up),.44,.46,6);
   }
  }
  const lounge=R(-.09,.48,7.35,8.0),top=peak+8.32;
  b.prism('glaze',lounge,peak+.04,top-.3,'steel');
  b.skinCollar('silver',lounge,top-.34,top,.09);
  for(const S of lounge)b.bar('silver',pt(S,peak),pt(S,top),.133,.133);
  b.lip('steel',lounge,peak+2.88,.14);b.lip('silver',lounge,peak+5.47,.13);
  for(const [i,a]of lounge.entries()){
   const c=lounge[(i+1)%lounge.length],n=Math.ceil(size(a,c)/1.28);for(let j=1;j<n;j++)b.bar('silver',pt(edge(a,c,j/n),peak+.05),pt(edge(a,c,j/n),top-.22),.085,.08);
  }
  b.bar('iron',pt(T(-2.4,-2.2),top-.05),pt(T(-2.4,-2.2),top+2.6),.12,.12,6);
  v.meta={top:top+2.6,deck:peak,bridge:total,terrain:Math.round(y*100)/100,endGrade:v.ground(...end),landingAlignment:y+deckY(total)-v.ground(...end)};
 }
 function museum(b,v,y){
  const pad=place(raw.muse.frame,v),mass=place(raw.muse.mass,v),top=place(raw.muse.top,v);
  const base=(x,z)=>Math.min(-.15,v.ground(x,z)-y-.22),front=[pad[0],pad[1]],west=[pad[5],pad[0]];
  const inward=(a,c)=>normalTo(a,c,pad).map(x=>-x);
  // Behind the canopy, avoid extending a solid lower wall from one end of the public passage to the other.
  const drop=(r,d)=>{const C=centroid(r);return r.map(q=>sum(q,norm(sum(C,q,-1)),d))};
  const inner=drop(pad,2.45),pmin=base;
  b.prism('charcoal',inner,base,0.36);
  for(let i=0;i<inner.length;i++){
   const a=inner[i],c=inner[(i+1)%inner.length],L=size(a,c),n=Math.max(2,Math.floor(L/4.8)),o=normalTo(a,c,inner),
    at=(t,s=.07)=>sum(Q(a,c,t),o,s);
   for(let j=0;j<n;j++){
    const u=j/n,w=(j+1)/n,open=(i===0&&(j===Math.floor(n*.3)||j===Math.floor(n*.7)))||(i===5&&j===Math.floor(n*.55));
    if(!open){
     b.face(i===0||i===5?'glass':'screen',at(u+.017/n),at(w-.017/n),.33,7.2);
     for(let k=0;k<3;k++){const f=(j+k/3)/n;b.bar('iron',pt(at(f),.36),pt(at(f),7.27),.092,.11)}
    }
    if(j%2===0){
     const p=Q(a,c,(j+.03)/n),q=rect(p[0],p[1],.62,.67);
     b.prism('warmWhite',q,pmin,7.5);
    }
    if(i!==0&&i!==5&&j%4===1)b.face('charcoal',at(u,.11),at(w,.11),.35,7.25);
   }
  }
  b.prism('charcoal',pad,6.97,8.35,'iron');
  b.skinCollar('screen',pad,7.19,8.16,.07);
  for(const P of [front,west]){
   const [a,c]=P,o=inward(a,c),D=size(a,c),N=Math.ceil(D/1.1);
   for(let j=0;j<N;j++){
    const A=Q(a,c,(j+.22)/N),Z=Q(a,c,(j+.74)/N);
    for(let i=1;i<=3;i++){
     const p=sum(A,o,i*.68),q=sum(Z,o,i*.68),r=sum(Q(A,Z,.55),o,i*.68+.29);
     b.tri(i%2?'silver':'screen',pt(p,7.02),pt(q,7.02),pt(r,6.56));
    }
   }
   for(let j=0,N=Math.floor(D/8.3);j<N;j++){
    const p=sum(Q(a,c,(j+.22)/N),o,.64),g=rect(p[0],p[1],.68,.72);b.prism('warmWhite',g,pmin,7.05);
   }
  }
  // The retained white vertical hollow-core precast envelope, and the darker glazed side.
  b.prism('warmWhite',mass,10.82,39.62,'concrete');
  for(let j=0;j<mass.length;j++){
   const a=mass[j],c=mass[(j+1)%mass.length],D=size(a,c),o=normalTo(a,c,mass),n=Math.max(3,Math.floor(D/2.76));
   for(let h=12.25;h<39.3;h+=1.55)b.face('joint',a,c,h,h+.042,sum([0,0],o,.043));
   for(let i=0;i<n;i++){
    const u=(i+.06)/n,w=(i+.94)/n,P=Q(a,c,u),J=Q(a,c,w);
    let glazed=(j===0&&i>n*.23&&i<n*.48&&i%3===1)||j===3&&i>=1&&i<n-1;
    if(glazed){
     b.face(j===3?'charcoal':'darkGlass',P,J,11.1,39.15,sum([0,0],o,.104));
     for(let h=13.2;h<39;h+=3.45)b.face('silver',P,J,h,h+.17,sum([0,0],o,.17));
     if(j===3)b.bar('silver',pt(sum(P,o,.19),11.1),pt(sum(P,o,.19),39.2),.14,.155);
    }else{
     const shift=sum([0,0],o,.116);
     b.face(i%4?'white':'warmWhite',P,J,10.87,39.58,shift);
     for(let h=12.3;h<39.52;h+=1.49)b.face('joint',P,J,h,h+.048,sum([0,0],o,.123));
    }
   }
   b.face('glass',a,c,8.35,10.79,sum([0,0],o,.028));
   for(let i=0;i<n;i++){
    const pp=sum(Q(a,c,i/n),o,.07);b.bar('joint',pt(pp,8.35),pt(pp,10.8),.13,.14);
   }
  }
  b.skinCollar('white',mass,39.35,40.1,.12);
  b.prism('white',top,39.85,46.8,'warmWhite');
  // Older, lower northern wing visible behind retained main roof.
  const low=[pad[2],pad[3],pad[4],Q(mass[2],mass[3],.53),mass[2]];
  b.prism('joint',low,8.35,25.5,'concrete');
  for(let j=0;j<3;j++){const p=Q(low[1],low[0],.22+j*.19),center=Q(p,low[3],.21);
   b.prism('iron',rect(center[0],center[1],2.8,2.1),25.5,26.48,'screen');
  }
  const D=size(...front),o=inward(...front),u=norm(sum(front[1],front[0],-1)),C=Q(...front,.39),H=v.ground(...C)-y;
  for(const off of [-4.45,4.45]){
   const p=sum(C,u,off);stairs(b,p,o,u,.38,3.12,H-.01,H+.92,6.25,5,'joint');
  }
  v.meta={height:46.8,shared:true,opening:'5m 視覺開口'};
 }
 function agena(b,v,y){
  const rows=raw.ag.spines.map(p=>place(p,v)),r=v.r[0],H=[16.6,16.7,15.25],floor=[6.48,7.16,6.29];
  const yd=(p)=>v.ground(...p)-y;
  const S=(l,c,w)=>{const U=norm(sum(l[2],l[1],-1));return sum(Q(l[1],l[2],c),[U[1],-U[0]],w)};
  for(let row=0;row<rows.length;row++){
   const l=rows[row],n=row===2?10:12,A=l[0],C=l[1],D=l[2],L=size(C,D),u=norm(sum(D,C,-1)),s=[u[1],-u[0]],h=H[row],f=floor[row],step=L/n;
   const tip=sum(C,u,-Math.min(9.7,size(A,C))),end=Q(C,D,.984);
   for(const strip of [-.68,.68]){
    const P=sum(tip,s,strip),R=sum(end,s,strip);
    b.bar('cement',pt(P,h),pt(R,h-.07),.55,.62);
    b.bar('soot',pt(P,h+.57),pt(R,h+.39),.23,.18);
    b.bar('edge',pt(sum(P,s,-.09),h+.35),pt(sum(R,s,-.09),h+.25),.18,.21);
    b.bar('concrete',pt(sum(C,s,strip),h-1.96),pt(sum(end,s,strip),h-1.96),.37,.49);
    b.bar('cement',pt(sum(C,s,strip),h-7.25),pt(P,h-.26),.72,.64);
    b.bar('soot',pt(sum(C,s,strip),h-4.31),pt(Q(sum(C,s,strip),P,.76),h-.42),.44,.49);
   }
   for(let j=0;j<=n;j++){
    const P=S(l,j/n,0),g0=yd(P),z=(row*19.5+j*2.3);
    if(!within(P,r,2)||!Number.isFinite(g0))continue;
    const h0=Math.min(g0-.28,-.18);
    if(j%3!==2||row!==2)b.prism('concrete',rect(P[0],P[1],.91,.89),h0,h-.21,'cement');
    const u0=Math.min(0.88*L,(j+.52)*step),
     A=sum(P,s,-.33),B=sum(A,u,.47),o=sum(Q(C,D,.21),s,1.24);
    if(j%3!==1&&j<n){
     b.face('stain',A,B,Math.min(g0+.8,(j%3)*.72+.45),g0+1.3+rand(z)*1.9);
     const p=sum(P,s,.48);b.prism('cement',rect(p[0],p[1],1.24,.58),f-.77,f-.15);
    }
    if(j%4!==0&&j<n){
     const ex=S(l,(j+.82)/n,0);b.bar('cement',pt(P,f-.3),pt(ex,f-.3),.55,.62);
     if(j%4!==2||row===2){
      const l0=S(l,(j+.08)/n,0.08),r0=S(l,(j+.67)/n,.10),h1=Math.min(f-.48,3.3+rand(z+25)*1.2);
      b.face('concrete',l0,r0,h0,h1);
     }
    }
    for(let l=0;l<3;l++)if((j+l+row)%3!==2){
     const u2=rand(z+2*l)*1.6;const p=sum(sum(P,u,.25+u2),s,-.26);
     const a=sum(p,u,.08),c=sum(p,u,.20),q=sum(p,u,.30);
     b.quad('soot',pt(p,7.2+l*1.2),pt(a,7.16+l*1.2),pt(q,7.98+l*1.22),pt(c,8.2+l*1.12));
    }
   }
   // A surviving open concrete floor, not a new roof over the ruin.
   if(row<2){
    const N=29,k=rows[row+1];
    for(let j=0;j<N;j++){
     if(j<2||j>25&&(j%2===1)||row===1&&j>13&&j<17)continue;
     const a=Q(rows[row][1],rows[row][2],j/N),c=Q(rows[row][1],rows[row][2],(j+1)/N),
      ac=Q(a,Q(k[1],k[2],j/N),.94),cc=Q(c,Q(k[1],k[2],(j+1)/N),.94);
     const P=[a,c,cc,ac];if(!P.every(p=>within(p,r,1.0)))continue;
     b.prism(j%5===0?'edge':'concrete',P,f-.42,f,j%7===0?'cement':'edge');
    }
   }
  }
  for(let j=0;j<103;j++){
   const a=2.1+99.7*rand(j+.67),c=rand(j*19.21)*bb(r)[3],P=[a-44,c-13],d=yd(P);
   if(!inside(P,r)||!Number.isFinite(d))continue;
   const A=.15+rand(j+1)*.72;
   b.tri(j%5===0?'moss':'cement',pt([P[0]-A,P[1]+.4],d+.045),pt([P[0]+A*.8,P[1]+A],d+.032),pt(P,d+A*.48));
   if(j%11===0&&Math.abs(P[0])>18)smallTree(b,P,d,.9+(j%4)*.3,j);
  }
  v.meta={spines:3,roof:false,remains:true,waterCantilever:true};
 }
 function hall(b,v,y){
  const [ext,court]=v.r,top=10.5,body=(x,z)=>v.ground(x,z)-y-.23;
  const ix=(r,i)=>r[(i+r.length)%r.length],D=(a,c)=>norm(sum(c,a,-1));
  // Retain the central courtyard as a real hole (constrained triangulation prepared from OSM rings).
  for(const t of raw.hall.rooftris){
   b.tri('concrete',...t.map(p=>pt(p,top-.37)));
   b.tri('stone',...t.map(p=>pt(p,.36)));
  }
  for(let i=0;i<court.length;i++){
   const a=court[i],c=ix(court,i+1),o=normalTo(a,c,court).map(x=>-x),p=(f,j=.04)=>sum(Q(a,c,f),o,j),count=Math.max(4,Math.ceil(size(a,c)/3.65));
   b.face('brick',p(0,0),p(1,0),5.03,top);
   b.face('edge',p(0),p(1),4.59,5.2);
   for(let j=0;j<count;j++){
    const f=j/count,w=(j+1)/count,A=p(f),C=p(w),a0=p(f+.20/count),c0=p(w-.20/count);
    b.face('sand',A,a0,.36,4.62);b.face('sand',c0,C,.36,4.62);
    b.face('darkGlass',a0,c0,6.03,8.9);
    for(let k=1;k<=3;k++)b.bar('woodDark',pt(p(mix(f,w,k/4),.12),6.04),pt(p(mix(f,w,k/4),.12),8.89),.049);
    b.bar('edge',pt(a0,8.9),pt(c0,8.9),.145,.12);
   }
  }
  const base=(x,z)=>Math.min(-.17,body(x,z)), outerCenter=centroid(ext);
  for(let i=0;i<ext.length;i++){
   const a=ext[i],c=ix(ext,i+1),D=size(a,c),o=normalTo(a,c,ext),p=(u,r=.047)=>sum(Q(a,c,u),o,r);
   const isPortal=i===1, N=isPortal?3:Math.max(5,Math.round(D/2.93));
   b.face('stone',a,c,base,.84);
   b.face('brick',a,c,.84,top-.35);
   for(let g=0;g<21;g++){
    const h=.97+g*.447;
    b.face(g%5===0?'brick2':'grout',p(.007,.028),p(.991,.028),h,h+(g%5===0?.083:.022));
   }
   b.face('sand',p(0,.07),p(1,.07),top-.52,top+.28);
   b.bar('edge',pt(p(0,.155),top+.26),pt(p(1,.155),top+.26),.26,.19);
   for(let j=0;j<N;j++){
    const l=(j+.21)/N,rr=(j+.78)/N,m=(j+.5)/N;
    for(const [z,h]of [[1.48,4.07],[5.81,9.21]]){
     if(isPortal&&z<2)continue;
     const arc=(h>8.7&&(isPortal||j%7===4)&&D>7)? .25:0;
     if(z<2&&j===0&&(i===0||i===2)){
      const center=p(m,.08),u=norm(sum(c,a,-1)),R=Math.min(.86,D/(N*3.4)),v=Array.from({length:13},(_,k)=>pt(sum(center,u,R*Math.cos(k*2*Math.PI/12)),2.82+R*Math.sin(k*2*Math.PI/12)));
      for(let i=0;i<12;i++){b.tri('darkGlass',pt(center,2.82),v[i],v[i+1]);b.bar('sand',v[i],v[i+1],.105,.105)}
      continue;
     }
     const L=p(l,.089),R=p(rr,.089);
     b.face('brown',L,R,z,h-.37);
     b.face('glass',p(l+.021/N,.123),p(rr-.021/N,.123),z+.15,h-.38);
     if(arc){
      const m0=p(m,.10),u=norm(sum(R,L,-1)),r=size(L,R)/2;
      for(let k=0;k<10;k++){
       const at=f=>pt(sum(m0,u,r*Math.cos(Math.PI*f)),h-.37+arc*Math.sin(Math.PI*f));
       b.tri('glass',pt(m0,h-.37),at(k/10),at((k+1)/10));b.bar('brick2',at(k/10),at((k+1)/10),.08,.09);
      }
     }
     b.bar('stone',pt(p(l-.021/N,.13),z-.097),pt(p(rr+.028/N,.13),z-.097),.139,.119);
     for(let k=1;k<4;k++){const q=p(mix(l,rr,k/4),.151);b.bar('woodDark',pt(q,z),pt(q,h-.35),.041)}
     for(let k=1;k<4;k++){const Y=mix(z+.11,h-.38,k/4);b.bar('woodDark',pt(p(l,.147),Y),pt(p(rr,.147),Y),.05);}
    }
   }
   for(let j=0;j<N;j+=2){
    for(let groove=0;groove<13;groove++){const u=(j+.92+groove*.006)/N; b.face('grout',p(u,.038),p(u+.00155/N,.038),.89,top-.51)}
   }
   if(isPortal){
    const can=[p(.08,-.05),p(.93,-.05),p(.88,2.2),p(.13,2.2)];
    b.prism('edge',can,4.69,5.10,'sand');b.lip('warmWhite',can,5.02,.16);
    for(let j=0;j<4;j++){const q=p(.15+j*.235,1.70);b.prism('stone',rect(q[0],q[1],.38,.40),base,4.69)}
    for(let j=0;j<3;j++)b.face('darkGlass',p(.13+j*.253),p(.32+j*.253),.76,4.47,sum([0,0],o,.031));
    // Main shallow entry apron remains within cadastral road setback.
   }
  }
  b.roof('stone',court,.38); // open courtyard ground, not a lid
  for(const r of [ext,court])b.lip('edge',r,10.70,.13);
  v.meta={height:top+.28,courtyard:area(court),storeys:2};
 }
 function residence(b,v,y){
  const points=place(raw.house.modelBasis,v),center=points[0],u=norm(sum(points[2],points[1],-1)),s=[-u[1],u[0]];
  const F=(x,z)=>sum(sum(center,u,x),s,z),R=(x,z,w,d)=>rect(x,z,w,d).map(p=>F(...p));
  const terrace=R(.2,-.9,26.1,12.1),base=(x,z)=>Math.min(-.22,v.ground(x,z)-y-.19);
  const roadGround=v.ground(...F(.0,-9.1)),platform=clamp(roadGround-y+2.45,.28,3.05),lift=platform-.28;
  b.prism('stone',terrace,base,platform,'grass');
  const front=place(raw.house.front,v);
  for(let i=0;i<front.length-1;i++){
   const a=front[i],c=front[i+1],D=size(a,c),p=Q(a,c,.54),level=clamp(v.ground(...p)-y+.92,-2.75,platform-.11),N=Math.ceil(D/1.05);
   const G=(x,z)=>Math.min(level-.16,base(x,z)),U=norm(sum(c,a,-1)),v0=[U[1],-U[0]];
   b.face('stone',a,c,G,level);b.bar('edge',pt(a,level),pt(c,level),.32,.20);
   for(let k=0;k<N;k++){
    const P=Q(a,c,k/N),Q0=Q(a,c,(k+.89)/N);
    for(let j=0;j<5;j++){
     const h=level-.18-j*.39;
     const X=sum(Q(P,Q0,j%2?.27:.03),v0,.063),Z=sum(Q(P,Q0,j%2?.92:.76),v0,.063);
     b.face((k+j)%4===0?'soot':'cement',X,Z,h-.26,h-.027);
    }
   }
  }
  const hipped=(x,z,w,d,baseY,eave,H,mode)=>{
   eave+=lift;H+=lift;
   const ring=R(x,z,w,d),e=.34,L=x-w/2-e,M=x+w/2+e,A=z-d/2-e,B=z+d/2+e;
   const end=.24*w,p0=mode==='hip'?L+end:L,p1=mode==='hip'?M-end:M,ridge=[F(p0,z),F(p1,z)];
   b.prism('woodDark',ring,baseY,eave,'brown');
   for(let i=0;i<ring.length;i++){
    const a=ring[i],c=ring[(i+1)%ring.length],o=normalTo(a,c,ring),N=Math.max(1,Math.round(size(a,c)/.94));
    for(let h=baseY+.13;h<eave;h+=.214)b.face((Math.floor(h*4)%2?'wood':'brown'),a,c,h,h+.169,sum([0,0],o,.053));
    if(i===0||i===2||i===3){
     for(let j=0;j<N;j++){
      const p=(f,t)=>sum(Q(a,c,f),o,t),q=(j+.06)/N,r=(j+.94)/N,low=baseY+.72,high=Math.min(eave-.35,low+1.5);
      b.face(j%7!==1?'glass':'glowWood',p(q,.104),p(r,.104),low,high);
      const edge1=p(q,.155),edge2=p(r,.155);
      for(const P of [edge1,edge2])b.bar('glowWood',pt(P,low),pt(P,high),.077);
      for(let k=1;k<5;k++){const t=mix(q,r,k/5);b.bar('woodDark',pt(p(t,.158),low),pt(p(t,.158),high),.037)}
      for(let k=0;k<=5;k++){const h=mix(low,high,k/5);b.bar('woodDark',pt(edge1,h),pt(edge2,h),.043)}
     }
    }
   }
   const roofY=(t,d)=>mix(eave,H,Math.pow(t,.86))-.121*Math.sin(Math.PI*t)*Math.min(Math.abs(d),.8);
   const R0=F(L,A),R1=F(M,A),R2=F(M,B),R3=F(L,B);
   for(const [a,c]of [[R0,R1],[R3,R2]]){
    for(let j=0;j<11;j++){
     const f=j/11,k=(j+1)/11;
     b.quad(j%4===1?'roofShade':'roof',pt(Q(a,ridge[0],f),roofY(f,.4)),pt(Q(c,ridge[1],f),roofY(f,.4)),pt(Q(c,ridge[1],k),roofY(k,.4)),pt(Q(a,ridge[0],k),roofY(k,.4)));
    }
    for(let j=0,N=Math.ceil(size(a,c)/.42);j<=N;j++){
     const A0=Q(a,c,j/N),R0=Q(...ridge,j/N);
     for(let k=0;k<4;k++){
      const f=k/4,t=(k+1)/4;b.bar('roofShade',pt(Q(A0,R0,f),roofY(f,.4)+.042),pt(Q(A0,R0,t),roofY(t,.4)+.042),.047,.061);
     }
    }
   }
   for(const [a,c,q]of [[R0,R3,ridge[0]],[R1,R2,ridge[1]]]){
    b.tri(mode==='hip'?'roof':'wood',pt(a,eave),pt(c,eave),pt(q,H));b.bar('roofShade',pt(a,eave-.041),pt(c,eave-.041),.14,.11);
    if(mode!=='hip'){
     const center=Q(a,c,.5);
     for(let j=-4;j<=4;j++){const p=Q(center,j<0?a:c,Math.abs(j)/5);
      b.bar('brown',pt(p,eave+.08),pt(p,mix(H,eave,Math.abs(j)/5)-.23),.052,.05)}
    }
   }
   b.bar('roofShade',pt(ridge[0],H+.071),pt(ridge[1],H+.071),.18,.16);
   b.bar('glowWood',pt(R0,eave-.12),pt(R1,eave-.12),.161,.12);
  };
  hipped(-5.64,.09,12.65,6.41,platform+.37,3.42,5.13,'gable');
  hipped(5.72,.63,10.09,7.28,platform+.37,3.51,5.08,'hip');
  hipped(.45,-2.36,4.29,4.4,platform+.29,3.31,4.66,'gable');
  hipped(8.57,3.51,5.7,3.4,platform+.30,3.24,4.31,'hip');
  const deck=R(5.38,-3.28,11.18,1.13);b.prism('woodDark',deck,.27+lift,.69+lift);
  const V=F(.26,0);const f0=v.ground(...F(.26,-7.5))-y;stairs(b,V,s,u,-7.45,-4.85,Math.min(-.12,f0),.54+lift,1.79,Math.max(9,Math.ceil(lift/.18)+1),'edge');
  for(const q of [-.88,.88]){
   const a=F(.26+q,-7.45),c=F(.26+q,-4.86);
   b.bar('iron',pt(a,Math.min(-.12,f0)+.82),pt(c,1.41+lift),.09,.088);
  }
  const pool=Array.from({length:13},(_,i)=>{const a=i*Math.PI*2/13;return F(7.75+2.05*Math.cos(a)*(1+.1*Math.sin(a*2)), -4.9+1.18*Math.sin(a))});
  b.roof('water',pool,.324+lift);b.lip('stone',pool,.31+lift,.35);
  smallTree(b,F(-9.5,-4.82),platform,.98,2);
  v.meta={roof:'grey tiles',exteriorOnly:true,terrace:true,platformAboveRoad:platform+y-roadGround};
 }
 const modelers={tower,muse:museum,ag:agena,hall,house:residence};
 const modelKeys=Object.keys(modelers);
 const followPoints={
  tower:v=>[...v.r[0],...place(raw.tower.walk,v),...place(raw.tower.foot,v)],
  muse:v=>[...v.r[0],...place(raw.muse.frame,v)],
  ag:v=>[...v.r[0],...raw.ag.spines.flatMap(r=>place(r,v))],
  hall:v=>v.r.flat(),house:v=>[...v.r[0],...place(raw.house.front,v),...place(raw.house.extend,v),[-1.9,-9.1]]
 };
 const panel=document.createElement('details');panel.id='kleast-panel';panel.className='county-audit';
 panel.innerHTML='<summary>基隆東岸｜地標與歷史建築</summary><div style="display:flex;gap:.32rem;flex-wrap:wrap;margin:.28rem 0;align-items:center"><select id="kleast-select" aria-label="基隆東岸景點定位" style="min-width:100px;flex:1"></select><button id="kleast-go" type="button" style="min-height:36px">前往</button><button id="kleast-google" type="button" style="min-height:36px">Google 3D 對照</button></div><label style="display:flex;align-items:center;gap:.4rem;min-height:34px"><input id="kleast-toggle" type="checkbox" checked style="width:16px;height:16px;accent-color:#77c4b0">顯示東岸 3D 精細外觀</label><small id="kleast-info" style="display:block;color:#d3e4dd;line-height:1.62"></small><small id="kleast-status" role="status" style="display:block;color:#f8dda7"></small><small><a id="kleast-source" rel="noopener" target="_blank" style="color:#95d8fa">所選站官方來源</a> ・ <a href="./data/kleast/README.md" rel="noopener" target="_blank" style="color:#95d8fa">圖資與精度</a></small>';
 (document.getElementById('klcity-panel')||document.getElementById('county-layer-status'))?.after(panel);
 const e=id=>panel.querySelector('#kleast-'+id),sel=e('select'),check=e('toggle'),note=e('info'),status=e('status');
 for(const k of modelKeys)sel.add(new Option(cam[k][0],k));
 let enabled=true, selected='tower', revision=0, last=0, text='', suppressed=false;
 const old=keelung?.models?.get('tower');
 const oldInfo=raw.tower.anchor.map(Number);
 function controlOld(){
  if(!old)return;
  const ours=root.visible&&Boolean(items.tower.group);
  if(ours){old.visible=false;suppressed=true}
  else if(suppressed){
   old.visible=!!keelung.root.visible&&Number.isFinite(items.tower.ground(0,0));
   suppressed=false;
  }
 }
 function dispose(v){
  if(!v.group)return;
  for(const child of v.group.children)child.geometry?.dispose();v.group.removeFromParent();v.group=null;v.sig='';revision++;
 }
 function focus(id='tower'){
  const k=aliases[id]||id;if(!Object.hasOwn(cam,k))return false;
  selected=k;sel.value=k;panel.open=true;
  note.textContent=cam[k][5];e('source').href=cam[k][6];
  const [,g,h,above,terrainHint,approach]=cam[k],scale=innerWidth<650?1.36:1;
  go({lon:g[0],lat:g[1],height:h*scale,terrainHint,targetAbove:above,approach});
  return true;
 }
 note.textContent=cam.tower[5];e('source').href=cam.tower[6];
 sel.onchange=()=>focus(sel.value);e('go').onclick=()=>focus(sel.value);
 e('google').onclick=()=>document.getElementById('native-google3d')?.click();
 check.onchange=()=>{enabled=check.checked;update(true)};
 let pick=null;const ray=new Raycaster(),canvas=m.renderer.domElement;
 canvas.addEventListener('pointerdown',ev=>{if(ev.isPrimary!==false)pick=[ev.clientX,ev.clientY]});
 canvas.addEventListener('pointerup',ev=>{
  if(!pick||!root.visible||ev.isPrimary===false)return;
  const gap=Math.hypot(ev.clientX-pick[0],ev.clientY-pick[1]);pick=null;if(gap>5)return;
  const b=canvas.getBoundingClientRect();ray.setFromCamera(new Vector2(2*(ev.clientX-b.left)/b.width-1,1-2*(ev.clientY-b.top)/b.height),m.camera);
  const hit=ray.intersectObjects(Object.values(items).flatMap(v=>v.group?.children||[]),false)[0];
  if(!hit)return;const id=modelKeys.find(k=>items[k].group===hit.object.parent);
  if(id){selected=id;sel.value=id;note.textContent=cam[id][5];e('source').href=cam[id][6];panel.open=true}
 });
 function update(force=false){
  // The previous historic tower repaints its own visibility; reapply the local interlock every tick.
  controlOld();const now=performance.now();if(!force&&now<last)return;last=now+190;
  const t=m.controls.target, range=m.camera.position.distanceTo(t), allowed=county.ids.includes('kl')&&enabled&&state.buildings&&!m.studio?.rail?.isolated;
  let near=0,shown=0,waiting=0;
  for(const k of modelKeys){
   const v=items[k],dist=Math.hypot(v.p[0]-t.x,v.p[1]-t.z),limit=Math.min(innerWidth<650?430:620,range*.72+150);
   if(!allowed||range>1550||dist>limit){dispose(v);continue}
   near++;
   const P=[[0,0],...followPoints[k](v)],hs=P.map(p=>v.ground(...p));
   if(hs.some(y=>!Number.isFinite(y))){waiting++;dispose(v);continue}
   const sig=hs.map(y=>Math.round(y*15)).join('.');
   if(sig!==v.sig||!v.group){
    const group=new Group();group.name=cam[k][0];group.position.set(v.p[0],hs[0],v.p[1]);const b=bld(group);
    modelers[k](b,v,hs[0]);b.flush();
    if(group.children.length){dispose(v);v.group=group;v.sig=sig;root.add(group);revision++}
   }
   if(v.group)shown++;
  }
  root.visible=shown>0;controlOld();
  const s=!enabled?'已關閉這一組精細模型。':!state.buildings?'開啟原圖台的建物圖層即可查看。':waiting?'等待原基隆地形（未貼地前不繪製）。':shown?'已呈現 '+shown+' 組地標；道路、停車及軌道沿用原基隆圖層。':near?'正在處理地形。':'請拉近基隆東岸或選擇地標定位。';
  if(s!==text){status.textContent=s;text=s}
 }
 function maskRow(r){
  if(!root.visible||!r?.pts?.length)return false;
  const id=String(r.id??''),a=bb(r.pts),A=area(r.pts);
  if(A<1)return false;
  const p=Number.isFinite(r.x)&&Number.isFinite(r.z)?[r.x,r.z]:centroid(r.pts);
  return Object.entries(items).some(([k,v])=>{
   if(!v.group)return false;
   const B=v.extent;
   if(a[2]<B[0]-1.2||a[0]>B[2]+1.2||a[3]<B[1]-1.2||a[1]>B[3]+1.2)return false;
   if(id===v.id||id===v.id.slice(1)||id==='osm-'+v.id.slice(1)||k==='muse'&&/^(w|osm-)?223361392$/.test(id))return true;
   if(k==='muse'&&A<v.area*.17){
    // Only a small roof element *inside* the existing cultural-centre hull can be covered by the refinement.
    return v.world[0]&&r.pts.every(p=>inside(p,v.world[0]))&&inside(p,v.world[0]);
   }
   if(Math.min(A,v.area)/Math.max(A,v.area)<.33)return false;
   return (inside(p,v.world[0])||inside(v.p,r.pts))&&r.pts.filter(p=>within(p,v.world[0],1.3)).length>=r.pts.length*.69;
  });
 }
 function stats(){
  const active=Object.fromEntries(Object.entries(items).filter(([,v])=>v.group).map(([k,v])=>[k,{...v.meta,triangles:v.group.children.reduce((a,o)=>a+o.geometry.attributes.position.count/3,0)}]));
  return {active,visible:root.visible,selected,legacyTowerSuppressed:suppressed,klHubMuseumSuppressed:!!items.muse.group,enabled,pending:!root.visible&&text.includes('載入'),revision};
 }
 return {root,focus,update,maskRow,maskLegacy:id=>root.visible&&!!items.muse.group&&id==='osm-223361392',revision:()=>revision,stats};
}
globalThis.A21KlEastLandmarks={install,places:cam,boundaries:raw};
})();
