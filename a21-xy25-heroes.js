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
 // Agora Garden (Tao Zhu Yin Yuan) — an independent exterior, not BIM.
 // The map polygon is the swept projection of 20 pairs of garden decks.
 // Never extrude that envelope as another wall. No image textures are used.
 const step=PI/10,rise=(H-8.75)/20,R=10.05,
  cream=0xe3d9c4,nickel=0xbab2a5,soffit=0x776e64,rail=0x324045,
  night=0x1a2934,denim=0x2b4050,sapphire=0x325572,ink=0x182e44,
  glassCap=0x56748a,slate=0x857f79,hedge=0x385442,olive=0x64824d,
  brass=0xbba076,bark=0x574836,ceramic=0xd5cabc;
 // Closed ruled prisms: sill, capping, piers, trunks and roof members.
 function sweep(A,B,col,shade=col){
  for(let i=0;i<A.length;i++){
   const j=(i+1)%A.length;Q((i&1)?shade:col,A[i],A[j],B[j],B[i])
  }
  if(A.length===4){Q(shade,...A);Q(col,...B)}
 }
 function bar(a,b,w,d,col,shade=col){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],
   L=Math.hypot(dx,dy,dz),R=Math.hypot(dx,dz);
  if(L<.001)return;
  const x=R?dz/R:1,z=R?-dx/R:0,section=u=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>
   [u[0]+x*i*w*.5+dy*z*j*d/(2*L),u[1]+R*j*d/(2*L),u[2]+z*i*w*.5-dy*x*j*d/(2*L)]);
  sweep(section(a),section(b),col,shade)
 }
 // Low stone plinth and shaded glass lobby. No interior reconstruction.
 foot(ellipse(C,16.8,15.8,28),.29,stone);
 for(let n=0;n<3;n++)slab(ellipse(C,16.51-n*.53,15.51-n*.53,44),.29+n*.14,.43+n*.14,n===1?ceramic:cream);
 const lobby=ellipse(C,14.7,13.9,44);
 faces(lobby,(f,v,L,i)=>{
  const door=i%22>=9&&i%22<=12;
  f(door?denim:i%3?night:smoke,.71,7.29,0,0,1,2);
  f(soffit,.71,.9,.017);f(rail,4.58,4.72,.04);f(brass,6.98,7.1,.028);
  const pier=i%4===0&&!door,d=pier?.38:.098;
  f(pier?ceramic:brass,.71,7.25,d,0,d/L);
  for(const u of [0,d/L])Q(pier?nickel:rail,v(u,.71,0),v(u,.71,d),v(u,7.25,d),v(u,7.25,0));
  if(door){
   f(brass,3.71,3.86,.062);
   bar(v(.42,1.36,.14),v(.42,2.84,.14),.08,.08,brass);
   Q(cream,v(0,3.98,.01),v(1,3.98,.01),v(1,4.03,1.85),v(0,4.03,1.85));
   f(brass,3.86,4.03,1.85)
  }
 });
 const canopy=ellipse(C,15.3,14.4,44);
 slab(canopy,7.21,7.55,nickel);cap(canopy,7.21,soffit);
 // Rotated facet courses with two independent diagonal mullion runs.
 const corePoint=(j,i,dr=0)=>V([C[0]+(R+dr)*cos(j*step),C[1]+(R+dr)*sin(j*step)],7.53+i*(H-7.53)/20);
 for(let i=0;i<20;i++)for(let j=0;j<20;j++){
  const u=j+(i%2)*.5,hi=i+1,bl=corePoint(u,i),br=corePoint(u+1,i),
   tl=corePoint(u-.5,hi),tr=corePoint(u+.5,hi),
   blue=(i>16&&j%4===2)?glassCap:(i+j)%3?sapphire:denim;
  q.tri(blue,bl,br,tr,2);q.tri((i+j)%3?ink:sapphire,bl,tr,tl,2);
  for(const s of [-.5,.5]){
   const a=corePoint(u-.014,i,.027),b=corePoint(u+.014,i,.027),c=corePoint(u+s+.014,hi,.027),d=corePoint(u+s-.014,hi,.027);
   Q(night,a,b,c,d);Q(rail,b,c,corePoint(u+s+.014,hi,.103),corePoint(u+.014,i,.103));
  }
  if(i%2===0)Q(rail,bl,br,corePoint(u+1,i+.024,.022),corePoint(u,i+.024,.022))
 }
 // Solid, deterministic, multi-lobed crowns, each on a trunk in a trough.
 // No billboard planes. The thin side beds stay clear of the diagonal piers.
 function crown(p,x,z,y,rx,rz,ry,seed){
  const n=6, tips=[V(p(x,z),y-ry),V(p(x+.11*rx,z-.12*rz),y+ry)],
   ring=k=>Array.from({length:n},(_,j)=>{
    const a=(j+.27*k+seed*.163)*PI/3,r=.85+.14*sin(seed*3.6+7*j+2*k);
    return V(p(x+rx*cos(a)*r,z+rz*sin(a)*r),y+ry*(k?.42:-.39)+ry*.13*cos(j*9+seed))
   }),A=ring(0),B=ring(1);
  for(let j=0;j<n;j++){
   const l=(j+1)%n;
   q.tri(hedge,tips[0],A[l],A[j]);Q((j+seed)%3?tree:hedge,A[j],A[l],B[l],B[j]);
   q.tri((seed+j)%4?olive:light,B[j],B[l],tips[1])
  }
 }
 const outline=[[3.7,-7.3],[12,-10.7],[23,-10.4],[30,-8.9],[33.4,-6.6],[34.7,-2.5],[34.3,4.3],[32.1,7.8],[27,9.8],[17.2,10.8],[9.5,10.1],[3.7,7.3]];
 for(let i=0;i<20;i++){
  const a=(i+1)*PI/40-PI/2+.016,y=7.55+i*rise,attic=i===18,pent=i===19;
  for(const s of [-1,1]){
   const p=basis(C,a+(s<0?PI:0)),r=outline.map(u=>p(...u)),seed=i*3+(s>0?1:0),
    room=scale(r,pent?.715:attic?.975:.813,p(9,0)),ceiling=pent?H-1.04:y+rise+.01,
    pt=(x,z,h)=>V(p(x,z),y+h),les=(ring,t)=>cap(ring,t,soffit);
   slab(r,y,y+.41,cream);les(r,y-.011);cap(scale(r,.986,p(10,0)),y+.424,stone);
   // Tinted full-height glazing, raised slender fins, sill and lintel.
   faces(room,(f,v,L,j)=>{
    if(j===11)return;
    f(attic?slate:(j+i)%4?night:denim,y+.41,ceiling,0,0,1,attic?0:2);
    const n=Math.max(1,Math.round(L/(pent?1.48:2.26)));
    for(let m=0;m<n;m++){
     const u=m/n,w=u+(attic?.058:.105)/L;
     f(attic?soffit:rail,y+.41,ceiling,.039,u,w);
     if(!attic){
      Q(nickel,v(u,y+.41,.04),v(u,ceiling,.04),v(u,ceiling,.11),v(u,y+.41,.11));
      if((m+j+i)%5===1)f(denim,y+1.57,ceiling-.32,.026,w,(m+1)/n,2)
     }
    }
    if(pent)f(night,H-1.92,ceiling,.09);
    if(!attic){f(rail,y+.44,y+.58,.09);f(rail,ceiling-.24,ceiling-.04,.077)}
    else for(const u of [.12,.87])f(nickel,y+rise*u,y+rise*u+.09,.063)
   });
   // Stainless top return, low reflective guard, opaque brackets and posts.
   faces(r,(f,v,L,j)=>{
    if(j===11)return;
    f(soffit,y+.036,y+.104,.018);f(nickel,y+.36,y+.58,.017);f(rail,y+.58,y+.67,.023);
    if(attic)return;
    const solid=j===0||j===10,d=solid?.24:.115,glassY=y+1.39;
    f(solid?cream:rail,y+.67,glassY,.029,0,1,solid?0:2);
    f(solid?nickel:cream,glassY,y+1.47,.048);
    Q(cream,v(0,y+1.47,.048),v(1,y+1.47,.048),v(1,y+1.47,-d),v(0,y+1.47,-d));
    f(solid?nickel:rail,solid?y+.42:glassY,y+1.47,-d);
    if(!solid){
     f(denim,y+.75,y+.82,.034,0,1,2);
     for(let m=0,n=Math.max(1,Math.round(L/2.18));m<n;m++){
      const u=m/n;
      f(soffit,y+.67,glassY,.048,u,u+.065/L);
      Q(nickel,v(u,y+.63,-.081),v(u,y+.63,.047),v(u,glassY,.047),v(u,glassY,-.081))
     }
    }
   });
   if(!attic){
    // Vary only the foliage, never the deck geometry or garden centres.
    for(const z of [-1,1]){
     const n=seed+(z>0?2:0),x=31.74+.11*sin(n),z0=z*2.43;
     const bed=rect(p(x,z0),1.72,3.68,a);
     slab(bed,y+.418,y+.88,soffit);cap(scale(bed,.88,p(x,z0)),y+.89,bark);
     const top=2.44+.22*sin(7*n),dz=.21*sin(n*4);
     bar(pt(x,z0,.87),pt(x+.09,z0+dz,top),.195,.19,bark,soffit);
     for(const d of [-1,1])bar(pt(x+.04,z0,1.48),pt(x+.14,z0+dz+d*.62,top-.16),.098,.1,bark);
     crown(p,x+.09,z0+dz,y+top+.14,1.08,1.08,.9,n);
     for(const d of [-1,1])crown(p,x+.16,z0+dz+d*.73,y+top-.2,.75,.87,.72,n+d);
     crown(p,x,z0-1.09*z,y+1.23,.72,.78,.47,n+1);
     const bx=19.32,bz=z*9.44;
     slab(rect(p(bx,bz),2.53,.85,a),y+.41,y+.96,soffit);
     crown(p,bx,bz,y+1.43,.95,.57,.76,n+2);
     crown(p,bx-.75,bz,y+1.24,.57,.48,.53,n+3)
    }
   }
   if(!attic&&!pent){
    // Layered, slanted cladding bands with shadow recesses, not an
    // assertion of member size, connection detail or load path.
    for(const z of [-1,1])for(const x of [13.4,21.7]){
     const section=(u,h)=>[[0,0],[1.64,0],[1.64,-.68],[0,-.68]].map(([m,d])=>pt(x+u+m,z*(9.02+d),h));
     sweep(section(0,.43),section(2.46,rise),cream,soffit);
     const band=(t,dh,c)=>{const low=t*2.46, high=low+dh*2.46/(rise-.43),h=.43+t*(rise-.43);
      Q(c,pt(x+low,z*9.042,h),pt(x+low+1.64,z*9.042,h),pt(x+high+1.64,z*9.042,h+dh),pt(x+high,z*9.042,h+dh))};
     band(.18,.105,nickel);band(.81,.105,nickel);band(.774,.055,soffit)
    }
   }else if(pent){
    const eaves=scale(r,.875,p(8,0)),edge=scale(eaves,.989,p(8,0));
    slab(eaves,H-1.08,H-.58,cream);cap(eaves,H-1.095,soffit);
    slab(edge,H-.58,H-.43,nickel);
    faces(eaves,(f,v,L,j)=>{
     f(soffit,H-.91,H-.795,.023);
     if(L>5)for(let j=0,n=Math.round(L/3.28);j<n;j++){
      const u=j/n;f(brass,H-1.07,H-.59,.036,u,u+.1/L)
     }
    });
    for(const z of [-1,1])for(const x of [12,17,22,26]){
     bar(V(p(x-1.33,z*6.74),H-2.0),V(p(x,z*8.14),H-1.09),.17,.2,rail);
     bar(V(p(x+1.33,z*6.74),H-2.0),V(p(x,z*8.14),H-1.09),.17,.2,rail)
    }
    for(const x of [13,17,21,25]){
     const skylight=rect(p(x,0),3.63,9,a);
     slab(skylight,H-.43,H-.27,glassCap);
     for(const z of [-3,0,3])slab(rect(p(x,z),3.63,.075,a),H-.27,H-.19,nickel)
    }
   }
  }
 }
 const disc=ellipse(C,R,R,20);
 cap(disc,H,grey);cap(ellipse(C,9.61,9.61,20),H+.025,nickel);
 return true
};
globalThis.A21XY25Heroes.taoDetail=Object.freeze({
  id:'xy-taozhu',levels:21,twistedPairs:20,degreesPerLevel:4.5,
  note:'依公開資料與照片重建立面。欄杆、斜向飾帶、植栽、收邊及屋頂等為視覺推估，不代表實測、結構設計或施工圖。'
});

