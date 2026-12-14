/* A21 | Fubon A25 & Tao Zhu Yin Yuan. Original, batched Three.js exteriors.
 * OSM contributors / ODbL: building projections and gallery wing footprints.
 * RPBW, Fubon Art Museum, Tao Zhu and Vincent Callebaut: architectural cues.
 * The tower uses RPBW's 54 floors, 265m, not the old map's 52 levels.
 * Profiles, finishes, pavilion footprint and secondary heights are estimates. */
globalThis.A21XY25Heroes=function(api,{b,q,ground,groundAt,project,rect}){
 const k=b.variant;
 if(!['xy-fubon','xy-museum','xy-pavilion','xy-taozhu'].includes(k))return false;
 const P=b.p||b.ring.map(project),C=project(b.point),Y=ground,H=b.height,Q=q.quad,
  {sin,cos,PI}=Math, V=([x,z],y)=>[x,Y+y,z],mix=(p,a,t)=>p.map((v,j)=>v+t*(a[j]-v)),
  cap=(r,h,c,m=0)=>q.polygon(c,r,[],()=>Y+h,m),slab=(r,h,t,c)=>q.solid(c,r,()=>Y+t,()=>Y+h),
  foot=(r,t,c)=>q.solid(c,r,()=>Y+t,([x,z])=>{const g=groundAt(x,z);return Math.min(Y,Number.isFinite(g)?g:Y)-.4}),
  scale=(r,s,o=C)=>r.map(p=>mix(o,p,s)),center=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]),
  basis=(p,a=.015)=>(x,z)=>[p[0]+x*cos(a)-z*sin(a),p[1]+x*sin(a)+z*cos(a)],
  at=basis(C),box=(x,z,w,d,a=.015)=>rect(at(x,z),w,d,a),
  ellipse=(p,x,z,n=18)=>Array.from({length:n},(_,i)=>[p[0]+x*cos(i*2*PI/n),p[1]+z*sin(i*2*PI/n)]),
  white=0xe4e7e5,alum=0xb8c5ce,grey=0x8d9ca5,stone=0xb9b4a9,dark=0x384950,glass=0x7392a6,smoke=0x496478,ice=0xa2bdcb,
  tree=0x4d734b,light=0x77925e,red=0xd63826;
 function faces(r,fn){
  let ar=0;
  for(let i=0;i<r.length;i++){const a=r[i],d=r[(i+1)%r.length];ar+=(a[0]-C[0])*(d[1]-C[1])-(d[0]-C[0])*(a[1]-C[1])}
  for(let i=0;i<r.length;i++){
   const a=r[i],d=r[(i+1)%r.length],x=d[0]-a[0],z=d[1]-a[1],L=Math.hypot(x,z);
   if(L<.05)continue;
   const n=Math.sign(ar)/L,v=(u,y,s=0)=>[a[0]+x*u+z*n*s,Y+y,a[1]+z*u-x*n*s],
    panel=(c,y,t,s=0,l=0,h=1,m=0)=>Q(c,v(l,y,s),v(h,y,s),v(h,t,s),v(l,t,s),m),
    brace=(c,l,y,u,t,w,s)=>Q(c,v(l,y-w,s),v(u,t-w,s),v(u,t+w,s),v(l,y+w,s));
   fn(panel,v,L,i,brace)
  }
 }
 function base(r,h,door=0){
  foot(r,.28,stone);
  faces(r,(f,v,L,i,br)=>{
   f(smoke,.28,h,0,0,1,2);
   const steps=Math.max(1,Math.round(L/2.05));
   for(let j=0;j<steps;j++)f(j%3?grey:alum,.28,h,.07,j/steps,j/steps+(j%3?.09:.28)/L);
   f(alum,h-.32,h,.12);
   if(L>8&&i===door){f(dark,.28,3.36,.15,.27,.73);f(white,3.36,3.59,.22,.25,.75);
    for(let j=0;j<7;j++)f(alum,.28,3.36,.2,.27+.075*j,.27+.075*j+.11/L);
    Q(ice,v(.24,3.55,.15),v(.76,3.55,.15),v(.76,3.48,1.6),v(.24,3.48,1.6),2)}
  })
 }
 if(k==='xy-fubon'){
  const rim=H-17.4, pl=12.8;
  base(P,pl,2);
  faces(P,(f,v,L,i,br)=>{
   if(L<12){
    f(smoke,pl,rim,0,0,1,2);
    for(let j=0;j<6;j++)f(grey,pl,rim,.07,j/6,j/6+.12/L);
    for(let j=0;j<27;j++){
     const y=pl+j*(rim-pl)/27,t=pl+(j+1)*(rim-pl)/27;
     f(alum,y,y+.36,.21);br(white,0,(i%3===0)===(j%2===0)?y+.26:t-.26,1,(i%3===0)===(j%2===0)?t-.26:y+.26,.35,.24)
    }
    f(alum,pl,rim,.28,0,.39/L);f(alum,pl,rim,.28,1-.39/L,1);return
   }
   const n=Math.round(L/1.44),bay=(rim-pl)/53;
   f(glass,pl,rim,0,0,1,2);
   for(let j=0;j<53;j++){
    const y=pl+j*bay;
    f([11,12,33,34,50].includes(j)?smoke:ice,y,y+.8,.048,0,1,2);
    f(alum,y+.81,y+.98,.14);
    for(let m=(j*7+i)%6;m<n;m+=6)f((j+i+m)%4?ice:grey,y+1.01,y+1.75+((j+i+m)%5)*.46,.066,m/n,(m+1)/n,2);
   }
   // Open mullion screen above the garden, not an opaque crown.
   for(let j=0;j<=n;j++){
    const a=Math.min(1-.14/L,j/n);f(alum,.28,H,.16,a,a+.14/L);
    if(j%4===0||j===n)Q(white,v(a,.28,.02),v(a,H,.02),v(a,H,.36),v(a,.28,.36))
   }
   for(let j=0;j<=5;j++){
    const y=rim+j*(H-rim)/5;f(white,y-.32,y,.2);
    if(j<5)f(ice,y,y+.71,.1,0,1,2)
   }
   for(const a of [0,1-.34/L])f(white,pl,H,.26,a,a+.34/L);
   f(alum,pl-.48,pl,.37);
  });
  cap(P,rim,grey);cap(scale(P,.93),rim+.05,light);
  slab(box(0,0,18,16),rim,rim+5.65,alum);cap(box(0,0,17.4,15.4),rim+5.68,grey);
  for(const z of [-4.7,0,4.7])slab(box(0,z,13,3),rim+5.66,rim+5.99,dark);
  for(const s of [-1,1])slab(box(s*12,0,3.5,23),rim,rim+1.05,tree);
  return true
 }
 if(k==='xy-museum'||k==='xy-pavilion'){
  // Gallery volumes flank a recessed glass atrium; roof monitors step up
  // to the north. The independent commercial pavilion is north of the tower.
  function wing(r,h,link=false,pav=false){
   const a=center(r),p=basis(a),low=link?h:pav?4.86:6.4;
   const R=scale(r,link?1:.928,a);
   base(R,low,0);
   faces(r,(f,v,L,i,br)=>{
    if(link){
     for(const y of [6.12,12.54,h-.32])f(alum,y,y+.27,.16);
     return
    }
    if(L>5)for(let j=0,n=Math.max(1,Math.round(L/7.7));j<n;j++){
     const u=(j+.46)/n;
     f(white,.21,low,.018,u-.19/L,u+.19/L);
     if(j%2===0&&!pav)br(alum,u,.41,u+.45/n,low,.23,.022)
    }
    f(pav?glass:white,low,h,0,0,1,pav?2:0);
    const n=Math.max(1,Math.round(L/(pav?1.45:1.79)));
    for(let j=0;j<n;j++)f(pav?alum:grey,low,h,.044,j/n,j/n+(pav?.14:.043)/L);
    const steps=pav?2:Math.max(1,Math.round((h-low)/4.9));
    for(let j=0;j<steps;j++){
     const y=low+(h-low)*j/steps;f(pav?white:grey,y,y+(pav?.46:.08),.086);
    }
    f(white,h-.18,h,.15)
   });
   cap(r,h,alum);
   if(!link){
    const n=pav?7:12;
    for(let j=0;j<n;j++){
     const x=(j-(n-1)/2)*(pav?4.6:3.37),w=pav?4.4:3.1,d=pav?8:11.6;
     const pane=rect(p(x,0),w,d,.015);
     slab(pane,h+.02,h+.35,white);cap(scale(pane,.94,p(x,0)),h+.39,pav?smoke:ice,2)
    }
   }
  }
  if(k==='xy-pavilion'){wing(P,H,false,true);return true}
  const north=b.parts.n.map(project),south=b.parts.s.map(project),link=b.parts.link.map(project);
  wing(north,H);wing(south,14.6);wing(link,18.5,true);
  const p=basis(center(link)),cr=(x,z,w,d)=>rect(p(x,z),w,d,.015);
  slab(cr(1,0,3.7,3),18.47,24.59,grey);
  slab(cr(1,0,2.9,2.5),24.58,26.8,red);
  slab(cr(-4.1,0,26.2,1.13),26.64,27.03,red);
  for(const s of [-1,1]){
   slab(cr(-4.1,.51*s,26.2,.21),27.91,28.12,red);
   for(let i=0;i<18;i++){
    const x=i*26.2/18-17.2,x2=x+26.2/18,y=i%2?27.97:26.94,y2=i%2?26.94:27.97;
    Q(red,V(p(x,s*.5),y-.12),V(p(x2,s*.5),y2-.12),V(p(x2,s*.5),y2+.12),V(p(x,s*.5),y+.12))
   }
  }
  slab(cr(7.3,0,3.22,1.58),25.58,27.1,red);
  return true
 }
 // Agora Garden: the OSM outline records the swept envelope, not a solid
 // wall. Build a smaller lobby and two projecting wings on each storey.
 // Photo study: staggered triangular facets close a continuous diamond
 // cylinder. The projection, metre datum and the 20 x 4.5-degree twist
 // are unchanged; no photograph, mesh or texture is embedded.
 const rise=(H-8.75)/20,step=PI/10,R=10.05,
  cream=0xe3d9c4,nickel=0xbab2a5,soffit=0x776e64,rail=0x324045,
  night=0x1a2934,denim=0x2b4050,sapphire=0x325572,ink=0x182e44,
  glassCap=0x56748a,slate=0x857f79,hedge=0x385442;
 foot(ellipse(C,16.8,15.8,28),.29,stone);
 base(ellipse(C,14.7,13.9,22),7.65);
 const corePoint=(j,i,dr=0)=>V([C[0]+(R+dr)*cos(j*step),C[1]+(R+dr)*sin(j*step)],7.53+i*(H-7.53)/20);
 for(let i=0;i<20;i++){
  for(let j=0;j<20;j++){
   const u=j+(i%2)*.5,hi=i+1,bl=corePoint(u,i),br=corePoint(u+1,i),
    tl=corePoint(u-.5,hi),tr=corePoint(u+.5,hi),
    blue=(i>16&&j%4===2)?glassCap:(i+j)%3?sapphire:denim;
   q.tri(blue,bl,br,tr,2);q.tri((i+j)%3?ink:sapphire,bl,tr,tl,2);
   for(const sign of [-.5,.5]){
    Q(night,corePoint(u-.014,i,.027),corePoint(u+.014,i,.027),corePoint(u+sign+.014,hi,.027),corePoint(u+sign-.014,hi,.027))
   }
   if(i%2===0)Q(rail,bl,br,corePoint(u+1,i+.024,.022),corePoint(u,i+.024,.022))
  }
 }
 function shrub(pos,y,r,i){
  const A=ellipse(pos,r*.72,r*.72,5),B=ellipse(pos,r,r,5),top=V(pos,y+2.07*r);
  for(let j=0;j<A.length;j++){
   const n=(j+1)%A.length;
   Q(hedge,V(A[j],y),V(A[n],y),V(B[n],y+1.12*r),V(B[j],y+1.12*r));
   q.tri(i%3?tree:light,V(B[j],y+1.12*r),V(B[n],y+1.12*r),top)
  }
 }
 for(let i=0;i<20;i++){
  const a=(i+1)*PI/40-PI/2+.016,y=7.55+i*rise,
   attic=i===18,pent=i===19;
  for(const s of [-1,1]){
   const p=basis(C,a+(s<0?PI:0)),r=[[3.7,-7.3],[12,-10.7],[23,-10.4],[30,-8.9],[33.4,-6.6],[34.7,-2.5],[34.3,4.3],[32.1,7.8],[27,9.8],[17.2,10.8],[9.5,10.1],[3.7,7.3]].map(u=>p(...u)),
    room=scale(r,pent?.715:attic?.975:.813,p(9,0)),ceiling=pent?H-1.04:y+rise+.01;
   slab(r,y,y+.41,cream);cap(r,y-.011,soffit);
   faces(room,(f,v,L,j)=>{
    f(attic?slate:(j+i)%4?night:denim,y+.41,ceiling,0,0,1,attic?0:2);
    const n=Math.max(1,Math.round(L/(pent?1.48:2.26)));
    for(let m=0;m<n;m++)f(attic?soffit:rail,y+.41,ceiling,.039,m/n,m/n+(attic?.058:.115)/L);
    if(pent)f(night,H-1.92,ceiling,.09)
   });
   faces(r,(f,v,L,j)=>{
    f(nickel,y+.36,y+.58,.017);f(soffit,y+.58,y+.67,.023);
    if(!attic){
     const solid=j===0||j===10;
     f(solid?cream:rail,y+.67,y+1.39,.029,0,1,solid?0:2);
     f(solid?nickel:cream,y+1.39,y+1.47,.048);
     if(!solid&&L>4)for(let j=1,n=Math.round(L/2.28);j<n;j++)f(soffit,y+.67,y+1.39,.055,j/n,j/n+.069/L)
    }
   });
   if(!attic){
    for(const [j,u] of [[0,[27.8,7.2]],[1,[30.6,-4.2]],[2,[18.8,-9.1]],[3,[22.8,9.05]]]){
     const h=.73+((j*7+i+(s>0?1:0))%5)*.2;
     shrub(p(...u),y+.42,h,i+j)
    }
   }
   if(!attic&&!pent){
    // Two contrasting diagonal structural bands are set behind the rail.
    for(const z of [-1,1])for(const x of [13.4,21.7]){
     const pt=(u,h,depth)=>V(p(x+u,z*(9.02+depth)),y+h);
     Q(cream,pt(0,.43,0),pt(1.64,.43,0),pt(4.1,rise,0),pt(2.46,rise,0));
     Q(soffit,pt(0,.43,0),pt(0,.43,-.68),pt(2.46,rise,-.68),pt(2.46,rise,0))
    }
   }else if(pent){
    const eaves=scale(r,.875,p(8,0));
    slab(eaves,H-1.08,H-.58,cream);cap(eaves,H-1.095,soffit);
    slab(scale(eaves,.989,p(8,0)),H-.58,H-.43,nickel);
    for(const x of [13,17,21,25])slab(rect(p(x,0),3.63,9,a),H-.42,H-.27,glassCap);
   }
  }
 }
 const disc=ellipse(C,R,R,20);
 cap(disc,H,grey);cap(ellipse(C,9.61,9.61,20),H+.025,nickel);
 return true
};

