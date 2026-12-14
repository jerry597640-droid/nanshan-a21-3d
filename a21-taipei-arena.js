/* Taipei Sports Park | native A21 batch extension. Source boundaries: © OpenStreetMap contributors (ODbL).
   Exterior studies after Archasia and Taipei Sports Department. Non-survey visual details, not a structural model.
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
function draw(api,{q,b,project,ground,height,groundAt,rect}){
 if(!['tpa-arena','tpa-stadium','tpa-gym','tpa-sports'].includes(b.variant))return false;
 const {g,wall,section,slab,rod,belt}=helpers(q,height||groundAt,ground);
 let r=b.ring.map(project);
 const datum=max(ground,...r.map(g)),H=y=>datum+y,
  M=(x,z)=>project([121.55+x/100860,25.05-z/110775]),
  base=(p,d)=>g(p)-(d||.32),rise=(arr,v)=>arr.map(p=>P(p,H(v))),
  feet=(a,c,y)=>q.quad(shade,P(a,base(a)),P(c,base(c)),P(c,H(y)),P(a,H(y)));
 // Normalize OSM start vertex and direction before addressing joints, even if the polygon winding is reversed.
 const joints=(a,d)=>{
  const j=r.reduce((best,v,i)=>dist(v,a)<dist(r[best],a)?i:best,0);r=r.slice(j).concat(r.slice(0,j));
  if(dist(r.at(-1),d)<dist(r[1],d))r=[r[0],...r.slice(1).reverse()]
 };
 if(b.variant==='tpa-arena'){
  joints(M(-43.5,-121.9),M(-57.9,-135.1));
  // The extended north arc, rear skirt and ice pavilion share the site's single OSM outline.
  const c=M(-2,-83),apex=M(-4,-95),s=M(.8,-69),scale=(p,u)=>lerp(c,p,u),
    V=(p,y)=>P(p,H(y)),tower=(p,w,d,y,h)=>{
     const lo=ring(20,p,w*.84,d*.84),hi=ring(20,p,w,d);
     belt(glass,rise(lo,y),rise(hi,h-.5),2);slab(steel,hi,H(h-.5),H(h));
     edges(hi,(a,j,i)=>rod(shade,V(lo[i],y),V(a,h-.3),.115))
    };
  const rim=p=>lerp(s,p,.786),edge=y=>{const a=clamp((-y-30)/108);return 22.35+7.2*a*a};
  // Ground-contact skirt and first two levels of glass. North elevation is taller, leaning out toward Nanjing Road.
  edges(r,(a,d,k)=>{
   const north=k>=1&&k<=10,annex=k>=11&&k<16,h=north?29.8:annex?12.7:14.2;
   const div=max(2,Math.round(dist(a,d)/3.1)),inner=p=>scale(p,north?.946:.996),outer=p=>scale(p,north?1:.969);
   feet(a,d,1.0);
   for(let j=0;j<div;j++){
    let x=lerp(a,d,j/div),z=lerp(a,d,(j+1)/div);
    const xa=inner(x),za=inner(z),xb=outer(x),zb=outer(z);
    const A=t=>V(lerp(xa,xb,t),1+(h-1)*t),B=t=>V(lerp(za,zb,t),1+(h-1)*t);
    q.quad(shade,V(x,.98),V(z,.98),B(0),A(0));
    const door=!north&&(j+k)%6===2;
    q.quad(door?night:k%3?glass:light,A(0),B(0),B(1),A(1),2);
    for(let l=1;l<(north?7:4);l++){const t=l/(north?7:4);q.quad(shade,A(t-.004),B(t-.004),B(t+.006),A(t+.006),2)}
    if(north){
     const face=(p,t)=>V(scale(p,.952+.054*t),1+28.8*t);
     q.quad([0x385568,0x385568,0x3c6076,0x354e64][(k+j)%4],face(x,.302),face(z,.302),face(z,.981),face(x,.981),2);
     if(j%2===0)rod(shade,V(scale(x,.961),1),face(z,.301),.245);
     else rod(shade,V(scale(z,.961),1),face(x,.301),.245);
     rod(steel,V(scale(x,.965),1),V(scale(x,1.009),29.8),.225)
    }else rod(steel,V(x,1),V(scale(x,.973),h),.147)
   }
   wall(annex?shade:steel,outer(a),outer(d),H(h),H(h+.55),2);
  });
  // Recessed service deck connects hall and annexe; cylindrical glazed stairs sit on the southern terrace.
  slab(ash,r.map(p=>scale(p,.965)),H(12.4),H(14.04));
  tower(M(-48,-51),5.35,5.35,14.04,20.74);tower(M(27,-12.6),6.55,5.96,14.04,20.16);
  // Raised crescent on the southern rake, folded metal skirt. Each radial course is continuous.
  const eave=[];
  for(let i=1;i<=11;i++)eave.push([r[i],30.54]);
  eave.push([M(52,-106),29.7],[M(54,-84),26.2],[M(54,-63),24.8],[M(50,-42),23.2]);
  for(let i=18;i<34;i++){const v=rim(r[i]);eave.push([v,edge((v[1]-s[1])-69)])}
  eave.push([M(-46,-104),27.2],[M(-43.5,-121.9),29.65]);
  const apexY=H(41.61),spans=12,panel=(p,h,u)=>P(lerp(apex,p,u),apexY-(41.61-h)*u*u);
  edges(eave,([a,h],[d,f],k)=>{
   if(k>=10)q.quad(steel,V(a,14),V(d,14),V(d,f-.65),V(a,h-.65),2);
   q.quad(ice,V(a,h-.65),V(d,f-.65),V(d,f),V(a,h),2);
   let parts=max(2,Math.ceil(dist(a,d)/4));
   for(let m=0;m<parts;m++){
    const p=(t,u)=>panel(lerp(a,d,t),h+(f-h)*t,u);
    for(let j=1;j<=spans;j++){
     const s=(j-1)/spans,t=j/spans,x=m/parts,z=(m+1)/parts,
       tint=[0xa5aaad,0xabb0b1,0xb3b6b6,0xadb1b2,0xabadac][(5*k+m*3+Math.floor(j/3))%5];
     if(j===1)q.tri(tint,p(x,0),p(x,t),p(z,t),2);else q.quad(tint,p(x,s),p(x,t),p(z,t),p(z,s),2);
     if(j>3&&m%2===0){const bump=u=>{const pt=p(x,u);pt[1]+=.052;return pt};rod(steel,bump(s),bump(t),.046)}
    }
   }
  });
  // South clerestory projects from the descending shell; a shaft skirt avoids daylight beneath its lip.
  const sky=ring(40,M(1,-39),25.3,6.2),sk=v=>H(34.6-(v[1]-s[1]-30)*.25);
  edges(sky,(a,d,i)=>{section(i%2?glass:light,a,d,()=>H(20),p=>sk(p)-.35,2);section(pale,a,d,p=>sk(p)-.35,sk,2);rod(shade,V(a,20),P(a,sk(a)),.101)});
  q.polygon(shell,sky,[],sk,2);
  // Eastern ice rink: shallow arch, set back from the glazed prow.
  const rib=(t,u)=>V(M(39+53*t-(t*15+.2)*u,-130.16+u*(75+5*t)),14.65+6.6*sin(PI*t));
  for(let i=0;i<26;i++){
   let a=i/26,d=(i+1)/26;
   q.quad(i%3?ice:ivory,rib(a,0),rib(d,0),rib(d,1),rib(a,1),2);
   for(let j=0;j<=1;j++){
    const A=rib(a,j),D=rib(d,j),pt=(p,v)=>[p[0],H(v),p[2]],Y=p=>[p[0],p[1]-.6,p[2]];
    q.quad(pale,A,D,Y(D),Y(A),2);q.quad(i%3?glass:light,pt(A,12),pt(D,12),Y(D),Y(A),2);
    rod(shade,pt(A,12),Y(A),.11)
   }
   if(i%3===0)rod(steel,rib(a,0),rib(a,1),.075)
  }
  for(const t of [0,1]){
   const a=rib(t,0),d=rib(t,1);
   q.quad(pale,a,d,[d[0],H(12.2),d[2]],[a[0],H(12.2),a[2]],2)
  }
  for(const j of [1,11]){
   const x=r[j],a=scale(x,.949);
   q.quad(steel,V(a,14.0),V(x,14.0),V(x,30.2),V(a,30.2),2);
   rod(shade,V(x,1),V(x,30.29),.3)
  }
  return true
 }

 if(b.variant==='tpa-stadium'){
  const c=M(180.4,43.8),f=frame(c,.0244),n=120;
  const ray=(p)=>{
   let t=Infinity,x=p[0]-c[0],z=p[1]-c[1];
   edges(r,(a,d)=>{
    let X=d[0]-a[0],Z=d[1]-a[1],A=a[0]-c[0],B=a[1]-c[1],den=x*Z-z*X;
    if(Math.abs(den)<1e-9)return;let v=(A*Z-B*X)/den,u=(A*z-B*x)/den;
    if(u>=-1e-6&&u<=1.000001&&v>0)t=min(t,v);
   });
   return lerp(c,p,Number.isFinite(t)?t:1)
  };
  // Open bowl. West stand is deeper and taller; the narrower east canopy does not cover either end.
  const rows=range(n,i=>{
   const p=oval(f,i/n,47.45,42.195),a=ray(p),u=i/n,
    w=Math.abs((u+.25)%1-.5),e=Math.abs((u+.75)%1-.5),west=w<.25,
    weight=clamp(1-(west?w/.184:e/.155)**2),h=6.3+(west?16:10.2)*weight;
   return {p,a,h,seat:min(g(p)+.54,H(1)),west,w,e}
  });
  const pt=(r,t,dy=0)=>P(lerp(r.p,r.a,t),r.seat+(H(r.h)-r.seat)*t+dy);
  edges(rows,(a,d,j)=>{
   const u=a.a,v=d.a;
   q.quad(shade,P(a.p,g(a.p)-.32),P(d.p,g(d.p)-.32),pt(d,0),pt(a,0));
   const N=13;
   for(let i=0;i<N;i++){
    const x=i/N,z=(i+1)/N,A=pt(a,x),B=pt(d,x),C=pt(d,z),D=pt(a,z);
    const L=[D[0],A[1],D[2]],R=[C[0],B[1],C[2]],aisle=(j+1)%6===0;
    const seat=aisle?cap:i<3||a.h<7?blue:((i+j*3)%13<2?0x7496bc:ivory);
    q.quad(seat,A,B,R,L);q.quad(aisle?ash:seat,L,R,C,D);
   }
   const A=pt(a,1),B=pt(d,1),jamb=(p,y)=>P(p,H(y));
   q.quad(j%4?gray:shell,P(u,g(u)-.32),P(v,g(v)-.32),B,A);
   const a1=lerp(a.p,u,1.003),d1=lerp(d.p,v,1.003);
   wall(j%3?night:ash,a1,d1,H(1.35),H(4.7),2);
   if(j%2===0)rod(ivory,P(a1,g(a1)-.1),jamb(a1,a.h+.6),.42);
   rod(white,pt(a,1,.55),pt(d,1,.55),.13);
  });
  for(const [start,end,west] of [[9,51,true],[72,108,false]]){
   const roof=(i,t,dy=0)=>{
    const row=rows[i],y=sin(PI*(i-start)/(end-start)),u=.96-(.79+.25*y)*t;
    return P(lerp(row.p,row.a,u),H((west?25.4:19.1)+(west?10.4811:5.5)*y+(west?4.96:3.4)*sin(PI*t*.88)-.4*t+dy))
   };
   for(let i=start;i<end;i++){
    for(let j=0;j<7;j++){
     const x=j/7,z=(j+1)/7;
     q.quad(i%5?ivory:white,roof(i,x),roof(i+1,x),roof(i+1,z),roof(i,z),2);
     if(i%2===0){
      rod(steel,roof(i,x,-.1),roof(i,z,-.1),.24);rod(shade,roof(i,x,-1.3),roof(i,z,-1.3),.165);
      rod(steel,roof(i,x,j%2?-1.3:-.1),roof(i,z,j%2?-.1:-1.3),.115)
     }
    }
    for(let k=0;k<=1;k++)q.quad(white,roof(i,k),roof(i+1,k),roof(i+1,k,-.6),roof(i,k,-.6),2);
    if(i%2===0){
     const a=rows[i],v=P(lerp(a.p,a.a,.972),g(a.a)-.24);
     rod(steel,v,roof(i,0,-.05),.49);
     rod(pale,pt(a,1,-.35),roof(i,.41,-1),.29);
     rod(white,pt(a,1,-.35),roof(i+1,0,-.18),.24)
    }
   }
  }
  // North scoreboard, leaving a sightline through the open end.
  for(const x of [-7,7])rod(steel,P(f(x,-102.4),g(f(x,-102.4))-.1),P(f(x,-102.4),H(15.8)),.46);
  slab(shade,rect(f(0,-102.4),20.8,1.35,.0244),H(9.3),H(16.7));
  wall(night,f(-10,-101.68),f(10,-101.68),H(9.7),H(16.3),2);
  return true
 }
 if(b.variant==='tpa-sports')joints(M(56.5,51.8),M(56.2,111));
 if(b.variant==='tpa-gym')joints(M(169.1,-152.8),M(169,-93.5));
 const gym=b.variant==='tpa-gym',h=b.height,roofH=gym?h-1.72:h-3.5;
 q.solid(gym?ivory:light,r,()=>H(roofH),p=>g(p)-.3);
 // Recessed bays and end-wall colour panels on the stacked sports halls.
 edges(r,(a,d,k)=>{
  const c=avg(r),n=max(1,Math.round(dist(a,d)/(gym?4.3:3.9))),at=t=>lerp(c,lerp(a,d,t),1.003);
  for(let j=0;j<n;j++){
   let p=at((j+.06)/n),v=at((j+.94)/n);
   const end=gym&&k===1;
   if(gym){
    const panel=(j===1||j===n-2||j===n-3)&&k<=2;
    wall(panel?brick:end?ochre:k===0||k===2?shell:cap,p,v,H(1),H(roofH-.85),2);
    for(let l=0;l<3;l++){
     const start=1.1+l*12.78,a1=lerp(c,p,1.0025),a2=lerp(c,v,1.0025);
     wall(panel?brick:end&&j>n*.18&&j<n*.63?ash:l===1?glass:night,a1,a2,H(start+.35),H(start+(panel?2.4:end?5.7:6.5)),2);
     if(!panel)wall(steel,a1,a2,H(start+7.8),H(start+8.25),2)
    }
   }else{
    wall(j%3?glass:light,p,v,H(.68),H(10.63),2);wall(shell,p,v,H(10.67),H(12.89),2);
    rod(steel,P(p,g(p)-.21),P(p,H(roofH)),.135)
   }
  }
  wall(pale,at(0),at(1),H(roofH-.28),H(roofH+.33),2);
 });
 if(gym){
  const f=frame(M(195.2,-122.7),.021);
  slab(steel,rect(f(0,0),43,46,.021),H(roofH),H(roofH+1));
  for(const z of [-17,-9,0,9,17])slab(ivory,rect(f(0,z),26,3.1,.021),H(roofH+.95),H(h));
 }else{
  // Swimming hall barrel roof: north block only; south wing follows the L-shaped outline.
  const ark=(a,t)=>P(lerp(a?r[1]:r[0],a?r[2]:r[14],t),H(roofH+.32+(h-roofH-.32)*sin(PI*t)));
  const back=t=>P(lerp(r[1],lerp(r[14],r[13],.51),t),H(roofH+.32+(h-roofH-.32)*sin(PI*t)));
  for(let i=0;i<22;i++){const t=i/22,u=(i+1)/22;
   q.quad(i%6?ice:steel,ark(0,t),ark(0,u),back(u),back(t),2);
   for(const side of [v=>ark(0,v),back]){
    const a=side(t),d=side(u);q.quad(light,[a[0],H(roofH),a[2]],[d[0],H(roofH),d[2]],d,a,2)
   }
  }
 }
 return true
}
function frame(c,a){return (x,z)=>[c[0]+x*cos(a)-z*sin(a),c[1]+x*sin(a)+z*cos(a)]}
// Unit traversal: north centre → west straight → south centre → east straight → north centre.
function oval(f,u,r,h){
 u=u%1;let a=u>=.5?-1:1,t=(u% .5)*8;
 if(t<=1)return f(-a*r*sin(t*PI/2),-a*(h+r*cos(t*PI/2)));
 if(t<=3)return f(-a*r,a*h*(t-2));
 return f(-a*r*cos((t-3)*PI/2),a*(h+r*sin((t-3)*PI/2)))
}

function landscape(api,{q,height,project,D}){
 for(const item of D.arenaGround||[]){
  const poly=item.ring.map(project),c=item.point?project(item.point):avg(poly),u=height(...c);
  if(!Number.isFinite(u)||poly.some(p=>!Number.isFinite(height(...p))))continue;
  const {rod,g}=helpers(q,height,u);
  const v=(p,h)=>P(p,g(p)+h);
  const mat=(col,r,h)=>q.polygon(col,r,[],p=>g(p)+h);
  function line(a,b,w,h,col=white){
   const l=dist(a,b);if(l<1e-5)return;
   const X=(b[1]-a[1])*w/(2*l),Z=(a[0]-b[0])*w/(2*l);
   const n=Math.ceil(l/7),p=(t,k)=>{const [x,z]=lerp(a,b,t);return v([x+X*k,z+Z*k],h)};
   for(let j=0;j<n;j++)q.quad(col,p(j/n,1),p(j/n,-1),p((j+1)/n,-1),p((j+1)/n,1),2)
  }
  function tile(col,r,h,n,d){
   const B=(t,z)=>v(lerp(lerp(r[0],r[1],t),lerp(r[3],r[2],t),z),h);
   for(let x=0;x<n;x++)for(let z=0;z<d;z++)q.quad(col,B(x/n,z/d),B((x+1)/n,z/d),B((x+1)/n,(z+1)/d),B(x/n,(z+1)/d))
  }
  if(item.kind==='track'||item.kind==='warm'){
   const main=item.kind==='track',f=frame(c,main?.0244:.002),a=main?42.195:34.36,r=main?36.5:25.82,step=main?1.22:1.15,n=128;
   if(!main)mat(blue,poly,.074);
   // Fill straight and semicircles in short strips to sample the active A21 DEM, not a remote zero plane.
   const court=main?0x699356:0xb19b6b,w=r+.02;
   tile(court,[f(-w,-a),f(w,-a),f(w,a),f(-w,a)],.193,12,14);
   for(const k of [-1,1])for(let j=0;j<32;j++){
    const corner=(i,rho)=>v(f(rho*cos(i*PI/32),k*(a+rho*sin(i*PI/32))),.188);
    for(let l=0;l<5;l++){
     const col=main?0x5483a8:court,x=l*w/5,y=(l+1)*w/5;
     if(!l)q.tri(col,corner(j,0),corner(j,y),corner(j+1,y));
     else q.quad(col,corner(j,x),corner(j,y),corner(j+1,y),corner(j+1,x))
    }
   }
   const R=i=>r+i*step;
   for(let j=0;j<n;j++){
    const p=(i,l)=>oval(f,(j+i)/n,R(l),a);
    for(let i=0;i<=item.lanes;i++){
     const x=p(0,i),y=p(1,i);
     if(main&&i===8)q.quad(0x7c8d93,v(x,.181),v(y,.181),v(p(1,9.05),.181),v(p(0,9.05),.181));
     if(i<item.lanes)q.quad(i%2?0x376fa6:0x3f77aa,v(x,.213),v(y,.213),v(p(1,i+1),.213),v(p(0,i+1),.213));
     line(x,y,.145,.285)
    }
   }
   if(main){
    const outer=R(8);
    tile(blue,[f(-outer,-a-4),f(-outer-step,-a-4),f(-outer-step,a+4),f(-outer,a+4)],.212,1,14);
    line(f(-outer-step,-a-4),f(-outer-step,a+4),.145,.285);
    for(const z of [-a,a])line(f(-R(9),z),f(-r,z),.14,.266);
    const edge=item.pitch.map(project),w=dist(edge[0],edge[3])/2,l=dist(edge[0],edge[1])/2;
    for(let i=0;i<14;i++){
     const a=-l+2*l*i/14,b=-l+2*l*(i+1)/14;
     tile(i%2?0x638646:0x729655,[f(-w,a),f(w,a),f(w,b),f(-w,b)],.294,11,1)
    }
    edges(edge,(p,b)=>line(p,b,.21,.355));
    line(f(-w,0),f(w,0),.17,.355);
    edges(ring(48,c,9.15,9.15),(p,b)=>line(p,b,.19,.355));
    for(const k of [-1,1]){
     for(const [a,b] of [[20.16,16.5],[9.16,5.5]]){
      for(const side of [-a,a])line(f(side,k*l),f(side,k*(l-b)),.17,.355);
      line(f(-a,k*(l-b)),f(a,k*(l-b)),.17,.355);
     }
     for(const x of [-3.66,3.66]){
      const p=f(x,k*l),b=f(x,k*(l+1.8));
      rod(white,v(p,.25),v(p,2.72),.108);rod(pale,v(p,2.72),v(b,.26),.062)
     }
     rod(white,v(f(-3.66,k*l),2.72),v(f(3.66,k*l),2.72),.112)
    }
   }else for(const z of [-a,a])line(f(-R(6),z),f(-r,z),.12,.255);
  }else if(item.kind==='tennis'){
   tile(mint,poly,.096,10,12);
   edges(poly,(p,b)=>{
    const n=Math.ceil(dist(p,b)/6);
    for(let i=0;i<n;i++){const a=lerp(p,b,i/n),d=lerp(p,b,(i+1)/n);
     rod(shade,v(a,.1),v(a,3.42),.073);rod(shade,v(a,3.4),v(d,3.4),.056);
     if(i%5===0){rod(steel,v(a,3.2),v(a,7.22),.094);rod(white,v(a,7.22),v(lerp(a,d,.17),7.22),.225)}
    }
   })
  }else if(item.kind==='court'){
   const F=(x,y)=>lerp(lerp(poly[0],poly[3],x),lerp(poly[1],poly[2],x),y);
   tile(blue,poly,.204,3,5);
   edges(poly,(a,d)=>line(a,d,.128,.273));
   for(const x of [.125,.875])line(F(x,0),F(x,1),.124,.273);
   for(const y of [.231,.769])line(F(.125,y),F(.875,y),.124,.273);
   line(F(.5,.231),F(.5,.769),.108,.273);
   const a=F(-.055,.5),b=F(1.055,.5);q.quad(night,v(a,.22),v(b,.22),v(b,1.17),v(a,1.17));
   rod(white,v(a,1.19),v(b,1.19),.066);
   for(const p of [a,b])rod(shade,v(p,.2),v(p,1.28),.084)
  }else if(item.kind==='plaza'||item.kind==='lawn'){
   // Ground only. No paths or roads are replaced, and no bridge decks are painted at grade.
   const col=item.kind==='plaza'?0xc2bab0:0x80a265;
   function tri(a,b,c,depth=0){
    if(depth>=8||max(dist(a,b),dist(b,c),dist(c,a))<12){
     q.tri(col,v(a,.095),v(b,.095),v(c,.095));return
    }
    const l=[dist(a,b),dist(b,c),dist(c,a)],i=l.indexOf(max(...l)),A=[a,b,c][i],B=[b,c,a][i],C=[c,a,b][i],M=mid(A,B);
    tri(A,M,C,depth+1);tri(M,B,C,depth+1)
   }
   const holes=(item.holes||[]).map(r=>r.map(project)),pts=[poly,...holes].flat();
   if(api.triangulate){for(const [a,b,c] of api.triangulate(poly,holes))tri(pts[a],pts[b],pts[c])}else q.polygon(col,poly,holes,p=>g(p)+.095)
  }
 }
}
globalThis.A21TaipeiArena={draw,landscape};
})();

