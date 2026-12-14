/* A21 | Hedi, Hakka Park, National Taiwan University. Public map footprints,
   schematic elevations, roof finishes and vegetation. Native shared Three.js batch. */
(()=>{'use strict';
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const area=p=>p.reduce((v,[x,z],i)=>{let [a,b]=p[(i+1)%p.length];return v+(x-p[0][0])*(b-p[0][1])-(z-p[0][1])*(a-p[0][0])},0);
// Subdivide triangulated roofs/terrain without bridging courtyards or concavities.
function surface(api,q,p,holes,shade,sample,n){
 const v=[p,...holes].flat();
 function split(a,b,c,k){
  if(k===0){q.tri(shade,sample(a),sample(b),sample(c));return}
  const u=mix(a,b,.5),w=mix(b,c,.5),r=mix(c,a,.5);
  split(a,u,r,k-1);split(b,w,u,k-1);split(c,r,w,k-1);split(u,w,r,k-1);
 }
 for(const [a,b,c] of api.triangulate(p,holes))if(Math.abs(area([v[a],v[b],v[c]]))>1e-5)split(v[a],v[b],v[c],n)
}
// Lathe from horizontal rings, including a closed apex. Radius and elevation in metres.
function spin(q,p,c,profile,n){
 const f=([y,r],j)=>[p[0]+Math.cos(2*Math.PI*j/n)*r,y,p[1]+Math.sin(2*Math.PI*j/n)*r];
 for(let i=1;i<profile.length;i++)for(let j=0;j<n;j++){
  const u=profile[i-1],v=profile[i];
  if(v[1]===0)q.tri(c,f(u,j),f(u,j+1),f(v,j));
  else if(u[1]===0)q.tri(c,f(u,j),f(v,j+1),f(v,j));
  else q.quad(c,f(u,j),f(u,j+1),f(v,j+1),f(v,j))
 }
}

function draw(api,options){
 const {b,q,ground,top,height,project,rect}=options;
 if(!b.variant?.startsWith('ns-'))return false;
 const kind=b.variant.slice(3),base=top-b.height,c=project(b.point);
 if(kind==='pavilion'){
  const lake=b.id==='osm-39220088',eave=lake?base+3.65:base+3.05;
  q.solid(0x978b79,b.p,()=>base+.34,p=>(height(...p)??ground)-.18);
  const shadow=b.p.map(v=>mix(c,v,.86));
  for(const v of shadow){
   spin(q,v,lake?0x934b36:0x6a5545,[[base+.32,.116],[eave,.116]],7);
   spin(q,v,0xb9ae99,[[base+.32,.175],[base+.68,.175]],7)
  }
  if(lake){
   spin(q,c,0x4b5c57,[[eave-.12,2.1],[eave,3.03],[eave+.65,1.63],[eave+1.08,.95]],6);
   spin(q,c,0xa56646,[[eave+.98,.83],[eave+1.25,.83]],6);
   spin(q,c,0x465754,[[eave+1.22,1.35],[eave+1.59,.8],[top,0]],6);
   spin(q,c,0xac865b,[[top-.14,.107],[top+.38,0]],8)
  }else q.solid(0xa1a69c,b.p,()=>eave+.18,()=>eave-.13);
  return true
 }
 if(kind==='jing'){
  q.solid(0xc3b9a1,b.p,()=>base+.205,p=>(height(...p)??ground)-.14);
  spin(q,c,0x887969,[[base+.18,1.88],[base+.52,1.89],[base+.53,0]],8);
  spin(q,c,0xae644b,[[base+.5,1.22],[base+2.62,1.13],[base+3.7,.79],[base+4.44,.64],[base+5.33,.47]],8);
  for(const [h,r]of [[2.49,1.68],[3.72,1.18],[4.92,.93]])spin(q,c,0x545952,[[base+h,r],[base+h+.13,r],[base+h+.51,r*.43]],8);
  spin(q,c,0x9c8160,[[base+5.29,.48],[top,0]],8);
  return true
 }
 if(kind==='stand'){
  for(const p of b.p.map(p=>mix(p,c,.10))){
   const g=height(...p);if(Number.isFinite(g))spin(q,p,0xb2ada2,[[g-.16,.17],[top-.1,.17]],8)
  }
  q.solid(0xb0aba2,b.p,()=>top,()=>top-.19);return true
 }
 // Keep bay logic in the same renderer used on both sides of Heping E. Rd.
 const cls=({school:'primary',hakka:'brick',arena:'primary',campus:'city',tower:'tower',sports:'primary'})[kind]||'city';
 const ok=globalThis.A21CkNtnu?.draw?.(api,{...options,b:{...b,variant:'nt-'+cls}});
 if(!ok)return false;
 if(kind==='arena'){
  // The raised central volume follows OSM building part 666572773.
  const p=project([121.5352172,25.0216355]),n=48;
  function ring(j,r){
   const a=2*Math.PI*j/n;
   return [p[0]+Math.cos(a)*r*43.6,top+.095+8.5*Math.sqrt(Math.max(0,1-r*r)),p[1]+Math.sin(a)*r*39.5]
  }
  for(let j=0;j<n;j++){
   for(let i=1;i<=10;i++){
    const r=i*.1,s=(i-1)*.1;
    const col=i<=2?0x7f989d:j%6===0?0xb5b6af:0xd1d0c9;
    if(!s)q.tri(col,ring(j,r),ring(j+1,r),ring(j,0));else q.quad(col,ring(j,r),ring(j+1,r),ring(j+1,s),ring(j,s))
   }
   const A=ring(j,1),B=ring(j+1,1);
   q.quad(0x8c9290,A,B,[B[0],top-.05,B[2]],[A[0],top-.05,A[2]])
  }
 }
 if(kind==='hakka'){
  for(const [idx,s]of (b.steps||[]).entries())for(const f of s[2]){
   const p=f.ring.map(project),holes=(f.holes||[]).map(a=>a.map(project));
   const roof=base+s[1],col=idx===0?0x933f31:0x7e8988;
   surface(api,q,p,holes,col,v=>{
    const [x,z]=v;
    let d=5.2;
    for(let k=0;k<p.length;k++){
     const [a,b]=p[k],[u,w]=p[(k+1)%p.length],dx=u-a,dz=w-b;
     const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
     d=Math.min(d,Math.hypot(x-a-dx*t,z-b-dz*t))
    }
    return [x,roof+.04+d*(idx===0?.41:.19),z]
   },3)
  }
 }
 return true
}
function landscape(api,{q,D,height,project}){
 const colors={park:0x77916d,lawn:0x829767,track:0xb25e56,blueTrack:0x4785a3,field:0x8c9d65,tennis:0xad6857,volleyball:0xcc8774,basketball:0x609184,court:0x5990a3,multi:0x6d9ba7,lake:0x4e7979,soccer:0x609565,parking:0x777976};
 let count=0;
 for(const s of D.southGround||[]){
  const k=s.kind;
  if(k==='canopy'){
   for(const [i,v]of s.pts.map(project).entries()){
    const y=height(...v);if(!Number.isFinite(y))continue;
    const m=.85+.09*(i%4);
    spin(q,v,0x725339,[[y-.17,.16],[y+3.81,.13]],6);
    spin(q,v,[0x4d7248,0x507351,0x638052,0x486345][i%4],[[y+2.4*m,0],[y+3.4*m,2.12*m],[y+5.4*m,2.55*m],[y+6.75*m,1.89*m],[y+7.5*m,0]],7)
   }
   count++;continue
  }
  const p=s.ring.map(project),holes=(s.holes||[]).map(r=>r.map(project));
  const lift=['park','lawn'].includes(k)?.086:k==='lake'?.117:k==='parking'?.115:.17;
  const at=(a,h=0)=>[a[0],height(...a)+lift+h,a[1]];
  if([p,...holes].some(r=>r.some(v=>!Number.isFinite(height(...v)))))continue;
  surface(api,q,p,holes,colors[k]||colors.lawn,v=>at(v),k==='lake'||k==='park'||k.includes('rack')?2:1);
  function line(a,b){
   const u=b[0]-a[0],v=b[1]-a[1],r=.06/Math.hypot(u,v);
   if(!Number.isFinite(r))return;
   const end=(t,m)=>at([a[0]+u*t-v*r*m,a[1]+v*t+u*r*m],.032);
   for(let i=0,n=Math.max(1,Math.ceil(Math.hypot(u,v)/5));i<n;i++)q.quad(0xe7ded0,end(i/n,-1),end((i+1)/n,-1),end((i+1)/n,1),end(i/n,1))
  }
  if(k==='track'||k==='blueTrack')for(const r of [p,...holes])r.forEach((a,i)=>line(a,r[(i+1)%r.length]));
  if(p.length===4&&['tennis','basketball','volleyball'].includes(k)){
   const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   if(dist(p[0],p[1])<dist(p[1],p[2]))p.push(p.shift());
   const [a,b,c,d]=p,pt=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v);
   for(const u of [.03,.5,.97])line(pt(u,.04),pt(u,.96));
   for(const v of [.04,.96])line(pt(.03,v),pt(.97,v));
   if(k==='volleyball'){
    for(const u of [.34,.66])line(pt(u,.04),pt(u,.96));
   }else if(k==='tennis'){
    for(const v of [.15,.85])line(pt(.03,v),pt(.97,v));
    for(const u of [.25,.75])line(pt(u,.15),pt(u,.85));
    line(pt(.25,.5),pt(.75,.5));
   }else for(const u of [.22,.78]){
    line(pt(u,.33),pt(u,.67));
    for(const v of [.33,.67])line(pt(u,v),pt(u>.5?.97:.03,v))
   }
  }
  if(k==='multi'){
   // Two schematic play courts follow the mapped school's long axis.
   const c=project([121.5222519,25.0227944]);
   const pt=(x,z)=>[c[0]+.756*x-.655*z,c[1]+.655*x+.756*z];
   for(const z of [-7.6,7.6]){
    const r=[pt(-12,z-6.7),pt(12,z-6.7),pt(12,z+6.7),pt(-12,z+6.7)];
    q.quad(0x5f9e90,...r.map(v=>at(v,.031)));
    for(const x of [-12,12]){
     const a=x>0?7.3:-7.3;
     q.quad(0xbd705b,...[pt(x,z-2.5),pt(a,z-2.5),pt(a,z+2.5),pt(x,z+2.5)].map(v=>at(v,.063)))
    }
    for(const x of [-12,0,12])line(pt(x,z-6.7),pt(x,z+6.7))
   }
  }
  count++
 }
 return count
}
globalThis.A21NtnuSouth={draw,landscape};
})();
