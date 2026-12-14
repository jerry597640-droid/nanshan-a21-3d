// 臺中科博館・校園・草悟道｜原 A21 Three.js 畫布。公開輪廓：OSM contributors (ODbL)。
// 溫室高 31 m、直徑 56 m 依館方；其餘構造、材質與植栽為外觀近似，非測量。
(()=>{
'use strict';
const TAU=Math.PI*2, mix=(u,v,k)=>u.map((x,i)=>x*(1-k)+v[i]*k), dist=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]);
function area(p){let a=0;for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length];a+=u[0]*v[1]-u[1]*v[0]}return a/2}
function contains(p,x,z){let a=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const [l,m]=p[i],[u,v]=p[j];if((m>z)!=(v>z)&&x<(u-l)*(z-m)/(v-m)+l)a=!a}return a}
function bounds(p){let a=Infinity,b=a,c=-a,d=-a;for(const [x,z]of p){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z)}return [a,b,c,d]}
function fraction(p,b,v){let n=0,s=0;for(let i=0;i<10;i++)for(let j=0;j<10;j++){
 const x=b[0]+(i+.5)*(b[2]-b[0])/10,z=b[1]+(j+.5)*(b[3]-b[1])/10;
 if(contains(p,x,z)){n++;if(contains(v,x,z))s++}}
 return n?s/n:0}
let epoch=0,key='',active=[],limits;
function sync(api,on,rows,ids){
 const k=on?ids.join('|'):'';if(k===key)return;key=k;epoch++;
 const live=new Set(on?ids:[]);active=rows.filter(v=>live.has(v.id)).map(v=>({p:v.p,b:bounds(v.p),a:Math.abs(area(v.p))}));
 limits=bounds(active.flatMap(v=>v.p));
}
function maskRow(row){
 const p=row?.pts;if(!active.length||!p||p.length<3)return false;
 const b=bounds(p),hits=c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1];
 if(!hits(limits))return false;
 const a=Math.abs(area(p));return active.some(v=>hits(v.b)&&a>.035*v.a&&a<1.68*v.a&&fraction(p,b,v.p)>=.66&&(a<.6*v.a||fraction(v.p,v.b,p)>.52))
}
function greenhouse({q,b,project,height,top}){
 const c=project(b.point),floor=top-31;
 const at=(i,r,y)=>[c[0]+r*Math.cos(i*TAU/60),floor+y,c[1]+r*Math.sin(i*TAU/60)];
 const steel=0xd3e1df, shadow=0x557174;
 const profile=[[27.9,1.2],[28,4.2],[27.3,7.3],[26,10.6],[24.1,14],[21.8,17.2],[19.3,20.4],[16.6,23.6],[13.5,26.5],[10.4,29],[8.45,30.5]];
 q.solid(0x8e8978,b.p,()=>floor+1.22,t=>height(...t)-.25);
 // Close the small difference between the OSM sill footprint and the circular curtain.
 const inner=Array.from({length:60},(_,i)=>{const [x,,z]=at(i,27.92,0);return [x,z]});
 q.solid(0x8e8978,inner,()=>floor+1.21,t=>height(...t)-.23);
 for(let i=0;i<60;i++){
  for(let j=1;j<profile.length;j++){
   const [r,y]=profile[j-1],[R,Y]=profile[j],v=[at(i,r,y),at(i+1,r,y),at(i+1,R,Y),at(i,R,Y)];
   const col=[0x528991,0x77a5a9,0x82b2b6,0x628e96][(Math.floor(i/4)+j%3)%4];
   q.quad(col,...v,2);
   const w=i%5===0?.095:.029;
   q.quad(i%5===0?steel:shadow,at(i-w,r+.10,y),at(i+w,r+.10,y),at(i+w,R+.10,Y),at(i-w,R+.10,Y),2);
   q.quad(j%3===0?steel:shadow,at(i,r+.06,y),at(i+1,r+.06,y),at(i+1,r+.06,y+.105),at(i,r+.06,y+.105),2);
   if(i%5===0)q.quad(steel,at(i,r+.08,y),at(i,r+.47,y),at(i,R+.47,Y),at(i,R+.08,Y),2);
  }
  q.quad(steel,at(i,8.55,30.43),at(i+1,8.55,30.43),at(i+1,8.55,31),at(i,8.55,31),2);
  q.quad(shadow,at(i,8.55,31),at(i+1,8.55,31),at(i+1,7.5,31),at(i,7.5,31));
  q.tri(i%5===0?steel:0x78a5aa,at(i,7.5,31),at(i+1,7.5,31),at(0,0,30.3),2);
 }
 return true
}
function draw(api,o){
 const {b,q,top,project,height,rect}=o;
 if(b.variant==='sci-glass')return greenhouse(o);
 const school=b.variant==='sci-school',hall=b.variant==='sci-hall',high=b.variant.startsWith('sci-tower');
 if(!(school||hall||high))return false;
 const [wall,roof,glass,base,trim]=b.colors,C=project(b.point),g=top-b.height;
 function block(p,lo,hi,levels,upper=false,open=false){
  const wind=Math.sign(area(p)),step=(hi-lo)/levels;
  q.polygon(roof,p,[],()=>hi);
  for(let i=0;i<p.length;i++){
   const a=p[i],t=p[(i+1)%p.length],L=dist(a,t);if(L<.06)continue;
   const dx=(t[0]-a[0])/L,dz=(t[1]-a[1])/L,pt=(d,y,e=0)=>[a[0]+d*dx+wind*dz*e,y,a[1]+d*dz-wind*dx*e];
   function face(col,x,u,y,h,e,m=0){if(u>x&&h>y)q.quad(col,pt(x,y,e),pt(u,y,e),pt(u,h,e),pt(x,h,e),m)}
   if(!upper&&!open)q.quad(base,pt(0,height(...a)-.24),pt(L,height(...t)-.24),pt(L,lo+.53),pt(0,lo+.53));
   face(wall,0,L,lo+(upper||open?0:.49),hi,0);
   face(trim,0,L,hi-.28,hi+.16,.06);
   if(L<1.2)continue;
   if(open)for(let d=1;d<L;d+=7.1){
    const w=pt(d,0,-.4);q.solid(base,rect([w[0],w[2]],.63,.63),()=>lo+.03,u=>height(...u)-.14)}
   const n=Math.max(1,Math.floor(L/(school?3.75:hall?4.5:4.1)));
   for(let j=0;j<levels;j++){
    const y=lo+j*step,h=y+(hall?.30:.22)*step,T=y+(hall?.71:.82)*step;
    if(hall&&j===0&&L>9){
     face(0x615d51,.6,L-.6,y+.54,T,.03);
     face(trim,.35,L-.35,T,T+.2,.23);
    }
    if(high){
     face(glass,.47,L-.47,h,T,.04,2);
     if(j%4===0)face(trim,.2,L-.2,y+.15,y+.34,.085);
    }else{
     for(let r=0;r<n;r++){
      const a=r*L/n+.25,c=(r+1)*L/n-.25;
      face(glass,a,c,h,T,.05,2);
      face(trim,(a+c)*.5-.045,(a+c)*.5+.045,h,T,.095);
     }
     face(hall?base:trim,.08,L-.08,T,T+.21,.14);
     if(school&&L>5)face(base,.13,L-.13,h-.24,h-.11,.13);
    }
   }
   for(let r=0;r<=n;r++){
    let a=r*(L-.28)/n;
    face(hall?trim:wall,a,a+(hall?.27:.17),lo+.53,hi-.28,.129);
    if((hall||school)&&L>5)q.quad(base,pt(a,lo+.53,.02),pt(a,lo+.53,.25),pt(a,hi-.28,.25),pt(a,hi-.28,.02))
   }
   if(b.id==='sci-238733789'&&!upper&&L>20)for(let r=0;r<n;r++)for(let j=0;j<levels;j++)if((r+j*2)%5!==0){
    face((j+r)%3?0x587951:0x73944f,r*L/n+.25,(r+1)*L/n-.32,lo+j*step+.42,lo+(j+.68)*step,.25)
   }
  }
 }
 const open=b.id==='sci-936530140';
 if(b.upper){
  const podium=b.id==='sci-238733789'?5:7,n=Math.min(podium,b.levels-4),m=g+n*b.height/b.levels;
  block(b.p,g,m,n);block(b.upper.map(project),m,top,b.levels-n,true);
 }else{
  block(b.p,g+(open?4.6:0),top,b.levels,false,open);
  if(open)q.polygon(base,b.p,[],()=>g+4.6);
 }
 if(hall&&contains(b.p,...C)){
  if(b.id==='sci-936987363'){
   for(let j=0;j<6;j++)for(let i=0;i<36;i++){
    const p=(k,u)=>[C[0]+10.8*Math.cos(k*TAU/36)*Math.cos(u*TAU/24),top+6.6*Math.sin(u*TAU/24),C[1]+10.8*Math.sin(k*TAU/36)*Math.cos(u*TAU/24)];
    q.quad(i%6?0xa8adac:trim,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),2)
   }
  }else{
   const a=-.544,cast=rect(C,Math.min(19,Math.sqrt(b.a)*.31),Math.min(12,Math.sqrt(b.a)*.21),a);
   if(cast.every(t=>contains(b.p,...t))){
    q.solid(base,cast,()=>top+.9,()=>top);
    const light=b.id==='sci-936530137'?0x639eaa:0xa4bbc1;
    q.solid(light,cast.map(v=>mix(v,C,.1)),()=>top+1.13,()=>top+.9);
    for(let n=1;n<7;n++){const u=n/7;
     q.quad(trim,...[mix(cast[0],cast[1],u-.007),mix(cast[0],cast[1],u+.007),mix(cast[3],cast[2],u+.007),mix(cast[3],cast[2],u-.007)].map(([x,z])=>[x,top+1.16,z]))}
   }
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 const h=(p,y)=>[p[0],height(...p)+y,p[1]];
 function split(a,b,c,col,y,depth=0){
  const A=dist(a,b),B=dist(b,c),C=dist(c,a),d=Math.max(A,B,C);
  if(d<22||depth>12){const pts=[h(a,y),h(b,y),h(c,y)];if(pts.every(v=>Number.isFinite(v[1])))q.tri(col,...pts);return}
  if(B===d)[a,b,c]=[b,c,a];else if(C===d)[a,b,c]=[c,a,b];
  const mid=mix(a,b,.5);split(a,mid,c,col,y,depth+1);split(mid,b,c,col,y,depth+1)
 }
 function line(a,b,w,y,col){
  const d=dist(a,b);if(d<.01)return;
  const u=(a[1]-b[1])/d*w/2,v=(b[0]-a[0])/d*w/2,n=Math.ceil(d/8);
  for(let j=0;j<n;j++){
   const p=mix(a,b,j/n),r=mix(a,b,(j+1)/n);
   q.quad(col,...[[p[0]+u,p[1]+v],[r[0]+u,r[1]+v],[r[0]-u,r[1]-v],[p[0]-u,p[1]-v]].map(t=>h(t,y)));
  }
 }
 for(const v of D.sciGround||[]){
  if(v.kind==='canopy'){
   for(const [lo,la,H]of v.points){
    const [x,z]=project([lo,la]),g=height(x,z);if(!Number.isFinite(g))continue;
    const pt=(k,r,y)=>[x+r*Math.cos(k*TAU/6),g+y,z+r*Math.sin(k*TAU/6)];
    for(let k=0;k<6;k++){
     const r=H*.36,col=H%3===0?0x4c7651:0x5b8156;
     q.quad(0x725f48,pt(k,.2,-.12),pt(k+1,.2,-.12),pt(k+1,.14,H*.58),pt(k,.14,H*.58));
     q.tri(0x436547,pt(k,r,H*.64),pt(k+1,r,H*.64),pt(0,0,H*.31));
     q.quad(col,pt(k,r,H*.64),pt(k+1,r,H*.64),pt(k+1,r*.72,H*.86),pt(k,r*.72,H*.86));
     q.tri(H%2?0x709258:0x62854f,pt(k,r*.72,H*.86),pt(k+1,r*.72,H*.86),pt(0,0,H))
    }
   }continue
  }
  const ring=v.ring.map(project),holes=(v.holes||[]).map(r=>r.map(project)),p=[ring,...holes].flat(),court=v.kind==='court';
  const y=court?.205:v.kind==='grass'?.065:v.kind==='parking'?.12:.14;
  for(const [i,j,k]of api.triangulate(ring,holes))split(p[i],p[j],p[k],v.tone,y);
  if(court){
   const center=project([120.6661268,24.157298]),at=(i,r)=>[center[0]+r*Math.cos(i*TAU/48),center[1]+r*Math.sin(i*TAU/48)];
   for(let i=0;i<48;i++){
    for(const r of [2.3,6.1,10.5,14.8])line(at(i,r),at(i+1,r),r===6.1?.7:.22,.29,0x916c56);
    if(i%3===0)line(at(i,2.4),at(i,14.7),.21,.3,0xb39672)
   }
   for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length],c=mix(a,center,-.13),d=mix(b,center,-.13);
    q.quad(0xa7957f,...[a,b,d,c].map(t=>h(t,4.32)));
    q.quad(0xd8c5a8,h(a,4.06),h(b,4.06),h(b,4.32),h(a,4.32));
    const [x,z]=mix(a,c,.33),s=.2;
    q.solid(0xc4b4a0,[[x-s,z-s],[x+s,z-s],[x+s,z+s],[x-s,z+s]],t=>height(...t)+4.27,t=>height(...t)+.02)
   }
  }
  if(v.kind==='track'){
   for(const track of [ring,...holes])for(let j=0;j<track.length;j++)line(track[j],track[(j+1)%track.length],.21,.211,0xe9d4b5);
  }else if(['basketball','volleyball','tennis'].includes(v.kind)&&ring.length===4){
   for(let i=0;i<4;i++)line(ring[i],ring[(i+1)%4],.15,.22,0xf3e2bf);
   const [a,b,c,d]=dist(ring[0],ring[1])>dist(ring[1],ring[2])?ring:[ring[1],ring[2],ring[3],ring[0]];
   line(mix(a,b,.5),mix(d,c,.5),.17,.22,0xf3e2bf)
  }
 }
}
globalThis.A21ScienceMuseum={draw,landscape,sync,revision:()=>epoch,maskRow};
})();
