/* Small audit batch from Taichung's public building GIS, 2025-12-16.
   https://data.gov.tw/dataset/158889 · Taiwan Open Government Data License v1.0.
   Model height from published floor count is an estimate, not a survey. */
(()=>{
'use strict';
const point=(s,r)=>{
 let c=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const a=r[j],b=r[i];
  if((a[1]>s[1])!==(b[1]>s[1])&&s[0]<(b[0]-a[0])*(s[1]-a[1])/(b[1]-a[1])+a[0])c=!c;
 }
 return c
};
const bounds=(r)=>r.reduce(([a,b,c,d],[x,z])=>[Math.min(a,x),Math.min(b,z),Math.max(c,x),Math.max(d,z)],[Infinity,Infinity,-Infinity,-Infinity]);
const area=(r)=>Math.abs(r.reduce((s,v,i)=>{const w=r[(i+1)%r.length];return s+(v[0]-r[0][0])*(w[1]-r[0][1])-(v[1]-r[0][1])*(w[0]-r[0][0]);},0))*.5;
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const intersect=(a,b,c,d)=>cross(a,b,c)*cross(a,b,d)<-1e-10&&cross(c,d,a)*cross(c,d,b)<-1e-10;
const inside=(p,r,holes)=>point(p,r)&&!holes.some(h=>point(p,h));
function conflicts(a,b){
 const [x0,z0,x1,z1]=a.bounds,[X0,Z0,X1,Z1]=b.bounds;
 if(Math.min(x1,X1)-Math.max(x0,X0)<.18||Math.min(z1,Z1)-Math.max(z0,Z0)<.18)return false;
 const center=(r)=>[r.reduce((a,b)=>a+b[0],0)/r.length,r.reduce((a,b)=>a+b[1],0)/r.length];
 const A=[a.pts,...a.holes],B=[b.pts,...b.holes];
 if(A.some(r=>r.some(v=>inside(v,b.pts,b.holes)))||B.some(r=>r.some(v=>inside(v,a.pts,a.holes))))return true;
 if([center(a.pts),center(b.pts)].some(p=>inside(p,a.pts,a.holes)&&inside(p,b.pts,b.holes)))return true;
 return A.some(r=>B.some(q=>r.some((a,i)=>q.some((b,j)=>intersect(a,r[(i+1)%r.length],b,q[(j+1)%q.length])))));
}
function fill(rows,tx,ty,api,scope){
 const entries=globalThis.A21TaichungAuditFootprints?.[tx+'/'+ty]??[];
 if(!entries.length)return rows;
 const occupied=rows.map(r=>({pts:r.pts,holes:r.holes||[],bounds:bounds(r.pts)})), additions=[];
 for(const [id,levels,pin,rings] of entries){
   if(!Array.isArray(rings)||!rings.length||!Number.isFinite(levels)||levels<1||levels>80)continue;
   const [x,z]=api.geoToWorld(...pin);
   if(scope.locate?.(x,z)?.id!=='66000'||api.insideLegacy?.(x,z))continue;
   const [pts,...holes]=rings.map(r=>r.map(ll=>api.geoToWorld(...ll)));
   if(pts.length<3||pts.length>=400)continue;
   const a=area(pts)-holes.reduce((s,h)=>s+area(h),0);if(a<7)continue;
   const candidate={x,z,pts,holes,area:a,rawHeight:null,h:Math.max(3.2,levels*3.2),meta:levels>=12?6:2,baseH:0,bounds:bounds(pts),officialTaichung:{id,levels}};
   if(occupied.some(b=>conflicts(candidate,b)))continue;
   occupied.push(candidate);additions.push(candidate);
 }
 return additions.length?rows.concat(additions):rows;
}
globalThis.A21TaichungAudit={fill,conflicts};
})();
