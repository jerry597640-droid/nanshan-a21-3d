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
    // Keep the curtain wall and its projecting fins in the same depth
    // class. A polygon-offset backing plate can swallow them at distance.
    const curtain=(col,a,b,h,u,offset)=>put(col,a,b,h,u,offset,2);
    fn(curtain,L,i,P);
    const dh=(t-h)/n;
    for(let k=0;k<n;k++){
     const bottom=h+k*dh;
     for(let panel=0;panel<6;panel++){
      const tint=[0x418990,0x2f737c,0x408087,0x347882][(panel*5+k+Math.floor(t/33)+i)%4];
      put(tint,panel/6+.001,(panel+1)/6-.001,bottom+.035,bottom+dh-.94,.043,2)
     }
     put(sea,0,1,bottom+dh-.95,bottom+dh-.52,.14,2);
    }
    for(const u of [.09,.32,.68,.91]){
     put(sea,u-.017,u+.017,h,t,.21,2);put(edge,u-.012,u+.012,h,t,.23,2);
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
    // Split relief curls on all 32 ruyi ornaments. Profile and champagne
    // edge are visual studies; glass, plinth and the 508 m spire stay put.
    for(const sign of [-1,1]){
     const curl=(i,b,d)=>{
      const r=.94-.037*i+b,a=(i/18*1.66-.52)*PI;
      return P(sign*(1.69+cos(a)*r),t-.02+sin(a)*r,d)
     };
     for(let i=0;i<18;i++){
      q.quad(pale,curl(i,.097,.39),curl(i+1,.097,.39),curl(i+1,-.095,.39),curl(i,-.095,.39),2);
      q.quad(slate,curl(i,.097,.39),curl(i+1,.097,.39),curl(i+1,.097,.19),curl(i,.097,.19))
     }
     const p=(i,h)=>P(sign*(.3+i*.087),t-.61-.73*Math.sin(i*PI/10)+h,.33);
     for(let i=0;i<10;i++)q.quad(grey,p(i,0),p(i+1,0),p(i+1,.18),p(i,.18));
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
    for(const r of [3.1,5.94,6.36]){
     q.quad(edge,coin(i,r,.805),coin(i+1,r,.805),coin(i+1,r+.105,.805),coin(i,r+.105,.805),2);
    }
    q.quad(dark,coin(i,1.86,.72,true),coin(i+1,1.86,.72,true),coin(i+1,1.86,-1.7,true),coin(i,1.86,-1.7,true));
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
   return [27.5-12*f+2.3*g,25+4*f+.53*g,7.30+.12*f+2.238*clamp((h-207.35)/13.85),30.47-.2*f,27.1-.24*f,10.46-.46*f]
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
  // Reflected light and mullion lines on the narrow ends are drawn as
  // adjoining panels, not a stack of coincident dark glass sheets.
  const frost=0xbddded,chrome=0xdce7f0,reflect=0x93aec6,lapis=0x57749c,
    dusk=0x344968,foil=0xb2b8c8,crown=0x7a9cc3;
  function beam(A,B,r,col){
   // Prismatic rails hold their apparent thickness from both street and roof.
   const dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],
    l=Math.hypot(dx,dy,dz),n=Math.hypot(dx,dz);
   if(l<.001)return;
   const H=n>1e-5?[dz/n,0,-dx/n]:[1,0,0],
    K=[(H[1]*dz-H[2]*dy)/l,(H[2]*dx-H[0]*dz)/l,(H[0]*dy-H[1]*dx)/l];
   const pt=(p,u,w)=>p.map((a,i)=>a+r*(H[i]*u+K[i]*w));
   const ring=p=>[pt(p,-1,-1),pt(p,1,-1),pt(p,1,1),pt(p,-1,1)];
   const a=ring(A),b=ring(B);
   for(let i=0;i<4;i++){const j=(i+1)%4;board(a[i],a[j],b[j],b[i],col)}
   board(...a,col);board(...b,col)
  }
  for(const [a,t,n] of [[.2,24.4,4],[24.4,120.4,20],[120.4,197.2,16],[197.2,206.8,2],[206.8,221.2,3]]){
   const r=outline(a),s=outline(t);
   for(let i=0;i<12;i++){
    if(i===5||i===11)continue;
    const j=(i+1)%12,A=r[i],B=r[j],C=s[j],D=s[i];
    const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),
      P=(u,h,o=0)=>{const p=mix(mix(A,B,u),mix(D,C,u),(h-a)/(t-a));return [p[0]+o*dz/L,Y+h,p[1]-o*dx/L]},
      put=(color,u,b,l,v,o=0,m=0)=>board(P(u,l,o),P(b,l,o),P(b,v,o),P(u,v,o),color,m);
    const slot=i===2||i===8,crease=i%6===1||i%6===3,feet=a===.2;
    if(feet){
     const low=p=>{const g=groundAt(...p);return [p[0],Math.min(Y,Number.isFinite(g)?g:Y)-.32,p[1]]};
     board(low(A),low(B),P(1,.2),P(0,.2),seam)
    }
    const dh=(t-a)/n;
    if(slot){
     const u=.051,r=1-u;
     put(shade,0,u,a,t);put(shade,r,1,a,t);
     for(let l=0;l<n;l++){
      const h=a+l*dh,top=h+.744*dh;
      if(h>211.4){put(shade,u,r,h,h+dh);continue}
      if(feet&&!l){
       put(glass,u,r,h,h+dh,0,2);
       for(let k=0;k<6;k++)put(rim,.10+k*.13,.11+k*.13,h,h+dh,.18);
       continue;
      }
      // Silver fluted panels, narrow black reveal, shaded upper transom.
      put(foil,u,r,h,top-.14);put(chrome,u,r,top-.14,top);
      put(shade,u,r,top,top+.16);put(obs,u,r,top+.16,h+dh);
      for(let k=1;k<7;k++){
       const y=h+(top-h)*k/7;put(k%2?rim:silver,u,r,y-.042,y+.044,.078)
      }
      for(let k=0;k<4;k++)put(seam,.13+.203*k,.138+.203*k,top+.1,h+dh,.09)
     }
     for(const u of [.01,.968])put(seam,u,u+.022,a,t,.148);
    }else if(crease){
     for(let l=0;l<n;l++){
      const h=a+l*dh,d=h+.74*dh;
      put(silver,0,1,h,d);put(obs,0,1,d,h+dh)
     }
     put(shade,i%6===1?.71:0,i%6===1?1:.29,a,t,.12);
     put(rim,i%6===1?.02:.91,i%6===1?.09:.98,a,t,.19)
    }else{
     const N=feet?10:a===24.4?8:5;
     for(let l=0;l<n;l++){
      const h=a+l*dh,top=h+dh,cut=h+dh*.51;
      for(let k=0;k<N;k++){
       const u=k/N,r=(k+1)/N,seed=(k*3+l*13+i*11)%17;
       const gl=h<94?seed%3?lapis:crown:h<143?seed%4?reflect:crown:
        seed===1?frost:seed%3===0?crown:lapis;
       put(gl,u,r,h,cut,0,2);put(h<140?cool:dusk,u,r,cut,top-.19,0,2);
       put(obs,u,r,top-.19,top);
       put(rim,u,r,cut-.046,cut+.05,.104)
      }
     }
     for(let k=1;k<N;k++){
      const u=k/N;
      put(obs,u-.012,u+.011,a,t,.125);put(silver,u+.011,u+.019,a,t,.18)
     }
     if(t===221.2){
      // The silver seams meet the exterior high, then drop towards the slot.
      const c=i%6===0?0:1,d=1-c,U=u=>c+(d-c)*u,
       F=(u,h,e=.255)=>P(U(u),h,e),base=u=>t-13.85*u;
      for(let k=0;k<4;k++){
       const u=k/4,p=(k+1)/4;
       if(k===0)q.tri(crown,F(u,t),F(p,base(p)),F(p,t),2);
       else board(F(u,base(u)),F(p,base(p)),F(p,t),F(u,t),k===3?crown:reflect,2);
       if(k>0)beam(F(u,base(u),.31),F(u,t,.31),.062,seam);
      }
      beam(F(0,t,.36),F(1,base(1),.36),.148,chrome)
     }
     for(const u of [0,1])beam(P(u,a,.172),P(u,t,.172),.122,chrome);
    }
   }
  }
  cap(outline(221.2),221.2,shade);
  // North–south end returns: the two leaf tips occupy only their own
  // narrow strips at 272 m. Inner edges and outer edges both run inward.
  const headY=234.4,N=32;
  function outer(h){return h<=headY?section(h)[0]:15.5-2.83*(h-headY)/37.6}
  function inner(h){return h<=headY?9.65-.12*(h-221.2)/13.2:9.53-.59*(h-headY)/37.6}
  for(const sign of [-1,1]){
   const H=(h,z,offset=0)=>v(sign*(outer(h)+offset),z,h);
   const leaf=h=>{
    const [x,z]=section(h),u=inner(h),a=10.03-.27*(h-221.2)/13.2;
    return w([[sign*u,-26.86],[sign*a,-30.23],[sign*x,-z],[sign*x,z],[sign*a,30.23],[sign*u,26.86]])};
   const A=leaf(221.2),B=leaf(headY);
   board(V(A[5],221.2),V(A[0],221.2),V(B[0],headY),V(B[5],headY),cool,2);
   cap(B,headY,seam);
   for(const s of [-1,1]){
    const L=(u,h,o=0)=>{
     const t=clamp((h-221.2)/13.2),z=section(Math.min(headY,h))[1],l=inner(h);
     const sx=l+.24+.14*(1-t),end=outer(h);
     return v(sign*(sx+(end-sx)*u),s*(30.23+(z-30.23)*u+o),h)
    };
    const E=(h,z)=>v(sign*inner(h),s*z,h);
    // Both faces of the narrow wedge meet the full-width glazed screens.
    const breaks=[221.2,225.6,230,234.4,239.4,244,248.6,253.2,257.8,262.4,267,272];
    for(let j=1;j<breaks.length;j++){
     const a=breaks[j-1],t=breaks[j],solid=a<239.4,
      low=solid?reflect:lapis,high=solid?crown:dusk;
     board(E(a,26.86),L(0,a),L(0,t),E(t,26.86),rim);
     if(a>=headY){
      board(E(a,26.86),H(a,s*26.86),H(t,s*26.86),E(t,26.86),cool,2);
      board(H(a,s*26.86),H(a,s*29),H(t,s*29),H(t,s*26.86),dark,2)
     }
     for(let k=0;k<4;k++){
      const u=k/4,r=(k+1)/4;
      board(L(u,a),L(r,a),L(r,t-.27),L(u,t-.27),k===0||k===3?low:high,2);
      board(L(u,t-.27),L(r,t-.27),L(r,t),L(u,t),j===11?chrome:obs)
     }
     for(let k=0;k<=4;k++){
      const u=k/4,heavy=k===0||k===4;
      beam(L(u,a,.116),L(u,Math.min(t,271.985),.116),heavy?.12:.055,heavy?chrome:seam)
     }
    }
    const narrowEnd=h=>[E(h,26.86),L(0,h),L(1,h),H(h,s*26.86)];
    board(...narrowEnd(272),alu)
   }
   // Visually open aluminum lattice around the crown. Night-black backing
   // is confined to the solid service floor, not the upper truss bays.
   for(let j=0;j<N;j++){
    const z=-29+58*j/N,t=z+58/N;
    board(H(headY,z),H(headY,t),H(239.4,t),H(239.4,z),j%3?mirror:cool,2);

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
  }
  // Stepped roof behind the end glazing follows OSM parts 1339257445/44.
  // The final glazed bay, rails and stays are visual reconstruction of
  // the supplied street photograph, not new occupiable floors or decks.
  const core=get(1339257445),roof=get(1339257444);
  const corset=(r,a,t,n)=>{
   skin(r,r,a,t,reflect,(put,L,i)=>{
    if(L<1)return;
    const count=Math.round(L/1.76);
    for(let j=0;j<count;j++)put(j%3?seam:alu,j/count,j/count+.112/L,a,t,.09);
    for(let j=1;j<=n;j++){
     const h=a+j*(t-a)/n;
     put(obs,0,1,h-.66,h,.08);put(rim,0,1,h-.155,h,.115)
    }
   });cap(r,t,rim)
  };
  corset(core,221.2,246.6,5);corset(roof,246.6,252.5,2);
  slab(box(0,-.85,10.65,16.1),252.48,253.1,seam);
  for(let i=0;i<5;i++)slab(box(0,-6.9+i*3.12,9.86,1.61),253.1,253.31,rim);
  const paneTints=[frost,0xaacfe4,frost,0x91b7d7,0x83aac8,0x719bc1,lapis,dusk,0x6f9ab8];
  for(const end of [-1,1]){
   // Setback glazing in front of the roof core: nine bands in eight bays.
   const f=(x,h,d=0)=>v(x,end*(24.27+d),h),w0=6.90;
   for(let row=0;row<9;row++){
    const h=221.2+4*row,t=h+4;
    for(let k=0;k<8;k++){
     const x=-w0+k*w0/4,r=x+w0/4;
     board(f(x,h),f(r,h),f(r,t),f(x,t),paneTints[row],2)
    }
    beam(f(-w0,t-.135,.136),f(w0,t-.135,.136),row===2||row===6?.129:.097,seam)
   }
   for(let k=0;k<=8;k++){
    const x=-w0+k*w0/4;
    beam(f(x,221.2,.172),f(x,257.24,.172),k%4===0?.105:.073,seam)
   }
   beam(f(-w0,221.4,.18),f(w0,221.4,.18),.175,obs);
   const capBack=(x,h)=>v(x,end*12.34,h);
   board(f(-w0,257.2),f(w0,257.2),capBack(w0,257.2),capBack(-w0,257.2),rim);
   for(const sx of [-1,1]){
    const x=sx*w0;
    board(f(x,221.2),capBack(x,221.2),capBack(x,257.2),f(x,257.2),glass,2);
    for(let j=0;j<10;j++){
     const h=221.2+j*4;
     beam(f(x,h),capBack(x,h),.084,seam)
    }
    // Visible daylight between glass box and leaves. Open alternating
    // struts lead to the two silver high stays on each of the four corners.
    const left=h=>f(x,h,.03),right=h=>v(sx*(inner(h)+.11),end*27.52,h);
    for(let j=0;j<5;j++){
     const h=242.6+j*2.28;beam(j%2?right(h):left(h),j%2?left(h+2.28):right(h+2.28),.205,obs)
    }
    beam(left(256.87),right(264.94),.126,alu);
    beam(left(253.24),right(261.24),.103,seam);
    beam(f(x,257.18),v(sx*11.42,end*19.5,263.3),.12,seam);
    beam(f(x,223.2),right(228.2),.137,obs)
   }
  }
  // Pair of recessed glazed screens. Trim is anchored to the folded
  // envelope rather than a second rectangular footprint over the plaza.
  for(const side of [-1,1]){
   const at=(x,h,d=0)=>v(x,side*(section(h)[4]+d),h);
   for(let i=0;i<8;i++){
    const x=(i-4)*1.59,t=x+1.58;
    board(at(x,.28,.215),at(t,.28,.215),at(t,3.53,.215),at(x,3.53,.215),i%3?cool:mirror,2);
    beam(at(x,.25,.248),at(x,3.62,.248),.047,chrome);
    if(i>=2&&i<6)beam(at(x+(i%2?.18:1.38),.93,.36),at(x+(i%2?.18:1.38),1.78,.36),.035,warm)
   }
   // Visible soffit and interior luminaires under the deep reveal.
   board(at(-6.38,3.72,1.77),at(6.38,3.72,1.77),at(6.38,3.79,1.77),at(-6.38,3.79,1.77),0xefce93,93);
   for(let j=0;j<8;j++){
    const x=(j-4)*1.59;
    board(at(x+.09,3.05,.259),at(x+1.49,3.05,.259),at(x+1.49,3.44,.259),at(x+.09,3.44,.259),j%3?0x76634b:0x866e52,93);
    board(at(x+.09,.33,.259),at(x+1.49,.33,.259),at(x+1.49,3.02,.259),at(x+.09,3.02,.259),j%2?0x394e56:0x405665,93)
   }
   beam(at(-6.45,3.58,.26),at(6.45,3.58,.26),.1,alu);
   for(const [y,col] of [[3.98,frost],[3.74,trim]])beam(at(-6.64,y,1.78),at(6.64,y,1.78),.074,col);
   for(let j=0;j<8;j++){
    const x=(j-4)*1.65;
    board(at(x,3.94,.18),at(x+1.65,3.94,.18),at(x+1.65,3.85,1.76),at(x,3.85,1.76),0x96c3d4,91);
    beam(at(x,3.94,.18),at(x,3.85,1.76),.047,rim);
    if(j%2===0)beam(at(x,4.9,.2),at(x,3.85,1.76),.037,chrome)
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
 // Articulated balcony faces and bronze fascia at the upper retail reveal.
 for(const side of [-1,1]){
  const p=(x,y)=>V(pt(x,-2.95+side*18.28),y);
  for(let j=0;j<32;j++){
   const x=-135.35+j*2;
   q.quad(0x79a6b7,p(x,21.15),p(x+1.98,21.15),p(x+1.98,22.35),p(x,22.35),91);
   q.quad(stone,p(x,21.05),p(x+.072,21.05),p(x+.072,22.4),p(x,22.4))
  }
  for(const [h,c] of [[21,bronze],[22.35,pale]])q.quad(c,p(-135.35,h),p(-71.35,h),p(-71.35,h+.11),p(-135.35,h+.11))
 }
 const garden=get(1339257455);
 podium(garden,20.95,31,2,blue,slate,stone);
 for(const [x,z,y,d,s] of [[-104,25.8,31,54,1],[-102,-23.44,20.95,62,1],[-50,-11.66,20.95,32,1]]){
  slab(box(x,z,d,1.9),y,y+.72,stone);slab(box(x,z,d-.18,1.71),y+.71,y+.92,0x597445);
  const n=Math.floor(d/5);for(let j=0;j<n;j++)grove(x+(j+.5-n/2)*d/n,z,y+.82,j)
 }
 return true;
};

