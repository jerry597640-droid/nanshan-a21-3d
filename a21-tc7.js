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
 if(k==='cityhall'||k==='council'){
  const hall=k==='cityhall',gap=w*(hall?.276:.54),wing=(w-gap)/2,opening=base+h*(hall?.744:.827);
  for(const s of [-1,1]){
   const mid=s*(gap+wing)/2,p=rect(uv(mid,0),wing,d,orient);
   plinth(ink,p,base+4.3);glazed(p,base+3.2,top,hall?9:13);
   q.polygon(stone,p,[],()=>top);
   for(const t of [-1,1]){
    for(let j=0;j<3;j++)block(steel,mid+s*(j-1)*wing*.28,t*d*.24,wing*.17,d*.24,top+.06,top+1.8);
    for(let j=0;j<5;j++)block(0x9eabad,mid+s*(wing*.5-1.4)-s*j*1.65,t*(d*.5+.3),.22,.43,base+1.7,top+.18);
   }
  }
  // Track the full-width portal; do not fill it with an opaque generic building.
  const span=rect(uv(0,0),gap+.12,d*(hall?.91:.94),orient);
  q.solid(steel,span,()=>top,()=>opening);
  q.polygon(0x949fa3,span,[],()=>opening);
  glazed(span,opening,top,hall?3:2);
  for(const s of [-1,1]){
   block(frame,0,s*(d/2-.4),w+.3,.9,top-.42,top+.37);
   block(0xc2c9c8,0,s*d*(hall?.454:.47),gap,.3,opening-.12,opening+.28)
  }
  if(hall){
   const pad=rect(c,gap,d*.99,orient);q.polygon(0xbcbaba,pad,[],p=>surface(p)+.13);
   for(const s of [-1,1]){
    block(0x778a93,s*(gap*.5-1.5),0,2.6,d*.32,null,opening);
    for(let j=0;j<4;j++)block(0x8598a2,s*(gap*.5+4.3),0,.33,d*(.55+j*.11),top+.11,top+.52);
   }
  }else{
   block(0x344f64,0,d*.05,gap*.86,d*.66,null,base+11.5);
   block(0x778994,0,d*.05,gap*.88,d*.69,base+11.5,base+12.6);
   for(const s of [-1,1])for(let j=0;j<6;j++)block(0x8796a0,(j-2.5)*gap*.145,s*d*.339,1,.55,null,base+11.55)
  }
  return true
 }
 if(k==='opera'){
  plinth(0x877f77,r,base+1.1);q.polygon(0x969685,r,[],()=>top-.9);
  skin(r,(pt,s,L,i)=>{
   s(0xc7beb1,0,1,base+.9,top-.6,0);
   s(0xd9d0c2,0,1,top-.9,top-.48,.14);
   const n=L>92?4:3;
   for(let j=0;j<n;j++){
    const ct=(j+.5)/n;
    // Curving double-waisted glazing, inset light concrete soffits and glazing grids.
    const side=(a,m)=>{const r=Math.sin((a-.5)*Math.PI);return ct+(m*(.113+.337*r*r)+(j%2===0?.042:-.044)*r)/n};
    const v=(a,m,o)=>pt(side(a,m),base+1+a*(h-2),o);
    for(let u=0;u<22;u++){
     const A=u/22,B=(u+1)/22;
     q.quad(0x557180,v(A,-1,.05),v(A,1,.05),v(B,1,.05),v(B,-1,.05),2);
     for(const t of [-1,1])q.quad(0xe0d8c9,v(A,t,.1),v(A,t*1.065,.92),v(B,t*1.065,.92),v(B,t,.1));
     for(const t of [-.63,-.33,0,.33,.63])q.quad(0x9caeb0,v(A,t-.008,.1),v(A,t+.008,.1),v(B,t+.008,.1),v(B,t-.008,.1));
     if(u%2===1)q.quad(0x98a7a6,v(A,-1,.11),v(A,1,.11),v(A+.004,1,.11),v(A+.004,-1,.11))
    }
   }
  });
  for(const u of [-.36,-.12,.13,.36])for(const v of [-.225,.215]){
   const pa=Array.from({length:18},(_,j)=>uv(u*w+Math.cos(j*Math.PI/9)*w*.102,v*d+Math.sin(j*Math.PI/9)*d*.175));
   q.solid(0x83905e,pa,()=>top-.55,()=>top-.95);
   const pn=pa.map((p,i)=>p.map((a,j)=>mix(uv(u*w,v*d)[j],a,.55)));q.solid(0xcec6b8,pn,()=>top,()=>top-.58)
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
 for(const obj of D.tc7Ground||[]){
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
