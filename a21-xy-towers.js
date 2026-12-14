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
  // A20 only. Taipei Nanshan Plaza, MJD 27998 (completion photography) and
  // TW Architect, 臺北南山廣場的結構挑戰: the principal section narrows
  // east-west 55→31 m but widens north-south 50→58 m from 5F to 48F.
  // Separately articulated north/south returns project beyond those axes.
  // Floor registration, ornamental screen and glazing tones are estimates.
  const obs=0x25323f,alu=0xb9c6ce,rim=0x8996a4,seam=0x526273,cool=0x34485e,
    glass=0x435d75,mirror=0x627e92,silver=0x929baa,sky=0x779aaf,shade=0x1c2b3b,
    topGlass=0x6c8fa6,stone=0xaaaeb0,warm=0xd2b185,trim=0x8f7459;
  const v=(x,z,h)=>V(pt(x,z),h),clamp=t=>Math.max(0,Math.min(1,t));
  function board(a,b,c,d,col,m=0){q.quad(col,a,b,c,d,m)}
  function join(A,B,u){return A.map((x,i)=>x+(B[i]-x)*u)}
  function strip(A,B,C,D,t,u,col,m=0){
   board(join(A,D,t),join(B,C,t),join(B,C,u),join(A,D,u),col,m)
  }
  // Use a true shallow arc on the broad east/west glazing. The forty-one
  // standard pitches remain 4.8 m high, independent of the inclined skin.
  function section(h){
   const f=clamp((h-24.4)/210),g=clamp((24.4-h)/24.2);
   return [27.5-12*f+2.3*g,25+4*f+.53*g,7.30+.12*f,30.47-.2*f,27.1-2.15*f,10.46-.46*f]
  }
  const outline=h=>{const [x,z,s,r,d,e]=section(h);
   return w([[-x,-z],[-e,-r],[-s,-d],[s,-d],[e,-r],[x,-z],[x,z],[e,r],[s,d],[-s,d],[-e,r],[-x,z]])};
  const bow=(a,h)=>.45*(1-a*a)*clamp((h-.2)/24.2);
  const GF=(sign,u,h,e=0)=>{const [x,z]=section(h);return v(sign*(x+bow(u,h)+e),u*z,h)};
  for(const sign of [-1,1]){
   const F=(u,h,e=0)=>GF(sign,u,h,e),N=32;
   function pane(col,u,r,a,t,e=0,m=0){board(F(u,a,e),F(r,a,e),F(r,t,e),F(u,t,e),col,m)}
   const zones=[[.2,24.4,4],[24.4,221.2,41],[221.2,234.4,3]];
   for(const [a,t,n] of zones){
    const high=a>211,base=a===.2;
    const dh=(t-a)/n;
    for(let j=0;j<N;j++){
     const u=j*2/N-1,r=(j+1)*2/N-1;
     if(base){
      const lower=u=>{const p=F(u,.2),gy=groundAt(p[0],p[2]);p[1]=Math.min(Y,Number.isFinite(gy)?gy:Y)-.32;return p};
      board(lower(u),lower(r),F(r,.2),F(u,.2),seam)
     }
     for(let l=0;l<n;l++){
      const hi=a+(l+1)*dh,lo=hi-dh,cut=hi-(high?.32:base?1.05:1.08);
      const seed=(l*239+j*11+sign*13+310)%29;
      // Broad areas of reflected sky, slight panel-to-panel variation.
      const tint=high?0x92b1bf:base?cool:seed===1?0x95a2a8:
       hi<87?seed%5===0?mirror:glass:seed%6===0?glass:seed%3===0?0x8096a3:mirror;
      pane(tint,u,r,lo,cut,0,2);
      pane(high?mirror:obs,u,r,cut,hi,0,2);
      pane(high?alu:seam,u,r,hi-.119,hi,.08);
      if(!base){
       pane(rim,u,r,cut-.048,cut+.027,.092);
       if(high)pane(alu,u,r,lo+.21,lo+.29,.09)
      }
     }
     const d=(j%4===0?.0065:.005),depth=j%4===0?.249:.174;
     pane(high?alu:obs,u,u+d,a,t,depth);
     if(!high)pane(j%4===0?alu:rim,u+d,u+d+.0029,a,t,depth);
     board(F(u,a,.011),F(u,a,depth),F(u,t,depth),F(u,t,.011),obs);
     if(base&&j%4===0)pane(seam,u,u+.014,a,t,.245)
    }
    for(const u of [-1,1])pane(alu,u,u-Math.sign(u)*.011,a,t,.22);
   }
  }
  // Keep the end returns separate, rather than a full-width rectangular
  // prism. Opaque louver fields sit between recessed blue-black reveals.
  for(const [a,t,n] of [[.2,24.4,4],[24.4,120.4,20],[120.4,139.6,4],[139.6,197.2,12],[197.2,221.2,5]]){
   const r=outline(a),s=outline(t);
   for(let i=0;i<12;i++){
    if(i===5||i===11)continue;
    const j=(i+1)%12,A=r[i],B=r[j],C=s[j],D=s[i];
    const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),
      P=(u,h,o=0)=>{const p=mix(mix(A,B,u),mix(D,C,u),(h-a)/(t-a));return [p[0]+o*dz/L,Y+h,p[1]-o*dx/L]},
      put=(color,u,b,l,v,o=.08,m=0)=>board(P(u,l,o),P(b,l,o),P(b,v,o),P(u,v,o),color,m);
    const slot=i===2||i===8,crease=i%6===1||i%6===3,feet=a===.2;
    if(crease)put(shade,0,1,a,t,0,2);
    if(feet){
     const low=p=>{const g=groundAt(...p);return [p[0],Math.min(Y,Number.isFinite(g)?g:Y)-.32,p[1]]};
     board(low(A),low(B),P(1,.2),P(0,.2),seam)
    }
    const dh=(t-a)/n;
    if(slot){
     const h1=.067,h2=1-h1;
     // Panel breaks formed in the surface, not overlaid above a duplicate
     // dark sheet (important at oblique city-view camera distances).
     put(shade,0,h1,a,t);put(shade,h2,1,a,t);
     for(let l=0;l<n;l++){
      const h=a+l*dh,top=h+.76*dh;
      if(!feet||l>0){
       put(silver,h1,h2,h,top);
       put(shade,h1,h2,top,h+dh);
       for(let k=1;k<5;k++){const y=h+k*.15*dh;put(rim,h1,h2,y-.037,y+.035,.17)}
       put(alu,h1,h2,top-.10,top,.19);
      }else{
       put(glass,h1,h2,h,h+dh,.08,2);
       for(let u=0;u<6;u++)put(rim,.10+u*.13,.11+u*.13,h,top+.25,.21)
      }
     }
     for(const u of [.025,.934])put(obs,u,u+.041,a,t,.23);
    }else if(crease){
     put(obs,0,1,a,t,.05);
     for(let l=0;l<n;l++){
      const h=a+l*dh;
      put(seam,.1,.94,h+.25,h+.72*dh,.08);
     }
     put(rim,i%6===1?.02:.87,i%6===1?.13:.98,a,t,.16)
    }else{
     const N=8;
     for(let l=0;l<n;l++){
      const h=a+l*dh,top=h+dh;
      put(l%4===2?mirror:glass,0,1,h,top-1.25,0,2);
      put(obs,0,1,top-1.25,top,0,2);put(seam,0,1,top-.14,top-.024,.068);
     }
     for(let m=0;m<N;m++){
      const u=m/N;
      put(m%2?seam:rim,u,u+.0085,a,t,.12)
     }
     if(a===197.2){
      const c=i%6===0?0:1;
      board(P(c,t,.143),P(1-c,t,.143),P(1-c,a,.143),P(1-c,a+.28,.143),sky,2);
      board(P(c,t-.4,.18),P(c,t,.18),P(1-c,a+.39,.18),P(1-c,a,.18),alu);
      for(let m=1;m<N;m++){
       const u=m/N,lo=t-(t-a)*u;
       put(rim,Math.min(c+(1-2*c)*u,.991),Math.min(c+(1-2*c)*u+.008,1),lo,t,.19)
      }
     }
     put(alu,0,.018,a,t,.24);put(rim,.974,1,a,t,.21)
    }
   }
  }
  cap(outline(221.2),221.2,seam);
  // Folded crest: a central grid-wrapped sky lobby and light through the
  // final screen, with no opaque roof spanning both fins.
  const headY=234.4,N=32;
  for(const sign of [-1,1]){
   const H=(h,z,offset=0)=>v(sign*(15.5-2.83*clamp((h-headY)/37.6)+offset),z,h);
   const leaf=h=>{const t=clamp((h-221.2)/13.2),[x,z]=section(h);
    return w([[sign*(7.43+1.18*t),-24.94-t*2.45],[sign*(10.06+.37*t),-30.23],[sign*x,-z],[sign*x,z],[sign*(10.06+.37*t),30.23],[sign*(7.43+1.18*t),24.94+t*2.45]])};
   const A=leaf(221.2),B=leaf(headY);
   for(let j=0;j<6;j++){
    if(j===2)continue;const k=(j+1)%6;
    board(V(A[j],221.2),V(A[k],221.2),V(B[k],headY),V(B[j],headY),j===5?shade:0x92b1bf,2);
    for(let l=1;l<=3;l++){
     const d=l/3;strip(V(A[j],221.2),V(A[k],221.2),V(B[k],headY),V(B[j],headY),d-.019,d,rim)
    }
   }
   cap(B,headY,seam);
   // Visually open aluminum lattice around the crown. Night-black backing
   // is confined to the solid service floor, not the upper truss bays.
   for(let j=0;j<N;j++){
    const z=-29+58*j/N,t=z+58/N;
    board(H(headY,z),H(headY,t),H(239.4,t),H(239.4,z),j%3?mirror:cool,2);
    if(j===0||j===N-1)board(H(239.4,z),H(239.4,t),H(271.4,t),H(271.4,z),cool,2);
    const g=j%4===0?.215:.125;
    board(H(headY,z,.16),H(headY,z+g,.16),H(272,z+g,.16),H(272,z,.16),j%4===0?alu:seam);
    board(H(headY,z,-.29),H(headY,z,.16),H(272,z,.16),H(272,z,-.29),obs)
   }
   for(const top of [239.4,244,248.6,253.2,257.8,262.4,267,272]){
    const W=top===272?.64:top===253.2?.56:.28;
    board(H(top-W,-29),H(top-W,29),H(top,29),H(top,-29),top===272?alu:seam);
    board(H(top,-29),H(top,29),H(top,29,-.75),H(top,-29,-.75),rim);
   }
   for(let j=0;j<8;j++){
    const a=-28.7+j*7.175,c=a+7.175,h=j%2?249:239.6,t=j%2?239.6:249;
    board(H(h,a,-.44),H(h+.6,a,-.44),H(t+.6,c,-.44),H(t,c,-.44),obs);
   }
   for(let s of [-1,1]){
    const blade=h=>{
     const f=clamp((h-headY)/37.6);
     return w([[sign*(8.61+.95*f),s*27.39],[sign*(10.43-.7*f),s*30.23],[sign*(15.5-2.83*f),s*29],[sign*(15.5-2.83*f),s*26.7]])};
    const r=blade(headY),d=blade(271.58);
    skin(r,d,headY,271.58,i=>i===0?obs:i===1?glass:mirror,(put,L,i)=>{
     put(alu,0,Math.min(.16,.16/L),headY,271.58,.14);
     if(i===1||i===0)for(let l=1;l<8;l++)put(seam,0,1,headY+l*4.61,headY+l*4.61+.22,.07)
    });
    ledge(d,d,271.58,272,alu);
   }
  }
  const core=get(1339257445),roof=get(1339257444);
  const corset=(r,a,t,n)=>{
   skin(r,r,a,t,0x88a5bb,(put,L,i)=>{
    if(L<1)return;
    const count=Math.round(L/1.76);
    for(let j=0;j<count;j++)put(j%3?seam:alu,j/count,j/count+.112/L,a,t,.09);
    for(let j=1;j<=n;j++){
     const h=a+j*(t-a)/n;
     put(obs,0,1,h-.66,h,.08);put(rim,0,1,h-.155,h,.115)
    }
   });cap(r,t,rim)
  };
  corset(core,221.2,246.6,5);
  corset(roof,246.6,252.5,2);
  slab(box(0,-.85,10.65,16.1),252.48,253.1,seam);
  for(let i=0;i<5;i++)slab(box(0,-6.9+i*3.12,9.86,1.61),253.1,253.31,rim);
  // Fasten both crown skins to the roof with opposed triangular stays.
  for(const sx of [-1,1])for(const sz of [-1,1]){
   const bars=[[8.16,223.6,13.67,245.2],[8.15,246.25,14.42,241.1],[6.44,251.8,12.95,265.9]];
   for(const [x,y,u,h] of bars){
    const P=(a,t,b)=>v(sx*a,sz*(b?11.44:16.88),t),m=y>250;
    board(P(x,y,m),P(u,h,m),P(u,h+.47,m),P(x,y+.47,m),rim);
    board(P(x,y,m),P(u,h,m),P(u-.31,h,m),P(x-.31,y,m),obs);
   }
  }
  // East cultural entrance. The upper shell is opaque folded aluminum on
  // the two sides and a glazed lantern facing Songren Road.
  const art=get(446150951),joiner=get(1339257671),center=mid(art),under=sc(art,.78,.68,center);
  podium(joiner,.22,15.95,3,glass,dark,rim,true);
  const lips=art.map((p,i)=>V(p,[15.15,16.7,20.3,21.65,23.7,23.7,20.3,16.7,15.15][i])),apex=V(pt(66,-1.3),19.9);
  for(let i=0;i<art.length;i++){
   const j=(i+1)%art.length,A=V(under[i],.2),B=V(under[j],.2),C=lips[j],D=lips[i];
   const base=p=>{const h=groundAt(...p);return [p[0],Math.min(Y,Number.isFinite(h)?h:Y)-.32,p[1]]};
   board(base(under[i]),base(under[j]),B,A,seam);
   const gl= i===4||i===3||i===5,low=join(A,D,.58),high=join(B,C,.58);
   if(gl){
    board(A,B,C,D,i===4?0x6f655d:cool,2);
    const R=(u,t,d=0)=>{const p=join(join(A,B,u),join(D,C,u),t);return [p[0]+C0*d,p[1],p[2]+S*d]};
    const C0=cos(theta);
    const fill=(col,u,b,l,h,e)=>board(R(u,l,e),R(b,l,e),R(b,h,e),R(u,h,e),col);
    if(i===4){
     for(let n=0;n<8;n++){
      const x=n/8;
      fill(n%3?0x8d7b6b:trim,x,x+.125,.029,.48,.075);
      if(n===1||n===6)fill(warm,x+.012,x+.11,.21,.41,.096);
      fill(obs,x,x+.006,0,1,.19)
     }
     fill(shade,.31,.69,0,.18,.27);fill(alu,.495,.505,0,.18,.31);
     fill(trim,0,1,.865,1,.13);
     for(let k=1;k<6;k++)fill(k===3?warm:seam,0,1,k*.145,k*.145+.008,.21);
     fill(dark,0,1,.493,.54,.43);
     for(let k=0;k<9;k++)fill(k%2?stone:trim,k/9,(k+1)/9,.979,.99,.34)
    }
    for(const u of [0,.977])fill(rim,u,u+.023,0,1,.27)
   }else{
    q.tri(i%2?grey:stone,A,B,low);q.tri(i%2?0xc2c9cd:rim,B,high,low);
    board(low,high,C,D,i%2?pale:stone);
    for(let k=0;k<8;k++){
     const t=k/8,offset=p=>[p[0],p[1],p[2]+(i<4?-.038:.038)];
     board(offset(join(A,B,t)),offset(join(A,B,t+.003)),offset(join(D,C,t+.003)),offset(join(D,C,t)),rim)
    }
   }
   q.tri(i%2?pale:alu,D,C,apex)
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

