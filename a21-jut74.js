/* A21 civic junction, 74–76. OSM footprint and paths (ODbL), public exterior
   references in data.sources. Scaled façade studies, not construction geometry.
   Retain both native elevated roads, university, track and former air HQ. */
(()=>{
'use strict';
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],
      dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),
      pos=(p,y)=>[p[0],y,p[1]],fixed=h=>()=>h,
      cross=r=>Math.sign(r.reduce((v,a,i)=>{const b=r[(i+1)%r.length];return v+a[0]*b[1]-b[0]*a[1]},0)),
      centre=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0]),
      shrink=(r,p)=>{const c=centre(r);return r.map(a=>lerp(a,c,p))};
function draw(api,{b,q,height,top,project,ground}){
 if(!b.variant?.startsWith('jut74-'))return false;
 const type=b.variant.slice(6),P=b.p,[wall,roof,glass,base,trim]=b.colors,
      H=b.height,G=top-H,levels=b.levels,steel=0x525965,bright=0xf2f0e9;
 const solid=(c,r,y0,y1)=>q.solid(c,r,fixed(G+y1),fixed(G+y0)),
       cap=(c,r,y)=>q.polygon(c,r,[],fixed(G+y)),
       pad=(c,r,y)=>q.solid(c,r,fixed(G+y),p=>(height(...p)??ground)-.24);
 // Right-handed edges: positive depth projects outward. When a balcony projects,
 // close its top, bottom and both returns so a street-level camera can see it.
 function around(r,fn){
  const s=cross(r);
  r.forEach((a,i)=>{
   const e=r[(i+1)%r.length],l=dist(a,e);if(l<.09)return;
   const dx=(e[1]-a[1])*s/l,dz=(a[0]-e[0])*s/l;
   const vertex=(t,y,d)=>[a[0]+(e[0]-a[0])*t+dx*d,G+y,a[1]+(e[1]-a[1])*t+dz*d];
   const panel=(c,u,v,y0,y1,d=.035,m=0)=>{
    if(y1-y0<.001||v-u<.00001)return;
    q.quad(c,vertex(u,y0,d),vertex(v,y0,d),vertex(v,y1,d),vertex(u,y1,d),m);
   };
   const rail=(c,u,v,y0,y1,d=.19,r0=0)=>{
    const f=(t,y)=>vertex(t,y,d),h=(t,y)=>vertex(t,y,r0);
    panel(c,u,v,y0,y1,d);
    q.quad(c,h(u,y1),h(v,y1),f(v,y1),f(u,y1));
    q.quad(c,f(u,y0),f(v,y0),h(v,y0),h(u,y0));
    for(const t of [u,v])q.quad(c,h(t,y0),h(t,y1),f(t,y1),f(t,y0));
   };
   fn({i,l,panel,rail,dx,dz});
  });
 }
 function roofKit(r,roofY,level=1.6){
  const R=shrink(r,.10);
  cap(roof,r,roofY);
  around(R,({rail})=>rail(steel,0,1,roofY,roofY+.53,.15));
  solid(steel,shrink(R,.59),roofY,roofY+level);
  solid(0xa8aaab,shrink(R,.56),roofY+level,roofY+level+.18);
 }
 if(type==='tomorrow'||type==='museum'){
  const twin=type==='tomorrow',pod=twin?5.85:5.2;
  pad(base,P,.22);solid(twin?0x426765:0x607875,P,.22,pod);
  around(P,({l,rail,panel,dx,dz})=>{
   const doors=Math.ceil(l/3.4);
   for(let j=0;j<doors;j++)panel(0x37484c,(j+.035)/doors,(j+.97)/doors,.32,pod-.61,.04,2);
   rail(0xbab6ad,0,1,pod-.45,pod,.27);
   if(!twin&&(dx<-.5||dz<-.5)){
    rail(0x32383d,.12,.82,3.4,3.8,1.65);
    for(const t of [.13,.805])rail(0xb5b3aa,t,t+.011,.21,3.42,1.49);
   }
  });
  const towers=twin?b.towerRings.map(r=>r.map(project)):[P];
  for(const r of towers){
   const L=(H-pod)/(levels-1),inset=shrink(r,.036);
   solid(0x303d46,inset,pod,H);
   around(inset,({i,l,rail,panel,dx,dz})=>{
    const along=Math.abs(dz)>.6,parts=Math.max(3,Math.round(l/3.35));
    const core=along&&twin?.15:!twin?.104:.064;
    const edge=.5-core,end=.5+core;
    for(let k=0;k<levels-1;k++){
     const y=pod+k*L;
     panel(glass,0,1,y+.20,y+L-.2,.04,2);
     for(let j=0;j<parts;j++)panel(j%5===2?0x4b616e:0x394b56,(j+.036)/parts,(j+.96)/parts,y+.8,y+L-.2,.064,2);
     for(const [a,z] of [[0,edge],[end,1]]){
      const shift=!twin&&((k+i)%3===0);
      rail(trim,a,z,y,y+(twin?.60:.77),.58);
      if(shift)panel(bright,a+(z-a)*.25,z,y+.77,y+1.11,.59);
      panel(0x789092,a,z,y+(twin?.60:.77),y+1.12,.41,2);
     }
     panel(0x344350,edge,end,y+.09,y+L-.24,.25,2);
     panel(0x657077,edge,end,y,y+.18,.27);
    }
    for(const t of [edge,end])rail(steel,t-.22/l,t+.22/l,pod,H+1.19,.79);
    if(twin&&along){
     for(const t of [.43,.57])rail(0x616b72,t-.17/l,t+.17/l,pod,H+1.6,.8);
    }
    rail(0xd6d6d1,0,1,H-.27,H+.18,.68);
   });
   roofKit(inset,H,twin?2.6:1.57);
  }
  return true;
 }
 if(type==='fold'){
  // Longteng. The actual ground floor is recessed. The four east columns and
  // central core are integral to this one model; the lower slab is not floating.
  const [a,,,d,e,,,h]=P;
  const at=(s,t)=>lerp(lerp(e,h,s),lerp(d,a,s),t);
  const box=(x,z,u,v)=>[at(x,z),at(u,z),at(u,v),at(x,v)];
  const block=(c,x,z,u,v,lo,hi)=>solid(c,box(x,z,u,v),lo,hi);
  const ties=box(.02,.045,.98,.955),floor=H*.17,split=H*.443,upper=H*.755;
  pad(0x565756,box(.067,.56,.96,.944),floor);
  pad(0x4d5b62,box(.065,.37,.60,.58),floor);
  for(let k=0;k<4;k++){
   const x=.055+k*.289;
   pad(k===0?0xb5b4ae:0x495157,box(x,.086,x+.032,.155),floor+.03);
  }
  // Visible soffits, expressed edge frame and horizontal planting ledges.
  for(const y of [floor,split,upper,H-.55]){
   block(trim,.008,.011,.992,.994,y,y+(y===floor?1.65:.72));
   cap(0x797d7c,box(.008,.011,.992,.994),y-.015);
  }
  solid(0x48545a,ties,floor+1.62,upper);
  for(const [bottom,end,color,n] of [[floor+1.65,split,0xa6634b,17],[split+.72,upper,0x9b9e9d,29]]){
   const height=end-bottom;
   block(0x303841,.065,.045,.955,.075,bottom,end);
   for(let i=1;i<5;i++)block(0x606972,.066,.014,.955,.048,bottom+height*i/5-.15,bottom+height*i/5+.07);
   for(let j=0;j<n;j++){
    const x=.073+.85*j/(n-1);
    const co=j%4===2?(n===17?0xbc795b:0xc3c4c0):color;
    block(co,x,.003,x+(n===17?.025:.012),.043,bottom+.21,end-.08);
   }
   for(const [x,u]of [[.008,.067],[.953,.992]])block(trim,x,.012,u,.94,bottom,end);
   block(0xc7c6c0,.036,.905,.96,.99,bottom,end);
  }
  for(let j=0;j<15;j++){
   const x=.074+j*.057;
   block(0x889298,x,.961,x+.015,.999,split+.78,upper-.04);
  }
  // Open upper terrace and cantilevered crown.
  block(0x495860,.066,.26,.948,.933,upper+.68,H-.54);
  block(trim,.008,.008,.067,.99,upper+.65,H-.4);
  block(trim,.927,.008,.992,.98,upper+.65,H-.4);
  block(trim,.027,.08,.792,.85,upper+6,upper+6.87);
  block(0x94a2a8,.038,.089,.777,.114,upper+6.86,upper+7.82);
  for(let j=0;j<12;j++){
   const x=.05+j*.079;
   block(steel,x,.47,x+.019,.897,H+.17,H+.34);
  }
  return true;
 }
 if(type==='pixel'){
  pad(base,P,.25);
  solid(0x46515c,P,.25,H);
  around(P,({dx,l,panel,rail})=>{
   const f=H/levels;
   if(Math.abs(dx)>.5){
    const colors=[0x333e49,0x616c75,0xadb1b4,0xf0efe5,0xe7e6df];
    for(let j=0;j<11;j++)for(let k=0;k<levels*2;k++){
     const id=((j*43+k*67+30*j*k+Math.floor(k/3)*217+13*j*j+311*k*k)%97)%5;
     const a=j/11,z=(j+1)/11;
     panel(colors[id],a,z,k*f*.5+.015,(k+1)*f*.5,.064+id*.04,id===0?2:0);
    }
    rail(0xb4b7ba,.001,.012,.23,H+.23,.24);
   }else{
    for(let k=0;k<levels;k++){
     const y=k*f;
     for(const [a,z]of [[0,.35],[.65,1]]){
      rail(trim,a,z,y+.13,y+1.14,.38);
      panel(0x52656a,a,z,y+1.14,y+f,.046,2);
     }
    }
    for(let j=0;j<6;j++)rail(0xcecfc9,.35+j*.051,.35+j*.051+.024,.15,H+.78,.29);
   }
  });
  roofKit(P,H);
  return true;
 }
 const frame=type==='frame',hotel=type==='hotel',home=type==='home',bureau=type==='bureau';
 const sky=H/levels;
 pad(wall,P,H);
 around(P,({l,i,panel,rail,dx,dz})=>{
  if(l<1.3)return;
  const n=Math.max(1,Math.round(l/(home?3.4:2.6)));
  if(frame){
   panel(glass,0,1,.32,H,.035,2);
   for(let k=0;k<levels;k++){
    panel(0x797c82,.04,.96,k*sky+.17,k*sky+.59,.08);
    if(k%3===1)panel(0x35414c,.036,.964,k*sky+.6,(k+1)*sky,.091,2);
   }
   for(const [u,v]of [[0,.06],[.93,1],[.265,.308]])rail(trim,u,v,.3,H+.63,.35);
   for(const y of [H*.33,H*.48,H*.85,H])rail(trim,.0,1,y-.74,y+.55,.41);
   if(l>11)rail(trim,.73,.774,H*.48,H*.85,.43);
  }else{
   const floorCol=home?0xb19488:hotel?0xb8a68e:0xaeada9;
   panel(base,0,1,.14,sky*.93,.02);
   for(let k=0;k<levels;k++){
    const y=sky*k;
    if(bureau)panel(glass,.02,.98,y+.94,y+sky-.15,.031,2);
    else for(let j=0;j<n;j++){
     const a=(j+.135)/n,z=(j+.858)/n;
     panel(j%3===1?0x556676:glass,a,z,y+.91,y+sky-.41,.05,2);
     if(hotel)panel(0x938878,a,z,y+.57,y+.87,.086);
     if(home&&(k+1)%4===1&&j%3===2)panel(0x896155,a,z,y+sky-.51,y+sky-.27,.115);
    }
    panel(floorCol,0,1,y+.04,y+.31,.074);
    if(home&&l>7)panel(trim,.08,.92,y+.64,y+.85,.117);
   }
   if(hotel||bureau){
    for(let j=0;j<=n;j++){
     const w=(hotel?.26:.09)/l,t=j/n;
     rail(trim,Math.max(0,t-w),Math.min(1,t+w),sky,H+.43,.22);
    }
   }
   if(hotel){
    rail(trim,0,1,H-.4,H+.52,.47);
    if(dx>.7){
     rail(0x926f55,.3,.7,sky,H,.28);
     for(let k=1;k<levels;k++)panel(glass,.36,.64,k*sky+.97,(k+1)*sky-.38,.31,2);
    }
   }
  }
 });
 if(P.length===4||frame||b.id==='osm-1177794586')roofKit(P,H,frame?1.95:1.35);
 return true;
}
function landscape(api,{q,height,project,D}){
 for(const r of D.jut74Ground||[]){
  const loop=r.ring.map(project),holes=(r.holes||[]).map(h=>h.map(project)),pts=[loop,...holes].flat();
  const color=({changlong:0x8b9f74,greenway:0x82986c,jut:0x91a47f,jinan:0x899a70})[r.kind];
  function mesh(a,b,c,d){
   const p=[a,b,c],lens=[dist(a,b),dist(b,c),dist(c,a)],i=lens.indexOf(Math.max(...lens));
   if(lens[i]>8.5&&d<11){
    const x=p[i],z=p[(i+1)%3],o=p[(i+2)%3],m=lerp(x,z,.5);
    mesh(x,m,o,d+1);mesh(m,z,o,d+1);return;
   }
   const h=p.map(t=>height(...t));if(!h.every(Number.isFinite))return;
   q.tri(color,...p.map((v,i)=>pos(v,h[i]+.097)));
  }
  for(const [a,b,c] of api.triangulate(loop,holes))mesh(pts[a],pts[b],pts[c],0);
 }
}
// Surface markings use A21's collision-tested native lane builder (D.roads).
// No duplicate viaducts or ramps. Native civic deck lies above Jianguo.
globalThis.A21Jut74={draw,landscape,roads:()=>0};
})();
