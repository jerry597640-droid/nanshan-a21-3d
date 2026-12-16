/* Yangmei Yue Mu Qing: native A21 Three.js overlay. Open-source footprints, no extracted Google data. */
(()=>{
'use strict';
const validPoint=p=>p&&p.length===2&&Number.isFinite(p[0])&&Number.isFinite(p[1]);
const signedArea=p=>p.reduce((s,[x,y],i)=>{const q=p[(i+1)%p.length];return s+(x-p[0][0])*(q[1]-p[0][1])-(q[0]-p[0][0])*(y-p[0][1])},0)*.5;
const center=p=>p.reduce(([x,y],[a,b])=>[x+a/p.length,y+b/p.length],[0,0]);
function inRing(x,y,p){
 let b=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,u]=p[i],[c,v]=p[j];if((u>y)!==(v>y)&&x<(c-a)*(y-u)/(v-u)+a)b=!b}
 return b;
}
const ring=(p)=>{if(!Array.isArray(p)||p.length<3||!p.every(validPoint))return [];return Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<1e-9?p.slice(0,-1):p};
const bounds=p=>[Math.min(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[0])),Math.max(...p.map(v=>v[1]))];
const overlap=(a,b)=>a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1];
function rows(raw,project,maxArea=10500){
 return raw.map(r=>{
   const p=ring(r.ring).map(project);if(p.length<3)return null;
   const a=Math.abs(signedArea(p)), c=center(p), level=Number(r.levels), known=Number(r.height);
   const exterior=Number.isFinite(known)&&known>1?known:level>0&&level<55?level*3.15:Math.min(11,Math.max(3.2,2.55+Math.sqrt(a)*.30));
   if(a<9||a>maxArea||exterior>(r.variant==='kl-crown'?152:120))return null;
   return {...r,pts:p,roofPts:ring(r.roofRing).map(project),holes:(r.holes||[]).map(ring).filter(v=>v.length>=3).map(v=>v.map(project)),x:c[0],z:c[1],h:exterior,area:a,b:bounds(p),meta:0,baseH:0,colour:0xc5b9a6}
 }).filter(Boolean);
}
function match(a,p){
 if(!Array.isArray(p)||p.length<3)return false;
 const b=bounds(p); if(!overlap(a.b,b))return false;
 const x=(Math.min(a.b[2],b[2])-Math.max(a.b[0],b[0])),z=(Math.min(a.b[3],b[3])-Math.max(a.b[1],b[1]));
 if(x<=0||z<=0)return false;
 const k=x*z/Math.max(1,Math.min(a.area,Math.abs(signedArea(p))));
 return k>.28&&(inRing(a.x,a.z,p)||inRing(...center(p),a.pts)||k>.86);
}
function install(api,{go,grade,streets},kind='yuemu'){
 const isAlila=kind==='alila', isSakura=kind==='sakura', isMoon=kind==='yuemu', isOxford=kind==='oxford', isApple=kind==='apple', isLongtan=kind==='longtan',isChpt=kind==='chpt',isIndustrial=isLongtan||isChpt,isZhong=kind==='zhongchuan',isBarcelona=kind==='barcelona',isRui=kind==='ruifang',isJiu=kind==='jiufen',isNewRui=isRui||isJiu,isShenao=kind==='shenao'||isNewRui,isXinfeng=kind==='xinfeng',isZhongshan=kind==='zhongshan',isYoko=kind==='yokohama',isHub=kind==='klhub',isKeelung=isZhong||isBarcelona||isShenao||isXinfeng||isZhongshan||isYoko||isHub,isBulk=isApple||isIndustrial||isKeelung;
 const finish=isMoon?window.A21YuemuFinish:null;
 const data=isAlila?window.A21AlilaData:isSakura?window.A21SakuraData:isApple?window.A21AppleData:isLongtan?window.A21LongtanData:isChpt?window.A21ChptData:isZhong?window.A21ZhongchuanData:isBarcelona?window.A21BarcelonaData:isNewRui?window.A21RuifangAudits?.[kind]?.data:isShenao?window.A21ShenaoData:isXinfeng?window.A21XinfengData:isZhongshan?window.A21ZhongshanData:isYoko?window.A21YokohamaData:isHub?window.A21KlHubData:isOxford?{radius:400,buildings:[],facilities:[]}:window.A21YuemuData;
 const complex=isAlila?window.A21AlilaComplex:isSakura?window.A21SakuraComplex:isApple?window.A21AppleComplex:isLongtan?window.A21LongtanComplex:isChpt?window.A21ChptComplex:isZhong?window.A21ZhongchuanComplex:isBarcelona?window.A21BarcelonaComplex:isNewRui?window.A21RuifangAudits?.[kind]?.complex:isShenao?window.A21ShenaoComplex:isXinfeng?window.A21XinfengComplex:isZhongshan?window.A21ZhongshanComplex:isYoko?window.A21YokohamaComplex:isHub?window.A21KlHubComplex:isOxford?window.A21OxfordComplex:window.A21YuemuComplex;
 const fu=isSakura?window.A21SakuraFu:isOxford?window.A21OxfordPhase2:null;
 if(!data||!complex)return null;
 const site=complex.site,R=data.radius||400;
 const scope=()=>globalThis.a21YangmeiSelected||'yuemu';
 const {Group,Mesh,MeshStandardMaterial,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const m=api.manager, root=new Group(), surroundings=new Group(), facilityRoot=new Group();
 root.name=site.name;surroundings.name='公開外框補缺｜'+site.name;facilityRoot.name=site.name+'｜公共設施與站點';
 const contextHull=new Group();contextHull.name='鋪底建物｜材質分類';surroundings.add(contextHull);
 const appleBatch=new Group();appleBatch.name='蘋果村｜合批可視建物細節';appleBatch.visible=false;
 root.add(surroundings,facilityRoot);
 const slopeWalk=new Group();slopeWalk.name='九份｜公開階梯巷弄';if(isJiu)root.add(slopeWalk);
 let stairSegments=0;
 if(isBulk)root.add(appleBatch);
 const boundaryRoot=isIndustrial&&data.boundary?new Group():null;if(boundaryRoot){boundaryRoot.name='官方園界｜非地籍界址';root.add(boundaryRoot)}
 if(isKeelung)appleBatch.name=site.name+"｜近景外牆合批";
 if(isIndustrial)appleBatch.name=site.name+'｜地上廠房外觀合批';m.scene.add(root);root.visible=false;
 const project=p=>api.geoToWorld(...p), O=project([site.lon,site.lat]);
 const outline=isIndustrial?ring(data.boundary).map(project):[];
 const covered=p=>Math.hypot(p[0]-O[0],p[1]-O[1])<=R;
 const units=rows(complex.buildings,project,isIndustrial?100000:isKeelung?32000:10500).filter(v=>!isYoko||!['star','dream'].includes(v.community)).map((v,i)=>({...v,n:i+1}));
 const retired=(isZhong||isHub)?rows(((isHub?data.maskOnly:data.retiredRings)||[]).map((record,i)=>({id:'retired-'+i,ring:record.ring||record})),project,isHub?15000:10500):[];
 const replaced=[...units,...retired];
 // A small rooftop overlapping part of a building is not reason to hide the rest of that building.
 function hubReplace(u,r){
  if(!match(u,r.pts))return false;
  if(retired.includes(u)&&((Number.isFinite(r.h)&&r.h>10)||Math.abs(signedArea(r.pts))/u.area<.85||Math.abs(signedArea(r.pts))/u.area>1.14))return false;
  const [X,Z,x,z]=bounds(r.pts);let total=0,hit=0;
  for(let j=0;j<12;j++)for(let i=0;i<12;i++){
   const a=X+(x-X)*(i+.5)/12,b=Z+(z-Z)*(j+.5)/12;
   if(!inRing(a,b,r.pts))continue;total++;
   if(inRing(a,b,u.pts)&&!u.holes.some(p=>inRing(a,b,p)))hit++;
  }
  return total>0&&hit/total>=(retired.includes(u)?.90:.73);
 }
 const replaces=(u,r)=>isHub||isNewRui?hubReplace(u,r):match(u,r.pts);

 const phaseRaw=isAlila||isBulk?[]:isSakura||isOxford?fu?.buildings||[]:Array.isArray(window.A21YuemuAdjacent)?window.A21YuemuAdjacent:window.A21YuemuAdjacent?.buildings||complex.adjacent||[];
 const phase=rows(phaseRaw,project).map((v,i)=>({...v,n:i+1,colour:0xaabaab}));
 const phaseRoot=new Group();phaseRoot.name=(isSakura?'櫻花馥':isOxford?'牛津 Villa 二期':'月沐青二期')+'｜鄰近基地示意（非完工認定）';root.add(phaseRoot);
 const phaseInfo=isSakura||isOxford?fu?.site:finish?.phase2||window.A21YuemuAdjacent?.site||null;
 const phaseID=isSakura?'fu':'phase2', phaseName=isSakura?'櫻花馥':isOxford?'牛津 Villa 二期':'月沐青二期';
 const legacyMasks=new Map();
 const nearbyThemes=[
  ...(kind!=='yuemu'?[...(window.A21YuemuComplex?.buildings||[]),...(Array.isArray(window.A21YuemuAdjacent)?window.A21YuemuAdjacent:[])]:[]),
  ...(kind!=='alila'?(window.A21AlilaComplex?.buildings||[]):[]),
  ...(!isApple?(window.A21AppleComplex?.buildings||[]):[]),
  ...(!isLongtan?(window.A21LongtanComplex?.buildings||[]):[]),
  ...(!isChpt?(window.A21ChptComplex?.buildings||[]):[]),
  ...(!isZhong?(window.A21ZhongchuanComplex?.buildings||[]):[]),
  ...(!isBarcelona&&!isXinfeng?(window.A21BarcelonaComplex?.buildings||[]):[]),
  ...(!isShenao?(window.A21ShenaoComplex?.buildings||[]):[]),
  ...(kind!=='sakura'?[...(window.A21SakuraComplex?.buildings||[]),...(window.A21SakuraFu?.buildings||[])]:[]),
  ...(!isOxford?[...(window.A21OxfordComplex?.buildings||[]),...(window.A21OxfordPhase2?.buildings||[])]:[])
 ];
 const nearbyRows=rows(nearbyThemes,project);
 const externalAuthored=(isZhongshan||isYoko)?(window.A21FuxingData?.sites||[]).map(v=>(v.plan?.ring||[]).map(([x,z])=>[x+v.origin[0],z+v.origin[1]])).filter(p=>p.length>2):isHub?(window.A21KeelungData?.cases||[]).flatMap(v=>(v.parts||[]).map(p=>(p.rings?.[0]||[]).map(([x,z])=>[x+v.origin[0],z+v.origin[1]]))).filter(p=>p.length>2):[];
 const neighborhood=rows(data.buildings||[],project,isIndustrial?100000:isKeelung?32000:10500).filter(v=>covered([v.x,v.z])&&![...units,...phase,...nearbyRows].some(u=>match(v,u.pts))&&(isYoko&&v.authoredGapVerified===true||!externalAuthored.some(p=>match(v,p))));
 const rawFacilities=(data.facilities||[]).slice();
 if(isBarcelona&&complex.courtyard?.pavilion){
  for(const f of rawFacilities.filter(f=>f.id==='garden')){f.kind='gazebo'}
  if(complex.courtyard.entrance)rawFacilities.push({id:'canopy',name:'新豐街｜入口弧棚',point:complex.courtyard.entrance,kind:'canopy',note:complex.courtyard.note})
 }
 const facilities=rawFacilities.map(f=>({...f,xy:project(f.point)}));
 const el=k=>isOxford?null:document.getElementById((isAlila?'ala-':isSakura?'skr-':isApple?'apl-':isLongtan?'ltn-':isChpt?'chp-':isZhong?'zch-':isBarcelona?'bcn-':isRui?'rui-':isJiu?'jiu-':isShenao?'sha-':isXinfeng?'xf-':isZhongshan?'zs-':isYoko?'yk-':isHub?'klhub-':'ymc-')+k),nation=document.getElementById('native-national-panel');
 let estate=null, second=null, secondItems=[], appleKey='', scoped=false, selected='site', enabled=true, onEstate=true, onContext=true, onFacilities=true, onEstimate=true, last=0, sig='', ready=0, expected=0, merged=0, pending=0, near=false;
 const gradeAt=(x,z)=>{const g=grade(x,z);return g&&Number.isFinite(g.y)&&!g.key?.endsWith(':flat')?g.y:undefined};
 const gradeKey=(x,z)=>{const g=grade(x,z);return g&&Number.isFinite(g.y)&&!g.key?.endsWith(':flat')?g.key+'@'+g.y.toFixed(2):'-'};
 const extraRoof=(isMoon||isSakura||isBulk)&&api.LocalRoofDetails?new api.LocalRoofDetails(surroundings,(x,z)=>gradeAt(x,z)??0):null;
 const contextMat=new MeshStandardMaterial({vertexColors:true,color:0xffffff,roughness:.9,side:2});
 const mat={wall:new MeshStandardMaterial({color:0xe6dfd4,roughness:.83,side:2}), stone:new MeshStandardMaterial({color:0x786d65,roughness:.86,side:2}), dark:new MeshStandardMaterial({color:0x493d37,roughness:.87,side:2}), glass:new MeshStandardMaterial({color:0x536977,roughness:.49,metalness:.12,side:2}), metal:new MeshStandardMaterial({color:0x565358,roughness:.65,metalness:.23,side:2}), paint:new MeshStandardMaterial({color:0xc8c4b1,roughness:.91,side:2}), asphalt:new MeshStandardMaterial({color:0x7c7b75,roughness:.96,side:2,polygonOffset:true,polygonOffsetFactor:-1}), white:new MeshBasicMaterial({color:0xe7e6ce,side:2}), mark:new MeshStandardMaterial({color:0x348998,roughness:.72,side:2})};
 Object.assign(mat,{
  water:new MeshStandardMaterial({color:0x587f77,roughness:.38,metalness:.18,side:2}),
  deck:new MeshStandardMaterial({color:0x8b715f,roughness:.90,side:2}),
  band:new MeshStandardMaterial({color:0xc0c5c4,roughness:.78,side:2}),
  seam:new MeshStandardMaterial({color:0x514a43,roughness:.93,side:2}),
  carport:new MeshStandardMaterial({color:0x82bbb6,roughness:.58,transparent:true,opacity:.58,depthWrite:false,side:2}),
  leaves:new MeshStandardMaterial({color:0x536c49,roughness:.91,side:2})
 });
 if(complex.palette)for(const [name,v] of Object.entries({...complex.palette,...finish?.primary}))if(mat[name]&&Number.isInteger(v))mat[name].color.setHex(v);
 if(isYoko||isHub)mat.yokoShelter=new MeshStandardMaterial({color:0xe47a38,roughness:.76,side:2});
 if(isHub){
  const tones={hubRoof:0xc9cdd1,hubYellow:0xe3aa43,hubOrange:0xd68149,hubBlue:0x5788ae,hubPave:0xaaa9a4,hubPV:0x8c9faf,hubUnder:0xa67242,klRun:0x2378b2,klRunStripe:0xe6edda,klRoofTurf:0x698c4e,klMallGlass:0x354a50};
  for(const [k,v] of Object.entries(tones))mat[k]=new MeshStandardMaterial({color:v,side:2,roughness:.68});
 }
 const zchRoof=isZhong?window.A21ZhongchuanRoofAudit:null;
 if(zchRoof){
  for(const [key,[color,roughness,metalness]] of Object.entries(zchRoof.mats)){
   mat[key]=new MeshStandardMaterial({color,roughness,metalness,side:2});
  }
 }
 const industrialSchemes=isIndustrial?Object.fromEntries(Object.entries({
  ap3:{wall:0xdfe2e2,band:0xcad2d7,glass:0x41617a},
  grape:{wall:0xe1dfd6,band:0xddd9d0,glass:0x4c7d95,metal:0x7b9da5},
  service:{wall:0xd9d7ca,band:0xd0d0c7,glass:0x698aa0}
 }).map(([kind,v])=>[kind,{...mat,...Object.fromEntries(Object.entries(v).map(([k,c])=>[k,mat[k].clone()]))}])):null;
 if(industrialSchemes){Object.entries({ap3:{wall:0xdfe2e2,band:0xcad2d7,glass:0x41617a},grape:{wall:0xe1dfd6,band:0xddd9d0,glass:0x4c7d95,metal:0x7b9da5},service:{wall:0xd9d7ca,band:0xd0d0c7,glass:0x698aa0}}).forEach(([mk,p])=>Object.entries(p).forEach(([k,v])=>industrialSchemes[mk][k].color.setHex(v)));mat.grapeTrim=new MeshStandardMaterial({color:0xc2b875,roughness:.76,side:2});industrialSchemes.grape.grapeTrim=mat.grapeTrim;industrialSchemes.grape.grapeCanopy=new MeshStandardMaterial({color:0x507f87,roughness:.62,metalness:.1,side:2});}
 const urbanSchemes=new Map();
 function keelungPalette(u){
  if(!isKeelung)return mat;
  const style=u.style||'residential';
  const defaults=style==='market'?[0xa9a8a0,0x637077]:style==='school'?[0xd3c0ad,0xa2836d]:style==='temple'?[0xc5a29a,0x924c38]:style==='housing'||style==='tower'?[0xc8c1b3,0xb2a39c]:style==='port'?[0xb1bcbf,0x8c9da1]:style==='shed'?[0xadaba1,0x888c87]:style==='shop'?[0xd1c9ba,0x9c8981]:[0xc6bba8,0xb1a299];
  const a=Number.isInteger(u.wall)?u.wall:(Number.isInteger(complex.palette?.wall)?complex.palette.wall:defaults[0]);
  const b=Number.isInteger(u.band)?u.band:(Number.isInteger(complex.palette?.band)?complex.palette.band:defaults[1]);
  const tones={wall:a,band:b};
  for(const [k,v] of [['glass',u.plateGlass],['dark',u.plateDark],['metal',u.plateMetal],['stone',u.plateStone]])if(Number.isInteger(v))tones[k]=v;
  const key=Object.values(tones).join(':');
  // Similar render colors share a bounded palette even for separately sourced blocks.
  if(urbanSchemes.has(key))return urbanSchemes.get(key);
  if(urbanSchemes.size>=28)return mat;
  const pal={...mat};
  for(const [k,v] of Object.entries(tones)){pal[k]=mat[k].clone();pal[k].color.setHex(v);}
  urbanSchemes.set(key,pal);return pal;
 }
 const secondaryPalette=fu?.palette||finish?.secondary;
 const secondaryMat=secondaryPalette?Object.fromEntries(Object.entries(mat).map(([k,v])=>{const q=v.clone();if(Number.isInteger(secondaryPalette[k]))q.color.setHex(secondaryPalette[k]);return [k,q]})):mat;
 function builder(group,name,scheme=mat){
  const bags=new Map();
  const add=(key,p,indices)=>{
   const v=bags.get(key)||{p:[],i:[]},start=v.p.length/3;
   for(const q of p)v.p.push(...q);
   for(const j of indices)v.i.push(j+start);
   bags.set(key,v)
  };
  const quad=(key,a,b,c,d)=>add(key,[a,b,c,d],[0,1,2,0,2,3]);
  function flush(){
   for(const [key,v] of bags){
    if(!v.i.length)continue;
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v.p,3));g.setIndex(v.i);g.computeVertexNormals();g.computeBoundingSphere();
    const mesh=new Mesh(g,scheme[key]);mesh.name=name+'｜'+key;mesh.receiveShadow=true;group.add(mesh)
   }
  }
  return {add,quad,flush}
 }
 function stationBody(q,pr,hp,u){
  const mode=u.variant,h=u.h,north=mode==='rail-north',bus=mode==='bus-terminal';
  let best=[1,0],bestL=0;
  for(let i=0;i<pr.length;i++){const [x,z]=pr[i],[X,Z]=pr[(i+1)%pr.length],w=Math.hypot(X-x,Z-z);if(w>bestL){bestL=w;best=[(X-x)/w,(Z-z)/w]}}
  const side=([x,z])=>-x*best[1]+z*best[0], along=([x,z])=>x*best[0]+z*best[1];
  const a=Math.min(...pr.map(side)),b=Math.max(...pr.map(side)),span=Math.max(.1,b-a);
  const c=Math.min(...pr.map(along)),d=Math.max(...pr.map(along));
  const scenicRoof=bus?u.roofLocal||[]:[];
  const limitRoof=bus&&scenicRoof.length>=3;
  const cr0=limitRoof?Math.min(...scenicRoof.map(side)):a,cr1=limitRoof?Math.max(...scenicRoof.map(side)):b;
  const long0=limitRoof?Math.min(...scenicRoof.map(along)):c,long1=limitRoof?Math.max(...scenicRoof.map(along)):d;
  const ridge=(p)=>{const r=Math.min(1,Math.abs((side(p)-cr0)/Math.max(.1,cr1-cr0)*2-1));return h-(bus?2.05:north?1.35:1.8)*r*r};
  const curve=(p)=>limitRoof?h-3.25:ridge(p);
  const on=(p,y)=>[p[0],y,p[1]],roof=[pr,...hp].flat();
  function subTri(a,b,c,div,mat,off,zAt=curve){
   const get=(i,j)=>{const x=a[0]+(b[0]-a[0])*i/div+(c[0]-a[0])*j/div,z=a[1]+(b[1]-a[1])*i/div+(c[1]-a[1])*j/div;return [x,zAt([x,z])+off,z]};
   for(let i=0;i<div;i++)for(let j=0;j<div-i;j++){
    q.add(mat,[get(i,j),get(i+1,j),get(i,j+1)],[0,1,2]);
    if(i+j<div-1)q.add(mat,[get(i+1,j),get(i+1,j+1),get(i,j+1)],[0,1,2])
   }
  }
  for(const [i,j,k] of api.triangulate(pr,hp)){
   subTri(roof[i],roof[j],roof[k],8,bus?'hubRoof':'hubPV',0);
   if(north||bus)subTri(roof[i],roof[j],roof[k],8,'white',-.31);
  }
  if(limitRoof){
   for(const [i,j,k] of api.triangulate(scenicRoof)){
    subTri(scenicRoof[i],scenicRoof[j],scenicRoof[k],12,'hubRoof',0,ridge);
    subTri(scenicRoof[i],scenicRoof[j],scenicRoof[k],12,'hubUnder',-.29,ridge)
   }
   for(let i=0;i<scenicRoof.length;i++){
    const A=scenicRoof[i],B=scenicRoof[(i+1)%scenicRoof.length],s=Math.max(1,Math.ceil(Math.hypot(A[0]-B[0],A[1]-B[1])/4));
    for(let k=0;k<s;k++){
     const p=A.map((x,i)=>x+(B[i]-x)*k/s),r=A.map((x,i)=>x+(B[i]-x)*(k+1)/s),Y=ridge(p),Z=ridge(r);
     q.quad('white',on(p,Y-.29),on(r,Z-.29),on(r,Z),on(p,Y));
    }
   }
  }
  for(const ring of [pr,...hp])for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
   if(L<.08)continue;
   const pos=(p,e=0)=>[x+dx*p+e*dz/L,z+dz*p-e*dx/L];
   const vec=(p,y,e=0)=>on(pos(p,e),y);
   const rect=(k,s,t,u,v,e=0)=>q.quad(k,vec(s,u,e),vec(t,u,e),vec(t,v,e),vec(s,v,e));
   const seg=Math.max(1,Math.ceil(L/7));
   for(let j=0;j<seg;j++){
    const t=j/seg,T=(j+1)/seg,P=pos(t),Q=pos(T),y=curve(P),Y=curve(Q);
    q.quad('white',on(P,y-.32),on(Q,Y-.32),on(Q,Y),on(P,y));
    if(!north){
     const top=bus?Math.min(8,h*.58):Math.min(15.6,h*.80);
     q.quad('wall',on(P,0),on(Q,0),on(Q,Y-.31),on(P,y-.31));
     rect('stone',t,T,0,bus?.57:.85,.037);
     if(!bus&&L>1.35){
      rect('glass',t+(T-t)*.048,T-(T-t)*.048,2.1,top,.104);rect('white',t,T,top-.15,top,.118);
      const width=Math.max(1,Math.round((T-t)*L/3.2)),rows=Math.max(1,Math.round((top-2.1)/4.8));
      for(let a=0;a<width;a++)for(let b=0;b<rows;b++){
       const s=t+(T-t)*(.05+.90*a/width),e=t+(T-t)*(.05+.90*(a+1)/width);
       const y=2.21+(top-2.44)*b/rows,Y=2.21+(top-2.44)*(b+1)/rows,w=.049;
       q.quad('metal',vec(s,y-w,.141),vec(e,Y-w,.141),vec(e,Y+w,.141),vec(s,y+w,.141));
       q.quad('metal',vec(s,Y-w,.143),vec(e,y-w,.143),vec(e,y+w,.143),vec(s,Y+w,.143));
      }
     }
     if(bus&&L>5){
      rect('glass',t+(T-t)*.10,T-(T-t)*.08,2.0,top,.135);
      for(let k=0;k<8;k++){const a=t+(T-t)*(.055+k*.11),key=['hubYellow','hubOrange','hubBlue'][(k+j+i)%3];rect(key,a,a+(T-t)*.038,2.15,Math.min(y,Y,h*.74),.172);}
     }
    }
   }
   if((north||bus)&&L>=3.0){
    const count=Math.max(1,Math.round(L/6.0));
    for(let k=0;k<count;k++){const u=(k+.44)/count,e=-.37,w=.17/L,top=curve(pos(u,e))-.31;
     const z0=u.groundAt?.(...pos(u,e))??0;
     const A=vec(u-w,z0,e-.11),B=vec(u+w,z0,e-.11),C=vec(u+w,z0,e+.11),D=vec(u-w,z0,e+.11);
     const up=a=>[a[0],top,a[2]];
     for(const [a,b] of [[A,B],[B,C],[C,D],[D,A]])q.quad('white',a,b,up(b),up(a))
    }
   }
   if(north&&L>=5&&i%3===0){const h0=Math.min(h*.52,5.3);rect('glass',.12,.78,.24,h0,-.21);rect('metal',.11,.14,.15,h0+.10,-.19);rect('white',.09,.80,h0,h0+.19,-.18);}
  }
  if(!bus){
   const alongLine=Math.max(4,Math.min(35,Math.round((d-c)/4)));
   for(let i=1;i<alongLine;i++)for(let j=0;j<13;j++){
    const l=c+(d-c)*i/alongLine,k=(b-a)/13, u=a+k*j;
    const at=(l,s)=>[l*best[0]-s*best[1],l*best[1]+s*best[0]];
    const poly=[at(l-.05,u),at(l+.05,u),at(l+.05,u+k),at(l-.05,u+k)];
    if(poly.every(a=>inRing(...a,pr)&&!hp.some(h=>inRing(...a,h))))q.quad('white',...poly.map(p=>on(p,curve(p)+.045)));
   }
  }
  if(bus){
   const local=(l,s)=>[l*best[0]-s*best[1],l*best[1]+s*best[0]];
   const ncol=Math.max(4,Math.floor((long1-long0)/6.5));
   for(let j=1;j<ncol;j++)for(const direction of [-1,1]){
    const l=long0+(long1-long0)*j/ncol;
    const T=direction<0?cr0+(cr1-cr0)*.135:cr1-(cr1-cr0)*.135;
    const A=local(l,T),mid=on(A,h*.47),base=on(A,(u.groundAt?.(...A)??0)+.04);
    if(!inRing(...A,limitRoof?scenicRoof:pr))continue;
    const rib=(a,b,w=.15)=>{const q0=[-best[1]*w,0,best[0]*w],q1=[best[0]*w,0,best[1]*w],plus=(a,v,d)=>a.map((x,i)=>x+d*v[i]);for(const n of [q0,q1])q.quad('white',plus(a,n,-1),plus(a,n,1),plus(b,n,1),plus(b,n,-1));};
    rib(base,mid,.19);
    for(const off of [-1,1]){
     const end=local(l+off*1.2,T+direction*1.2);
     if(inRing(...end,limitRoof?scenicRoof:pr))rib(mid,on(end,ridge(end)-.24));
    }
   }
   const n=Math.max(3,Math.floor((long1-long0)/7.2));
   for(let i=1;i<n;i++)for(let j=1;j<13;j++){
    const l0=long0+(long1-long0)*i/n,w=(cr1-cr0)*j/13;
    const at=(l,s)=>[l*best[0]-s*best[1],l*best[1]+s*best[0]];
    const poly=[at(l0-.055,cr0+w),at(l0+.055,cr0+w),at(l0+.055,cr0+w+(cr1-cr0)/13),at(l0-.055,cr0+w+(cr1-cr0)/13)];
    if(poly.every(p=>inRing(...p,limitRoof?scenicRoof:pr)&&!hp.some(h=>inRing(...p,h))))q.quad('white',...poly.map(p=>on(p,ridge(p)+.065)));
   }
  }
 }
 function buildUnit(u,secondary=false){
  const g=new Group();g.name=(secondary?phaseName:site.name)+(u.label?'｜'+u.label:'｜外觀量體 '+u.n);g.visible=false;
  const q=builder(g,g.name,secondary?secondaryMat:industrialSchemes?.[u.variant]||keelungPalette(u));
  const eastMall=isHub&&u.variant==='kl-east-mall'&&globalThis.A21KlWestLandmarks?.dressESquare;
  const [ox,oz]=[u.x,u.z];const h=eastMall?Math.min(u.h,15.45):u.h-(isHub&&u.variant==='kl-crown'?3.04:0),p=u.pts.map(([x,z])=>[x-ox,z-oz]);
  const supportMean=isHub?u.pts.reduce((sum,[x,z])=>sum+(gradeAt(x,z)??NaN),0)/u.pts.length:NaN;
  const groundAt=(x,z)=>{const y=gradeAt(x+ox,z+oz);return Number.isFinite(y)&&Number.isFinite(supportMean)?Math.min(.30,y-supportMean-.08):0};

  const holes=u.holes.map(r=>r.map(([x,z])=>[x-ox,z-oz]));
  const levels=Math.max(2,u.levels||site.levels||7);
  const wind=(a)=>signedArea(a)>0?a:a.slice().reverse(), pr=wind(p);
  const hp=holes.map(a=>wind(a).slice().reverse()), roof=[pr,...hp].flat();
  if(isHub&&['kl-canopy','kl-frame'].includes(u.variant)){
   if(globalThis.A21KlCanopy)globalThis.A21KlCanopy(q,pr,hp,{...u,groundAt},api);
   else{
    const sheets=[pr,...hp].flat(), frame=u.variant==='kl-frame';
    if(!frame)q.add('hubRoof',sheets.map(([x,z])=>[x,h,z]),api.triangulate(pr,hp).flat());
    if(frame){const [a,b,c,d]=bounds(pr),along=c-a>=d-b;for(let j=0;j<6;j++){const t=(j+.5)/6,x=along?a+(c-a)*t:(a+c)/2,z=along?(b+d)/2:b+(d-b)*t;if(inRing(x,z,pr)){q.quad('metal',[x-.075,0,z],[x+.075,0,z],[x+.075,h,z],[x-.075,h,z]);q.quad('metal',[x,0,z-.075],[x,0,z+.075],[x,h,z+.075],[x,h,z-.075]);}}q.flush();g.position.set(ox,0,oz);return g;}
    for(let j=0;j<pr.length;j++){
     const [x,z]=pr[j],[X,Z]=pr[(j+1)%pr.length],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);if(L<.10)continue;
     q.quad(frame?'metal':'white',[x,h-.36,z],[X,h-.36,Z],[X,h,Z],[x,h,z]);
     if(L<2.8)continue;
     const n=Math.max(1,Math.round(L/5));
     for(let j=0;j<n;j++){
      const a=(j+.32)/n,x0=x+dx*a,z0=z+dz*a,y=h-.29;
      q.quad('white',[x0-.09,0,z0],[x0+.09,0,z0],[x0+.09,y,z0],[x0-.09,y,z0]);
      q.quad('white',[x0,0,z0-.09],[x0,0,z0+.09],[x0,y,z0+.09],[x0,y,z0-.09]);
     }
    }
   }
   q.flush();g.position.set(ox,0,oz);return g;
  }
  if(isHub&&['rail-south','rail-north','bus-terminal'].includes(u.variant)){stationBody(q,pr,hp,{...u,groundAt,roofLocal:(u.roofPts||[]).map(([x,z])=>[x-ox,z-oz])});q.flush();g.position.set(ox,0,oz);return g;}
  q.add(isKeelung&&(u.variant==='fishmarket'||['market','shed'].includes(u.style))?'band':'wall',roof.map(([x,z])=>[x,h,z]),api.triangulate(pr,hp).flat());
  const zh=zchRoof?.units[u.id];
  if(zh){
   const [lon,lat]=zh.origin,[sx,sy]=zchRoof.scale;
   for(const [key,data] of Object.entries(zh.parts)){
    const v=[];
    for(let k=0;k<data.length;k+=3){
     const [x,z]=project([lon+data[k]/sx,lat+data[k+1]/sy]);
     v.push([x-ox,h+data[k+2],z-oz]);
    }
    q.add(key,v,v.map((_,i)=>i));
   }
   g.userData.zhongchuanRoof=u.id;
  }
  if(eastMall)g.userData.esquare={runMetres:eastMall(q,pr,h),source:u.id,roof:h,designHeight:17.95};
  if(isHub&&u.variant==='kl-crown'){
   const [a,b,c,d]=bounds(pr),x=(a+c)*.5,z=(b+d)*.5,A=(c-a)*.23,B=(d-b)*.25;
   const qx=[[x-A,z-B],[x+A,z-B],[x+A,z+B],[x-A,z+B]];
   if(qx.every(v=>inRing(...v,pr))){
    for(let j=0;j<4;j++){const [X,Z]=qx[j],[U,V]=qx[(j+1)%4];q.quad('metal',[X,h+2.7,Z],[U,h+2.7,V],[U,h+3.04,V],[X,h+3.04,Z]);q.quad('wall',[X-.18,h,Z],[X+.18,h,Z],[X+.18,h+2.83,Z],[X-.18,h+2.83,Z]);q.quad('wall',[X,h,Z-.18],[X,h,Z+.18],[X,h+2.83,Z+.18],[X,h+2.83,Z-.18]);}
   }
  }
  if(isIndustrial&&u.variant==='grape'&&u.roofPenthouse===2&&!hp.length){
   const b=bounds(pr),ax=(b[0]+b[2])*.5,az=(b[1]+b[3])*.5;
   const w=Math.min(8,(b[2]-b[0])*.18),d=Math.min(6,(b[3]-b[1])*.17);
   for(const [off,k] of [[-.8,1],[.72,.66]]){
    const box=[[ax+off*w-w*k,az-d*k],[ax+off*w+w*k,az-d*k],[ax+off*w+w*k,az+d*k],[ax+off*w-w*k,az+d*k]];
    if(!box.every(p=>inRing(...p,pr)))continue;
    const a=box.map(([x,z])=>[x,h,z]),b=box.map(([x,z])=>[x,h+4.9*k,z]);
    q.quad('band',...b);for(let j=0;j<4;j++)q.quad('wall',a[j],a[(j+1)%4],b[(j+1)%4],b[j])
   }
  }
  if(isKeelung&&(u.style==='market'||u.variant==='fishmarket')&&pr.length>=4&&!hp.length){
   const w=bounds(pr),dx=(w[2]-w[0])*.41,dz=(w[3]-w[1])*.41, x=(w[0]+w[2])*.5,z=(w[1]+w[3])*.5;
   const a=[x-dx,z-dz],b=[x+dx,z-dz],c=[x+dx,z+dz],d=[x-dx,z+dz];
   if([a,b,c,d].every(v=>inRing(...v,pr))){
    const vert=(v,Y)=>[v[0],Y,v[1]], l=dx>=dz;
    const p1=l?[x-dx,z]:[x,z-dz],p2=l?[x+dx,z]:[x,z+dz],Y=h+Math.min(1.7,Math.max(.32,Math.min(dx,dz)/4));
    const r=vert(p1,Y),R=vert(p2,Y);
    if(l){q.quad('band',vert(a,h),vert(b,h),R,r);q.quad('band',r,R,vert(c,h),vert(d,h));q.add('band',[vert(a,h),r,vert(d,h),vert(b,h),R,vert(c,h)],[0,1,2,3,4,5]);}
    else{q.quad('band',vert(a,h),r,R,vert(d,h));q.quad('band',r,vert(b,h),vert(c,h),R);q.add('band',[vert(a,h),r,vert(b,h),vert(d,h),R,vert(c,h)],[0,1,2,3,4,5]);}
   }
  }
  for(const row of [pr,...hp])for(let i=0;i<row.length;i++){
   const [x,z]=row[i],[X,Z]=row[(i+1)%row.length],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
   if(L<.08)continue;
   const p3=(t,y,out=0)=>[x+dx*t+out*dz/L,y,z+dz*t-out*dx/L];
   const rect=(c,a,b,u,v,e=0)=>q.quad(c,p3(a,u,e),p3(b,u,e),p3(b,v,e),p3(a,v,e));
   if(isKeelung){
    if(u.variant==='promenade'&&L>1.5){rect('metal',0,1,h+.87,h+.98,.12);for(let k=0;k<=L;k+=2.7){const t=k/L;rect('metal',t,Math.min(1,t+.052/L),h,h+.9,.13)}}
    const bar=(isBarcelona||isXinfeng&&u.community==='barcelona')&&['tower','housing','barcelona','street'].includes(u.style)&&!u.neighbor, style=u.style==='barcelona'||u.style==='street'?'tower':u.style||'residential', low=['market','shed','port'].includes(style), shop=style==='shop'||style==='market'||u.streetFront===true||isZhongshan&&u.style==='street', hi=['tower','housing'].includes(style)||isHub&&u.variant==='kl-crown', school=style==='school';
    const ocean=isXinfeng&&u.community==='ocean', deng=isXinfeng&&u.community==='denghui';
    const milan=isZhongshan&&['noble','triumph'].includes(u.community), allhome=isZhongshan&&u.community==='allhome', mz=isZhongshan&&u.community==='meizhiguo';
    const storeys=low?1:Math.min(isHub&&u.variant==='kl-crown'||isZhong&&u.id==='w1240919950'?36:24,Math.max(1,Math.round(u.levels||h/3.1)));
    if(ocean&&L>5.4){
     rect('band',.04,.13,h*.16,h+.36,.07);rect('band',.88,.97,h*.16,h+.36,.07);
     if(L>12){rect('stone',.43,.54,1.8,h+.18,.115);rect('dark',.455,.517,3.2,h*.94,.129);}
     q.quad('wall',p3(0,h-.08,0),p3(1,h-.08,0),p3(1,h-.08,.22),p3(0,h-.08,.22));
    }
    if((deng||allhome||mz)&&L>5.6){
     if(mz&&storeys>=7&&i%2===0){const y=Math.min(3.1,h*.20);q.quad('leaves',p3(.23,y,.04),p3(.73,y,.04),p3(.73,y-.13,.74),p3(.23,y-.13,.74));}

     rect('stone',.41,.58,.1,h-.1,.086);rect('dark',.45,.545,h*.23,h*.88,.092);
     for(const x of [.09,.21,.79,.9])rect('band',x,x+.019,.62,h-.36,.072);
     if(storeys>=4)rect('band',0,1,h-.38,h+.11,.066);
    }

    const base=Math.min(h*.65,shop?3.15:Math.max(.38,h*.13));
    if(isYoko&&u.community==='ueno'&&L>4.4){
     for(const t of [.08,.31,.69,.91])rect('band',t,t+.09/L,.45,h+.22,.19);
     rect('stone',0,1,0,Math.min(3.6,h*.23),.08);
     rect('band',0,1,h-.38,h+.25,.12);
    }
    if(milan&&L>4.2){
     if(u.community==='noble'&&u.style==='villa'&&i%2===0){const a=.18,b=.82,y=Math.min(2.9,h*.38);q.quad('leaves',p3(a,y,0.03),p3(b,y,.03),p3(b,y-.11,.65),p3(a,y-.11,.65));}
     const border=u.community==='triumph'?.36:.24;rect('stone',0,1,.15,Math.min(3.23,h*.17),.115);
     for(const t of [.045,.29,.7,.94])rect('band',t,t+border/L,1.0,h+.38,.16);
     rect('band',0,1,h-.52,h+.42,.21);
    }
    rect('stone',0,1,0,Math.min(.62,base));
    rect('wall',0,1,Math.min(.62,base),h);
    rect('band',0,1,Math.max(.66,h-.38),h+.16,.025);
    if(L<2.85)continue;
    if(isZhong&&u.style==='market') {
     // The municipal market inventory describes a sheet-metal hall. Keep new ribs
     // inside the existing wall profile, without adding overhangs into the lane.
     for(let j=.50;j<L-.22;j+=.72)rect('seam',j/L,(j+.035)/L,1.50,h-.25,.057);
    }
    if(isRui&&style==='station'&&L>5){
     rect('band',.06,.94,h-.58,h-.30,.066);
     rect('dark',.20,.80,.35,Math.min(h-.76,2.65),.08);
     for(const t of [.21,.49,.78])rect('stone',t,t+.12/L,.17,h-.63,.095);
    }
    if(isShenao&&!isNewRui&&L>3.9&&u.variant==='fishmarket'){
     const floor=Math.min(3.9,h*.46);
     rect('seam',.035,.965,floor-.12,floor+.03,.063);
     rect('band',.07,.93,h-.64,h-.31,.062);
     for(let j=1;j<Math.ceil(L/3.25);j++){const t=j/Math.ceil(L/3.25);rect('stone',t,t+.067/L,.74,floor-.16,.067)}
    }
    if(isShenao&&!isNewRui&&u.variant==='hongxiang'&&L>4.2){
     rect('stone',.035,.965,.15,.43,.060);
     rect('seam',.12,.88,h*.48,h*.48+.08,.063);
    }
    if(isJiu&&L>2.8&&shop){
     rect('seam',.14,.85,Math.max(base+.13,h*.52),Math.max(base+.24,h*.56),.07);
    }
    if(isZhong&&school&&L>8){
     rect('band',.055,.945,.78,.94,.061);
     rect('stone',.082,.918,.14,.28,.046);
    }
    const count=Math.min(23,Math.max(1,Math.round(L/(hi?3.1:school?3.3:low?4.7:2.9))));
    if(bar&&L>7){rect('dark',.437,.535,h*.16,h*.98,.093);rect('seam',.425,.445,h*.16,h*.98,.127);rect('seam',.535,.557,h*.16,h*.98,.128);}
    if(bar&&L>8&&i%3===0){rect('dark',.15,.85,.2,Math.min(3.5,h*.24),.104);for(const t of [.15,.34,.54,.74,.85])rect('stone',t,t+.046,.17,Math.min(3.55,h*.24),.25);}
    if(low)for(let j=1;j<count*3;j++){const a=j/(3*count);rect('seam',a,a+.025/L,Math.min(.50,base),h-.24,.046)}
    if(shop)for(let j=0;j<count;j++){
     const a=(j+.12)/count,b=(j+.86)/count;
     rect('metal',a,b,.17,base-.24,.082);
     rect('glass',a+.035/count,b-.035/count,.35,base-.42,.092);
     if(L>5&&i%2===0)q.quad('band',p3(a,base-.04,.04),p3(b,base-.04,.04),p3(b,base-.23,.69),p3(a,base-.23,.69));
    }
    if(storeys>1)for(let n=shop?1:0;n<storeys;n++){
     const f=h/storeys,y=n*f+Math.min(.82,.31*f),Y=Math.min(y+Math.min(1.64,.53*f),h-.20);
     if(Y-y<.30)continue;
     if(eastMall&&L>7){rect('klMallGlass',.08,.92,y-.12,Math.min(h-.4,Y+.68),.117);rect('band',.055,.945,Y+.70,Y+.79,.136);for(let j=1;j<count;j++){const t=j/count;rect('metal',t,t+.046/L,y-.12,Y+.68,.138)}continue;}
     if(isHub&&u.variant==='kl-crown'&&L>4){rect('glass',.07,.93,y,Y,.121);rect('band',0,1,Y+.08,Y+.21,.147);for(let j=1;j<count;j++){const t=j/count;rect('metal',t,t+.031/L,y,Y,.15)}continue;}
     if(isHub&&u.variant==='kl-parking'&&n+1>=Number(u.parkingFrom||3)){rect('dark',.07,.93,y-.16,Y+.12,.069);rect('band',0,1,Y+.13,Y+.31,.088);for(const a of [.06,.30,.56,.78])rect('stone',a,a+.044,y-.18,Y+.22,.127);continue;}
     if(n>0)rect('band',0,1,n*f-.065,n*f+.09,.055);
     for(let j=0;j<count;j++){
      if((bar||ocean||deng)&&L>9&&(j+.5)/count>.413&&(j+.5)/count<.568)continue;
      if(!school&&!hi&&(j+n+i)%7===5)continue;
      const a=(j+.14)/count,b=(j+(school?.88:.82))/count;
      if(isZhongshan&&u.community==='noble'&&u.style==='villa'&&n===storeys-1&&i%2===0){
       rect('wall',a-.024/count,b+.024/count,y-.065,Y+.07,.104);
       rect('glass',a,b,y,Y-(Y-y)*.38,.124);
       const w=(b-a)*.5,mid=(a+b)*.5,H=(Y-y)*.38,Y0=Y-H;
       for(let j=0;j<9;j++){const A=j*Math.PI/9,B=(j+1)*Math.PI/9;q.add('glass',[p3(mid,Y0,.124),p3(mid+w*Math.cos(A),Y0+H*Math.sin(A),.124),p3(mid+w*Math.cos(B),Y0+H*Math.sin(B),.124)],[0,1,2])}
      }else{rect('metal',a,b,y-.05,Y+.043,.093);rect('glass',a+.043/count,b-.043/count,y,Y,.111);}

      if((hi||ocean||deng||milan||allhome||mz)&&n>0&&(i+j)%3!==1){
       const j1=p3(a-.031/count,y-.31,.04),j2=p3(b+.031/count,y-.31,.04),j3=p3(b+.031/count,y-.31,.64),j4=p3(a-.031/count,y-.31,.64);
       q.quad('band',j1,j2,j3,j4);rect('seam',a-.03/count,b+.03/count,y-.29,y+.31,.65);rect('metal',a-.03/count,b+.03/count,y+.31,y+.37,.66);
      }
     }
    }
    continue;
   }
   if(isIndustrial){
    const office=u.style==='office'||u.building==='office', shed=u.style==='shed'||!office&&u.area>1200;
    const east=dz/L>.64, west=dz/L<-.64, showGrape=u.variant==='grape'&&east&&L>9;
    rect('stone',0,1,0,Math.min(2.75,h*.14));
    rect(shed?'band':'wall',0,1,Math.min(2.75,h*.14),h);
    rect('dark',0,1,h,h+.42,.036);
    if(L>4.6){
     if(showGrape){
      const L0=.15,L1=.82,h1=h*.76;
      q.quad('grapeTrim',p3(L0,h1,.16),p3(L1,h1,.16),p3(L1,h1-.11,1.15),p3(L0,h1-.11,1.15));
      q.quad('grapeCanopy',p3(.21,Math.min(4.75,h*.33),.12),p3(.79,Math.min(4.75,h*.33),.12),p3(.79,Math.min(4.72,h*.323),1.95),p3(.21,Math.min(4.72,h*.323),1.95));
     }
     if(isChpt&&u.variant==='chpt-hq'&&L>12&&west){
      const left=.16,right=.87,H=h*.91;
      rect('stone',0,1,.2,h*.17,.22);
      rect('band',left-.05,left,2.2,H,.415);rect('band',right,right+.035,2.4,H,.40);
      rect('glass',left,right,2.28,H,.245);
      for(let t=.18;t<right;t+=.033)rect('band',t,t+.009,2.30,H,.512);
      for(let j=2;j<10;j++){const y=j*h/10;rect('wall',left,right,y-.12,y+.16,.42);}
      rect('wall',left-.05,right+.03,H-.55,H+.33,.32);
      if(L>18)rect('wall',.25,.76,h,h+1.07,.20);
     }
     if(isChpt&&u.variant==='chpt-plant1'&&east&&L>8){
      for(let j=0;j<8;j++){
       const t=.32+j*.045,k=t+.046,offset=a=>.22+.93*Math.sin((a-.32)/.361*Math.PI);
       q.quad('glass',p3(t,2.6,offset(t)),p3(k,2.6,offset(k)),p3(k,h*.81,offset(k)),p3(t,h*.81,offset(t)));
       rect('metal',t,t+.008,2.6,h*.81,offset(t)+.025)
      }
     }
     const modules=Math.min(38,Math.max(1,Math.round(L/(shed?3.8:3.1))));
     if(showGrape){rect('grapeTrim',.15,.82,h*.76,h*.76+.44,.21);rect('grapeTrim',.15,.17,h*.34,h*.76,.21);rect('grapeTrim',.79,.82,h*.34,h*.76,.21);}
     for(let j=1;j<modules;j++){
      const t=j/modules;rect('seam',t,t+.034/L,1.2,h-.14,.067)
     }
     for(const z of [.24,.46,.69,.91]){
      const y=h*z;rect(z===.91?'stone':'band',0,1,y,y+.11,.084)
     }
     const windowRows=office?Math.max(1,Math.min(10,levels)):u.variant==='ap3'?3:u.variant==='grape'?Math.min(4,levels):shed?1:Math.max(1,Math.floor(levels/2));
     for(let n=0;n<windowRows;n++){
      const y=office||u.variant==='grape'?(n+.35)*h/windowRows:h*(.43+.15*n),top=Math.min(h-.5,y+(office?1.45:.63));
      if(top<=y)continue;
      for(let j=0;j<modules;j++){
       if(!office&&!u.variant&&(j+i)%3===1)continue;
       const a=(j+.15)/modules,b=(j+.86)/modules;
       rect('metal',a,b,y-.06,top+.06,.11);rect('glass',a+.034/modules,b-.034/modules,y,top,.122);
      }
     }
    }
    continue;
   }
   const first=Math.min(h*.32,u.groundFloor||site.groundFloor||4.2), step=(h-first)/(levels-1);
   const floor=n=>n===0?0:first+(n-1)*step;
   const isFu=isSakura&&secondary;
   const baseY=isAlila?floor(2):(isSakura||isMoon?first:2.4);
   rect('stone',0,1,-7.5,baseY);rect('wall',0,1,baseY,h);
   rect('dark',0,1,h,h+.52,.035);
   if(L<2.5)continue;
   const ei=p.indexOf(row[i]),ej=p.indexOf(row[(i+1)%row.length]),originalEdge=(ei+1)%p.length===ej?ei:ej;
   if(isOxford&&(!Array.isArray(u.facadeSides)||!u.facadeSides.includes(originalEdge)))continue;
   if(isApple&&Array.isArray(u.facadeSides)&&u.facadeSides.length&&!u.facadeSides.includes(originalEdge))continue;
   if(isApple&&L>=5.5){
    const count=Math.max(1,Math.min(12,Math.round(L/5.0)));
    for(let j=0;j<count;j++){
     const a=(j+.15)/count,b=(j+.83)/count;
     rect('dark',a,b,.10,first-.50,.045);
     if((j+i+u.n)%2===0){
      q.quad('carport',p3(a,2.22,.06),p3(b,2.22,.06),p3(b,2.06,.88),p3(a,2.06,.88));
      rect('band',a,b,2.00,2.10,.89);
     }
    }
    for(let y=first+.12;y<h-.20;y+=.32)rect('seam',.04,.96,y,y+.017,.034);
   }
   if(isOxford){
    rect('band',.031,.103,.12,h+.18,.075);rect('band',.897,.969,.12,h+.18,.075);
    rect('stone',.08,.91,.1,first-.25,.032);
    rect('dark',.12,.88,.12,first-.48,.054);
    if(u.shopfront)rect('glass',.185,.815,.24,first-.78,.084);
    else for(let y=.42;y<first-.72;y+=.39)rect('metal',.15,.85,y,y+.032,.077);
    if(originalEdge===0){
     const Y=h-step+.83,rr=Math.min(L*.32,1.38),d=rr/L;
     rect('dark',.5-d,.5+d,Y-.31,Y+rr*.13,.061);
     for(let j=0;j<13;j++){
      const a=Math.PI*j/13,b=Math.PI*(j+1)/13;
      const pt=(t,k)=>p3(.5+Math.cos(t)*k/L,Y+Math.sin(t)*k,.10);
      q.quad('band',pt(a,rr),pt(b,rr),pt(b,rr+.15),pt(a,rr+.15));
      q.add('dark',[p3(.5,Y,.067),pt(b,rr-.03),pt(a,rr-.03)],[0,1,2]);
     }
    }
   }
   const fuC=isFu&&/櫻花馥 C 棟/.test(u.label||''),fuD=isFu&&/櫻花馥 D 棟/.test(u.label||'');
   const fuMiddle=fuC&&originalEdge===1||fuD&&originalEdge===7;
   const fuInner=fuC&&originalEdge===3||fuD&&originalEdge===5;
   const fuSingle=(fuC||fuD)&&originalEdge===9;
   if(fuInner){rect('white',.07,.18,.10,first+.27,.115);rect('white',.81,.92,.1,first+.27,.115);rect('white',.07,.92,first-.05,first+.26,.125)}
   if(isFu&&u.retailEdges?.includes(originalEdge)&&L>=4.7){
    const count=Math.max(1,Math.round(L/4.7));
    rect('white',.026,.974,first-.37,first-.08,.22);
    for(let j=0;j<count;j++){
     const a=(j+.095)/count,b=(j+.895)/count;
     // Retain open canopy ribs where the dated construction photo shows the frame.
     q.quad('metal',p3(a,first-.39,.85),p3(b,first-.39,.85),p3(b,first-.28,.85),p3(a,first-.28,.85));
     for(let k=0;k<=4;k++){
      const u=a+(b-a)*k/4,v=Math.min(b,u+.083/L);if(v<=u)continue;
      q.quad('metal',p3(u,first-.34,.05),p3(v,first-.34,.05),p3(v,first-.34,.85),p3(u,first-.34,.85))
     }
     rect('metal',a,b,.2,first-.72,.073);
     rect('glass',a+.017,b-.017,.3,first-.88,.111);
     rect('metal',(a+b)*.5-.007,(a+b)*.5+.007,.30,first-.88,.145);
     rect('metal',a,b,first-1.10,first-1.02,.147);
    }
   }
   const bays=isOxford?2:Math.max(1,Math.min(isApple?19:45,Math.round(L/(isSakura?3.18:3.45))));
   if((isAlila||isSakura||isMoon)&&L>5){
    const stop=.06, upper=h-.54;
    rect('dark',stop,1-stop,baseY+.1,upper,.038);
    // Pale projecting frames around the repeating two- and three-bay grey-brown facade.
    const frameCount=Math.max(1,Math.ceil(bays/(isMoon&&secondary?4:3))), piers=Array.from({length:frameCount+1},(_,j)=>stop+j*(1-2*stop)/frameCount);
    for(const x of piers)rect('wall',Math.max(.01,x-.235/L),Math.min(.99,x+.235/L),baseY+.04,h+.05,.145);
    rect('wall',stop,1-stop,upper,h+.12,.14);
    for(let y=baseY+.95;y<h-.6;y+=.43)rect('seam',stop,1-stop,y,y+.017,.046);
    for(let j=0;j<Math.round(L/1.6);j++){
      const x=j/Math.max(1,Math.round(L/1.6));
      if((j+u.n+i)%3!==0)continue;
      rect('dark',x,Math.min(.995,x+.09/L),.34,baseY-.18,.058);
    }
   }
   if(isMoon&&L>6&&(secondary?(u.storefronts?u.storefronts[originalEdge]>0:(i+u.n)%2===0):(i+u.n)%2===0)){
    rect('white',.018,.982,first-.18,first+.10,.22);
    if(secondary){
     const columns=u.storefronts?.[originalEdge]||Math.max(2,Math.round(L/3.1));
     rect('deck',.045,.955,first-.35,first-.21,.118);
     for(let j=0;j<columns;j++){
      const t=(j+.11)/columns,u=(j+.87)/columns;
      rect('metal',t,u,.20,first-.36,.044);
      if((j+i)%7!==0){
       const a=t+(u-t)*.06,b=u-(u-t)*.06,m=.5*(a+b);
       rect('glass',a,b,.28,first-.65,.065);
       rect('metal',m-.018/L,m+.018/L,.28,first-.65,.086);
       rect('metal',a,b,first-1.18,first-1.09,.093);
      }else for(let k=.38;k<first-.47;k+=.36)rect('stone',t,u,k,k+.028,.060);
      rect('band',u,Math.min(.995,u+.055),0,first-.17,.09);
      for(let b=0;b<3;b++){
       const a=p3(t,.08+b*.095,.54-b*.14), c=p3(u,.08+b*.095,.54-b*.14), d=p3(u,.08+b*.095,.37-b*.14), e=p3(t,.08+b*.095,.37-b*.14);
       q.quad('dark',a,c,d,e);
      }
     }
    }else{
     for(const t of [.13,.50,.84])rect('dark',t,Math.min(.97,t+.095),.11,first-.42,.041);
     rect('band',.32,.67,first-.23,first-.03,.35);
    }
   }
   for(let n=0;n<levels;n++){
    const floorY=floor(n),ceilY=floor(n+1);
    if(n)rect((isAlila||isSakura||isMoon)?'band':'stone',0,1,floorY-.05,floorY+.14,isAlila?.112:.045);
    if(n&&(fuMiddle||fuInner)&&L>=4){
     for(const center of fuMiddle?[.30,.70]:[.53]){
      const l=center-.112,r=center+.112,depth=fuMiddle?.72:.60;
      q.quad('stone',p3(l,floorY+.15),p3(r,floorY+.15),p3(r,floorY+.15,depth),p3(l,floorY+.15,depth));
      rect('metal',l,r,floorY+1.02,floorY+1.10,depth);
      if(fuInner)rect('glass',l,r,floorY+.22,floorY+1.00,depth-.025);
      else for(let k=0;k<=10;k++){const x=l+(r-l)*k/10;rect('metal',x-.024/L,x+.024/L,floorY+.2,floorY+1.03,depth)}
     }
     if(fuMiddle)rect('stone',.49,.51,floorY+.16,ceilY+.14,.13);
    }
    for(let j=0;j<bays;j++){
     if(isOxford&&(n===0||n===levels-1&&originalEdge===0))continue;
     const t=j/bays,T=(j+1)/bays,a=t+(T-t)*.18,b=t+(T-t)*.77;
     const y=floorY+(n?.89:.68),Y=ceilY-.37;
     rect('dark',a,b,y-.08,Y+.05,isAlila?.068:.041);rect('glass',a+(b-a)*.053,b-(b-a)*.053,y,Y,isAlila?.094:.059);
     rect('metal',(a+b)/2-.008,(a+b)/2+.008,y,Y,(isAlila||isFu)?.105:.073);
    if(isFu){
     const cross=y+(Y-y)*.41;
     rect('metal',a,b,cross-.020,cross+.020,.085);
    }
     if(n&&L>=5.2&&!fuMiddle&&!fuInner&&!fuSingle&&((i+j+u.n)%(isAlila?3:4)===0)&&(!isAlila||[a,b,(a+b)/2].every(t=>{const P=p3(t,0,1.22);return !units.some(v=>v!==u&&inRing(ox+P[0],oz+P[2],v.pts))}))){
       const c=a-(b-a)*.10,d=b+(b-a)*.14,out=isAlila?1.04:isMoon&&secondary?.42:.72;
       q.quad('stone',p3(c,floorY+.12),p3(d,floorY+.12),p3(d,floorY+.12,out),p3(c,floorY+.12,out));
       rect('metal',c,d,floorY+.87,floorY+.96,out);
       if(isAlila||isApple||isMoon&&secondary)rect('glass',c,d,floorY+.33,floorY+.83,out-.025);
       if(isMoon)rect(secondary?'metal':'white',c,d,floorY+.10,floorY+.23,out+.03);
       if(isFu)for(let k=1;k<=7;k++){
        const u=c+(d-c)*k/8;
        rect('metal',u-.021/L,u+.021/L,floorY+.23,floorY+.90,out);
       }
       for(const k of [c,d])rect('metal',k-.012,k+.012,floorY+.12,floorY+.97,out);
     }
    }
   }
  }
  // Simplified open white parapet frames, not a copy of a provider mesh.
  if(isOxford&&u.end&&p.length===4){
   const r0=[(p[0][0]+p[1][0])*.5,h+1.52,(p[0][1]+p[1][1])*.5],r1=[(p[2][0]+p[3][0])*.5,h+1.52,(p[2][1]+p[3][1])*.5];
   const at=i=>[p[i][0],h+.44,p[i][1]];
   q.quad('metal',at(0),at(3),r1,r0);q.quad('metal',r0,r1,at(2),at(1));
   q.add('band',[at(0),r0,at(1)],[0,1,2]);q.add('band',[at(3),at(2),r1],[0,1,2]);
  }
  if(isSakura&&!secondary&&pr.length>=3){
   // Grey recessed rooftop volume, placed only when all corners fit inside the footprint.
   const siteAngle=50*Math.PI/180,cs=Math.cos(siteAngle),sn=Math.sin(siteAngle);
   const f=(x,z,y)=>[x*cs+z*sn,y,x*sn-z*cs];
   const simple=[[-2.5,-1.6],[2.5,-1.6],[2.5,1.6],[-2.5,1.6]];
   if(simple.every(([x,z])=>{const t=f(x,z,h);return inRing(t[0],t[2],pr)})){
    const low=simple.map(v=>f(...v,h)),top=simple.map(v=>f(...v,h+2.05));
    q.quad('band',...top);for(let i=0;i<4;i++){const j=(i+1)%4;q.quad('stone',low[i],low[j],top[j],top[i])}
   }
  }
  const alilaCrown=isAlila&&/^[AF]\s*棟/.test(u.label||''), fuCrown=isSakura&&secondary&&u.crown;
  if(pr.length>=3&&!isOxford&&!isBulk&&((!isAlila&&!isSakura)||(!isSakura&&site.roofFrame===true)||alilaCrown||fuCrown)){
   let best=null;
   for(let i=0;i<pr.length;i++){
    const a=pr[i],b=pr[(i+1)%pr.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(!best||d>best.d)best={a,b,d};
   }
   if(best.d>8){
    const {a,b}=best,p3=(t,y)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t];
    const ht=alilaCrown?h+2.55:h+2.43, frame=alilaCrown||fuCrown?'white':'wall';
    q.quad(frame,p3(.22,ht-.32),p3(.76,ht-.32),p3(.76,ht),p3(.22,ht));
    for(const x of [.22,.73])q.quad(frame,p3(x,h+.52),p3(x+.036,h+.52),p3(x+.036,ht-.25),p3(x,ht-.25));
    if(alilaCrown)for(const start of [.267,.647])for(let k=0;k<5;k++){
     const x=start+k*.013;q.quad('deck',p3(x,h+.52),p3(x+.005,h+.52),p3(x+.005,ht-.26),p3(x,ht-.26));
    }
   }
  }
  q.flush();g.position.set(ox,0,oz);return g
 }
 const items=[];
 let garden=null,fuGarden=null;
 function buildFuGarden(){
  if(!isSakura||!fu?.site)return null;
  const gr=new Group(),b=builder(gr,'櫻花馥規劃中庭｜植栽景觀示意',secondaryMat);
  gr.name='櫻花馥｜規劃中庭與景觀鋪面（示意）';
  const f=(x,y,z)=>[x*.777-z*.629,y,-x*.629-z*.777];
  const poly=(k,x0,x1,z0,z1,y)=>b.quad(k,f(x0,y,z0),f(x1,y,z0),f(x1,y,z1),f(x0,y,z1));
  poly('paint',-10,10,-8,2,.10);poly('stone',-9.5,9.5,-5.2,-2.0,.15);
  for(let i=0;i<6;i++){
   const x=-8.8+i*3.4,z=-6.3;
   poly('deck',x-.51,x+.51,z-.45,z+.45,.28);
   for(let j=0;j<7;j++){
    const a=2*Math.PI*j/7,d=2*Math.PI*(j+1)/7;
    b.add('leaves',[f(x,2.28,z),f(x+Math.sin(a)*.79,1.48,z+Math.cos(a)*.79),f(x+Math.sin(d)*.79,1.48,z+Math.cos(d)*.79)],[0,1,2])
   }
  }
  b.flush();return gr
 }
 function buildGarden(){
  if(!(isAlila||isMoon)||site.garden===false)return null;
  const gr=new Group(), b=builder(gr,site.name+'中庭｜景觀示意');
  gr.name=site.name+(isAlila?'｜水景與植栽示意':'｜景觀鋪面與植栽示意');
  const f=(u,v,y)=>isMoon?[.815*u*.56+.58*v*.70,y,.58*u*.56-.815*v*.70]:[.857*u+.515*v,y,.515*u-.857*v];
  const box=(paint,l,r,a,z,y)=>b.quad(paint,f(l,a,y),f(r,a,y),f(r,z,y),f(l,z,y));
  box('paint',-10.4,10.4,-10.9,10.9,.16);
  box('stone',-6.3,4.6,-4.2,3.7,.25);
  if(isAlila)box('water',-5.95,4.25,-3.85,3.35,.28);
  else box('paint',-5.95,4.25,-3.85,3.35,.28);
  box('deck',4.65,8.9,-4.15,5.9,.275);
  box('deck',-9.2,8.9,4.05,6.4,.275);
  for(let i=0;i<14;i++){const x=4.66+i*.303;box('stone',x,x+.026,-4.12,5.85,.279)}
  for(const [x,z] of [[-8.5,-6.5],[7.7,-6.4],[-8.4,8.5],[7.7,8.5],[-.4,-7.6]]){
   box('stone',x-.8,x+.8,z-.65,z+.65,.34);
   const p=f(x,z,.32),t=f(x,z,2.7),r=.87;
   for(let j=0;j<8;j++){
    const a=j*Math.PI/4,d=(j+1)*Math.PI/4,k=f(x+Math.cos(a)*r,z+Math.sin(a)*r,1.69),q=f(x+Math.cos(d)*r,z+Math.sin(d)*r,1.69);
    b.add('leaves',[t,k,q],[0,1,2]);b.add('leaves',[p,q,k],[0,1,2])
   }
  }
  b.flush();return gr;
 }
 function createEstate(){
  estate=new Group();estate.name=site.name+'｜地上外觀模型';root.add(estate);
  for(const u of units){const mesh=buildUnit(u);items.push({u,mesh});estate.add(mesh)}
  garden=buildGarden();if(garden)estate.add(garden);
 }
 function applyLegacyMask(on){
  const list=m.region?.urban?.children||[];
  const candidates=onEstimate?replaced:replaced.filter(x=>!x.estimated);
  for(const [mesh,v] of legacyMasks)if(!on||!list.includes(mesh)){
    if(mesh.geometry===v.current){mesh.geometry=v.original;v.current.dispose();if(!list.includes(mesh))v.original.dispose()}
    legacyMasks.delete(mesh)
  }
  if(!on)return;
  for(const mesh of list){
    if(legacyMasks.has(mesh)||!mesh.visible)continue;
    const original=mesh.userData?.survey?.rows;
    if(!original?.length)continue;
    const keep=original.filter(r=>!r.pts?.length||!(isOxford?[...units,...phase]:candidates).some(u=>replaces(u,r)&&Math.abs(signedArea(r.pts))<Math.max(500,u.area*4)));
    if(keep.length===original.length)continue;
    const current=api.buildGeometry(keep,(x,z)=>m.region.ground(x,z));
    legacyMasks.set(mesh,{original:mesh.geometry,current,keep});
    mesh.geometry=current;
  }
 }
 function originalRows(){
  const picked=[];
  const maybe=(mesh)=>{
   if(!mesh?.visible)return;
   for(const r of legacyMasks.get(mesh)?.keep||mesh.userData?.survey?.rows||mesh.userData?.nativeFootprints||[]){
    const p=r.pts;if(!p?.length)continue;
    const c=center(p);if(Math.hypot(c[0]-O[0],c[1]-O[1])<R+75)picked.push(p)
   }
  };
  if(m.region?.root?.visible&&m.region?.urban?.visible)for(const g of m.region.urban.children)maybe(g);
  for(const g of globalThis.a21Nation?.bRoot?.children||[])maybe(g);
  return picked
 }
 function discard(g){for(const v of [...g.children]){v.removeFromParent?.();v.geometry?.dispose()}}
 function rebuildContext(old){
  const grid=isHub?new Map():null,cell=92;
  function walk(b,fn){
    const [m,n,M,N]=b.map(v=>Math.floor(v/cell));
    for(let i=m;i<=M;i++)for(let j=n;j<=N;j++)fn(i+','+j);
  }
  if(grid)for(const p of old)walk(bounds(p),k=>{if(!grid.has(k))grid.set(k,[]);grid.get(k).push(p)});
  const matched=v=>{
   if(!grid)return old.some(p=>match(v,p));
   const probes=new Set();walk(v.b,k=>{for(const r of grid.get(k)||[])probes.add(r)});
   for(const p of probes)if(match(v,p))return true;return false;
  };
  const readyRows=[];merged=0;pending=0;
  for(const v of neighborhood){
   if(isHub&&globalThis.a21Nation?.klLegacy?.maskRow(v)){merged++;continue}
   if(matched(v)){merged++;continue}
   if(!v.pts.every(p=>Number.isFinite(gradeAt(...p)))){pending++;continue}
   readyRows.push(v);
  }
  expected=neighborhood.length;ready=readyRows.length;
  discard(contextHull);
  extraRoof?.unregister(kind);
  if(!readyRows.length)return;
  let detailed=readyRows;
  if(isMoon||isSakura||isBulk){
   const colors=[0xc3b8aa,0xccc1ae,0xaaa99e,0xb6a597,0xb1bbc0,0xd3c7b4];
   detailed=readyRows.map((r,i)=>({...r,colour:isHub&&Number.isInteger(r.wall)?r.wall:colors[i%colors.length],meta:r.area>800?8:0}));
   extraRoof?.register(kind,detailed.filter(r=>r.h>=4&&!r.holes?.length));
  }
  const mesh=new Mesh(api.buildGeometry(detailed,(x,z)=>gradeAt(x,z)??0),(isMoon||isSakura||isBulk)?(m.district?.nearMat||contextMat):mat.paint);
  mesh.name=(isMoon||isSakura||isBulk)?'公開外框｜周邊外牆材質分類推估':'未重複的公開建物輪廓';mesh.receiveShadow=true;contextHull.add(mesh)
 }
  function refreshApple(){
  if(!isBulk)return;
  appleBatch.visible=root.visible&&onEstate;
  if(!appleBatch.visible||!estate)return;
  const records=items.filter(x=>x.mesh.visible);
  const k=records.map(x=>x.u.n+':'+x.mesh.position.y.toFixed(2)).join('|')+((isIndustrial||isKeelung)?'|'+(m.nationalTerrain?.stats?.().surfaceRevision??0):'');
  if(k===appleKey){estate.visible=false;return}appleKey=k;
  discard(appleBatch);
  const group=new Map();
  for(const {mesh} of records)for(const c of mesh.children){
   const g=c.geometry,a=g.attributes.position,index=g.index?.array;
   const r=group.get(c.material)||{v:[],i:[]},offset=r.v.length/3;
   for(let i=0;i<a.count;i++)r.v.push(a.getX(i)+mesh.position.x,a.getY(i)+mesh.position.y,a.getZ(i)+mesh.position.z);
   if(index)for(const z of index)r.i.push(z+offset);else for(let i=0;i<a.count;i++)r.i.push(i+offset);
   group.set(c.material,r);
  }
  if(isIndustrial||isKeelung){
   const foundations={v:[],i:[]};
   for(const {u,mesh} of records)if(!['rail-north','kl-canopy','kl-frame'].includes(u.variant))for(const row of [u.pts,...u.holes])for(let j=0;j<row.length;j++){
    const [x,z]=row[j],[X,Z]=row[(j+1)%row.length],n=Math.ceil(Math.hypot(X-x,Z-z)/14), y=mesh.position.y+.012;
    for(let t=0;t<n;t++){
     const a=x+(X-x)*t/n,b=z+(Z-z)*t/n,c=x+(X-x)*(t+1)/n,d=z+(Z-z)*(t+1)/n, h1=gradeAt(a,b),h2=gradeAt(c,d);
     if(!Number.isFinite(h1)||!Number.isFinite(h2))continue;
     const o=foundations.v.length/3;foundations.v.push(a,Math.min(h1-.32,y-.02),b,c,Math.min(h2-.32,y-.02),d,c,y,d,a,y,b);
     foundations.i.push(o,o+1,o+2,o,o+2,o+3)
    }
   }
   const mix=group.get(mat.stone);
   if(mix){const i=mix.v.length/3;for(const v of foundations.v)mix.v.push(v);for(const j of foundations.i)mix.i.push(j+i)}
  }
  for(const [mat,d] of group){
   const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(d.v,3));g.setIndex(d.i);g.computeVertexNormals();g.computeBoundingSphere();
   const item=new Mesh(g,mat);item.name=site.name+'｜貼地外觀合批';item.receiveShadow=true;appleBatch.add(item)
  }
  estate.visible=false;
 }
 function renderJiuWalk(){
  if(!isJiu)return;
  discard(slopeWalk);stairSegments=0;
  const q=builder(slopeWalk,'九份階梯巷弄｜貼地示意');const pts=(data.walking||[]);
  for(const row of pts){
   const path=row.points.map(project);
   for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[X,Z]=path[i],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
    if(L<.8)continue;const count=Math.ceil(L/.74),wx=-dz/L*.33,wz=dx/L*.33;
    for(let j=0;j<count;j++){
     const a=j/count,b=(j+1)/count;
     const p=[[x+a*dx+wx,z+a*dz+wz],[x+b*dx+wx,z+b*dz+wz],[x+b*dx-wx,z+b*dz-wz],[x+a*dx-wx,z+a*dz-wz]];
     const bb=bounds(p);
     if(units.some(u=>overlap(u.b,bb)&&[...p,center(p)].some(w=>inRing(...w,u.pts))))continue;
     const heights=p.map(v=>gradeAt(...v));if(!heights.every(Number.isFinite))continue;
     const aH=(heights[0]+heights[3])/2,bH=(heights[1]+heights[2])/2;
     const side=(idx,h)=>[p[idx][0],h,p[idx][1]],mid=Math.max(aH,bH)+.095;
     q.quad('stone',side(0,mid),side(1,mid),side(2,mid),side(3,mid));
     if(Math.abs(aH-bH)>.06){
      const [c,d,low]=aH<bH?[0,3,aH]:[2,1,bH];
      q.quad('band',side(c,mid),side(d,mid),side(d,low+.04),side(c,low+.04));
     }
     stairSegments++;
    }
   }
  }
  q.flush();
 }
 function refreshBoundary(){
  if(!boundaryRoot||outline.length<3||!api.Line)return;
  discard(boundaryRoot);const verts=[];
  for(const [x,z] of [...outline,outline[0]]){const y=gradeAt(x,z);if(!Number.isFinite(y))return;verts.push(x,y+.56,z)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(verts,3));boundaryRoot.add(new api.Line(g,boundaryMat));
 }
 const boundaryMat=isIndustrial&&api.LineBasicMaterial?new api.LineBasicMaterial({color:0x40ccbd,transparent:true,opacity:.86}):null;
 function rebuildFacilities(){
  discard(facilityRoot);
  if(isBarcelona||isXinfeng)globalThis.A21BarcelonaLandscape?.(builder,facilityRoot,project,gradeAt,isXinfeng?window.A21BarcelonaComplex:complex);
  if(isXinfeng&&complex.ocean)globalThis.A21OceanLandscape?.(builder,facilityRoot,project,gradeAt,complex.ocean);
  for(const f of facilities){
   if((isBarcelona||isXinfeng)&&globalThis.A21BarcelonaLandscape&&['garden','canopy','bcn-garden','bcn-canopy'].includes(f.id))continue;
   if(isXinfeng&&globalThis.A21OceanLandscape&&f.id==='ocean-garden')continue;
   const [x,z]=f.xy;
   if(!Number.isFinite(gradeAt(x,z)))continue;
   const p=f.ring&&ring(f.ring).map(project), q=builder(facilityRoot,f.name);
   if(p?.length>=3&&p.every(t=>Number.isFinite(gradeAt(...t)))){
    const lift=f.kind==='court'||f.kind==='parking'?.28:f.kind==='park'?.07:.105;
    const v=p.map(([X,Z])=>[X,gradeAt(X,Z)+lift,Z]);q.add(['garden','park','court'].includes(f.kind)?'leaves':f.kind==='water'?'water':isHub&&['plaza','walkway','platform'].includes(f.kind)?'hubPave':'asphalt',v,api.triangulate(p).flat());
    if(f.id==='ruiping'){
     const b=bounds(p);
     // Schematic slot striping clipped to the public footprint; not a stall inventory.
     for(let Z=b[1]+3;Z<b[3]-4;Z+=11)for(let X=b[0]+1;X<b[2]-1;X+=2.65){
      const strip=[[X,Z],[X+.073,Z],[X+.073,Z+4.65],[X,Z+4.65]];
      if(strip.every(a=>inRing(...a,p)&&Number.isFinite(gradeAt(...a))))q.quad('white',...strip.map(([u,w])=>[u,gradeAt(u,w)+((isYoko||isHub)?.325:.145),w]));
     }
    }
   }
   // Publicly mapped location marker, not a claimed shelter or precise installed equipment.
   const y=gradeAt(x,z), a=.45;
   if(isKeelung&&['gazebo','canopy','garden','court','playground'].includes(f.kind)){
    if(f.kind==='gazebo'||f.kind==='canopy'){
     const round=f.kind==='gazebo',b=round||isBarcelona?'leaves':'band',n=round?12:8,r=round?2.35:1.85,H=round?2.55:2.3;
     const roof=(j,dY,scale)=>{const a=j*2*Math.PI/n;return [x+r*scale*Math.cos(a),y+dY,z+r*scale*Math.sin(a)]};
     for(let j=0;j<n;j++){const o=roof(j,H,1),p=roof(j+1,H,1),u=roof(j,H+.46,.62),v=roof(j+1,H+.46,.62);
      q.quad(b,o,p,v,u);q.add(b,[u,v,[x,y+H+.72,z]],[0,1,2]);
      if(j%2===0){const [X,_,Z]=roof(j,H,.82); q.quad('stone',[X-.09,y,Z],[X+.09,y,Z],[X+.09,y+H,Z],[X-.09,y+H,Z]);q.quad('stone',[X,y,Z-.09],[X,y,Z+.09],[X,y+H,Z+.09],[X,y+H,Z-.09])}
     }
    }
    if(f.kind==='playground'){q.quad('band',[x-.37,y+.18,z-.29],[x+.37,y+.18,z-.29],[x+.37,y+.18,z+.29],[x-.37,y+.18,z+.29]);q.quad('mark',[x-.29,y+.65,z],[x+.29,y+.65,z],[x+.29,y+1.25,z],[x-.29,y+1.25,z]);}
    if(f.kind==='garden'){for(const q0 of [[-.9,-.7],[.8,-.6],[.6,.9],[-.66,1.1]]){const X=x+q0[0],Z=z+q0[1];q.add('leaves',[[X-.42,y+.12,Z],[X+.42,y+.12,Z],[X,y+.8,Z]],[0,1,2]);q.add('leaves',[[X,y+.12,Z-.42],[X,y+.12,Z+.42],[X,y+.8,Z]],[0,1,2]);}}
    q.flush();continue;
   }
   if((isYoko||isHub)&&f.kind==='bus'&&f.shelter===true){
    const cart=(a,b)=>[x-3.78+a+b*.0698,z+b-a*.0698], base=gradeAt(...cart(0,0));
    if(!Number.isFinite(base))continue;
    const at=(a,b,y0)=>{const p=cart(a,b);return [p[0],y0,p[1]]};
    for(const a of [-.48,.48])for(const b of [-1.1,1.1]){
     const [X,Z]=cart(a,b),H=gradeAt(X,Z);if(!Number.isFinite(H))continue;
     q.quad('yokoShelter',[X-.055,H,Z],[X+.055,H,Z],[X+.055,base+2.22,Z],[X-.055,base+2.22,Z]);
     q.quad('yokoShelter',[X,H,Z-.055],[X,H,Z+.055],[X,base+2.22,Z+.055],[X,base+2.22,Z-.055]);
    }
    const y0=base+2.30;
    q.quad('white',at(-.72,-1.35,y0),at(.72,-1.35,y0+.10),at(.72,1.35,y0+.10),at(-.72,1.35,y0));
    if(f.bench)q.quad('yokoShelter',at(-.35,-.75,base+.48),at(.02,-.75,base+.48),at(.02,.75,base+.48),at(-.35,.75,base+.48));
    q.flush();continue;
   }
   if((isYoko||isHub)&&['parking','garage'].includes(f.kind)){
    if(f.surfaceUnverified){q.flush();continue;}
    q.quad('metal',[x-.05,y,z],[x+.05,y,z],[x+.05,y+1.62,z],[x-.05,y+1.62,z]);
    q.quad('mark',[x-.24,y+1.10,z],[x+.24,y+1.10,z],[x+.24,y+1.67,z],[x-.24,y+1.67,z]);
    for(const [u,v,b,t] of [[-.11,-.072,1.20,1.59],[-.11,.13,1.55,1.59],[.09,.13,1.38,1.57],[-.11,.13,1.37,1.41]]){
     q.quad('white',[x+u,y+b,z+.015],[x+v,y+b,z+.015],[x+v,y+t,z+.015],[x+u,y+t,z+.015]);
    }
    q.flush();continue;
   }
   if(isXinfeng&&f.kind==='light'){
    const Y=Number.isFinite(f.height)?Math.max(2.9,Math.min(8,f.height)):4.5;
    q.quad('metal',[x-.045,y,z],[x+.045,y,z],[x+.045,y+Y,z],[x-.045,y+Y,z]);
    q.quad('metal',[x,y+Y-.11,z],[x+.61,y+Y-.11,z],[x+.61,y+Y-.02,z],[x,y+Y,z]);
    q.quad('white',[x+.48,y+Y-.13,z-.10],[x+.72,y+Y-.13,z-.10],[x+.72,y+Y-.13,z+.1],[x+.48,y+Y-.13,z+.1]);q.flush();continue;
   }
   if(isIndustrial&&f.kind==='art'){
    const flat=(X,Z,r,h,key,seq=10)=>{for(let j=0;j<seq;j++){const a=j*2*Math.PI/seq,b=(j+1)*2*Math.PI/seq;q.add(key,[[X,h,Z],[X+r*Math.cos(a),h,Z+r*Math.sin(a)],[X+r*Math.cos(b),h,Z+r*Math.sin(b)]],[0,1,2]);}};
    const leaf=(key,dx,dz,r,tip)=>q.add(key,[[x+dx-r,y+.35,z+dz],[x+dx,y+.46,z+dz+r],[x+dx+r,y+.35,z+dz],[x+dx,y+tip,z+dz-r*1.36]],[0,1,2,0,2,3]);
    if(f.id==='art1'){flat(x,z,.70,y+.23,'leaves');for(let j=0;j<5;j++){const a=j*2*Math.PI/5;leaf('white',.56*Math.cos(a),.56*Math.sin(a),.49,.88)}}
    else if(f.id==='art2'){for(let j=0;j<3;j++)leaf('white',j*.80-.8,0,.41,.69)}
    else if(f.id==='art3'){flat(x,z,.72,y+.21,'dark',4);for(const a of [-1,1])q.add('band',[[x,y+.45,z],[x+a*.85,y+1.42,z-.36],[x+a*1.06,y+1.76,z+.26],[x+a*.45,y+.81,z+.38]],[0,1,2,0,2,3])}
    else if(f.id==='art4'){flat(x-.70,z,.56,y+.62,'white');flat(x+.70,z,.56,y+.62,'white');for(const a of [-.24,0,.24])q.quad('white',[x-.75,y+.62,z+a],[x+.75,y+.62,z+a],[x+.75,y+.62,z+a+.11],[x-.75,y+.62,z+a+.11])}
    else{for(let j=0;j<3;j++)leaf('leaves',j*.86-.86,0,.51,.74)}
    q.flush();continue;
   }
   if((isMoon||isSakura||isBulk)&&(f.kind==='bus'||f.id.startsWith('bus-')))q.quad('metal',[x-.047,y,z],[x+.047,y,z],[x+.047,y+1.65,z],[x-.047,y+1.65,z]);
   q.quad('mark',[x-a,y+.35,z],[x+a,y+.35,z],[x+a,y+1.4,z],[x-a,y+1.4,z]);
   q.quad('white',[x-a,y+1.37,z+.02],[x+a,y+1.37,z+.02],[x+a,y+1.45,z+.02],[x-a,y+1.45,z+.02]);q.flush()
  }
 }
 const klPilotRoot=isHub?new Group():null;
 let klPilotOn=false, klPilotData=null, klPilotPending=null, klPilotFailed=false, klPilotView=null, klPilotMsg=null, klPilotPos=[];
 const klPilotIDs=['south','north','terminal','kl-gateway-house','osm-367863185'];
 if(klPilotRoot){klPilotRoot.name='基隆車站到基隆港｜Blender 試作屋面細節';klPilotRoot.visible=false;root.add(klPilotRoot);}
 function klPilotSet(v){
  klPilotOn=!!v;
  if(klPilotView)klPilotView.checked=klPilotOn;
  if(!klPilotOn){update(true);return;}
  if(!klPilotData&&!klPilotPending){
   klPilotFailed=false;
   klPilotPending=fetch(new URL('data/keelung-port-pilot-v1.json',location.href))
    .then(r=>{if(!r.ok)throw Error('pilot data unavailable');return r.json()})
    .then(installPilotGeometry).catch(()=>{klPilotFailed=true;klPilotData=null})
    .finally(()=>{klPilotPending=null;update(true)});
  }
  update(true);
 }
 function installPilotGeometry(data){
  if(!data||data.v!==1||!klPilotIDs.every(id=>data.units?.[id])||
     !Array.isArray(data.scale)||!data.scale.every(x=>Number.isFinite(x)&&x>0))throw Error('pilot data invalid');
  const group=new Group(),placements=[],materials=new Map();
  for(const id of klPilotIDs){
   const {center:c,parts}=data.units[id],u=units.find(x=>x.id===id);
   if(!u||!Array.isArray(c)||c.length!==2||!c.every(Number.isFinite)||
      Math.hypot(project(c)[0]-u.x,project(c)[1]-u.z)>.15)throw Error('pilot anchor changed');
   const shell=new Group();shell.name='港頭試作｜'+u.label;group.add(shell);placements.push({id,shell});shell.visible=false;
   for(const [k,[coords,indices]] of Object.entries(parts)){
    if(!Object.hasOwn(data.mats,k)||coords.length%3||indices.length%3||
       !coords.every(Number.isFinite)||!indices.every(i=>Number.isInteger(i)&&i>=0&&i<coords.length/3))throw Error('pilot mesh invalid');
    const points=[];
    for(let i=0;i<coords.length;i+=3){
     const [x,z]=project([c[0]+coords[i]/data.scale[0],c[1]+coords[i+2]/data.scale[1]]);
     points.push(x-u.x,coords[i+1],z-u.z);
    }
    const g=new BufferGeometry(), idx=indices.map((n,i)=>i%3===0?n:i%3===1?indices[i+1]:indices[i-1]);
    g.setAttribute('position',new Float32BufferAttribute(points,3));
    g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
    if(!materials.has(k)){const [color,roughness,metalness]=data.mats[k];materials.set(k,new MeshStandardMaterial({color,roughness,metalness,side:2}));}
    const m=new Mesh(g,materials.get(k));m.userData.klPilot=true;shell.add(m);
   }
  }
  klPilotData=data;klPilotPos=placements;klPilotRoot.add(group);
 }
 function syncKlPilot(close){
  if(!klPilotRoot)return;
  klPilotRoot.visible=!!(klPilotOn&&klPilotData&&close&&root.visible&&onEstate);
  let count=0;
  if(klPilotRoot.visible)for(const {id,shell} of klPilotPos){
   const row=items.find(it=>it.u.id===id);
   const y=row?.mesh.position.y;
   shell.visible=!!(row&&Number.isFinite(y)&&row.u.pts.every(p=>Number.isFinite(gradeAt(...p)))&&!globalThis.a21Nation?.klLegacy?.mask(id));
   if(shell.visible){shell.position.copy(row.mesh.position);count++}
  }
  if(klPilotMsg){
   const s=!klPilotOn?'未載入試作圖層。':klPilotFailed?'試作載入失敗；可取消再勾選重試。':klPilotPending?'載入近景模型中…':count?'已顯示 '+count+'／5 組近景細節。':!close?'拉近至港頭近景顯示。':'等待可用地形或建物圖層。';
   if(klPilotMsg.textContent!==s)klPilotMsg.textContent=s;
  }
 }
 function setupKlPilot(){
  const panel=el('panel');if(!isHub||!panel)return;
  const box=document.createElement('div');box.className='nation-buttons';
  const lab=document.createElement('label');klPilotView=document.createElement('input');
  klPilotView.id='kl-port-pilot';klPilotView.type='checkbox';
  klPilotView.addEventListener('change',()=>klPilotSet(klPilotView.checked));
  lab.append(klPilotView,document.createTextNode(' 基隆車站到基隆港｜3D 試作'));box.append(lab);
  const viewpoints=[
   ['北站與轉運站',[121.73965,25.13327],222,[.47,.88]],
   ['西岸碼頭',[121.74168,25.13576],215,[.75,1.02]],
   ['海洋廣場',[121.74108258,25.13109292],180,[.91,.63]]
  ];
  for(const [name,[lon,lat],height,approach] of viewpoints){
   const b=document.createElement('button');b.type='button';b.textContent=name+'｜試作視角';
   b.addEventListener('click',()=>{focus('site',false);klPilotSet(true);go({lon,lat,height,approach})});box.append(b);
  }
  klPilotMsg=document.createElement('small');klPilotMsg.id='kl-port-pilot-status';klPilotMsg.setAttribute('role','status');
  const note=document.createElement('small');note.textContent='開放圖資／Blender 細節示意，非測量；原港岸、道路、船舶保留。© OpenStreetMap contributors';
  panel.append(box,klPilotMsg,note);
  if(new URLSearchParams(location.search).get('klpilot')==='1')queueMicrotask(()=>klPilotSet(true));
 }
 function toggled(k,v){
  const e=document.getElementById(k);
  if(e&&(e.getAttribute('aria-pressed')==='true')!==v)e.click();
 }
 function sync(){
  for(const [k,value] of [['on',enabled],['estate',onEstate],...(isZhongshan?[['estimates',onEstimate]]:[]),['buildings',onContext],['facilities',onFacilities],['roads',streets()?.stats().roadsOn]])el(k)?.setAttribute('aria-pressed',String(!!value));
  const label=el('note');if(label)label.textContent=(selected==='site'||selected==='facade')?site.note:selected===phaseID?(phaseInfo?.note||'二期相鄰基地；外框與高度為分區示意，不代表工程完工。'):(facilities.find(f=>f.id===selected)?.note||site.note);
 }
 function focus(id='site',moveCamera=true){
  globalThis.a21YangmeiSelected=kind;
  const extra=(id===phaseID||isMoon&&id==='facade2'||isSakura&&id==='fu-facade')&&phase.length?{id:phaseID,point:phaseInfo&&[phaseInfo.lon,phaseInfo.lat].every(Number.isFinite)?[phaseInfo.lon,phaseInfo.lat]:api.worldToGeo(...center(phase.map(p=>[p.x,p.z])))}:null;
  const facade=id==='facade'||isMoon&&id==='facade2'||isSakura&&id==='fu-facade';
  const dest=extra||facilities.find(f=>f.id===id);selected=dest?.id||(facade?'facade':'site');if(extra)onContext=true;enabled=true;if(!dest||dest.kind==='community'){onEstate=true;onContext=true}if(dest)onFacilities=true;
  if(nation)nation.open=true;if(el('panel'))el('panel').open=true;if(el('place'))el('place').value=selected;
  toggled('detail3d-roads',true);
  const [lon,lat]=dest?.point||(facade?(site.facadePoint||site.facade||(isIndustrial?facilities.find(f=>f.kind==='service')?.point:null)):null)||[site.lon,site.lat];
  if(moveCamera)go({lon,lat,height:facade?(isIndustrial?125:isZhong?78:54):dest?(isIndustrial&&dest.kind==='art'?72:dest.kind==='plant'?178:dest.cameraHeight||115):isLongtan?1140:isChpt?340:isZhong?620:isNewRui?(isJiu?420:520):isShenao?Math.min(2600,Math.max(800,R*.59)):isXinfeng?520:isZhongshan?670:isYoko?510:isHub?890:248,approach:dest?.approach||(facade?(isChpt?[-1.14,.20]:isBarcelona?[.22,.98]:isSakura?[-1.66,1.28]:[-2.05,.95]):isAlila?[-.78,.59]:isHub?[-.06,-.78]:[-.60,-.72])});sync();
 }
 function update(force=false){
  const t=performance.now();if(!force&&t<last)return;last=t+480;
  const p=m.controls.target,d=m.camera.position.distanceTo(p);near=Math.hypot(p.x-O[0],p.z-O[1])<(isIndustrial||isShenao||isXinfeng||isZhongshan||isYoko||isHub?Math.max(1250,R):isZhong?Math.max(820,R):820)&&d<(isOxford?1250:isShenao?4600:isHub?3250:isIndustrial?2800:2050)&&!m.studio?.rail?.isolated;
  scoped=isOxford||scope()===kind;
  root.visible=near&&enabled&&(!(isIndustrial||isKeelung)||scoped);const g=gradeAt(...O);let shown=0;
  if(root.visible&&Number.isFinite(g)){
   if(!estate)createEstate();
   estate.visible=onEstate;if(garden)garden.position.set(O[0],g,O[1]);
   for(const {u,mesh} of items){
    const yy=u.pts.map(v=>gradeAt(...v));mesh.visible=(!isHub||!globalThis.a21Nation?.klLegacy?.mask(u.id))&&(!isZhongshan||onEstimate||!u.estimated)&&yy.every(Number.isFinite);
    if(mesh.visible){mesh.position.y=yy.reduce((a,b)=>a+b,0)/yy.length;shown++}
   }
   surroundings.visible=scoped&&onContext;facilityRoot.visible=scoped&&onFacilities;slopeWalk.visible=scoped&&onFacilities;
    applyLegacyMask(scoped&&onEstate&&shown>0);
   refreshApple();
   phaseRoot.visible=onContext&&phase.length>0;
   if(phaseRoot.visible&&!second&&phase.every(v=>v.pts.every(p=>Number.isFinite(gradeAt(...p))))){
     if(isSakura||isMoon||isOxford){
      second=new Group();second.name=phaseName+'｜示意外牆及量體';phaseRoot.add(second);
      for(const u of phase){const mesh=buildUnit(u,true);secondItems.push({u,mesh});second.add(mesh)}
      if(isSakura){fuGarden=buildFuGarden();if(fuGarden)second.add(fuGarden)}
     }else{
      second=new Mesh(api.buildGeometry(phase,(x,z)=>gradeAt(x,z)??0),mat.stone);
      second.name='月沐青二期｜鄰近量體推估、非竣工';second.receiveShadow=true;phaseRoot.add(second);
     }
   }
   if(fuGarden&&phaseInfo){const c=project([phaseInfo.lon,phaseInfo.lat]);const h=gradeAt(...c);fuGarden.visible=Number.isFinite(h);if(fuGarden.visible)fuGarden.position.set(c[0],h,c[1])}
   for(const {u,mesh} of secondItems){
    const yy=u.pts.map(v=>gradeAt(...v));mesh.visible=yy.every(Number.isFinite);
    if(mesh.visible)mesh.position.y=yy.reduce((a,b)=>a+b,0)/yy.length;
   }
   const old=originalRows();
   const next=[old.length,legacyMasks.size,gradeKey(...O),...facilities.map(v=>gradeKey(...v.xy)),m.nationalTerrain?.stats?.().active,isHub?(globalThis.a21Nation?.klLegacy?.revision()||0):0].join('|');
   if(boundaryRoot)boundaryRoot.visible=onFacilities;
   if(scoped&&sig!==next){sig=next;rebuildContext(old);rebuildFacilities();refreshBoundary();renderJiuWalk()}
  }else{if(estate)estate.visible=false;appleBatch.visible=false;applyLegacyMask(false);}
  if(isHub)syncKlPilot(d<1100);
  extraRoof?.update(m.camera,m.controls.target,m.quality,!!(root.visible&&scoped&&onContext),m.theme==='digital-twin');
  const label=el('status');if(label){
   let s=!root.visible?'選擇近景以查看'+site.name+'。':!Number.isFinite(g)?'等待原地圖地形，暫不放置模型。':shown+(isYoko?' 組補強建物；原有星野／夢悅城另保留 15 組':isZhongshan?' 組細部量體（門牌／街廓推估 '+items.filter(v=>v.mesh.visible&&v.u.estimated).length+' 組）':(isIndustrial||isKeelung)?' 組公開建物外框':' 個社區量體')+(phase.length?'｜'+phaseName+' '+phase.length+' 個示意':'')+'｜公開周邊外框 '+expected+' 筆（補入 '+ready+' 筆'+(isHub&&pending?'、等待地形 '+pending+' 筆':'')+'）｜'+facilities.length+' 筆設施'+(!scoped?'｜周邊圖層由另一處近景顯示':'');
   if(label.textContent!==s)label.textContent=s;
  }
  sync();
 }
 const sourcesEl=(isKeelung||isIndustrial)?el('sources'):null;
 if(sourcesEl){
  const raw=Array.isArray(site.sources)?site.sources:Array.isArray(data.sources)?data.sources:[];
  const refs=raw.map(x=>typeof x==='string'?{url:x,name:'圖資來源'}:x).filter(x=>typeof x?.url==='string'&&x.url.startsWith('https://'));
  for(const r of refs.slice(0,isHub?refs.length:14)){
   const anchor=document.createElement('a');anchor.href=r.url;anchor.target='_blank';anchor.rel='noopener noreferrer';anchor.textContent=r.name||r.label||'資料來源';
   if(sourcesEl.childElementCount)sourcesEl.append(document.createTextNode(' · '));sourcesEl.append(anchor);
  }
 }
 if(el('place')){
  el('place').append(new Option(site.name,'site'));el('place').append(new Option(isLongtan?'服務處外牆｜低角度':isChpt?'中華精測外牆｜低角度':isZhong?'中船路沿街外牆｜低角度':'主社區外牆近看｜低角度','facade'));if(isMoon&&phase.length)el('place').append(new Option('二期外牆近看｜低角度','facade2'));if(isSakura&&phase.length)el('place').append(new Option('櫻花馥外牆近看｜低角度','fu-facade'));if(phase.length)el('place').append(new Option(phaseName+'｜相鄰量體示意',phaseID));for(const f of facilities)el('place').append(new Option(f.name,f.id));
  el('place').onchange=()=>focus(el('place').value)
 }
 const action={quick:()=>focus(),south:()=>focus('south'),north:()=>focus('north'),terminal:()=>focus('terminal'),cruise:()=>globalThis.a21Nation?.openExistingCruise?.(),ueno:()=>focus('ueno'),star:()=>focus('star'),dream:()=>focus('dream'),parking:()=>focus(facilities.find(f=>f.kind==='parking'||f.kind==='garage')?.id||'site'),allhome:()=>focus('allhome'),triumph:()=>focus('triumph'),noble:()=>focus('noble'),meizhiguo:()=>focus('meizhiguo'),ocean:()=>focus('ocean'),denghui:()=>focus('denghui'),barcelona:()=>focus('barcelona'),grape:()=>focus("grape"),facade:()=>focus('facade'),fufacade:()=>focus('fu-facade'),on:()=>{enabled=!enabled;if(enabled)globalThis.a21YangmeiSelected=kind;update(true)},estate:()=>{onEstate=!onEstate;update(true)},estimates:()=>{onEstimate=!onEstimate;applyLegacyMask(false);update(true)},buildings:()=>{onContext=!onContext;if(onContext)globalThis.a21YangmeiSelected=kind;update(true)},facilities:()=>{onFacilities=!onFacilities;if(onFacilities)globalThis.a21YangmeiSelected=kind;update(true)},roads:()=>{toggled('detail3d-roads',!streets()?.stats().roadsOn);sync()},earth:()=>{
  const p=globalThis.a21Nation?.comparisonCamera?.(),lon=p?.lng??site.lon,lat=p?.lat??site.lat;
  const range=Math.round(p?.range??800),heading=Math.round(p?.heading??0),tilt=Math.round(p?.tilt??45);
  window.open('https://earth.google.com/web/@'+lat.toFixed(6)+','+lon.toFixed(6)+',0a,'+range+'d,35y,'+heading+'h,'+tilt+'t,0r','_blank','noopener,noreferrer');
 },google:()=>{
  const f=facilities.find(f=>f.id===selected),[x,y]=selected===phaseID&&phase.length?(phaseInfo&&[phaseInfo.lon,phaseInfo.lat].every(Number.isFinite)?[phaseInfo.lon,phaseInfo.lat]:api.worldToGeo(...center(phase.map(p=>[p.x,p.z])))):(f?.point||(selected==='facade'?(site.facadePoint||site.facade||(isIndustrial?facilities.find(f=>f.kind==='service')?.point:null)):null)||[site.lon,site.lat]);
  const q=new URLSearchParams({detail3d:'1',[kind]:selected,x:String(x),y:String(y),google3d:'1',v:isAlila?'alila1':isSakura?'fu2':isApple?'apple1':isLongtan?'longtan2':isChpt?'chpt1':isZhong?'zhongchuan1':isBarcelona?'barcelona1':isShenao?'ruifang2':isXinfeng?'xinfeng1':isZhongshan?'zhongshan1':isYoko?'yokohama1':isHub?'klhub1':'yuemu2'});window.open(location.pathname+'?'+q,'_blank','noopener,noreferrer')
 }};
 if(isHub)setupKlPilot();
 function districtPicker(panel,others){
  if(!panel)return;const d=document.createElement('div');d.className='nation-buttons';
  for(const [title,key,id] of others){
   const b=document.createElement('button');b.type='button';b.textContent=title;
   b.onclick=()=>globalThis.a21Nation?.[key]?.focus(id);d.append(b);
  }
  panel.insertBefore(d,panel.querySelector('[role=status]'));
 }
 if(isShenao&&!isNewRui)districtPicker(el('panel'),[['瑞芳車站｜市區','ruifang','front'],['建基路一段｜弘祥新村','shenao','hongxiang'],['建基路二段｜八斗子','shenao','jianji2'],['深澳｜漁港','shenao','harbor'],['九份｜老街山城','jiufen','site']]);
 if(isRui)districtPicker(el('panel'),[['車站前站','ruifang','front'],['車站後站','ruifang','rear'],['瑞芳美食廣場','ruifang','food'],['建基路','shenao','jianji1'],['九份山城','jiufen','site']]);
 if(isJiu)districtPicker(el('panel'),[['瑞芳車站','ruifang','front'],['深澳漁港','shenao','harbor']]);
 
 if(isZhong&&el('panel')){
  const panel=el('panel'), section=document.createElement('div');section.className='nation-buttons';
  for(const [title,id] of [['112 巷口｜中船市場','market'],['36 巷｜中正國小','elementary'],['中正國中｜山坡校舍','middle'],['中正路側｜港都明珠','tower']]){
   const button=document.createElement('button');button.type='button';button.textContent=title;
   button.addEventListener('click',()=>focus(id));section.append(button);
  }
  panel.insertBefore(section,el('status'));
  const hint=document.createElement('small');hint.textContent='近景補強：校舍、住宅屋頂與市場外牆。高度、色澤與細部分格為圖資推估。';
  panel.append(hint);
 }
 for(const [k,fn] of Object.entries(action))if(el(k))el(k).onclick=fn;
 sync();
 const maskActive=()=>!!((isIndustrial||isKeelung)&&root.visible&&onEstate&&appleBatch.visible&&appleBatch.children.length);
 return {root,focus,update,maskActive,maskVersion:()=>Number(maskActive())*2+Number(onEstimate),coverage:()=>Object.fromEntries((isZhongshan?['allhome','triumph','noble','meizhiguo']:['barcelona','ocean','denghui']).map(id=>[id,items.filter(v=>v.mesh.visible&&v.u.community===id).length])),maskRow:r=>maskActive()&&Array.isArray(r.pts)&&r.pts.length>2&&replaced.some(v=>(onEstimate||!v.estimated)&&Math.abs(signedArea(r.pts))<Math.max(500,v.area*2.2)&&replaces(v,r)),inspect:()=>({near,enabled,stairSegments:isJiu&&root.visible&&slopeWalk.visible?stairSegments:0,zhongchuanRoofs:isZhong&&root.visible&&onEstate?items.filter(v=>v.mesh.visible&&v.mesh.userData.zhongchuanRoof).length:0,siteVisible:isBulk?appleBatch.visible&&appleBatch.children.length>0:!!estate?.visible,batches:appleBatch.children.length,models:items.filter(v=>v.mesh.visible).length,footprints:expected,added:ready,existing:merged,pendingGrade:pending,maskedLegacy:legacyMasks.size,phase2:phaseRoot.visible&&second?phase.length:0,facilities:facilities.length,facilityOn:facilityRoot.visible,contextOn:surroundings.visible,estimatedOn:onEstimate,estimates:items.filter(v=>v.mesh.visible&&v.u.estimated).length,roads:streets()?.stats().roadsOn,selected})}
}
globalThis.A21Yuemu={install:(api,opts)=>install(api,opts,'yuemu')};
globalThis.A21Alila={install:(api,opts)=>install(api,opts,'alila')};
globalThis.A21Sakura={install:(api,opts)=>install(api,opts,'sakura')};
globalThis.A21Oxford3D={install:(api,opts)=>install(api,opts,'oxford')};
globalThis.A21Apple3D={install:(api,opts)=>install(api,opts,'apple')};
globalThis.A21Longtan3D={install:(api,opts)=>install(api,opts,'longtan')};
globalThis.A21Zhongchuan3D={install:(api,opts)=>install(api,opts,'zhongchuan')};
globalThis.A21Barcelona3D={install:(api,opts)=>install(api,opts,'barcelona')};
globalThis.A21Chpt3D={install:(api,opts)=>install(api,opts,'chpt')};
globalThis.A21KlHub3D={install:(api,opts)=>install(api,opts,'klhub')};
globalThis.A21Yokohama3D={install:(api,opts)=>install(api,opts,'yokohama')};
globalThis.A21ZhongshanCommunities3D={install:(api,opts)=>install(api,opts,'zhongshan')};
globalThis.A21Xinfeng3D={install:(api,opts)=>install(api,opts,'xinfeng')};
globalThis.A21Shenao3D={install:(api,opts)=>install(api,opts,'shenao')};
for(const [key,prefix,title] of [['ruifang','rui','瑞芳市區｜車站與明燈路 3D'],['jiufen','jiu','九份山區｜山城與老街 3D']]){
 const cap=key==='ruifang'?'A21Ruifang3D':'A21Jiufen3D';
 globalThis[cap]={install:(api,opts)=>{
  if(!window.A21RuifangAudits?.[key])return null;
  const other=document.getElementById('sha-panel');if(!other)return null;
  if(!document.getElementById(prefix+'-panel')){
   const clone=other.cloneNode(true);clone.id=prefix+'-panel';clone.open=false;
   clone.querySelectorAll('[id]').forEach(x=>{x.id=x.id.replace(/^sha-/,prefix+'-')});
   clone.querySelector('summary').textContent=title;
   clone.querySelector('select').setAttribute('aria-label',title+' 快速定位');
   clone.querySelector('select').replaceChildren();
   clone.querySelector('#'+prefix+'-quick').textContent=key==='ruifang'?'瑞芳市區全景':'九份山城全景';
   clone.querySelector('#'+prefix+'-on').textContent=key==='ruifang'?'瑞芳市區圖層':'九份山城圖層';
   clone.querySelector('#'+prefix+'-status').textContent='選擇地點或沿街設施。';
   clone.querySelector('#'+prefix+'-note').textContent='';clone.querySelector('#'+prefix+'-sources').textContent='';
   // The existing Shenao panel may already have its shortcuts inserted.
   [...clone.querySelectorAll(':scope > .nation-buttons')].slice(1).forEach(x=>x.remove());
   [...clone.querySelectorAll(':scope > small:not([id])')].forEach(x=>x.remove());
   other.after(clone);
  }
  return install(api,opts,key);
 }};
}
})();
