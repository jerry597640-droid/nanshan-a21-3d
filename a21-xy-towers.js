/* A21 | 信義計畫區. Three original exterior studies; OSM ODbL way outlines
 * and building parts supplied in b.parts; 101 official architectural concept,
 * MJD site description and dated completion report. Dimensions below other
 * than published heights are visual estimates, not an as-built record. */
globalThis.A21XinyiTowers=function(api,{b,q,ground,groundAt,project,rect}){
 const kind=b.variant;
 if(!['xy-101','xy-ns','xy-breeze'].includes(kind)||!b.parts)return false;
 const PI=Math.PI, sin=Math.sin,cos=Math.cos,
  p0=project(kind==='xy-101'?[121.564810,25.0336685]:[121.5671358,25.0344054]),
  h0=groundAt(...(kind==='xy-breeze'?b.c:p0)),Y=Number.isFinite(h0)?h0:ground,
  theta=kind==='xy-101'?.021:.0192,C=cos(theta),S=sin(theta),
  pt=(x,z)=>[p0[0]+C*x-S*z,p0[1]+S*x+C*z], w=a=>a.map(v=>pt(...v)),
  get=i=>b.parts[i].map(project), V=([x,z],y)=>[x,Y+y,z],
  mix=(a,c,t)=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t],
  sc=(A,x,z=x,p=p0)=>A.map(([X,Z])=>[p[0]+(X-p[0])*x,p[1]+(Z-p[1])*z]),
  mid=A=>A.reduce(([u,v],[x,z])=>[u+x/A.length,v+z/A.length],[0,0]),
  circle=(r,n=20,p=p0)=>Array.from({length:n},(_,i)=>[p[0]+r*cos(i*2*PI/n),p[1]+r*sin(i*2*PI/n)]),
  box=(x,z,s,d)=>rect(pt(x,z),s,d,theta),cap=(r,y,c,i=0)=>q.polygon(c,r,[],()=>Y+y,i),
  slab=(r,a,t,c)=>q.solid(c,r,()=>Y+t,()=>Y+a),
  grey=0xacb5bc,pale=0xd0d5d3,dark=0x344455,blue=0x5a798e,slate=0x576574,
  jade=0x42848b,teal=0x356875,edge=0x7ba7a9,sea=0x24505b,bronze=0xaf9570;
 // Sloping curtain wall woven from ruled panels. Offsets follow each
 // beveled edge; floor shades and mullions stay on the same sloped face.
 function skin(A,B,y,t,color,detail,metal=2,foot=false){
  let s=0;
  for(let i=0;i<A.length;i++){const a=A[i],c=A[(i+1)%A.length];s+=(a[0]-p0[0])*(c[1]-p0[1])-(a[1]-p0[1])*(c[0]-p0[0])}
  for(let i=0;i<A.length;i++){
   const k=(i+1)%A.length,a=A[i],c=A[k],d=B[i],e=B[k],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);
   if(L<.015)continue;
   const nx=Math.sign(s)*dz/L,nz=-Math.sign(s)*dx/L;
   function P(u,H,o=0){const v=(H-y)/(t-y),x=a[0]+dx*u,z=a[1]+dz*u;
    return [x+(d[0]+(e[0]-d[0])*u-x)*v+o*nx,Y+H,z+(d[1]+(e[1]-d[1])*u-z)*v+o*nz]}
   const fill=typeof color==='function'?color(i):color;
   q.quad(fill,P(0,y),P(1,y),P(1,t),P(0,t),metal);
   if(foot){const h=p=>{const g=groundAt(...p);return Math.min((Number.isFinite(g)?g:Y)-.32,Y-.32)};
    q.quad(slate,[a[0],h(a),a[1]],[c[0],h(c),c[1]],P(1,y),P(0,y));}
   if(detail)detail((col,u,v,h1,h2,o=.05,m=0)=>q.quad(col,P(u,h1,o),P(v,h1,o),P(v,h2,o),P(u,h2,o),m),L,i,P);
  }
 }
 function bands(n,a,t,sill,fin,width,gap,dep=.1){
  return (put,L,i,P)=>{
   const H=(t-a)/n,N=Math.max(1,Math.round(L/gap));
   if(L>2)for(let j=1;j<=n;j++){
    const h=a+j*H;put(sill,0,1,h-width,h,.055);
    if(L>5)put(fin,0,1,h-.12,h+.01,dep);
   }
   if(L>3)for(let j=0;j<N;j++){const x=j/N;put(fin,x,Math.min(1,x+(j%4===0?.23:.11)/L),a,t,dep+.02)}
  }
 }
 function ledge(A,B,y,t,c){skin(A,B,y,t,c,null,0);cap(B,t,c)}
 function finial(rad,h,r2,t,c,n=20){ledge(circle(rad,n),circle(r2,n),h,t,c)}
 // Podium walls follow the source footprint, including the side returns.
 function podium(A,y,t,n,color,sill,trim,base=false){
  const fac=bands(n,y,t,sill,trim,.82,3.05,.15);
  skin(A,A,y,t,color,(put,L,i,P)=>{
   fac(put,L,i,P);
   if(L<4)return;
   const N=Math.max(1,Math.round(L/8.25));
   for(let j=0;j<N;j++){const u=j/N;put(sill,u,u+.65/L,y,t,.22);put(trim,u,u+.15/L,y,t,.25)}
   put(trim,0,1,t-.42,t,.26);
  },2,base);cap(A,t,grey);
 }
 function grove(x,z,h,j){
  const r=1.07+.36*sin(j*5.3),p=pt(x,z),v=h+1.9+.4*cos(j*1.53),k=j%3===0?0x577951:0x446849;
  slab(rect(p,.25,.25,theta),h,v,0x705c43);
  skin(circle(r*.54,6,p),circle(r,6,p),v-.64,v+.48,k,null,0);
  ledge(circle(r,6,p),circle(.27,6,p),v+.48,v+1.65,k);
 }
 if(kind==='xy-101'){
  const faces=(r,f)=>{for(let i=0;i<4;i++){const a=i*PI/2;
   f((u,h,d=0)=>V(pt(u*cos(a)+(r+d)*sin(a),u*sin(a)-(r+d)*cos(a)),h))}};
  // Notched corners, an additional diagonal fin and four broad bays.
  function square(r){
   const p=[];
   for(let i=0;i<4;i++){
    const a=PI/2*i;
    for(const [x,z] of [[-r+5.15,-r],[r-5.15,-r],[r-5.15,-r+3.02],[r-3.02,-r+3.02],[r-3.02,-r+5.15],[r,-r+5.15]]){
     if(x===r)continue;
     p.push([x*cos(a)-z*sin(a),x*sin(a)+z*cos(a)])
    }
   }
   return w(p)
  }
  function cladding(A,B,h,t,n,base=false){
   const fn=bands(n,h,t,teal,edge,.91,2.24,.115);
   skin(A,B,h,t,i=>i%5?teal:jade,(put,L,i,P)=>{
    if(i%5){if(L>1.7)put(edge,0,.24/L,h,t,.12);return}
    fn(put,L,i,P);
    for(const u of [.09,.32,.68,.91]){
     put(sea,u-.017,u+.017,h,t,.21);put(edge,u-.012,u+.012,h,t,.23);
    }
    for(let k=1;k<=n;k++){const hh=h+(t-h)*k/n;
     put(sea,0,1,hh-.98,hh-.8,.15);if(k%4===0)put(edge,0,1,hh-.38,hh-.16,.16)}
   },2,base);
  }
  const hull=b.p;
  podium(hull,.16,24.85,5,teal,slate,edge,true);
  const shopping=get(64566862);
  podium(shopping,24.85,30,1,jade,teal,grey);
  // The L-shaped apron contains a NW-SE barrel skylight. The roof ribs
  // are offset three-dimensional strips, not pixels painted on the floor.
  const roof=get(615183624);
  function vault(u,v,d=0){
   const a=mix(roof[0],roof[6],u),c=mix(roof[24],roof[17],u);
   const p=mix(a,c,v),r=(v-.5)*2;
   return V(p,30+12*Math.sqrt(Math.max(0,1-r*r))+d)
  }
  for(let j=0;j<20;j++){
   const a=j/20,c=(j+1)/20;
   for(let i=0;i<13;i++){
    const u=i/13,v=(i+1)/13;
    q.quad((i+j)%4?0xb6c9cf:0xc8d5d6,vault(u,a),vault(v,a),vault(v,c),vault(u,c),2);
    q.quad(grey,vault(u,a,.13),vault(u+.006,a,.13),vault(u+.006,c,.13),vault(u,c,.13))
   }
   for(const u of [0,1]){const A=vault(u,a),B=vault(u,c);
    q.quad(teal,A,B,[B[0],Y+30,B[2]],[A[0],Y+30,A[2]])}
   if(j%3===0)q.quad(pale,vault(0,a,.21),vault(1,a,.21),vault(1,a+.011,.21),vault(0,a+.011,.21))
  }
  for(const s of [-1,1])for(let i=0;i<3;i++){
   const dx=(i*5.5+17)*s,low=29.98,high=39-i*2.55;
   const R=rect(pt(-51+dx*.716,-53-dx*.698),5.15,48-i*7,theta-PI/4);
   slab(R,low,high,grey);cap(R,high+.025,pale);
  }
  for(const i of [1339487734,1339487735,1339487736,1339487737,1339487738]){
   const r=get(i);slab(r,6.2,6.8,grey);cap(r,6.855,edge);
  }
  cladding(square(31.7),square(23.55),24.78,115.2,21);
  ledge(square(23.6),square(23.6),115.2,117.2,edge);
  // Eight flared eight-floor sections, including the vented shoulders.
  for(let s=0;s<8;s++){
   const y=117.2+s*33.6,t=y+33.6;
   cladding(square(22.45),square(26.29),y,t-2.08,8);
   ledge(square(26.29),square(26.91),t-2.08,t-1.59,edge);
   skin(square(26.91),square(26.91),t-1.59,t-.24,sea,(put,L)=>{if(L>3)for(const h of [.54,.98,1.37])put(slate,0,1,t-h,t-h+.14,.05)});
   ledge(square(26.91),square(27.06),t-.24,t,grey);
   faces(26.96,P=>{
    const curve=(v,h,r,d)=>[P(v-r,h-r,d),P(v+r,h-r,d),P(v+r,h+r,d),P(v-r,h+r,d)];
    for(const u of [-1,1]){
     const a=u*.2,z=u*1.25;
     q.quad(edge,P(a,t-1.9,.22),P(u*2.5,t-.8,.22),P(u*2.8,t+.86,.22),P(a,t+.17,.22));
     q.quad(sea,...curve(z,t-.04,.42,.25));
    }
    q.quad(grey,P(-.54,t-.04,.31),P(0,t-.74,.31),P(.54,t-.04,.31),P(0,t+.56,.31))
   })
  }
  // Circular decorative coin surrounds a square aperture on each face.
  faces(25.02,P=>{
   const coin=(i,r,d,k=false)=>{const a=i*PI/20;const x=cos(a),z=sin(a),s=k?r/Math.max(Math.abs(x),Math.abs(z)):r;return P(x*s,116.7+z*s,d)};
   for(let i=0;i<40;i++){
    for(const [r,R,c,d] of [[1.86,6.74,grey,.72],[6.74,7.44,pale,.84],[7.44,7.68,slate,.75]])
     q.quad(c,coin(i,r,d,r===1.86),coin(i+1,r,d,r===1.86),coin(i+1,R,d),coin(i,R,d));
    q.quad(slate,coin(i,7.68,.75),coin(i+1,7.68,.75),coin(i+1,7.68,-3.1),coin(i,7.68,-3.1))
   }
  });
  const deck=get(615183621),step=get(1339487717),lantern=get(615183622);
  ledge(deck,deck,385.98,390.6,edge);
  skin(step,step,390.6,404.2,teal,bands(3,390.6,404.2,sea,edge,.84,2.2));cap(step,404.2,grey);
  skin(lantern,lantern,404.2,438.9,teal,bands(8,404.2,438.9,slate,edge,1.24,2.62));
  for(const h of [407,417,431,438.9])ledge(sc(lantern,1.08),sc(lantern,1.08),h-.95,h,slate);
  finial(7.4,438.9,7.15,448,teal);
  for(const h of [441,444,447])finial(7.79,h,7.79,h+.46,edge);
  for(const [a,t,r,R,col] of [[448,465,4.2,3.64,slate],[465,477,3.04,2.96,grey],[477,484,2.55,2.44,slate],[484,495,1.85,1.61,grey],[495,504,1.05,.8,slate],[504,508,.55,.21,grey]])finial(r,a,R,t,col,12);
  for(let j=0;j<6;j++)finial(4.3,449+2.73*j,4.28,449.62+2.73*j,grey,12);
  return true;
 }
 if(kind==='xy-ns'){
  // The two inboard recesses face north/south. The floor plate tapers
  // on its east & west glazed planes; side lights flank a darker slot.
  const outline=(x,z,s)=>w([[-x,-z+5.15],[-s-3.24,-z],[-s,-z+3.39],[s,-z+3.39],[s+3.24,-z],[x,-z+5.15],[x,z-5.15],[s+3.24,z],[s,z-3.39],[-s,z-3.39],[-s-3.24,z],[-x,z-5.15]]);
  const steel=0x7c8999,alum=0xb6bec7,slim=0x708195,storm=0x4c627f,deep=0x2d425c,ice=0x638998;
  const front=(y,t,n)=>(put,L,i,P)=>{
   const isEnd=i===2||i===8, side=i===5||i===11;
   if(i%6===3||i%6===1){put(alum,.13,.3,y,t,.15);return}
   const a=(t-y)/n;
   for(let j=1;j<=n;j++){const top=y+j*a;
    put(isEnd?slim:deep,0,1,top-(isEnd?1.84:1.05),top,.06);
    put(isEnd?alum:steel,0,1,top-.36,top-.06,.16);
    if(side)put(steel,0,1,top-a*.54,top-a*.54+.12,.135);
   }
   if(!isEnd){
    const N=Math.max(4,Math.round(L/1.85));
    for(let j=0;j<N;j++){
     const u=j/N;put(slim,u,u+.096/L,y,t,.105);
     if(!side&&j%4===2)put(steel,u,u+.22/L,y,t,.13)
    }
   }
   for(const u of [0,1]){const r=(u===0?1:-1)/L;
    put(isEnd?deep:slate,u,u+r*1.14,y,t,.166);
    put(alum,u,u+r*.42,y,t,.206)
   }
  };
  const base=outline(29.86,30.71,7.27),knee=outline(26.48,29.45,6.76),neck=outline(22.48,27.4,6.25);
  const colors=i=>[2,8].includes(i)?deep:[5,11].includes(i)?storm:i%3===0||i%3===1?0x435970:0x42566b;
  skin(base,base,.2,12.64,blue,bands(2,.2,12.64,slate,alum,.78,2.19),2,true);
  skin(base,knee,12.64,117.3,colors,front(12.64,117.3,21));
  skin(knee,neck,117.3,221.2,colors,front(117.3,221.2,20));
  cap(neck,221.2,steel);
  // Two independent blades surround a recessed bar & exterior deck;
  // no triangular solid roof bridges the north-south notch.
  for(const sign of [-1,1]){
   const blade=(e,x,z)=>w([[sign*e,-z+3.9],[sign*(e+2.37),-z],[sign*x,-z+5.15],[sign*x,z-5.15],[sign*(e+2.37),z],[sign*e,z-3.9]]);
   const foot=blade(6.25,22.48,27.4),shoulder=blade(5.74,21.48,26.7),rim=blade(5.5,20.65,26.4);
   function topBand(a,t,n,r,R){
    skin(r,R,a,t,i=>i===2?ice:i===5?deep:blue,(put,L,i)=>{
     if(i===2||i===5){
      const N=18;for(let j=0;j<=N;j++)put(steel,Math.max(0,j/N-.003),Math.min(1,j/N+.003),a,t,.16);
      for(let k=1;k<n;k++){const h=a+k*(t-a)/n;put(slate,0,1,h-.36,h+.36,.13)}
     }else{put(alum,.06,.13,a,t,.18);put(steel,.78,.91,a,t,.19)}
     put(alum,0,.34/L,a,t,.21)
    });
   }
   topBand(221.2,234.1,2,foot,shoulder);topBand(234.1,271.4,6,shoulder,rim);
   ledge(rim,rim,271.4,272,alum);
  }
  const upper=box(0,0,14.1,35.75),terrace=box(0,0,12.6,24.5);
  podium(upper,221.2,238,3,blue,deep,steel);podium(terrace,238,247.8,2,blue,dark,alum);
  for(const z of [-1,1])for(const x of [-1,1]){
   const A=V(pt(x*5.83,z*19.1),268.5),B=V(pt(x*5.83,z*19.1),266.2),D=V(pt(-x*5.83,z*19.1),238.55),E=V(pt(-x*5.83,z*19.1),240.85);
   q.quad(steel,A,B,D,E);
  }
  // East cultural entrance: two intersecting, folded eaves over glazing.
  const art=get(446150951),join=get(1339257671),centre=mid(art),under=sc(art,.78,.68,centre);
  podium(join,.22,15.95,3,blue,dark,steel,true);
  podium(under,.22,10.92,2,ice,slate,steel,true);
  const lips=art.map((p,i)=>[p[0],Y+[21.1,23.7,22.4,22,21.45,21.8,22.7,23.8,21.5][i],p[1]]),apex=V(pt(65,-1.6),24.61);
  for(let i=0;i<art.length;i++){
   const j=(i+1)%art.length,a=V(under[i],10.92),c=V(under[j],10.92);
   q.tri(i%2?grey:alum,a,c,lips[i]);q.tri(i%2?0xc2c9cd:steel,c,lips[j],lips[i]);q.tri(i%2?pale:alum,lips[i],lips[j],apex);
  }
  return true;
 }
 // Breeze: street-level retail, lower recessed garden, metallic upper
 // box, translucent screen fins, and a separate lower connecting volume.
 const ash=0x9a9a96,stone=0xbdbbb4,ochre=0xb69f7b;
 podium(b.p,.18,20.95,4,blue,ash,stone,true);
 const A=box(-103.35,-2.95,64.2,36.35),B=box(-103.35,-2.95,66.4,38.8);
 podium(sc(A,.88,.89,mid(A)),20.95,27.8,1,blue,slate,grey);
 skin(B,B,27.65,48.48,ash,(put,L,i)=>{
  const N=Math.max(5,Math.round(L/.87));
  for(let k=0;k<N;k++){
   const u=k/N;put(k%3?stone:ochre,u,u+.31/N,27.75,48.45,.14);
  }
  for(let j=0;j<4;j++)put(slate,0,1,27.96+j*6.59,28.13+j*6.59,.18)
 },0);cap(B,48.48,grey);
 for(const [i,h] of [[1339257454,55.25],[1339257450,51.5],[1339257453,56.75]]){
  const r=get(i);slab(r,48.48,h,ash);cap(r,h-.022,stone)
 }
 const garden=get(1339257455);
 podium(garden,20.95,31,2,blue,slate,stone);
 for(const [x,z,y,d,s] of [[-104,25.8,31,54,1],[-102,-23.44,20.95,62,1],[-50,-11.66,20.95,32,1]]){
  slab(box(x,z,d,1.9),y,y+.72,stone);slab(box(x,z,d-.18,1.71),y+.71,y+.92,0x597445);
  const n=Math.floor(d/5);for(let j=0;j<n;j++)grove(x+(j+.5-n/2)*d/n,z,y+.82,j)
 }
 return true;
};

