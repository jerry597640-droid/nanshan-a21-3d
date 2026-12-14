/* Public architectural character around Ketagalan Boulevard. Decorative geometry is schematic. */
(()=>{
'use strict';
const variants=new Set(['pres-court','pres-guest','pres-drnh','pres-school','pres-bank','pres-mofa']);
const color=v=>[
 v.style==='historic'?0xbdb1a4:0xb6afa2,0x807c73,0x495354,0x8b8278,0xd4c7b5
];
function face(b,q,pt,L,top,g,bottom,outside){
 const type=b.variant;if(!variants.has(type)||!outside||L<1.25)return false;
 const [wall,roof,glass,base,trim]=b.colors||color(b);
 const isGuest=type==='pres-guest',court=type==='pres-court',archive=type==='pres-drnh',school=type==='pres-school';
 const bank=type==='pres-bank',mofa=type==='pres-mofa';
 const [X,_,Z]=pt(0,0),normal=pt(0,0,1),south=normal[2]-Z>.72;
 const n=Math.max(2,Math.min(7,Number(b.levels)||3)),dh=(top-g)/n;
 const horizontal=(a,z,y,Y,C=trim,d=.073,i=0)=>q.quad(C,pt(a,y,d),pt(z,y,d),pt(z,Y,d),pt(a,Y,d),i);
 const arch=(a,z,B,H,R)=>{
  if(R<=.12)return;
  horizontal(a,z,B,H,glass,.038,0);
  const m=(a+z)*.5,r=(z-a)*.5,P=(i,n,k)=>pt(m+Math.cos(i*Math.PI/n)*(r+k/L),H+(R+k)*Math.sin(i*Math.PI/n),k?.092:.055);
  for(let i=0;i<12;i++){
   q.tri(glass,pt(m,H,.053),P(i,12,0),P(i+1,12,0));
   q.quad(trim,P(i,12,0),P(i,12,.12),P(i+1,12,.12),P(i+1,12,0))
  }
  for(const t of [a,z])horizontal(t-.075/L,t+.075/L,B,H,trim,.085);
 };
 horizontal(0,1,top-.46,top+.015,trim,.13);
 const bays=Math.min(34,Math.max(1,Math.round(L/(isGuest?3.35:court?4.15:3.52))));
 for(let j=0;j<n;j++){
  const y=g+j*dh+dh*.14;
  if(j)horizontal(0,1,y-.26,y-.12,isGuest?wall:trim,.12);
  for(let i=0;i<bays;i++){
   const a=(i+(isGuest?.16:.22))/bays,z=(i+(isGuest?.84:.78))/bays;
   if(!mofa&&!bank&&(j===0||isGuest&&j===1||court&&j===n-1||school&&j===1)){
    arch(a,z,y+.22,y+dh*.51,Math.min(1.05,dh*.26));
   }else {
    horizontal(a,z,y,y+dh*.57,glass,.04,0);
    horizontal(a-.12/L,z+.12/L,y-.15,y-.034,trim,.13);
    horizontal((a+z)*.5-.028/L,(a+z)*.5+.028/L,y,y+dh*.57,trim,.09);
   }
   if(isGuest){
    for(const offset of [-.08,.08]){
     const k=i/bays+.04/bays+offset/L;
     horizontal(k-.085/L,k+.085/L,y-.05,y+dh*.82,trim,.185);
    }
    if(j>0)horizontal(a-.15/L,z+.15/L,y-.10,y+.26,trim,.155);
   }
  }
 }
 const A=pt(0,0),B=pt(0,0,1);
 if(bank&&south&&L>36){
  for(let i=0;i<8;i++){
   const t=.12+i*.76/7,w=.56/L;
   horizontal(t-w,t+w,g+1.45,top-1.88,0x9d9b92,.285);
   horizontal(t-w*1.43,t+w*1.43,g+1.13,g+1.64,trim,.365);
   horizontal(t-w*1.46,t+w*1.46,top-2.46,top-1.9,trim,.365);
  }
  horizontal(.06,.94,top-1.87,top-.73,0xbfb8aa,.31);
 }
 if(school&&normal[2]-Z<-.7&&L>22&&L<48){
  const r=1.16,c=.5;
  for(let i=0;i<20;i++){
   const e=u=>pt(c+Math.cos(u*Math.PI/10)*r/L,top-1.65+Math.sin(u*Math.PI/10)*r,.21);
   q.tri(0xe1d5b9,pt(c,top-1.65,.22),e(i),e(i+1));
  }
  horizontal(c-.033/L,c+.033/L,top-1.65,top-.95,0x4e514a,.24);
  horizontal(c-.58/L,c,top-1.68,top-1.61,0x4e514a,.24);
 }
 if(archive&&L>27&&B[2]-A[2]<-.72){
  const d=Math.min(.24,2.7/L),a=.5-d,z=.5+d;
  arch(a,z,g+.02,g+4.35,2.24);
  horizontal(a-.09/L,z+.09/L,g+.03,g+.29,base,.13)
 }
 return true;
}
function roof(b,q,top,hg){
 const type=b.variant;if(!variants.has(type))return false;
 if(type!=='pres-court'&&type!=='pres-guest')return true;
 const [wall,cover,glass,base,trim]=b.colors||color(b);
 const b0=b.p;
 const avg=l=>l.reduce(([x,z],[a,b])=>[x+a/l.length,z+b/l.length],[0,0]);
 const front=b0.length>4?avg([b0[1],b0[2],b0[3],b0[4]]):b.c;
 const C=b.towerPointWorld||(type==='pres-court'?[front[0]*.52+b.c[0]*.48,front[1]*.52+b.c[1]*.48]:b.c), inPoly=(p,r)=>{let v=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [x,z]=r[i],[a,b]=r[j];if((p[1]<z)!==(p[1]<b)&&p[0]<x+(a-x)*(p[1]-z)/(b-z))v=!v}return v};
 const inRoof=p=>inPoly(p,b0)&&!b.holes.some(r=>inPoly(p,r));
 if(type==='pres-court'){
  const s=Math.max(3.4,Math.min(6,Math.sqrt(b.a)*.080));let O=C;
  const oct=(d,h)=>Array.from({length:8},(_,i)=>{const a=(2*i+1)*Math.PI/8;return[O[0]+s*d*Math.cos(a),top+h,O[1]+s*d*Math.sin(a)]});
  const hasBase=()=>oct(1,0).every(p=>inRoof([p[0],p[2]]));
  if(!hasBase()){O=[(C[0]+b.c[0])*.5,(C[1]+b.c[1])*.5];if(!hasBase()){O=b.c;if(!hasBase())return true;}}
  const rings=[oct(1,0),oct(1,4.8),oct(1.07,5.1),oct(.88,5.31),oct(.61,6.21),oct(.26,7.28)];
  for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++)q.quad(j<2?wall:j===2?trim:cover,rings[j-1][i],rings[j-1][(i+1)%8],rings[j][(i+1)%8],rings[j][i]);
  for(let i=0;i<8;i++)q.tri(cover,rings.at(-1)[i],rings.at(-1)[(i+1)%8],[O[0],top+7.86,O[1]]);
  return true;
 }
 const long=b0.reduce((a,x,i)=>{const z=b0[(i+1)%b0.length],l=Math.hypot(z[0]-x[0],z[1]-x[1]);return l>a[0]?[l,Math.atan2(z[1]-x[1],z[0]-x[0])]:a},[0,0]);
 const A=long[1],sz=Math.min(15,Math.max(6,Math.sqrt(b.a)*.25)),f=(x,z)=>[C[0]+x*Math.cos(A)-z*Math.sin(A),C[1]+x*Math.sin(A)+z*Math.cos(A)];
 const path=[f(-sz,-sz*.52),f(sz,-sz*.52),f(sz,sz*.52),f(-sz,sz*.52)];
 if(path.every(inRoof)){
  const l=path.map(v=>[v[0],top+.14,v[1]]),u=path.map(([x,z])=>[C[0]+(x-C[0])*.77,top+1.78,C[1]+(z-C[1])*.62]);
  for(let i=0;i<4;i++)q.quad(cover,l[i],l[(i+1)%4],u[(i+1)%4],u[i]);
  const r1=f(-sz*.59,0),r2=f(sz*.59,0),AA=[r1[0],top+2.62,r1[1]],BB=[r2[0],top+2.62,r2[1]];
  q.quad(cover,u[0],u[1],BB,AA);q.quad(cover,u[3],u[2],BB,AA);
  q.tri(cover,u[0],u[3],AA);q.tri(cover,u[1],u[2],BB)
 }
 return true;
}
globalThis.A21PresNeighbors={face,roof};
})();
/* Additional public museum façades, indicative rooflines and ornaments. */
(()=>{
'use strict';
const old=globalThis.A21PresNeighbors;
if(!old)return;
const archTypes=new Set(['pres-228','pres-ntm','pres-landbank','pres-tele','pres-mitsui','pres-wood','pres-library']);
function face(b,q,p,L,h,g,s,out){
 const t=b.variant;
 if(!out||L<1.4||!archTypes.has(t))return old.face(b,q,p,L,h,g,s,out);
 const [wall,roof,glass,base,trim]=b.colors,F=b.levels,n=Math.max(1,Math.round(L/(t==='pres-library'?4.75:t==='pres-228'?3.2:3.65)));
 const strip=(c,a,z,y,Y,r=.1)=>q.quad(c,p(a,y,r),p(z,y,r),p(z,Y,r),p(a,Y,r));
 const isBank=t==='pres-landbank',isNT=t==='pres-ntm',is228=t==='pres-228',isWood=t==='pres-wood';
 const front=p(0,0,1)[2]-p(0,0)[2];
 strip(trim,0,1,h-.32,h,.14);strip(base,0,1,h-.53,h-.45,.16);
 if(isNT&&Math.abs(front)>.91&&Math.abs(p(0,0)[2]-b.c[1])>14&&L>3.5)return true;
 for(let i=0;i<F;i++){
  const y=g+(h-g)*(i+.16)/F,Y=g+(h-g)*(i+.74)/F;
  strip(trim,0,1,y-.18,y-.03,.13);
  if(t==='pres-tele'||t==='pres-library')strip(base,0,1,Y+.04,Y+.31,.14);
  for(let k=0;k<n;k++){
   const w=isWood?.43:t==='pres-tele'?.397:.286,c=(k+.5)/n,a=c-w/n,z=c+w/n;
   strip(glass,a,z,y,Y,.045);
   strip(trim,c-.038/L,c+.038/L,y,Y,.082);
   strip(trim,a,z,y+(Y-y)*.76,y+(Y-y)*.76+.085,.082);
   if((is228&&i===0)||(isNT&&i===1)){
    const arc=(j,r)=>p(c+Math.cos(j*Math.PI/9)*(w/n+r/L),Y+Math.sin(j*Math.PI/9)*(.7+r),.07+r*.38);
    for(let j=0;j<9;j++){
     q.tri(glass,p(c,Y,.067),arc(j,0),arc(j+1,0));
     q.quad(trim,arc(j,0),arc(j,.12),arc(j+1,.12),arc(j+1,0));
    }
   }
   if(isWood)strip(trim,k/n,(k+.08)/n,g,h,.18);
  }
 }
 if(isBank&&L>15)for(let j=0;j<Math.round(L/4.7);j++){
   const m=(j+.5)/Math.round(L/4.7);
   strip(base,m-.57/L,m+.57/L,g+.1,h-1.25,.27);
   strip(trim,m-.85/L,m+.85/L,h-1.65,h-1.05,.32);
 }
 return true;
}
function roof(b,q,H,G){
 const t=b.variant,P=b.p,[wall,cover,glass,base,trim]=b.colors;
 const avg=(...ids)=>ids.reduce(([x,z],i)=>[x+P[i][0]/ids.length,z+P[i][1]/ids.length],[0,0]);
 const frame=(c,a,d)=>{
  const dx=d[0]-a[0],dz=d[1]-a[1],L=Math.hypot(dx,dz),u=dx/L,v=dz/L;
  return (x,z,y)=>[c[0]+u*x-v*z,H+y,c[1]+u*z+v*x]
 };
 const tower=(f,rings,N=20)=>{
  const v=(j,[r,h])=>f(r*Math.cos(j*2*Math.PI/N),r*Math.sin(j*2*Math.PI/N),h);
  for(let i=1;i<rings.length;i++)for(let j=0;j<N;j++){
   const a=rings[i-1],z=rings[i];
   if(!z[0])q.tri(z[2],v(j,a),v(j+1,a),v(j,z));else q.quad(z[2],v(j,a),v(j+1,a),v(j+1,z),v(j,z));
  }
 };
 const hip=(f,x,z,w,d,r,base=0)=>{
  const a=f(x-w,z-d,base),u=f(x+w,z-d,base),v=f(x+w,z+d,base),l=f(x-w,z+d,base);
  const X=Math.max(0,w-d*.78),Z=w>d?0:Math.max(0,d-w*.78),A=f(x-X,z-Z,base+r),B=f(x+X,z+Z,base+r);
  if(w>d){q.quad(cover,a,u,B,A);q.quad(cover,l,v,B,A);q.tri(cover,a,l,A);q.tri(cover,u,v,B)}
  else{q.quad(cover,a,l,B,A);q.quad(cover,u,v,B,A);q.tri(cover,a,u,A);q.tri(cover,l,v,B)}
 };
 if(t==='pres-ntm'&&P.length===62){
  const f=frame(avg(1,3,32,36),P[1],P[3]);
  tower(f,[[8.35,-.04],[8.35,2.2,wall],[8.76,2.42,trim],[8.76,2.85,trim],[8.2,3.05,base],[8,4.65,cover],[7.35,6.45,cover],[6.2,8.12,cover],[4.65,9.5,cover],[2.15,10.4,cover],[.8,10.61,cover],[.8,11.17,base],[0,11.7,cover]],32);
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8,v=(k,y)=>f(8.41*Math.cos(a+k),8.41*Math.sin(a+k),y);
   q.quad(glass,v(-.065,.32),v(.065,.32),v(.065,1.8),v(-.065,1.8));
  }
  for(const s of [-1,1]){
   const a=f(-10,s*16.64,.02),d=f(10,s*16.64,.02),c=f(0,s*16.64,3.36);
   q.tri(trim,a,d,c);q.tri(base,f(-8.3,s*16.7,.3),f(8.3,s*16.7,.3),f(0,s*16.7,2.98));
   for(const k of [-1,1])q.quad(cover,f(k*10,s*16.64,.02),f(k*10,s*6,.02),f(0,s*6,3.36),c);
   for(let i=0;i<6;i++){
    const x=(i-2.5)*3.32,z=s*16.78;
    tower((u,v,y)=>f(x+u,z+v,y),[[.84,G-H-.28],[.84,G-H+1.1,base],[.66,G-H+1.27,trim],[.54,-1.25,trim],[.81,-.96,trim],[.81,-.57,trim],[0,-.57,trim]],10);
   }
   q.quad(trim,f(-10,s*17.6,-.64),f(10,s*17.6,-.64),f(10,s*17.6,.06),f(-10,s*17.6,.06));
   q.quad(trim,f(-10,s*17.6,.05),f(10,s*17.6,.05),f(10,s*15.85,.05),f(-10,s*15.85,.05));
  }
  return true;
 }
 if(t==='pres-228'&&P.length===32){
  const f=frame(P[4],P[4],P[5]);
  hip(f,22.52,5.3,22.5,5.31,2.05);
  hip(f,-10.75,15.1,6.52,10.49,2.2);
  hip(f,38.65,15.8,6.35,7.22,2.2);
  hip(f,4.91,12.4,4.86,1.32,.61);
  const c=(x,z,y)=>f(14.3+x,9.02+z,y);
  tower(c,[[3.7,-.03],[3.7,4.15,wall],[3.9,4.36,trim],[3.9,4.56,trim],[0,5.7,cover]],8);
  for(let j=0;j<8;j++){const a=j*Math.PI/4,d=a+Math.PI/4,m=(a+d)/2,p=(k,y)=>c(3.48*Math.cos(m+k),3.48*Math.sin(m+k),y);q.quad(glass,p(-.14,2.1),p(.14,2.1),p(.14,3.8),p(-.14,3.8))}
  return true;
 }
 if(t==='pres-guest'&&P.length===54){
  old.roof(b,q,H,G);
  const east=frame(avg(18,19,20,21),P[10],P[11]),west=frame(avg(41,42,43,44,45,46),P[10],P[11]);
  tower(east,[[3.6,-.03],[3.6,1.65,wall],[3.84,1.81,trim],[2.1,4.38,cover],[.65,6.48,cover],[0,7.82,cover]],8);
  tower(west,[[2.42,-.02],[2.42,1.96,wall],[2.6,2.17,trim],[2.28,3.1,cover],[1.7,3.88,cover],[.62,4.51,cover],[0,4.99,cover]],16);
  return true;
 }
 if(t==='pres-school'&&P.length===24){
  const f=frame(avg(23,0),P[23],P[0]);
  const v=(x,y)=>f(x,-.24,y);
  q.tri(trim,v(-4.98,-.04),v(4.98,-.04),v(0,1.87));
  q.tri(wall,f(-3.9,-.29,.15),f(3.9,-.29,.15),f(0,-.29,1.58));
  for(let j=0;j<32;j++){
   const k=(i,r)=>f(r*Math.cos(i*Math.PI/16),-.35,r*Math.sin(i*Math.PI/16)-1.43);
   q.tri(0xefe7ce,f(0,-.35,-1.43),k(j,1.03),k(j+1,1.03));q.quad(base,k(j,1.03),k(j+1,1.03),k(j+1,1.18),k(j,1.18))
  }
  const hand=(a,r)=>{const v=(x,y)=>f(x*Math.cos(a)+y*Math.sin(a),-.42,x*Math.sin(a)-y*Math.cos(a)-1.43);q.quad(0x353731,v(0,-.06),v(r,-.06),v(r,.06),v(0,.06))};
  hand(1.57,.81);hand(2.63,.56);
  const y=G-H+4.2;
  for(let j=0;j<16;j++){
   const a=(k,h)=>f(4.31*Math.cos(k*Math.PI/16),-2.25*Math.sin(k*Math.PI/16),h);
   q.tri(trim,f(0,0,y),a(j,y),a(j+1,y));q.quad(base,a(j,y),a(j+1,y),a(j+1,y-.24),a(j,y-.24));
  }
  return true;
 }
 return old.roof(b,q,H,G);
}
globalThis.A21PresNeighbors={face,roof};
})();
