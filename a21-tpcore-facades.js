/* Taipei core authored exterior profiles. OSM contributors, ODbL. Photo-inspired finishes and dimensions are estimates, no copied imagery. */
(()=>{
'use strict';
const archFacades=new Set(['tp-control','tp-photo']);
globalThis.A21TpFace=function(b,q,pt,L,H,G,low,exterior){
 const v=b.variant,active=['tp-futsu','tp-xingnan','tp-control','tp-ume','tp-yuan','tp-photo','tp-garage','tp-temple'];
 if(!active.includes(v)||!b.colors)return false;
 const [wall,roof,glass,base,trim]=b.colors,n=b.levels,dh=(H-G)/n;
 const band=(col,a,b,y,t,e=.10,metal=0)=>q.quad(col,pt(a,y,e),pt(b,y,e),pt(b,t,e),pt(a,t,e),metal);
 const cap=(col,a,b,y,w)=>{q.quad(col,pt(a,y,.03),pt(b,y,.03),pt(b,y,w),pt(a,y,w));band(col,a,b,y-.15,y,w)};
 const slots=(count,doIt)=>{for(let i=0;i<count;i++)doIt(i/count,(i+1)/count,i)};
 if(v==='tp-futsu'||v==='tp-xingnan'){
  const stone=v==='tp-futsu',edge=stone?Math.min(.22,1.08/L):.025,dm=(1-2*edge);
  if(L<1.75)return true;
  const first=G+dh*(stone?1.6:1.30), pitch=(H-first)/(n-1);
  const bays= Math.max(1,Math.round(L*dm/(stone?1.47:1.67)));
  band(glass,edge,1-edge,G+.17,H-.45,.055,2);
  for(let j=0;j<n-1;j++){
   const y=first+j*pitch;
   band(stone?0x495e75:wall,edge,1-edge,y-.34,y+.46,.075,2);
   band(stone?0x8c9399:trim,edge,1-edge,y-.38,y-.33,.085);
   band(stone?0x97acbc:0x657988,edge,1-edge,y+.46,y+.51,.085);
  }
  for(let i=0;i<=bays;i++){
   const a=edge+i*dm/bays;band(stone?0x7c878e:0x46525b,a-.032/L,a+.032/L,G+.21,H-.34,.11,2);
  }
  if(stone){
   band(trim,0,edge*.91,G+.06,H+.42,.18);band(trim,1-edge*.91,1,G+.06,H+.42,.18);
   for(let j=0;j<Math.floor((H-G)/1.39);j++){const y=G+1.39*j;band(0x797677,0,edge*.91,y,y+.033,.20);band(0x797677,1-edge*.91,1,y,y+.033,.20)}
   if(L>9){
    const c=L>22?2:1;
    for(let j=1;j<=c;j++){
     const x=j/(c+1);band(wall,x-.28/L,x+.28/L,first-.38,H+.23,.17);band(trim,x-.08/L,x+.08/L,first-.38,H+.23,.191);
    }
    band(base,.23,.77,G+.07,first-.18,.22);band(glass,.30,.70,G+.07,first-.72,.235,2);
    for(const a of [.3,.4,.5,.6,.7])band(trim,a-.043/L,a+.043/L,G+.07,first-.72,.255);
    cap(base,.21,.79,first-.51,1.30);
   }
  } else {
   band(base,.02,.98,first-.6,first-.05,.17);
   if(L>10)cap(trim,.13,.87,first-.24,1.18);
  }
  band(stone?trim:wall,0,1,H-.42,H+.31,.205);
  return true
 }
 if(v==='tp-ume'){
  band(wall,0,1,G+.22,H,.05);
  if(L>2){
   const count=Math.max(1,Math.round(L/1.83));
   slots(count,(a,b,i)=>{
    const w=b-a;
    band(glass,a+.06*w,b-.06*w,G+.48,H-.54,.12);
    for(let j=1;j<=5;j++){const p=a+j*w/6;band(trim,p-.024/L,p+.024/L,G+.47,H-.51,.145)}
    band(trim,a,b,G+1.2,G+1.26,.16);band(trim,a,b,H-.98,H-.93,.16);
    band(trim,a,a+.094/L,G+.12,H,.19)
   });
  }
  cap(roof,0,1,H-.08,.71);band(trim,0,1,G+.27,G+.45,.13);return true;
 }
 if(v==='tp-garage'){
  band(base,.02,.98,G+1,H-.38,.09);
  for(let y=G+3.5;y<H-.15;y+=.51)band(wall,.02,.98,y,y+.26,.16);
  if(L>3)band(glass,.22,.78,G+.03,G+3.2,.15);
  for(const p of [.03,.33,.66,.95])band(trim,p,p+.018,G,H,.21);
  return true;
 }
 if(archFacades.has(v)||v==='tp-yuan'||v==='tp-temple'){
  const arc=v==='tp-control';
  band(wall,0,1,G+.61,low+.05,.02);
  if(arc)for(let y=G+1.30;y<H-.8;y+=1.20)band(trim,0,1,y,y+.22,.065);
  if(v==='tp-temple'){for(const t of [.04,.29,.69,.94])band(trim,t,t+.022,G,H,.21)}
  for(let j=0;j<n;j++){
   const y=G+j*dh;
   band(trim,0,1,y+.30,y+.52,.08);
   if(!arc&&L>3&&exterior)cap(trim,0,1,y+dh-.14,v==='tp-yuan'?.56:.26);
   if(L<2.2)continue;
   const count=Math.max(1,Math.round(L/(arc?3.27:3.01)));
   slots(count,(a,b,i)=>{
    const c=(a+b)/2,w=(b-a)*(arc?.28:.32),Y=y+.24*dh,T=y+.70*dh;
    band(trim,c-w-.13/L,c+w+.13/L,Y-.14,T+.10,.087);
    band(glass,c-w,c+w,Y,T,.10,2);
    if(arc){
     for(let k=0;k<9;k++){
      const p=(j,d)=>pt(c+(w+d/L)*Math.cos(Math.PI*j/9),T+(w*L+d)*Math.sin(Math.PI*j/9),.112);
      q.tri(glass,pt(c,T,.112),p(k,0),p(k+1,0),2);
      q.quad(trim,p(k,0),p(k,.145),p(k+1,.145),p(k+1,0))
     }
    }
    band(v==='tp-temple'?base:trim,c-.04/L,c+.04/L,Y,T,.13);band(trim,c-w,c+w,T-.30,T-.24,.13);
   });
  }
  band(trim,0,1,H-.30,H+.06,.18);return true;
 }
 return false;
};
globalThis.A21TpRoof=function(b,q,H,G,pr){
 const v=b.variant;if(!['tp-control','tp-ume','tp-yuan','tp-photo','tp-futsu','tp-xingnan','tp-temple'].includes(v))return false;
 const [wall,roof,glass,base,trim]=b.colors;
 const slab=(color,P,a,b)=>q.solid(color,P,()=>b,()=>a);
 const rect=(x,z,w,d,A=0)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+(u*Math.cos(A)-v*Math.sin(A))*.5,z+(u*Math.sin(A)+v*Math.cos(A))*.5]);
 if(v==='tp-yuan'){
  for(const ring of b.roofRing||[]){
   const p=ring.map(pr);if(p.length<3)continue;slab(wall,p,H-.08,H+3.61);slab(trim,p,H+3.58,H+3.77);
   for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length],D=Math.hypot(a[0]-b[0],a[1]-b[1]);if(D<2)continue;
    const point=(t,y,s)=>[a[0]+(b[0]-a[0])*t+s*(b[1]-a[1])/D,y,a[1]+(b[1]-a[1])*t-s*(b[0]-a[0])/D];
    const N=Math.max(1,Math.round(D/3.2));
    for(let k=0;k<N;k++)for(const side of [-.05,.05]){const u=(k+.19)/N,v=(k+.81)/N;q.quad(glass,point(u,H+.79,side),point(v,H+.79,side),point(v,H+2.79,side),point(u,H+2.79,side),2)}
   }
  }
  return true;
 }
 if(v==='tp-control'){
  for(const [i,c] of (b.facade||[]).entries()){
   const [x,z]=pr(c),r=i?3.12:7.15,rise=i?3.0:4.6,B=H+(i?1.42:1.78),N=i?16:32;
   const p=(k,d,y)=>[x+Math.cos(2*Math.PI*k/N)*r*d,y,z+Math.sin(2*Math.PI*k/N)*r*d];
   for(let k=0;k<N;k++){
    q.quad(wall,p(k,1,H-.16),p(k+1,1,H-.16),p(k+1,1,B),p(k,1,B));
    q.quad(trim,p(k,1.015,B-.33),p(k+1,1.015,B-.33),p(k+1,1.015,B),p(k,1.015,B));
    const pt=(k,d)=>p(k,Math.cos(d*Math.PI/16),B+Math.sin(d*Math.PI/16)*rise);
    for(let j=0;j<7;j++)q.quad(k%4===0?0x58847a:roof,pt(k,j),pt(k+1,j),pt(k+1,j+1),pt(k,j+1));
    q.tri(roof,pt(k,7),pt(k+1,7),[x,B+rise,z]);
   }
  }
  return true;
 }
 if(v==='tp-photo'){
  const c=pr([121.514339,25.046689]),[x,z]=c;slab(wall,rect(x,z,6.26,6.26,-.13),H-.2,H+3.1);
  const a=rect(x,z,7.8,7.8,-.13);for(let j=0;j<4;j++){const pt=p=>[p[0],H+3.03,p[1]];q.tri(0x4a544f,pt(a[j]),pt(a[(j+1)%4]),[x,H+6.2,z])}return true;
 }
 if(v==='tp-ume'){
  const [x,z]=pr([121.51998435,25.04785664]),A=.205;
  const f=(t,u,y)=>[x+Math.cos(A)*t-Math.sin(A)*u,H+y,z+Math.sin(A)*t+Math.cos(A)*u];
  const e=[f(-10.62,-5.25,-.10),f(10.62,-5.25,-.10),f(10.62,5.25,-.10),f(-10.62,5.25,-.10)],a=f(-6.40,0,2.47),d=f(6.40,0,2.47);
  q.quad(roof,e[0],e[1],d,a);q.quad(roof,e[2],e[3],a,d);q.tri(roof,e[0],a,e[3]);q.tri(roof,e[1],e[2],d);
  for(let i=0;i<4;i++){const j=(i+1)%4,lower=v=>[v[0],v[1]-.19,v[2]];q.quad(trim,e[i],e[j],lower(e[j]),lower(e[i]))}
  for(let i=-27;i<=27;i++){const t=i*.23;for(const s of [-1,1])q.quad(0x525451,f(t,s*5.25,-.07),f(t+.046,s*5.25,-.07),f(t+.046,0,2.50),f(t,0,2.50))}
  slab(roof,rect(x,z,13.35,.28,A),H+2.41,H+2.68);return true;
 }
 if(v==='tp-futsu'||v==='tp-xingnan'){
  const f=v==='tp-futsu',c=pr(f?[121.52135412,25.04862628]:[121.52126073,25.04832255]),p=rect(...c,7.7,10.6,-.39);
  slab(wall,p,H-.10,H+2.18);slab(roof,p,H+2.17,H+2.43);
  return true;
 }
 if(v==='tp-temple'){
  const c=pr([121.52454,25.04504]);for(let j=0;j<3;j++){const sz=19-j*3.9;slab(j===0?trim:roof,rect(...c,sz,sz,.25),H-.02+j*.56,H+(j+1)*.56)}
  return true;
 }
 return false;
};
})();
