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
function draw(api,{q,b,project,ground,height,groundAt,rect}){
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
globalThis.A21Yuanshan={draw,landscape};
})();

