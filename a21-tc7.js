/* Taichung Civic Axis | public exterior reconstruction, not a survey.
 * Coordinates: © OpenStreetMap contributors (ODbL), landform: current A21 DEM.
 * All custom landmarks share the same canvases, layers and lifetime as A21. */
(()=>{
'use strict';
const ok=Number.isFinite, mix=(a,b,t)=>a+(b-a)*t;
const square=(p,w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,z])=>[p[0]+x/2,p[1]+z/2]);
const pin=([x,z],r)=>{let f=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])f=!f}return f};
const bounds=r=>{let x=Infinity,z=x,X=-x,Z=-x;for(const [u,v]of r){x=Math.min(x,u);z=Math.min(z,v);X=Math.max(X,u);Z=Math.max(Z,v)}return [x,z,X,Z]};
const cell=96, key=(i,j)=>i*100000+j, bins=new Map();let stamp=0, current='';
function cells([x,z,X,Z],fn){for(let i=Math.floor(x/cell);i<=Math.floor(X/cell);i++)for(let j=Math.floor(z/cell);j<=Math.floor(Z/cell);j++)if(fn(key(i,j)))return true;return false}
function sync(api,on,rows,ids){
 const id=on?ids.join(','):'';
 if(current===id)return; current=id;stamp++;bins.clear();if(!id)return;
 const shown=new Set(ids);
 for(const b of rows)if(shown.has(b.id)&&b.p?.length>=3){
  const box=bounds(b.p),r={p:b.p,holes:b.holes||[],box};
  cells(box,k=>{if(!bins.has(k))bins.set(k,[]);bins.get(k).push(r)});
 }
}
function maskRow(row){
 if(!bins.size||!row?.pts||row.pts.length<3)return false;
 const r=row.pts,box=bounds(r),[a,b,c,d]=box,vis=new Set();
 return cells(box,k=>{
  for(const u of bins.get(k)||[]){
   if(vis.has(u))continue;vis.add(u);
   const [x,z,X,Z]=u.box,dx=Math.min(X,c)-Math.max(a,x),dz=Math.min(Z,d)-Math.max(b,z);
   if(dx<=0||dz<=0||dx*dz<(c-a)*(d-b)*.22)continue;
   // Test the actual clipped legacy shape, not just its centre or bounding box.
   let inside=0,hit=0;
   for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const p=[a+(c-a)*(i+.5)/6,b+(d-b)*(j+.5)/6];
    if(!pin(p,r)||(row.holes||[]).some(h=>pin(p,h)))continue;
    inside++;if(pin(p,u.p)&&!u.holes.some(h=>pin(p,h)))hit++;
   }
   if(inside>0&&hit/inside>=.58)return true;
  }
  return false
 });
}
function draw(api,{b,q,ground,groundAt,top,rect}){
 if(!b.id?.startsWith('tc7-b-'))return false;
 const k=(b.variant||'').slice(4),r=b.p,c=b.c,h=b.height,levels=b.levels||1;
 const surface=p=>groundAt(...p)??ground;
 const lift=(p,y)=>[p[0],y,p[1]], stone=0xbac1be,frame=0xcbd4d4,ink=0x304457,steel=0x687b84,deep=0x385468,glass=0x466278;
 const wall=(co,a,b,lo,hi,m=0)=>q.quad(co,lift(a,lo),lift(b,lo),lift(b,hi),lift(a,hi),m);
 const plinth=(co,poly,y)=>{for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];q.quad(co,lift(a,surface(a)-.32),lift(b,surface(b)-.32),lift(b,y),lift(a,y))}};
 const base=top-h;
 const skin=(ring,fn)=>{let area=0;
  for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length];area+=a[0]*b[1]-a[1]*b[0]}
  const s=area>0?1:-1;
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],dx=X-x,dz=Z-z,l=Math.hypot(dx,dz);if(l<.06)continue;
   const p=(u,y,o=0)=>[x+dx*u+s*o*dz/l,y,z+dz*u-s*o*dx/l];
   const stripe=(co,u,v,a,t,o=.07,m=0)=>{if(t>a)q.quad(co,p(u,a,o),p(v,a,o),p(v,t,o),p(u,t,o),m)};
   fn(p,stripe,l,i)
  }
 };
 const orient=r.map((a,i)=>{const b=r[(i+1)%r.length],x=b[0]-a[0],z=b[1]-a[1];return [Math.hypot(x,z),Math.atan2(x<0?-z:z,x<0?-x:x)]}).sort((a,b)=>b[0]-a[0])[0][1];
 const x=Math.cos(orient),z=Math.sin(orient),uv=(u,v)=>[c[0]+u*x-v*z,c[1]+u*z+v*x];
 const uvh=(a,b,y)=>lift(uv(a,b),y);
 const dims=bounds(r.map(([X,Z])=>[(X-c[0])*x+(Z-c[1])*z,-(X-c[0])*z+(Z-c[1])*x]));
 const w=dims[2]-dims[0],d=dims[3]-dims[1];
 const block=(co,a,o,W,D,y0,y1)=>q.solid(co,rect(uv(a,o),W,D,orient),()=>y1,y0==null?p=>surface(p)-.3:()=>y0);
 const glazed=(p,lo,hi,floors)=>{
  skin(p,(_,s,L,i)=>{
   s(i%2===0?deep:ink,0,1,lo,hi,.01,2);
   for(let j=0;j<=floors;j++){const t=mix(lo,hi,j/floors);s(j%3===0?0x738493:steel,0,1,t-.11,t+.11,.14,2)}
   const n=Math.ceil(L/2.75);for(let j=0;j<n;j++){const a=(j+.5)/n,T=(j%5===0?.17:.075)/L;s(j%5===0?0xabb9bc:0x667b89,a-T,a+T,lo,hi,.19,2)}
   s(frame,0,1,hi-.7,hi+.2,.24);
  })
 };
 if(k==='council'){
  // Published Council exterior: low mirrored podium, upper recessed chamber
  // and silver louvers. Not a ground-to-roof opening or an interior model.
  const podium=base+h*.55,soffit=base+h*.86,half=w*.218, setback=d*.148,
    podiumRing=rect(c,w,d,orient),frameTone=0x759bb0;
  plinth(ink,podiumRing,base+2.8);
  glazed(podiumRing,base+2.84,podium,7);
  for(const t of [-1,1]){
   const wing=W=>rect(uv(t*(w*.5-half)*.50+t*half,0),W,d,orient),W=w*.5-half;
   const p=wing(W);
   glazed(p,podium,top,7);q.polygon(stone,p,[],()=>top);
   const side=stand=>uvh(t*half,stand,podium);
   for(const v of [-1,1]){
    q.quad(ink,side(v*d*.5),side(v*setback),uvh(t*half,v*setback,soffit),uvh(t*half,v*d*.5,soffit));
   }
  }
  const cap=rect(c,2*half+.018,d,orient);
  glazed(cap,soffit,top,2);q.polygon(stone,cap,[],()=>top);q.polygon(0x515d64,cap,[],()=>soffit-.018);
  const inset=rect(c,2*half,setback*2,orient);
  glazed(inset,podium,soffit,5);
  for(const t of [-1,1]){
   for(let j=0;j<11;j++){
    const U=2*half*(1-j*.044),y=base+h*(.446+j*.0215),sill=t*mix(d*.502,d*.20,j/10);
    // Horizontal louver bands continue below the chamber recess without blocking the plaza.
    block(j%3===0?0xb6c5cf:0x90a7b8,0,sill,U,.63,y,y+.16);
   }
   q.quad(frameTone,uvh(-half,t*setback,soffit-.25),uvh(half,t*setback,soffit-.25),uvh(half,t*d*.5,soffit-.25),uvh(-half,t*d*.5,soffit-.25));
  }
  return true
 }
 if(k==='cityhall'){
  const gap=w*.276,wing=(w-gap)/2,opening=base+h*.744;
  for(const s of [-1,1]){
   const mid=s*(gap+wing)/2,p=rect(uv(mid,0),wing,d,orient);
   plinth(ink,p,base+4.3);glazed(p,base+3.2,top,10);
   q.polygon(stone,p,[],()=>top);
   // Smaller crown equipment and entrance-side glass mullions, not raised wing mass.
   for(const t of [-1,1]){
    for(let j=0;j<3;j++)block(steel,mid+s*(j-1)*wing*.28,t*d*.24,wing*.14,d*.21,top+.06,top+1.35);
    for(let j=0;j<5;j++)block(0x9eabad,mid+s*(wing*.5-1.4)-s*j*1.65,t*(d*.5-.23),.21,.38,base+1.7,top+.12);
   }
  }
  const span=rect(uv(0,0),gap+.026,d*.91,orient);
  q.solid(steel,span,()=>top,()=>opening);
  q.polygon(0x849399,span,[],()=>opening-.018);
  glazed(span,opening,top,3);
  const pad=rect(c,gap,d*.99,orient);q.polygon(0xbcbaba,pad,[],p=>surface(p)+.12);
  for(const s of [-1,1]){
   block(0xb1bebf,0,s*(d/2-.33),w-.25,.66,top-.42,top+.24);
   block(0x879ba5,0,s*d*.446,gap,.26,opening-.15,opening+.22);
   block(0x778a93,s*(gap*.5-1.1),0,1.7,d*.31,null,opening);
   block(0x637f8d,s*(gap*.5-3.3),0,.48,d*.64,base+4.05,base+4.28);
   // The sign face is intentionally unlit and contains no invented content.
   block(0x1d2c37,0,s*d*.456,gap*.32,.35,opening+.50,opening+2.42);
  }
  return true
 }
 if(k==='opera'){
  const y0=base+1.03,yRoof=base+Math.min(h-.6,32), N=36;
  const colors=[0xc9c8c3,0xd2cfca,0xd4d1ca,0xc9c7c1],
    openings=[[[.37,.24,.77,.1]],[[.184,.25,1,-.14],[.523,.27,1,.1],[.827,.215,.91,-.12]],[[.53,.35,.78,-.07]],[[.22,.22,.96,.12],[.58,.32,.97,-.07],[.88,.16,.81,.04]]];
  plinth(0xa19d93,r,base+1.05);
  q.polygon(0x7f925e,r,[],()=>yRoof-.045);
  skin(r,(pt,s,L,i)=>{
   const defs=openings[i]||[],profile=(j,t)=>{
    const [center,width,span,tilt]=j;
    const u=Math.min(1,Math.max(0,t/span)),lo=Math.cos(u*Math.PI)**2;
    const rad=(.25+lo*.75)*width*.5,C=center+tilt*(u-.5)*.08;
    return [C-rad,C+rad];
   };
   for(let k=0;k<N;k++){
    const u=k/N,v=(k+1)/N,a=mix(y0,yRoof,u),b=mix(y0,yRoof,v);
    let A=0,B=0;
    for(const j of defs){
     if(u>=j[2])continue;
     const [l,r]=profile(j,u),[L2,R2]=profile(j,v);
     if(l>A+.003&&L2>B+.003)q.quad(colors[i],pt(A,a,0),pt(l,a,0),pt(L2,b,0),pt(B,b,0));
     const glassU=(u>.70?0x668b8d:u>.23?0x477078:0x38545a);
     q.quad(glassU,pt(l,a,-.48),pt(r,a,-.48),pt(R2,b,-.48),pt(L2,b,-.48),2);
     for(const f of [0,1]){
      const F1=f?r:l,F2=f?R2:L2;
      q.quad(0xe5e0d8,pt(F1,a,-.48),pt(F1+(f?.008:-.008),a,.26),pt(F2+(f?.008:-.008),b,.27),pt(F2,b,-.48));
     }
     for(const f of [.195,.389,.59,.795]){
      const x=mix(l,r,f),Y=mix(L2,R2,f),e=.083/L;
      q.quad(0x8b9998,pt(x-e,a,-.454),pt(x+e,a,-.454),pt(Y+e,b,-.454),pt(Y-e,b,-.454));
     }
     if(k%2===0)q.quad(0x84938f,pt(l,a,-.442),pt(r,a,-.442),pt(r,a+.066,-.442),pt(l,a+.066,-.442));
     A=r;B=R2;
    }
    if(A<.995&&B<.995)q.quad(colors[i],pt(A,a,0),pt(1,a,0),pt(1,b,0),pt(B,b,0));
   }
   s(0xe3dfd3,0,1,yRoof-.38,yRoof+.39,.062);
  });
  const ring=(u,v,R,S,n=24)=>Array.from({length:n},(_,k)=>uv(u+Math.cos(k/n*2*Math.PI)*R,v+Math.sin(k/n*2*Math.PI)*S));
  // Rounded concrete ventilation forms + curving paths, visually separated
  // from the 32 m garden deck. Sizes and locations are approximated.
  for(const [u,v,R,S,H] of [[-.29,-.13,.102,.11,3.3],[.23,.15,.106,.094,3.9],[.31,-.24,.075,.11,2.8],[-.13,.19,.095,.12,2.9],[.03,-.26,.08,.097,2.06],[-.35,.23,.07,.098,1.8]]){
   let P=ring(u*w,v*d,R*w,S*d),y=yRoof;
   for(let a=1;a<=7;a++){
    const t=a/7,z=yRoof+H*t,f=.33+.67*(1-t)**2.4,C=ring(u*w,v*d,R*w*f,S*d*f);
    for(let j=0;j<P.length;j++)q.quad(a%2===0?0xe1ded6:0xd8d5cb,lift(P[j],y),lift(P[(j+1)%P.length],y),lift(C[(j+1)%C.length],z),lift(C[j],z));
    if(a===7)q.polygon(0x929795,C,[],()=>z);
    P=C;y=z;
   }
  }
  for(const [u,v,W,D,H]of [[.16,-.11,.23,.16,5.65],[-.33,-.04,.105,.15,5.3]]){
   block(0x93958f,u*w,v*d,W*w,D*d,yRoof-.08,yRoof+H);
   block(0xbfc1b9,u*w,v*d,W*w*.97,D*d*.96,yRoof+H-.05,yRoof+H+.04);
  }
  for(const [u,v,R,S] of [[.34,.09,.09,.085],[-.24,.035,.105,.08],[.04,.23,.085,.105],[-.15,-.23,.072,.055]])q.polygon(0xdcd6c6,ring(u*w,v*d,R*w,S*d),[],()=>yRoof+.044);
  for(let j=0;j<27;j++){
   const t=j/27,T=(j+1)/27,f=u=>Math.sin(u*6.4-.5)*d*.14;
   const a=(t-.47)*w*.85,b=(T-.47)*w*.85,y=yRoof+.034;
   q.quad(0xd7d1c0,uvh(a,f(t)-1.35,y),uvh(b,f(T)-1.35,y),uvh(b,f(T)+1.35,y),uvh(a,f(t)+1.35,y));
  }
  return true
 }
 if(k==='ntc'){
  plinth(ink,r,base+3.3);
  const bounds0=bounds(r),W=bounds0[2]-bounds0[0];
  const level=t=>r.map(([a,b])=>{const f=Math.pow(t,2.78);return [mix(a,c[0]+W*.196,f*.885),mix(b,c[1]-6,f*.73)]});
  for(let j=0;j<levels;j++){
   const t=j/levels,v=(j+1)/levels,y=base+3+t*(h-3),Y=base+3+v*(h-3),p=level(t),R=level(v);
   const pt=(i,a,b)=>lift([mix(p[i][0],R[i][0],a),mix(p[i][1],R[i][1],a)],mix(y,Y,a)+b);
   for(let i=0;i<r.length;i++){
    const n=(i+1)%r.length;
    q.quad(i%3===0?0x29475c:0x314d62,pt(i,0,0),pt(n,0,0),pt(n,.91,0),pt(i,.91,0),2);
    q.quad(0x748894,pt(i,.91,0),pt(n,.91,0),pt(n,1,0),pt(i,1,0));
    const m=Math.ceil(Math.hypot(p[n][0]-p[i][0],p[n][1]-p[i][1])/3.5);
    for(let l=0;l<m;l++){
     const piece=(u,t)=>pt(i,t,0).map((v,j)=>mix(v,pt(n,t,0)[j],u));
     q.quad(0x587282,piece(l/m,0),piece((l+.034)/m,0),piece((l+.034)/m,.91),piece(l/m,.91),2)
    }
   }
  }
  q.polygon(0x72856b,level(1),[],()=>top);return true
 }
 const mall=['mitsukoshi','topcity','tiger'].includes(k), garage=k==='garage',sport=k==='sports',bank=k==='ctbc', retail=mall||sport||garage;
 const [paint,roof,gl,low,edge]=b.colors;
 const tone=({topcity:0xbbc7ca,mitsukoshi:0xb6a89a,tiger:0x9e836f,sports:0xb6916f,garage:0xb6b2a6,ctbc:0x4b6474})[k]??paint;
 q.polygon(sport?0xb0b1ac:retail?0xaaa9a3:roof,r,b.holes||[],()=>top);
 const near=base+Math.min(levels===1?.92:3.5,h*.22);
 for(const out of [r,...(b.holes||[])]){
  plinth(retail||bank?ink:low,out,near);
  skin(out,(p,s,L,i)=>{
   s(tone,0,1,near-.04,top,0,bank?2:0);
   if(L<1.8||out!==r)return;
   s(retail?frame:edge,0,1,top-.26,top+.17,.092);
   if(mall||sport){
    s(0x456076,.015,.985,base+.45,near+.6,.075,2);
    if(k==='mitsukoshi'||garage||sport||i%3===1){
     const steps=sport?2:k==='mitsukoshi'?10:6;
     for(let j=1;j<=steps;j++){
      const T=mix(near,top,j/(steps+1));
      s(sport?0x865f48:glass,.018,.982,T-.31,T+.42,.088,2)
     }
    }else{s(glass,.08,.92,top*.0+base+h*.61,base+h*.78,.07,2);s(steel,.08,.92,base+h*.81,base+h*.85,.07)}
    const m=Math.ceil(L/(sport?1.3:5));
    for(let l=1;l<m;l++)s(sport?0x946d53:0x9ca5a4,l/m-.055/L,l/m+.055/L,near,top,.15);
    if(!sport&&L>16)s(k==='topcity'?0x8d4741:0x85403b,.05,.085,base+h*.48,base+h*.91,.22)
   }else if(garage){
    for(let j=0;j<4;j++){const a=base+h*j/4;s(0x39474a,0,1,a+1.0,a+h/4-.32,.075);s(0xd2d0c7,0,1,a+.75,a+.97,.16)}
    const m=Math.ceil(L/5);for(let u=0;u<m;u++)s(0xb1afa6,u/m,u/m+.45/L,base,top,.15)
   }else if(bank){
    for(let j=1;j<levels;j++){
     const a=base+h*j/levels,Y=base+h*(j+1)/levels,m=Math.ceil(L/7);
     for(let u=0;u<m;u++){
      q.quad((j+u)%2===0?0x5f7989:0x6b8491,p(u/m,a,.08),p((u+1)/m,a,.08),p((u+.84)/m,Y,.46),p((u+.16)/m,Y,.46),2);
      q.tri(0xb9c0bd,p(u/m,a+.35,.12),p((u+.08)/m,a+.35,.12),p((u+.5)/m,Y,.6))
     }
    }
   }else{
    const glassWall=b.photoFacade==='glass',slab=levels>12,n=Math.max(1,Math.min(levels,44));
    for(let j=slab?1:0;j<n;j++){
     const a=base+h*(j+(glassWall?.12:.22))/n,T=base+h*(j+(glassWall?.91:.75))/n;
     s(gl,.032,.968,a,T,.076,2)
    }
    const m=Math.min(19,Math.max(1,Math.round(L/(glassWall?3.35:4.22))));
    for(let u=1;u<m;u++){
     const f=(glassWall?.085:slab?.57:.49)/L;
     s(glassWall?edge:u%3===0?edge:tone,u/m-f,u/m+f,near*.0+base+.2,top-.19,.113)
    }
    if(slab)for(const u of [.029,.971])s(edge,u-.017,u+.017,near,top,.16)
   }
  })
 }
 if(!garage&&b.a>122){
  const ctr=c,scale=Math.min(6,Math.sqrt(b.a)*.073),box=rect(ctr,scale*1.9,scale*1.3,orient);
  if(box.every(p=>pin(p,r)&&!b.holes?.some(h=>pin(p,h))))q.solid(retail?stone:edge,box,()=>top+(levels>15?2.35:1.05),()=>top-.03)
 }
 return true
}
function landscape(api,{q,project,height,D}){
 const fountain={kind:"pond",tone:0x6397ae,ring:[[120.6409927,24.1626585],[120.6410174,24.1626248],[120.6410728,24.1626234],[120.6411129,24.162629],[120.6411576,24.1626374],[120.6411976,24.1626529],[120.6412254,24.1626712],[120.6412531,24.1626866],[120.6412885,24.1627204],[120.6413132,24.1627611],[120.641327,24.1627948],[120.6413394,24.1628216],[120.6413286,24.1628623],[120.6413116,24.162882],[120.6412916,24.1628918],[120.6412731,24.1629003],[120.6412331,24.1629073],[120.6412007,24.1629031],[120.6411468,24.1628918],[120.6410559,24.1628244],[120.6410035,24.1627555],[120.6409927,24.1626993]]};
 for(const obj of [...(D.tc7Ground||[]),fountain]){
  const p=(obj.ring||obj.pts||[]).map(project);
  if(obj.kind==='trees'||obj.kind==='shore'){
   for(let i=1;i<p.length;i++){
    const A=p[i-1],B=p[i],dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz);if(l<.25)continue;
    if(obj.kind==='trees'){
     const n=Math.max(1,Math.floor(l/10));
     for(let j=0;j<n;j++){
      const c=[A[0]+dx*j/n,A[1]+dz*j/n],g=height(...c);if(!ok(g))continue;
      q.solid(0x79624d,square(c,.21,.21),()=>g+3,()=>g-.1);
      for(let k=0;k<8;k++){
       const v=(a,r,y)=>[c[0]+Math.cos(a*Math.PI/4)*r,g+y,c[1]+Math.sin(a*Math.PI/4)*r];
       q.quad(0x526e50,v(k,.65,2.1),v(k+1,.65,2.1),v(k+1,1.95,4.8),v(k,1.95,4.8));q.tri(0x678456,v(k,1.95,4.8),v(k+1,1.95,4.8),v(k,0,6.9))
      }
     }
    }else{
     const corners=[[-1,0],[1,0],[1,1],[-1,1]].map(([u,t])=>[A[0]+dx*t-u*.58*dz/l,A[1]+dz*t+u*.58*dx/l]);
     if(corners.every(c=>ok(height(...c))))q.quad(0x95968a,...corners.map(c=>[c[0],height(...c)+.138,c[1]]))
    }
   }
   continue
  }
  const holes=(obj.holes||[]).map(h=>h.map(project)),v=[p,...holes].flat();
  if(p.length<3)continue;
  const add=(a,b,c,it=0)=>{
   const dis=(p,t)=>(p[0]-t[0])**2+(p[1]-t[1])**2,ab=dis(a,b),bc=dis(b,c),ca=dis(c,a);
   if(it<12&&Math.max(ab,bc,ca)>484){
    if(bc>ab&&bc>=ca)[a,b,c]=[b,c,a];else if(ca>ab&&ca>bc)[a,b,c]=[c,a,b];
    const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];add(a,m,c,it+1);add(m,b,c,it+1);return
   }
   const y=obj.kind==='lawn'?.065:.105,vs=[a,b,c].map(t=>[t[0],height(...t)+y,t[1]]);
   if(vs.every(t=>ok(t[1])))q.tri(obj.tone,...vs,obj.kind==='pond'?2:0)
  };
  for(const [a,b,c]of api.triangulate(p,holes))add(v[a],v[b],v[c])
 }
}
globalThis.A21TcSeven={draw,landscape,sync,revision:()=>stamp,maskRow};
})();
