/* Tamsui banks. OSM public outlines; Taipei tree inventory & district photographs.
 * No bridge reconstruction, operational status, surveyed floor or stall counts. */
(()=>{
'use strict';
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function draw(api,{b,q,ground,height,project}){
 if(b.variant!=='tw-haiguang')return false;
 const ring=b.p, y=Math.max(ground,...ring.map(p=>height(...p))),red=0xab3932,gold=0xdcb15b;
 if(!Number.isFinite(y))return false;
 // Actual local reference shows a low red pavilion with a broad flat fascia.
 const [eastA,eastB]=b.facade.map(project),edge=len(eastA,eastB);
 const setback=pt=>((pt[1]-eastA[1])*(eastB[0]-eastA[0])-(pt[0]-eastA[0])*(eastB[1]-eastA[1]))/edge-2.25;
 const core=[];
 ring.forEach((u,i)=>{const v=ring[(i+1)%ring.length],a=setback(u),b=setback(v);if(a>=0)core.push(u);if((a<0)!==(b<0))core.push(mix(u,v,a/(a-b)))});
 if(core.length<3)return false;
 q.solid(0x96524b,core,()=>y+4.62,p=>height(...p)-.2);
 q.solid(0x77534b,core,()=>y+4.86,()=>y+4.6);
 const [a,z]=b.facade.map(project),l=len(a,z),ux=(z[0]-a[0])/l,uz=(z[1]-a[1])/l,m=mix(a,z,.5);
 const p=(u,v)=>[m[0]+u*ux+uz*(v-1.10),m[1]+u*uz-ux*(v-1.10)];
 const prism=(c,w,d,x,v,lo,hi)=>q.solid(c,[p(x-w/2,v-d/2),p(x+w/2,v-d/2),p(x+w/2,v+d/2),p(x-w/2,v+d/2)],()=>y+hi,pt=>lo<0?height(...pt)-.15:y+lo);
 // Express the entrance inside the measured frontage; account for the kerb-side trim.
 prism(0x652f2b,18.1,1.58,-.8,-.92,-1,4.45);
 prism(0x3d322f,13.4,1.63,-.8,-.90,-1,3.56);
 for(const x of [-9,-7.5,-3.2,1.6,5.9,7.4]){
  prism(red,.49,1.67,x,-.89,-1,4.12);
  prism(0xb4a699,.56,1.73,x,-.89,-1,.42);
  prism(gold,.62,1.71,x,-.89,3.44,3.59)
 }
 prism(red,18.64,1.88,-.8,-.95,3.61,5.07);
 prism(0x713c36,18.75,1.97,-.8,-.974,5.07,5.24);
 prism(gold,5.14,1.98,-.8,-.94,3.93,6.06);
 prism(0x9d2e28,4.66,2.03,-.8,-.94,4.19,5.8);
 // Low-relief traditional 宮光海 plaque, read from the right.
 const glyphs=[
  [[5,0,6,1],[1,3,1,1.6,9,1.6,9,3],[3,3,7,3,7,5,3,5,3,3],[5,5,4,6.7],[2,6.7,8,6.7,8,9,2,9,2,6.7]],
  [[5,0,5,4.3],[1,1,3,3.2],[9,1,7,3.2],[0,4.3,10,4.3],[3.6,4.3,3,7,2,8,0,9.5],[6.5,4.3,6.5,8.8,9.6,8.8,9.6,7]],
  [[0,1,1.8,2.2],[0,4,1.8,5],[0,9.5,2,6.7],[5,0,3,3.5],[4.5,1.4,10,1.4],[4.4,3.4,8.9,3.4,8,9.7,7,9.7],[4.4,3.4,3.2,8.4,10,8.4],[2.5,6.1,10,6.1],[5.7,4.3,6.9,5.3],[5.1,6.7,6.4,7.8]]
 ];
 glyphs.forEach((glyph,i)=>glyph.forEach(path=>{
  for(let j=0;j+3<path.length;j+=2){
   const u=path[j],v=path[j+1],du=path[j+2]-u,dv=path[j+3]-v,k=.385/Math.hypot(du,dv);
   const at=(t,h)=>{const [x,z]=p(-.8-(i-1)*1.35-(u+t*du+h*k*dv-5)*.112,.106);
    return [x,y+5.55-(v+t*dv-h*k*du)*.112,z]};
   q.quad(gold,at(-.065,1),at(1.065,1),at(1.065,-1),at(-.065,-1))
  }
 }));
 for(const x of [-3.66,2.06]){
  prism(0xae4337,.8,1.46,x,-1,5.22,5.92);
  prism(gold,.44,1.35,x,-1,5.92,6.18)
 }
 return true
}
const inside=(p,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 const [x,z]=r[i],[u,v]=r[j];if((z>p[1])!==(v>p[1])&&p[0]<(u-x)*(p[1]-z)/(v-z)+x)c=!c
}return c};
function landscape(api,{q,height,project,D}){
 const colors={carpark:0x83898e,field:0x7a945f,practice:0x949899,grass:0x759064,basketball:0xa86b65,multi:0xa56d62};
 for(const g of D.twGround||[]){
  const pts=g.ring.map(project),holes=(g.holes||[]).map(h=>h.map(project)),all=[pts,...holes].flat(), kind=g.kind;
  if(!all.every(p=>Number.isFinite(height(...p))))continue;
  const yy=(p,d)=>[p[0],height(...p)+d,p[1]],z=kind==='grass'?.088:kind==='carpark'?.135:.168;
  const tri=(a,b,c,k=0)=>{
   const L=[len(a,b),len(b,c),len(c,a)],i=L.indexOf(Math.max(...L));
   if(k>=8||L[i]<16){q.tri(colors[kind],yy(a,z),yy(b,z),yy(c,z));return}
   const v=[a,b,c],m=mix(v[i],v[(i+1)%3],.5);tri(v[i],m,v[(i+2)%3],k+1);tri(m,v[(i+1)%3],v[(i+2)%3],k+1)
  };
  for(const [i,j,k] of api.triangulate(pts,holes))tri(all[i],all[j],all[k]);
  function stripe(a,b,w=.115,c=0xefe7cd){
   const l=len(a,b);if(l<.04)return;
   const u=(b[1]-a[1])*w*.5/l,v=(a[0]-b[0])*w*.5/l,e=(p,s)=>yy([p[0]+s*u,p[1]+s*v],z+.044);
   q.quad(c,e(a,1),e(b,1),e(b,-1),e(a,-1))
  }
  if(kind==='basketball'&&pts.length===4){
   const [a,b,c,d]=len(pts[0],pts[1])>len(pts[1],pts[2])?pts:[...pts.slice(1),pts[0]],uv=(x,t)=>mix(mix(a,b,x),mix(d,c,x),t),line=(x,t,i,j)=>stripe(uv(x,t),uv(i,j));
   const inset=[uv(.045,.055),uv(.955,.055),uv(.955,.945),uv(.045,.945)];
   q.quad(0x618b7b,...inset.map(p=>yy(p,z+.021)));
   inset.forEach((p,i)=>stripe(p,inset[(i+1)%4]));
   line(.5,.055,.5,.945);
   for(const x of [.045,.955]){const a=x<.5?.235:.765;line(x,.35,a,.35);line(x,.65,a,.65);line(a,.35,a,.65)}
   const r=i=>uv(.5+.063*Math.cos(i*Math.PI/8),.5+.12*Math.sin(i*Math.PI/8));
   for(let i=0;i<16;i++)stripe(r(i),r(i+1))
  }
  if(kind==='carpark'&&g.axis){
   // Indicative bay lines wholly inside the surveyed parcel, not counted or live parking spaces.
   const A=g.axis.map(project), [a,b,c,d]=len(A[0],A[1])>len(A[1],A[2])?A:[...A.slice(1),A[0]],L=len(a,b),W=len(a,d),uv=(x,t)=>mix(mix(a,b,x/L),mix(d,c,x/L),t/W);
   for(let x=5;x+4.8<L-4;x+=16)for(let t=4;t<W-4;t+=2.72){
    const seg=[0,.25,.5,.75,1].map(k=>uv(x+4.8*k,t));
    if(seg.every(p=>inside(p,pts)&&!holes.some(h=>inside(p,h))))stripe(seg[0],seg[4],.14,0xddd9c9)
   }
  }
 }
}
globalThis.A21TamsuiWest={draw,landscape};
})();
