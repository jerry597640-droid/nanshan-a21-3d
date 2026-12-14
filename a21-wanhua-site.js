/* Wanhua public-exterior details. Geometry uses the original A21 terrain and Three.js batching. */
(()=>{'use strict';
const h2=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const v3=(p,y)=>[p[0],y,p[1]];
function tone(c,m){return ((Math.min(255,Math.round((c>>16)*m)))<<16)|((Math.min(255,Math.round((c>>8&255)*m)))<<8)|Math.min(255,Math.round((c&255)*m))}
function face(q,p,groundAt,base,top,levels,palette,type){
 const [wall,roof,glass,foot,trim]=palette;
 q.polygon(roof,p,[],()=>top);
 for(let i=0;i<p.length;i++){
  const A=p[i],B=p[(i+1)%p.length],L=h2(A,B);if(L<.12)continue;
  const point=(t,z=0)=>[A[0]+(B[0]-A[0])*t+z*(B[1]-A[1])/L,A[1]+(B[1]-A[1])*t-z*(B[0]-A[0])/L];
  const unit=(t,y,z)=>v3(point(t,z),y);
  const y0=groundAt?groundAt(...A)-.15:base,y1=groundAt?groundAt(...B)-.15:base;
  q.quad(tone(wall, i%3===0?.91:1),v3(A,y0),v3(B,y1),v3(B,top),v3(A,top));
  const gap=Math.max(1.4,(top-base)/levels),nc=Math.max(1,Math.min(22,Math.floor(L/(type==='historic'?3.4:3))));
  for(let k=0;k<levels;k++){
   const y=base+k*gap;
   if(y+.57*gap>=top-.22)break;
   q.quad(trim,unit(0,y+.22*gap,.047),unit(1,y+.22*gap,.047),unit(1,y+.31*gap,.047),unit(0,y+.31*gap,.047));
   for(let j=0;j<nc;j++){
    const a=(j+.16)/nc,b=(j+.83)/nc;
    if(type==='historic'){
     const c=(a+b)/2,Y=y+.72*gap,r=(b-a)/2;
     q.quad(glass,unit(a,y+.31*gap,.061),unit(b,y+.31*gap,.061),unit(b,Y-.15,.061),unit(a,Y-.15,.061),2);
     for(let s=0;s<7;s++){const f=Math.PI*s/7,g=Math.PI*(s+1)/7;q.tri(glass,unit(c,Y-.15,.061),unit(c+r*Math.cos(f),Y-.15+.27*Math.sin(f),.061),unit(c+r*Math.cos(g),Y-.15+.27*Math.sin(g),.061),2)}
    }else{
     q.quad(glass,unit(a,y+.34*gap,.045),unit(b,y+.34*gap,.045),unit(b,y+.81*gap,.045),unit(a,y+.81*gap,.045),2);
     const o=(a+b)*.5,dd=Math.min(.012,.09/L);
     q.quad(trim,unit(o-dd,y+.34*gap,.056),unit(o+dd,y+.34*gap,.056),unit(o+dd,y+.81*gap,.056),unit(o-dd,y+.81*gap,.056));
    }
   }
  }
 }
}
let pack;
function draw(api,{b,q,ground,groundAt,top,project,rect}){
 if(b.variant==='wh-jingqi'){
  const d=pack??globalThis.A21WanhuaPhotoData;
  const pieces=d?.whJingqi||[],pal=[0xb9ae9c,0xa4a29a,0x535b67,0x7d7467,0xd0c9b6];
  face(q,b.p,groundAt,ground,ground+12,3,pal,'office');
  for(const p of pieces){const r=p.ring.map(project),y=ground+p.levels*3.4;face(q,r,null,ground+12,y,p.levels-3,[0xaaa99f,0x8d8d8c,0x454a55,0x898174,0xd6cec1],'office');}
  return true;
 }
 if(b.variant==='wh-qingshan'||b.variant==='wh-school-historic'){
  const school=b.variant.endsWith('historic');
  if(school){face(q,b.p,groundAt,ground,top,2,[0xb89280,0xb09f90,0x4a4943,0x746c5b,0xd5b8a0],'historic');return true}
  const r=b.p,u=r.map(a=>[b.c[0]+(a[0]-b.c[0])*.73,b.c[1]+(a[1]-b.c[1])*.73]),ridge=ground+14.2;
  face(q,r,groundAt,ground,ground+8.7,2,[0xa7624f,0x795145,0x484139,0x847160,0xc8a260],'historic');
  for(let j=0;j<r.length;j++){const k=(j+1)%r.length;q.quad(0x965c41,v3(r[j],ground+9.25),v3(r[k],ground+9.25),v3(u[k],ground+11.2),v3(u[j],ground+11.2));q.tri(0x844d3e,v3(u[j],ground+11.2),v3(u[k],ground+11.2),v3(b.c,ridge));}
  return true;
 }
 return false;
}
function landscape(api,{q,height,project,D}){
 pack=D;
 for(const o of D.whGround||[]){
   const r=o.ring.map(project);if(r.length<3||r.some(p=>!Number.isFinite(height(...p))))continue;
   if(o.kind==='bangka'){
    // The old continuous yellow enclosure in historical imagery predates 2026 opening.
    // Unsurveyed ornamental objects are deliberately omitted. Existing sidewalk edges stay visible.
    const c=o.plaza?.map(project);
    if(c?.length>2&&c.every(p=>Number.isFinite(height(...p))))q.polygon(0xb8ad99,c,[],p=>height(...p)+.052);
   }else if(o.kind==='court'||o.kind==='school-track'||o.kind==='school-green'){
    q.polygon(o.kind==='school-track'?0xa2665c:o.kind==='school-green'?0x778d54:0x7c9b83,r,(o.holes||[]).map(x=>x.map(project)),p=>height(...p)+.075);
   }else if(o.kind==='green'){q.polygon(0x73825d,r,[],p=>height(...p)+.046);}
 }
}
globalThis.A21WanhuaSite={draw,landscape};
})();
