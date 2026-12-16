/* Yuanshan Expo Park | native A21 batch extension. Source boundaries: © OpenStreetMap contributors (ODbL).
   Exterior studies after Taipei Expo Foundation, DORTS and Taipei Travel. Non-survey visual details, not a structural model.
   No photographs, map tiles, or commercial meshes included. All heights local to the active ground surface. */
(()=>{
'use strict';
const PI=Math.PI,{sin,cos,hypot,min,max,sqrt}=Math,range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),
 lerp=(p,q,t)=>p.map((a,i)=>a+(q[i]-a)*t),mid=(a,b)=>lerp(a,b,.5),P=(p,y)=>[p[0],y,p[1]],
 avg=r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]),
 dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),clamp=(x,l=0,h=1)=>max(l,min(h,x)), sq=x=>x*x,
 edges=(r,f)=>r.forEach((p,i)=>f(p,r[(i+1)%r.length],i)),ring=(n,c,w,d)=>range(n,i=>[c[0]+w*cos(i*2*PI/n),c[1]+d*sin(i*2*PI/n)]);
const shell=0xb8bbba,ivory=0xe3e2da,steel=0x94a1a5,shade=0x52646a,ash=0x827e75,glass=0x486f79,light=0x74969b,night=0x243c49,cap=0xb3ada2,
 white=0xf2f0e9,gray=0x98a2ae,navy=0x294664,pale=0xb9c3c4,blue=0x4473a2,mint=0x62a59d,ice=0xc4ced0,brick=0xaa5141,ochre=0xd4a243;
function helpers(q,height,ground){
 const g=p=>{let v=height(...p);return Number.isFinite(v)?v:ground};
 const wall=(c,a,b,y,Y,i=0)=>q.quad(c,P(a,y),P(b,y),P(b,Y),P(a,Y),i);
 function section(c,a,b,y,Y,i=0){q.quad(c,P(a,y(a)),P(b,y(b)),P(b,Y(b)),P(a,Y(a)),i)}
 function slab(c,r,y,Y){q.solid(c,r,()=>Y,()=>y)}
 // Narrow closed triangular-section members: visible in profile as well as from above.
 function rod(c,a,b,d=.09){
  const [x,y,z]=b.map((v,i)=>v-a[i]),L=hypot(x,y,z),h=hypot(x,z);
  if(L<1e-5)return;
  const u=h>1e-6?[z/h,0,-x/h]:[1,0,0],v=[y*u[2]/L,(z*u[0]-x*u[2])/L,-y*u[0]/L],
   point=(p,j)=>p.map((n,i)=>n+d*(u[i]*cos(j*2*PI/3)+v[i]*sin(j*2*PI/3)));
  for(let j=0;j<3;j++)q.quad(c,point(a,j),point(b,j),point(b,j+1),point(a,j+1),2)
 }
 function belt(c,a,b,i=0){for(let j=0;j<a.length;j++){const k=(j+1)%a.length;q.quad(c,a[j],a[k],b[k],b[j],i)}}
 return {g,wall,section,slab,rod,belt}
}

function frame(c,a){return (x,z)=>[c[0]+x*cos(a)-z*sin(a),c[1]+x*sin(a)+z*cos(a)]}
const brown=0x764c34,wood=0xa57348,celadon=0xb6d3cb,denim=0x416c97,pink=0xb8556c,terracotta=0xcb8353,sand=0xdbb585,slate=0x424f57;
// Grand Hotel and Taipei Fine Arts Museum: exterior-only public-footprint models.
const ysPalette={brick:0x913d32,vermilion:0xa33d2f,oxide:0x733126,tile:0xb87933,bright:0xd5a34f,shadow:0x815029,teal:0x346462,stone:0xd2c4aa,ivory:0xe3dbcd,glass:0x4c5c58,dark:0x343c3c};
function newLandmark(api,{q,b,project,ground,height,groundAt,rect}){
 const r=b.ring.map(project),holes=(b.holes||[]).map(a=>a.map(project)),c=project(b.point),{g,wall,rod}=helpers(q,height||groundAt,ground);
 const D=max(g(c),...r.map(g)),Y=y=>y+D,V=(p,y)=>P(p,Y(y)),C=ysPalette;
 const extrude=(col,p,h,low,top,bottom)=>{
  q.polygon(col,p,h,t=>top(t));
  for(const a of [p,...h])edges(a,(u,v)=>q.quad(col,P(u,bottom(u)),P(v,bottom(v)),P(v,top(v)),P(u,top(u))));
 };
 const F=frame(c,b.angle), footprint=(x,z,w,d)=>rect(F(x,z),w,d,b.angle), v=(x,z,y)=>V(F(x,z),y),
  box=(col,x,z,w,d,y,h)=>extrude(col,footprint(x,z,w,d),[],h,()=>Y(h),()=>Y(y));
 if(b.variant==='yu-grand'){
  // Profile: south-facing portico, offset wings and a dominant orange glazed roof.
  // The decorative frames are contained by the public building outline.
  extrude(C.stone,r,[],5,()=>Y(5),p=>g(p)-.32);
  box(C.oxide,-3,10.3,100,52,5,8.1);
  box(C.brick,-3,10.6,93,46.5,8,50.10);
  box(C.dark,-3,10.6,91.6,45.9,48.6,51.2);
  const cap=(width,depth,at,base,h,rwidth,rdepth,up=1)=>{
   const N=48,rr=(w,d,j,k)=>[at[0]+Math.sign(j)*(w/2),at[1]+Math.sign(k)*(d/2)],
    corners=[[-1,-1],[1,-1],[1,1],[-1,1]],rows=12;
   const l=(j,t,s)=>{
    let [i,k]=corners[j],J=corners[(j+1)%4],
     b=lerp(rr(width,depth,i,k),rr(width,depth,...J),t),e=lerp(rr(rwidth,rdepth,i,k),rr(rwidth,rdepth,...J),t),
     turn=powAbs(t*2-1,5)*.70*(1-s)*(1-s),
     pass=(s*(.44+.56*s)),z=base+h*pass+turn*up;
    return v(...lerp(b,e,s),z);
   };
   // Unified warped eaves, individual lip bands, bounded procedural tile seams.
   for(let j=0;j<4;j++){
    let count=j%2?34:N;
    for(let k=0;k<count;k++){
     const t=k/count,u=(k+1)/count;
     for(let s=0;s<rows;s++){
      const a=s/rows,b=(s+1)/rows;
      const cols=[C.tile,C.bright,0xca9143,0xc28a3f,0xb57938,0xc58c42];
      q.quad(cols[(k+Math.floor(s/3)+3*j)%cols.length],l(j,t,a),l(j,u,a),l(j,u,b),l(j,t,b),2);
     }
     const a=l(j,t,0),b=l(j,u,0),drop=t=>[t[0],t[1]-.16,t[2]];
     q.quad(C.shadow,drop(a),drop(b),b,a); 
    }
    rod(C.bright,l(j,0,0),l(j,0,1),.15);
    rod(C.bright,l(j,0,1),l(j,1,1),.11);
   }
   box(C.tile,...at,rwidth,rdepth,base+h-.15,base+h+.08);
   rod(C.bright,v(at[0]-rwidth*.52,at[1],base+h+.19),v(at[0]+rwidth*.52,at[1],base+h+.19),.28);
  };
  function powAbs(a,n){return Math.abs(a)**n;}
  for(let fl=0;fl<12;fl++){
   const base=8.25+fl*3.40;
   if(base+2.7>48.9)break;
   const n=20;
   for(const side of [-1,1]){
    const z=10.6+side*23.26;
    for(let k=0;k<n;k++){
     const l=-48.06+k*4.51,r=l+3.59,shade=k%4===0?0x536766:C.glass;
     q.quad(shade,v(l,z+side*.04,base+.42),v(r,z+side*.04,base+.42),v(r,z+side*.04,base+2.68),v(l,z+side*.04,base+2.68),2);
     q.quad(C.teal,v(l,z+side*.10,base+.48),v(r,z+side*.10,base+.48),v(r,z+side*.10,base+.73),v(l,z+side*.10,base+.73));
     rod(C.stone,v((l+r)/2,z+side*.13,base+.42),v((l+r)/2,z+side*.13,base+2.67),.050);
    }
    q.quad(C.stone,v(-49.54,z+side*.11,base-.05),v(43.54,z+side*.11,base-.05),v(43.54,z+side*.11,base+.23),v(-49.54,z+side*.11,base+.23));
   }
   for(const side of [-1,1]){
    const x=-3+side*46.52;
    for(let k=0;k<10;k++){
     const a=-11.2+k*4.42,z=a+3.4;
     q.quad(C.glass,v(x+side*.05,a,base+.40),v(x+side*.05,z,base+.40),v(x+side*.05,z,base+2.68),v(x+side*.05,a,base+2.68),2);
    }
    q.quad(C.stone,v(x+side*.08,-12.64,base-.05),v(x+side*.08,33.84,base-.05),v(x+side*.08,33.84,base+.23),v(x+side*.08,-12.64,base+.23));
   }
  }
  for(const side of [-1,1])for(let k=0;k<16;k++){
   const x=k*5.87-47.1,z=10.6+side*23.72;
   rod(C.vermilion,v(x,z,7.0),v(x,z,48.7),.33);
  }
  // Stylized brackets/frieze below the main eave and smaller south entrance roof.
  box(C.teal,-3,10.6,96.5,50.0,49.3,51.3);
  for(const side of [-1,1])for(let k=0;k<33;k++){
   const x=-50+k*2.87,z=10.6+side*24.73;
   rod(k%2?C.bright:C.vermilion,v(x,z,49.45),v(x,z+side*.38,51.65),.18);
  }
  cap(101,55,[-3,10.7],51.05,14.55,52,3.1,1.1);
  box(C.oxide,-3.9,-20.85,35.8,15.15,5.0,7.9);
  for(const x of [-19.5,-12.6,-5.7,1.15,8.1,14.9])rod(C.vermilion,v(x,-26.0,5),v(x,-26.0,15.65),.59);
  q.quad(C.glass,v(-21,-14.15,7.8),v(12.7,-14.15,7.8),v(12.7,-14.15,15.1),v(-21,-14.15,15.1),2);
  box(C.teal,-3.8,-20.4,38.2,20.9,15.15,16.7);
  cap(38.9,22,[-3.8,-20.4],16.55,6.1,23,1.5,.77);
  return true;
 }
 if(b.variant==='yu-art'){
  // Art museum base preserves both mapped openings. Cantilever galleries use
  // clipped open-map geometry, suspended above dark glazing rather than infilling.
  for(const b0 of b.basePieces){
  const outer=b0.ring.map(project),cut=b0.holes.map(a=>a.map(project));
  extrude(0xe2dfd3,outer,cut,6.15,()=>Y(6.15),p=>g(p)-.27);
  edges(outer,(a,v,i)=>{
   const len=dist(a,v);if(len<3.6)return;
   for(let j=0,n=Math.ceil(len/3.4);j<n;j++){
    const p=t=>lerp(a,v,(j+t)/n),A=p(.09),B=p(.91);
    wall(i%7===0?0x2f474a:0x587074,A,B,Y(1.07),Y(5.17),2);
    rod(0xb5beb9,V(p(.5),1.07),V(p(.5),5.18),.028);
   }
  });
  }
  for(const [i,o] of b.volumes.entries()){
   const p=o.ring.map(project),k=o.holes.map(a=>a.map(project)),low=i%3===0?10.4:9.25;
   extrude(i%4===0?0xe8e4d7:0xd8d8ce,p,k,o.h,()=>Y(o.h),()=>Y(low));
   let lead=avg(p);
   // Dark ribbon and panel joints on vertical outer gallery walls.
   edges(p,(a,d,j)=>{
    const L=dist(a,d);if(L<3.7)return;const au=t=>lerp(lead,lerp(a,d,t),1.001),n=Math.min(28,Math.ceil(L/3.35));
    wall(0xaaa9a0,au(.02),au(.98),Y(low+.31),Y(low+.49));
    for(let k=1;k<n;k++)rod(0xb8b7ab,V(au(k/n),low+.77),V(au(k/n),o.h-.48),.026);
    if((i+j)%4===0)wall(0x506668,au(.09),au(.91),Y(o.h-2.45),Y(o.h-.96),2);
   });
   if(i%3===0&&k.length===0){
    const center=avg(p);
    for(let z=0;z<7;z++){const j=Math.floor(z*p.length/7),a=lerp(p[j],center,.69);
     rod(0xbabcb5,V(a,5.94),V(a,low+.12),.235)}
   }
  }
  return true;
 }
 return false;
}

function draw(api,opts){
 if(['yu-grand','yu-art'].includes(opts.b.variant))return newLandmark(api,opts);
 const {q,b,project,ground,height,groundAt,rect}=opts;
 if(!b.variant?.startsWith('yu-'))return false;
 const k=b.variant.slice(3),{g,wall,section,slab,rod,belt}=helpers(q,height||groundAt,ground),
 r=b.ring.map(project),c=project(b.point),h=b.height,
 M=(x,z)=>project([121.522+x/100860,25.07-z/110775]),D=max(g(c),...r.map(g)),H=y=>D+y,
 V=(p,y)=>P(p,H(y)),down=p=>g(p)-.3,rise=(r,y)=>r.map(p=>V(p,y)),
 solid=(color,r,y,Y)=>slab(color,r,H(y),H(Y)),foot=(color,r,Y)=>q.solid(color,r,()=>H(Y),down),
 col=(a,y,w=.23,color=shade)=>rod(color,P(a,down(a)),V(a,y),w);
 if(k==='hall'){
  // Stadium shell and exhibition hall are separate masses. The east court remains open to the sky.
  const A=-.0517,F=frame(c,A),box=(x,z,w,l)=>rect(F(x,z),w,l,A),radial=(p)=>{
   const x=p[0]-c[0],z=p[1]-c[1];let t=Infinity;
   edges(r,(a,d)=>{const X=d[0]-a[0],Z=d[1]-a[1],B=a[0]-c[0],C=a[1]-c[1],den=x*Z-z*X;
    if(Math.abs(den)<1e-7)return;
    const u=(B*z-C*x)/den,v=(B*Z-C*X)/den;if(u>=-1e-6&&u<=1.000001&&v>0)t=min(t,v)});
   return lerp(c,p,Number.isFinite(t)?t:1)
  };
  foot(cap,r,.34);
  const sides=range(120,i=>{
   let t=i*2*PI/120,x=58*Math.sign(cos(t))*Math.abs(cos(t))**.48,z=74*Math.sign(sin(t))*Math.abs(sin(t))**.48;
   let inside=F(x,z),outside=radial(inside);
   return {a:outside,p:inside,x,z,dy:10.7+5.6*clamp((-x-40)/16)*clamp((65-Math.abs(z))/16),east:x>36}
  });
  const seat=(s,u,v=0)=>V(lerp(s.p,s.a,u),1.2+u*(s.dy-1.2)+v);
  edges(sides,(a,d,j)=>{
   const x=a.a,y=d.a,at=u=>lerp(c,lerp(x,y,u),1.003);
   q.quad(ivory,V(x,.33),V(y,.33),seat(d,1),seat(a,1));
   q.quad(shade,V(a.p,.34),V(d.p,.34),seat(d,0),seat(a,0));
   if(dist(x,y)>1){
    const w=at(.13),v=at(.87);
    wall(sand,w,v,H(.5),H(6.3));wall(j%3===0?shade:ice,at(.18),at(.82),H(.53),H(4.35),2);
    for(let l=0;l<6;l++){
     const arc=i=>V(at(.5+.32*cos(i*PI/6)),4.35+1.62*sin(i*PI/6));
     q.tri(j%3===0?shade:ice,V(at(.5),4.35),arc(l),arc(l+1),2)
    }
    wall(steel,at(.015),at(.985),H(6.45),H(6.85));
    rod(ivory,seat(a,1,.3),seat(d,1,.3),.17);
   }
   const N=11;
   for(let i=0;i<N;i++){
    const R=seat(a,i/N),S=seat(d,i/N),U=seat(d,(i+1)/N),W=seat(a,(i+1)/N),
     L=[W[0],R[1],W[2]],B=[U[0],S[1],U[2]];
    q.quad(j%6===0?ash:a.x<-51?sand:i%3?ice:shell,R,S,B,L);q.quad(gray,L,B,U,W)
   }
   if(a.east&&d.east){
    const top=(s,v)=>V(lerp(s.p,s.a,v),12.7-.75*Math.abs(2*v-1));
    for(let t=0;t<2;t++){
     let p=t*.5,o=p+.5;
     q.quad(a.x>52?denim:0x83b9ce,top(a,p),top(d,p),top(d,o),top(a,o),2);
     rod(ice,top(a,p),top(d,p),.13)
    }
    for(const s of [0,1])rod(white,seat(a,s),top(a,s),.17)
   }
  });
  // Registered exhibition plan: 60 × 106 m envelope less a 10 × 31 m notch (6,050 m²
  // wall-axis proxy, not the 6,030 m² net rentable area). Pitched skylight strips and the loading annex.
  const hall=[[-35,-53],[25,-53],[25,53],[-25,53],[-25,22],[-35,22]].map(p=>F(...p));
  solid(celadon,hall,.32,8.52);
  for(let i=0;i<16;i++){
   const a=-53+106*i/16,d=-53+106*(i+1)/16,u=i<11?-35:-25;
   for(const [p,v,x,y]of [[u,-5,8.52,10.17],[-5,25,10.17,8.52]]){
    const t=(s,z,l)=>V(F(s,z),l);
    q.quad(i%3?celadon:0xbcd9d1,t(p,a,x),t(v,a,y),t(v,d,y),t(p,d,x),2);
    rod(steel,t(p,a,x+.065),t(v,a,y+.065),.092)
   }
   if(i%4===1)solid(light,box(-5,(a+d)*.5,2.4,1.8),10,10.54);
   if(i%2===0)solid(steel,box(25.08,(a+d)*.5,.24,.68),.39,8.53)
  }
  for(const z of [-53,53])q.tri(ice,V(F(z<0?-35:-25,z),8.52),V(F(-5,z),10.17),V(F(25,z),8.52));
  solid(ice,box(-1,63.4,52,20),.34,7.25);
  solid(celadon,box(-1,63.4,52.5,20.3),7.25,7.69);
  const yard=b.courtyard.map(project),awning=b.passage.map(project);
  q.polygon(0xc6bdb0,yard,[],()=>H(.387));
  solid(celadon,awning,5.73,6.26);
  for(const p of awning)rod(steel,V(p,.36),V(p,5.74),.18);
  for(let i=0;i<6;i++){
   const f=frame(F(40+(i%2?3:-3),-52+18*i),A+(i%2?-.66:.52));
   const petal=range(13,j=>{const t=j*2*PI/13;return f(4.25*cos(t),6.8*sin(t)*(.91+.25*cos(t)))});
   solid(ash,petal,.37,.91);q.polygon(i%3?0x658046:0x99774e,petal,[],()=>H(.94))
  }
  // Original west stand canopy and south score panel, without event-specific graphics.
  for(let j=0;j<14;j++){
   const z=-48+j*7;
   for(const [x,X,y,Y]of [[-80,-72,20.15,22.6],[-72,-55,22.6,19.3]]){
    q.quad(x===-80?terracotta:j%3?brown:cap,V(F(x,z),y),V(F(x,z+7),y),V(F(X,z+7),Y),V(F(X,z),Y));
    rod(ash,V(F(x,z),y-.1),V(F(X,z),Y-.1),.136)
   }
   rod(ash,V(F(-78,z),12.2),V(F(-78,z),20.63),.29)
  }
  solid(ash,box(-2,92.7,34.5,1.9),9.2,20.15);solid(0x92474a,box(-2,93.77,33,.32),11.1,19.72);
  return true
 }
 if(k==='ark'){
  // Present-day facade tint and vertical reveals; no assumption that all 2010 exhibition cladding remains.
  const u=p=>clamp((p[1]-M(0,-64)[1])/90),y=p=>H(h-8.75*u(p));
  q.solid(shade,r,p=>y(p)-.48,down);
  edges(r,(a,d,i)=>{
   const n=Math.ceil(dist(a,d)/1.35);
   for(let j=0;j<n;j++){
    let pt=t=>lerp(c,lerp(a,d,t/n),1.003),p=pt(j),v=pt(j+1);
    section((i+j)%4?wood:sand,p,v,()=>H(3.8),s=>y(s)-.46,2);
    rod(sand,P(p,g(p)-.14),P(p,y(p)-.27),.105)
   }
   section(white,a,d,p=>y(p)-.52,y,2)
  });
  q.polygon(ice,r,[],y,2);
  for(let j=0;j<17;j++){
   const z=-57+4.8*j,cross=[];
   edges(r,(a,d)=>{let t=(M(0,z)[1]-a[1])/(d[1]-a[1]);if(t>=0&&t<1)cross.push(lerp(a,d,t))});
   if(cross.length===2){const [a,d]=cross;rod(steel,P(a,y(a)+.045),P(d,y(d)+.045),.185)}
  }
  return true
 }
 if(k==='sails'||k==='maji'){
  const S=k==='sails',z0=M(0,-59)[1],hh=p=>S?H(7.35+8.45*clamp((z0-p[1])/40)*(.56+.44*sq(cos((p[0]-c[0])*.133)))):H(7.4+2.8*sq(sin((p[1]-c[1])*.049)));
  const tri=(a,d,e,n=0)=>{
   const lines=[dist(a,d),dist(d,e),dist(e,a)];
   if(n<10&&max(...lines)>6){
    const j=lines.indexOf(max(...lines)),p=[a,d,e][j],v=[d,e,a][j],w=[e,a,d][j],m=mid(p,v);
    tri(p,m,w,n+1);tri(m,v,w,n+1);return
   }
   const a3=[a,d,e].map(p=>P(p,hh(p)));
   // Clip in the roof's own plane, so changes of colour do not turn into scattered triangular patches.
   const uv=v=>v[0]+v[2]*.46-c[0],clip=(arr,x,s)=>{
    const out=[];
    edges(arr,(p,v)=>{const A=uv(p)-x,B=uv(v)-x;if(A*s>=0)out.push(p);
     if(A*B<0)out.push(lerp(p,v,A/(A-B)))});
    return out
   };
   if(!S){q.tri(celadon,...a3,2);return}
   const U=a3.map(uv);
   for(let i=Math.floor(min(...U)/2);i<=Math.floor(max(...U)/2);i++){
    const band=clip(clip(a3,2*i,1),2*i+2,-1),l=((i%11)+11)%11;
    for(let j=2;j<band.length;j++){
     let [p,v,w]=[band[0],band[j-1],band[j]];
     if(Math.abs((v[0]-p[0])*(w[2]-p[2])-(w[0]-p[0])*(v[2]-p[2]))>1e-5)
      q.tri(l===1?pink:l===5?0x84bdcc:l<4?white:celadon,p,v,w,2)
    }
   }
  };
  for(const [a,d,e] of api.triangulate(r,[]))tri(r[a],r[d],r[e]);
  edges(r,(a,d,i)=>{
   const n=max(1,Math.ceil(dist(a,d)/5));
   for(let j=0;j<n;j++){
    const p=lerp(a,d,j/n),v=lerp(a,d,(j+1)/n);
    section(white,p,v,a=>hh(a)-.49,hh,2);
    if(j%2===0)rod(steel,P(p,g(p)-.27),P(p,hh(p)),.19)
   }
  });
  if(S)for(let i=0;i<5;i++){
   const x=-117+21.95*i,z=-96.65+i*.87;
   const a=M(x,z),d=M(x+15,z+3.6),e=M(x+7,z+15),A=V(a,h),B=P(d,hh(d)),C=P(e,hh(e));
   q.tri(white,A,B,C,2);rod(steel,A,B,.135);rod(steel,A,C,.135);
   for(let j=1;j<6;j++)rod(shade,lerp(A,C,j/6),lerp(B,C,j/6),.138)
  }
  return true
 }

 if(k==='r14'){
  // R14. The scene's independent guideway and running stock are left alone. The upper deck
  // spans Kulun Street; there are no grade-level walls or supports in the cross street.
  const base=g(c),roof=b.canopy.map(project),plat=b.platform.map(project),lower=b.concourse.map(project),
   F=frame(M(-187.3,-153.6),.1395),V=(x,z,y)=>P(F(x,z),base+y);
  q.solid(steel,roof,()=>base+13.3,()=>base+12.12);
  q.solid(cap,plat,()=>base+14.65,()=>base+13.24);
  q.solid(shade,lower,()=>base+11.99,()=>base+8.15);
  q.solid(glass,lower,()=>base+11.64,()=>base+8.68);
  for(let i=-70;i<=70;i+=10){
   for(const side of [-1,1]){
    if(Math.abs(i+51.4)>7.9){
     const p=F(side*6.65,i);
     rod(shell,P(p,down(p)),V(side*6.65,i,12.27),.79)
    }
    rod(steel,V(side*4.05,i,14.6),V(side*4.05,i,19.2),.237);
    rod(white,V(side*4.05,i,17.6),V(side*7.5,i,19.31),.138)
   }
  }
  for(const side of [-1,1]){
   for(let i=-72;i<72;i+=6){
    const e=(x,y,z=i)=>V(side*x,z,y);
    q.quad(terracotta,e(8.2,19.25),e(8.2,19.25,i+6),e(0,21.58,i+6),e(0,21.58),2);
    q.quad(ivory,e(8.2,19),e(8.2,19.25),e(8.2,19.25,i+6),e(8.2,19,i+6));
    rod(wood,e(8.2,19.3),e(0,21.63),.082);
    for(let j=1;j<5;j++){
     const t=j/5,X=8.2*t,y=21.61-2.33*t;
     rod(j%2?0xa66a43:ochre,e(X,y,i),e(X,y,i+6),.026);
    }
    rod(ochre,e(8.2,19.36,i),e(8.2,19.36,i+6),.052);
    if(Math.abs(i+3)<63){
     q.quad(ochre,e(1.44,22.16),e(1.44,22.16,i+6),e(0,22.7,i+6),e(0,22.7),2);
     q.quad(shade,e(1.44,21.11),e(1.44,22.16),e(1.44,22.16,i+6),e(1.44,21.11,i+6))
    }
    if(i>=-42&&i+6<=48){
     q.quad(glass,e(8.53,8.61),e(8.53,11.81),e(8.53,11.81,i+6),e(8.53,8.61,i+6),2);
     rod(steel,e(8.53,8.55),e(8.53,11.91),.145)
    }
   }
  }
  for(const z of [-32,38]){const v=rect(F(0,z),9,11,.1395);q.solid(shell,v,()=>base+8.25,down)}
  return true
 }
 // Irimoya roof study. The lower hipped skirts and gabled top are separate, as are the
 // double eaves of the main hall and the single roof of the gateway.
 function irimoya(f,w,d,y,rise,roof=slate,base=D){
  const p=(x,z,h)=>P(f(x,z),base+h),cx=w*.34,cz=d*.36;
  const e=(i,j)=>p(i*w*.5,j*d*.5,y+.065*rise),u=(i,j)=>p(i*cx,j*cz,y+.31*rise),v=i=>p(i*cx,0,y+rise-.17);
  for(const i of [-1,1]){
   const A=e(-1,i),B=e(1,i),C=u(1,i),E=u(-1,i);
   q.quad(roof,A,B,C,E,2);q.quad(roof,E,C,v(1),v(-1),2);
   q.quad(roof,e(i,-1),e(i,1),u(i,1),u(i,-1),2);
   q.tri(ivory,u(i,-1),u(i,1),v(i));
   for(const j of [-1,1]){rod(steel,e(i,j),u(i,j),.123);rod(brown,u(i,j),v(i),.125)}
   rod(wood,A,B,.185);rod(wood,e(i,-1),e(i,1),.16);
   for(let j=1;j<21;j++){let t=j/21;rod(shade,lerp(E,C,t),lerp(v(-1),v(1),t),.061)}
  }
  rod(slate,v(-1),v(1),.181)
 }
 function pagoda(Q,A,w,l,h,up=true){
  const f=frame(Q,A),p=(x,z,y)=>V(f(x,z),y);
  foot(ash,rect(Q,w*.83,l*.82,A),1.02);solid(ivory,rect(Q,w*.67,l*.68,A),1.02,h*.652);
  const eave=(z,j)=>{const lo=j?1.16:h*.39,hi=j?h*.363:h*.617;
   for(let i=0;i<8;i++){
    const a=-.335*w+i*w*.08375,v=a+.08375*w;
    q.quad(i%4===0?glass:brown,p(a,z,lo),p(v,z,lo),p(v,z,hi),p(a,z,hi),2);
    rod(wood,p(a,z,lo),p(a,z,hi),.138)
   }
  };
  for(const side of [-1,1]){
   eave(side*l*.345,true);eave(side*l*.345,false);
   for(let i=-4;i<=4;i++){
    const x=i*w*.094;
    rod(brown,p(x,side*l*.385,1.02),p(x,side*l*.385,h*.605),.206)
   }
  }
  if(up)irimoya(f,w*.974,l*.97,h*.35,h*.176,shade);
  irimoya(f,w,l,h*.58,h*.42)
 }
 if(k==='temple'){
  const theta=-.3735,F=frame(c,theta),wing=(x,z,w,l)=>rect(F(x,z),w,l,theta);
  foot(ash,r,2.3);
  for(const [x,z,w,l]of [[-3,-29.6,31,20.4],[-1.2,29.3,35.6,19.3],[8.7,-11.8,15.5,13.5]]){
   solid(ivory,wing(x,z,w,l),2.3,7.15);
   const f=frame(F(x,z),theta);irimoya(f,w+.66,l+.56,7.06,3.25,steel)
  }
  pagoda(F(.8,7),theta-PI/2,23.7,31.8,17.6,true);
  const gate=project(b.entrance),f=frame(gate,1.57),base=g(gate),pt=(x,z,y)=>P(f(x,z),base+y);
  for(const x of [-3.7,3.7])for(const z of [-1.7,1.7]){
   const a=f(x,z);rod(brown,P(a,g(a)-.24),pt(x,z,6.6),.36)
  }
  for(const z of [-1.85,1.85]){rod(wood,pt(-4.4,z,5.9),pt(4.4,z,5.9),.34);rod(ivory,pt(-4.4,z,6.42),pt(4.4,z,6.42),.25)}
  q.solid(brown,rect(gate,7.76,4.2,1.57),()=>base+7.6,()=>base+6.1);
  irimoya(f,10.6,6.5,7.42,3.45,slate,base);return true
 }
 if(k==='arcade'){
  solid(ash,r,h-.35,h);edges(r,(p,v)=>{col(p,h-.24);rod(steel,V(p,h),V(v,h),.092)});return true
 }
 const side=k==='quarters',garden=k==='garden',east=k==='east',jizo=k==='jizo',
  y=side||garden?h-3:east?6.7:jizo?5.7:h-.42;
 foot(side||jizo?0xd9c8ab:garden?0xb7aaa1:ivory,r,y);
 edges(r,(a,d,i)=>{
  const n=Math.ceil(dist(a,d)/3.15);
  for(let j=0;j<n;j++){
   const p=t=>lerp(c,lerp(a,d,(j+t)/n),1.004);
   wall(i%4?glass:brown,p(.14),p(.86),H(y*.3),H(y*.72),2)
  }
  wall(ash,a,d,H(y),H(y+.21))
 });
 if(east){
  const f=frame(c,-.113);irimoya(f,24.1,22.35,6.61,3.95,pale);
  const rr=ring(22,c,7.5,7.5);
  edges(rr,(p,v,i)=>{q.tri(i%2?steel:shell,V(p,9.7),V(v,9.7),V(c,h))})
 }else if(side||garden||jizo)irimoya(frame(c,side?1.24:garden?1.605:1.28),side?31:garden?29:17,side?13:garden?17:8.8,y,h-y,side?steel:slate);
 else solid(steel,r,y,h);
 return true
}

function landscape(api,{q,height,project,D}){
 for(const a of D.yuanshanGround||[]){
  if(a.kind==='trees'){
   a.pts.map(project).forEach((c,i)=>{
    const y=height(...c);if(!Number.isFinite(y))return;
    const {rod,belt}=helpers(q,height,y),w=1.57+.194*(i%6),h=w*1.84;
    const lo=ring(7,c,w*.68,w*.69).map(p=>P(p,y+h*.55)),hi=ring(7,c,w,w).map(p=>P(p,y+h*.98)),
      top=ring(7,c,w*.61,w*.65).map(p=>P(p,y+h*1.35));
    rod(brown,P(c,y-.16),P(c,y+h*.82),.224);
    belt(0x415e3b,lo,hi);belt([0x537848,0x46683b,0x617b44][i%3],hi,top);
    edges(top,(p,v)=>q.tri(i%2?0x71904e:0x60884c,p,v,P(c,y+h*1.51)))
   });continue
  }
  const r=a.ring.map(project),holes=(a.holes||[]).map(s=>s.map(project)),all=[r,...holes].flat(),ys=all.map(p=>height(...p));
  if(!ys.every(Number.isFinite))continue;
  const col=({square:0xc8c5ba,wood:0x658652,grass:0x8ea76a,water:0x639091,path:0xd3cabe,paved:0xc7bfb3,sun:0xb8ae9d})[a.kind],
    g=helpers(q,height,ys[0]).g,v=p=>P(p,g(p)+.118);
  function tri(x,y,z,d=0){
   let t=[dist(x,y),dist(y,z),dist(z,x)];
   if(d>=10||max(...t)<13){q.tri(col,v(x),v(y),v(z));return}
   let j=t.indexOf(max(...t)),A=[x,y,z][j],B=[y,z,x][j],C=[z,x,y][j],m=mid(A,B);
   tri(A,m,C,d+1);tri(m,B,C,d+1)
  }
  for(let [i,j,k] of api.triangulate(r,holes))tri(all[i],all[j],all[k]);
  if(a.kind==='sun'){
   const c=avg(r),n=ring(32,c,11.5,11.5);
   edges(n,(p,d,i)=>q.tri(i%4?navy:cap,...[c,p,d].map(t=>P(t,g(t)+.23))))
  }
 }
}
const refined={"rows":[{"id":"yu-grand-hotel","name":"圓山大飯店｜宮殿式主樓","point":[121.526215025,25.078538845],"ring":[[121.5256799,25.0785577],[121.5257604,25.0785446],[121.5260043,25.0784616],[121.5259527,25.0783432],[121.5259426,25.0783197],[121.5263188,25.0781821],[121.5263184,25.0782067],[121.5263735,25.0783205],[121.5266204,25.0782328],[121.5266856,25.0781898],[121.5267127,25.0782984],[121.5268353,25.0785912],[121.5269049,25.0786885],[121.5267656,25.0787202],[121.5262375,25.078911],[121.5260023,25.078996],[121.5258947,25.0790551],[121.5258751,25.0789571],[121.5257359,25.078643]],"holes":[],"variant":"yu-grand","style":"historic","height":66.2,"levels":14,"source":"https://www.grand-hotel.org/TW/official/main.aspx?gh=TP","osm":"https://www.openstreetmap.org/way/25202548","replace":true,"photoMassMask":true,"note":"紅柱、金瓦、前方入口與重簷；僅主樓外觀，不推繪客房或密道。高度、瓦色與細節為視覺推估。","heightMethod":"公開輪廓、營運單位介紹與外觀推估","angle":-2.7622147143171056,"terrain":[121.5255999,25.0781021,0.0001,9e-05,15,13,[29.46,33.71,35.71,37.52,39.32,40.08,40.66,39.96,39.02,37.23,33.33,29.84,25.85,19.94,17.66,30.96,35.21,37.21,39.07,41.25,41.71,41.8,40.66,39.57,38.03,34.33,30.84,26.67,20.49,18.45,31.63,35.93,38.13,40.12,42.06,42.26,42.05,40.53,39.26,37.77,34.39,31.3,27.37,21.45,19.66,32.12,36.61,39.19,41.38,42.75,42.52,41.86,39.85,38.37,36.95,34.23,31.97,28.71,23.63,22.05,31.81,36.67,39.5,41.81,42.82,42.16,41.0,38.85,37.43,36.26,34.26,32.75,30.41,26.57,24.75,31.54,36.52,39.36,41.66,42.53,41.65,40.23,38.01,36.62,35.63,34.3,33.54,32.17,29.68,27.69,31.26,35.59,37.68,39.51,40.93,40.43,39.38,37.26,35.88,34.88,34.35,34.71,35.0,34.92,32.93,31.33,35.02,36.82,38.47,40.27,40.02,39.22,37.66,36.63,35.84,35.86,36.75,37.66,38.41,36.42,31.46,34.46,36.01,37.54,39.71,39.7,39.15,38.27,37.68,37.14,37.71,39.11,40.5,41.91,39.91,31.88,34.71,36.01,37.35,39.59,39.93,39.83,39.68,39.54,39.24,39.93,41.23,42.52,43.84,42.04,32.69,35.55,36.62,37.8,40.04,40.87,41.44,42.21,42.61,42.69,43.41,44.33,45.15,45.86,44.43,33.37,36.61,37.93,39.29,41.54,42.54,43.37,44.2,44.66,44.99,45.72,46.4,46.61,46.41,45.23,34.09,37.54,39.18,40.81,43.16,44.32,45.31,46.2,46.7,47.2,47.84,48.19,47.84,46.81,45.89]]},{"id":"yu-tfam","name":"臺北市立美術館｜現有館舍","point":[121.5245593237,25.0719199949],"ring":[[121.5240209,25.071624],[121.5241099,25.0716001],[121.5241113,25.0715997],[121.5241006,25.0715674],[121.5241428,25.071556],[121.5241528,25.0715862],[121.5241691,25.0715817],[121.5241798,25.0715788],[121.5243577,25.0715307],[121.5243625,25.0715349],[121.5244301,25.0714721],[121.5245046,25.0714526],[121.5245219,25.0715071],[121.5245437,25.0715014],[121.5245726,25.0715919],[121.5243934,25.0716388],[121.5243855,25.0716141],[121.5241859,25.0716824],[121.5242264,25.0718193],[121.5243087,25.0718045],[121.5243043,25.0717834],[121.5243865,25.0717621],[121.5243936,25.0717871],[121.5245529,25.0717467],[121.5245179,25.0716274],[121.5249203,25.0715302],[121.5249406,25.0716083],[121.5249592,25.071602],[121.524982,25.0717378],[121.5250563,25.071721],[121.5250742,25.0717858],[121.5250023,25.0718021],[121.525055,25.0719931],[121.5251285,25.0719765],[121.5251475,25.0720455],[121.525078,25.0720612],[121.5251328,25.0722598],[121.5250493,25.0722786],[121.5250269,25.0721974],[121.5249633,25.0722118],[121.5250401,25.0724904],[121.5249994,25.0724997],[121.5250023,25.0725102],[121.524708,25.072577],[121.5247041,25.0725629],[121.5246617,25.0725726],[121.5245877,25.0723061],[121.5245385,25.0723173],[121.5245584,25.0723888],[121.5244654,25.07241],[121.5244116,25.0722163],[121.5243853,25.0722295],[121.5243147,25.0722384],[121.5242649,25.0722526],[121.5242438,25.0721921],[121.5242113,25.0722014],[121.5241999,25.0721688],[121.5242305,25.0721601]],"holes":[[[121.5242717,25.0719621],[121.5242875,25.0720139],[121.5243603,25.0719972],[121.5243459,25.0719452]],[[121.5243085,25.0720837],[121.5243294,25.072151],[121.5243986,25.0721353],[121.5243798,25.0720676]]],"variant":"yu-art","style":"office","height":23.5,"levels":4,"source":"https://www.tfam.museum/Common/editor.aspx?ddlLang=zh-tw&id=282","osm":"https://www.openstreetmap.org/relation/11736180","replace":true,"photoMassMask":true,"note":"本館白色懸臂與玻璃連接量體，保留外框內兩個開口，不將擴建工程畫成已完工。高程與材質為外觀推估。","heightMethod":"公開輪廓、營運單位介紹與外觀推估","angle":1.8613940599884033,"basePieces":[{"ring":[[121.5241099,25.0716001],[121.5241113,25.0715997],[121.5241006,25.0715674],[121.5241428,25.071556],[121.5241528,25.0715862],[121.5241691,25.0715817],[121.5241798,25.0715788],[121.5243577,25.0715307],[121.5243625,25.0715349],[121.5244301,25.0714721],[121.5245046,25.0714526],[121.5245219,25.0715071],[121.5245437,25.0715014],[121.5245726,25.0715919],[121.5243934,25.0716388],[121.5243855,25.0716141],[121.5241859,25.0716824],[121.5242264,25.0718193],[121.5243087,25.0718045],[121.5243043,25.0717834],[121.5243865,25.0717621],[121.5243936,25.0717871],[121.5245529,25.0717467],[121.5245179,25.0716274],[121.5249203,25.0715302],[121.5249406,25.0716083],[121.5249592,25.071602],[121.524982,25.0717378],[121.5250563,25.071721],[121.5250742,25.0717858],[121.5250023,25.0718021],[121.525055,25.0719931],[121.5251285,25.0719765],[121.5251475,25.0720455],[121.525078,25.0720612],[121.5251328,25.0722598],[121.5250493,25.0722786],[121.5250269,25.0721974],[121.5249633,25.0722118],[121.5250401,25.0724904],[121.5249994,25.0724997],[121.5250023,25.0725102],[121.524708,25.072577],[121.5247041,25.0725629],[121.5246617,25.0725726],[121.5245877,25.0723061],[121.5245385,25.0723173],[121.5245584,25.0723888],[121.5244654,25.07241],[121.5244116,25.0722163],[121.5243853,25.0722295],[121.5243147,25.0722384],[121.5242649,25.0722526],[121.5242438,25.0721921],[121.5242113,25.0722014],[121.5241999,25.0721688],[121.5242305,25.0721601],[121.5240209,25.071624]],"holes":[[[121.5243294,25.072151],[121.5243986,25.0721353],[121.5243798,25.0720676],[121.5243085,25.0720837]],[[121.5242875,25.0720139],[121.5243603,25.0719972],[121.5243459,25.0719452],[121.5242717,25.0719621]]]}],"volumes":[{"h":22.4,"ring":[[121.52456473,25.07158795],[121.52439773,25.07163166],[121.52438968,25.0716065],[121.52435653,25.07161784],[121.52434496,25.07158261],[121.52454558,25.071528]],"holes":[]},{"h":22.4,"ring":[[121.52456065,25.07175073],[121.52452567,25.0716315],[121.52468002,25.07159422],[121.52495876,25.07244256],[121.52465509,25.07252522],[121.5245923,25.0722991],[121.5245812,25.07230163],[121.52441254,25.0717883]],"holes":[]},{"h":20.8,"ring":[[121.52454006,25.07219849],[121.52442212,25.07223059],[121.52441574,25.07220763],[121.52438326,25.07222392],[121.52431331,25.07223274],[121.524282,25.07224167],[121.52417365,25.07191191],[121.52442355,25.07184389]],"holes":[[[121.52435051,25.0719382],[121.52426384,25.07195793],[121.52428304,25.07202088],[121.52436801,25.07200139]],[[121.52438441,25.07206061],[121.52430061,25.07207953],[121.52432497,25.07215796],[121.52440631,25.0721395]]]},{"h":20.8,"ring":[[121.52497678,25.07174493],[121.52503572,25.07173161],[121.52505313,25.07178462],[121.52499459,25.07179789],[121.52505039,25.07200009],[121.52511885,25.07198463],[121.52513583,25.07203631],[121.52485742,25.0721121],[121.52474092,25.07175749],[121.52496848,25.07169555]],"holes":[]},{"h":18.4,"ring":[[121.52473893,25.07175144],[121.52468674,25.07159259],[121.52488142,25.07154557],[121.52493181,25.07169893]],"holes":[]},{"h":18.4,"ring":[[121.52505392,25.07227161],[121.52503151,25.0721904],[121.5249556,25.07220759],[121.52500157,25.07237437],[121.52494836,25.07238886],[121.52485941,25.07211815],[121.5250523,25.07206564],[121.52511542,25.07225776]],"holes":[]},{"h":17.3,"ring":[[121.52417827,25.07167884],[121.52422181,25.07182601],[121.52431611,25.07180906],[121.52431162,25.07178751],[121.52435668,25.07177583],[121.52438071,25.07184895],[121.52417167,25.07190586],[121.52407988,25.0716265],[121.52428892,25.0715696],[121.52431,25.07163376]],"holes":[]},{"h":17.3,"ring":[[121.52455068,25.0723846],[121.52447,25.072403],[121.52442382,25.07223673],[121.52450119,25.07221566],[121.52453304,25.07231259],[121.52453078,25.0723131]],"holes":[]}],"terrain":[121.5239409,25.0713726,0.0001,9e-05,14,16,[5.89,6.29,6.65,6.73,6.85,7.28,7.93,8.36,8.46,8.46,8.46,8.35,7.7,6.89,6.44,7.0,7.5,8.39,8.98,9.48,9.99,10.18,10.23,10.14,9.84,9.48,8.74,8.09,6.9,7.5,8.0,9.39,10.25,10.75,11.11,11.11,11.11,10.98,10.48,9.98,9.23,8.74,7.39,8.0,8.5,9.89,10.75,11.25,11.61,11.61,11.61,11.48,10.98,10.48,9.73,9.23,7.86,8.39,8.89,10.05,10.83,11.51,12.0,12.0,12.0,11.87,11.37,10.87,10.12,9.62,7.97,8.39,8.89,9.73,10.4,11.32,12.0,12.0,12.0,11.87,11.37,10.87,10.12,9.62,8.0,8.11,8.25,8.93,9.56,10.56,11.29,11.29,11.42,11.51,11.02,10.56,10.08,9.49,7.8,7.44,6.99,7.47,8.05,9.0,9.73,9.78,10.13,10.58,10.19,9.88,9.8,9.12,6.86,6.64,6.44,6.65,6.98,7.68,8.42,8.72,8.95,9.21,9.32,9.32,8.87,8.5,6.02,5.86,5.8,5.8,5.93,6.43,7.18,7.68,7.84,8.03,8.53,8.78,8.11,8.0,5.35,4.82,4.39,4.3,4.44,4.93,5.68,6.18,6.62,7.28,7.78,8.13,8.02,8.0,5.53,4.96,4.46,3.9,3.74,4.07,4.82,5.49,6.17,7.13,7.63,8.0,8.0,8.0,5.97,5.46,4.96,3.77,3.17,3.25,4.02,4.94,5.86,7.13,7.63,8.0,8.0,8.0,7.3,6.8,6.3,4.54,3.6,3.6,4.37,5.36,6.13,7.13,7.63,8.0,8.0,7.78,8.3,7.8,7.3,5.34,4.27,4.23,4.92,5.88,6.48,7.21,7.66,8.0,8.0,7.62,9.3,8.8,8.3,6.65,5.7,5.41,5.73,6.43,6.98,7.65,7.85,8.0,8.0,7.62]]}],"views":[{"id":"yuan-r14","name":"圓山站｜高架站體","button":"圓山站｜高架站體","point":[121.5201923,25.0717053],"d":116,"approach":[0.78,1.2],"targetAbove":7,"note":"捷運圓山站外觀近景；既有列車與庫倫街動線保留。","source":"https://web.metro.taipei/c/stationstory/056/056.html"},{"id":"yuan-plaza","name":"花博｜爭艷館與廣場","button":"花博｜爭艷館與廣場","point":[121.5213456,25.0703611],"d":246,"approach":[0.86,1.07],"targetAbove":8,"note":"圓山園區保留爭艷館、流行館及原有人行廣場；相鄰圓山站已有加細屋面。","source":"https://www.expopark.taipei/cp.aspx?n=96"},{"id":"yuan-art","name":"北美館｜白色館舍","button":"北美館｜白色館舍","point":[121.5245593237,25.0719199949],"d":169,"approach":[-0.86,1.09],"targetAbove":9,"note":"本館白色懸臂與玻璃連接量體，保留外框內兩個開口，不將擴建工程畫成已完工。高程與材質為外觀推估。","source":"https://www.tfam.museum/Common/editor.aspx?ddlLang=zh-tw&id=282"},{"id":"yuan-oldpark","name":"舊兒育中心｜自然景觀公園","button":"舊兒育中心｜自然景觀公園","point":[121.52202,25.07443],"d":179,"approach":[0.2,1.22],"targetAbove":6,"note":"舊兒育中心現況的公園視角，不作遊具營運、開放時間或地面考古遺構的判定。","source":"https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=6C40E0D1DDD3F460"},{"id":"yuan-hotel","name":"圓山大飯店｜金瓦紅柱","button":"圓山大飯店｜金瓦紅柱","point":[121.526215025,25.078538845],"d":175,"approach":[-0.55,1.35],"targetAbove":28,"note":"紅柱、金瓦、前方入口與重簷；僅主樓外觀，不推繪客房或密道。高度、瓦色與細節為視覺推估。","source":"https://www.grand-hotel.org/TW/official/main.aspx?gh=TP"}],"sources":[{"name":"圓山大飯店｜外觀沿革","url":"https://www.grand-hotel.org/TW/official/main.aspx?gh=TP"},{"name":"北美館｜建築空間","url":"https://www.tfam.museum/Common/editor.aspx?ddlLang=zh-tw&id=282"},{"name":"臺北捷運｜圓山站特色","url":"https://web.metro.taipei/c/stationstory/056/056.html"},{"name":"花博公園｜圓山園區交通","url":"https://www.expopark.taipei/cp.aspx?n=96"},{"name":"臺北市｜舊兒育中心改建公園","url":"https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=6C40E0D1DDD3F460"},{"name":"Mapzen / AWS Terrain Tiles（公開貼地取樣）","url":"https://registry.opendata.aws/terrain-tiles/"},{"name":"OpenStreetMap contributors","url":"https://www.openstreetmap.org/copyright"}]};
function seed(b,p){const a=b.terrain;if(!a)return;const [lon,lat,dx,dy,n,m,H]=a, u=clamp((p[0]-lon)/dx,0,n-1),v=clamp((p[1]-lat)/dy,0,m-1),i=min(n-2,Math.floor(u)),j=min(m-2,Math.floor(v)),L=H[j*n+i],R=H[j*n+i+1],T=H[(j+1)*n+i],B=H[(j+1)*n+i+1],x=u-i,y=v-j;return (L*(1-x)+R*x)*(1-y)+(T*(1-x)+B*x)*y} globalThis.A21Yuanshan={draw,landscape,seed,...refined};
})();

