/* 77–81 Daan park: terrain-fit public exterior details; OSM contributors, ODbL.
   Seat/table geometry and planted colors use public reference photos, not imported geometry. */
(()=>{
'use strict';
const at=(p,y)=>[p[0],y,p[1]],len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const mid=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
const normal=(a,b,L)=>[(b[1]-a[1])/L,(a[0]-b[0])/L];
const area=r=>r.reduce((s,p,i)=>{const t=r[(i+1)%r.length];return s+p[0]*t[1]-t[0]*p[1]},0);
function hit(P,x,z){let on=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])on=!on;}return on;}
function frame(P){
 let ai=P[0],bi=P[1],max=0;
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=len(a,b);if(l>max){ai=a;bi=b;max=l;}}
 const u=[(bi[0]-ai[0])/max,(bi[1]-ai[1])/max],v=[-u[1],u[0]];
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
 const xs=P.map(a=>dot(a,u)),ys=P.map(a=>dot(a,v)),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...ys),z1=Math.max(...ys);
 const fn=(x,z)=>{const A=x0+(x1-x0)*x,B=z0+(z1-z0)*z;return [u[0]*A+v[0]*B,u[1]*A+v[1]*B];};
 return { u,v,x0,x1,z0,z1,fn,proj:p=>[dot(p,u),dot(p,v)] };
}
function draw(api,{b,q,height,ground,top,rect}){
 if(!b.variant?.startsWith('p77-'))return false;
 const k=b.variant.slice(4),P=b.p;
 if(k==='stage'){
  const F=frame(P),W=F.z1-F.z0,H=top-.26,R=p=>{const t=(F.proj(p)[1]-F.z0)/W;return H+.48*Math.sin(Math.PI*t)-.51*t;};
  const floor=p=>height(...p);const level=Math.max(...P.map(floor))+.23;
  q.solid(0xada295,P,()=>level,p=>(floor(p)??ground)-.13);
  // Open visible roof and columns, not an opaque building extrusion.
  q.polygon(0xc9c0aa,P,[],R);q.polygon(0x948d83,P,[],p=>R(p)-.14);
  for(let i=0;i<P.length;i++){
   const a=P[i],z=P[(i+1)%P.length];q.quad(0x8a8275,at(a,R(a)-.18),at(z,R(z)-.18),at(z,R(z)),at(a,R(a)));
  }
  for(const [x,z]of [[.12,.25],[.88,.25],[.16,.71],[.84,.71]]){
   const p=F.fn(x,z);if(!hit(P,...p))continue;
   q.solid(0x717872,rect(p,.23,.24),t=>R(t)-.13,t=>(floor(t)??ground)-.14);
   q.solid(0x938d82,rect(p,.38,.38),()=>level+.19,()=>level+.015);
  }
  return true;
 }
 if(k==='service'){
  const f=p=>(height(...p)??ground)-.19;
  q.solid(0xb8b5a4,P,()=>top,f);
  q.polygon(0x777f72,P,b.holes,()=>top+.045);
  const F=frame(P),s=Math.sign(area(P));
  for(let i=0;i<P.length;i++){
   const a=P[i],z=P[(i+1)%P.length],l=len(a,z);
   if(l<2.55)continue;
   const [dx,dz]=normal(a,z,l),v=(x,h,o)=>[a[0]+(z[0]-a[0])*x+dx*o*s,h,a[1]+(z[1]-a[1])*x+dz*o*s];
   for(let j=0,n=Math.ceil(l/1.48);j<n;j++){
    const l=(j+.16)/n,r=(j+.54)/n;
    q.quad(i%2===0?0x7c896e:0x85816c,v(l,ground+.45,.06),v(r,ground+.45,.06),v(r,top-.38,.06),v(l,top-.38,.06));
   }
   q.quad(0x9a9d88,v(0,top-.32,.075),v(1,top-.32,.075),v(1,top+.1,.075),v(0,top+.1,.075));
  }
  return true;
 }
 // Ordinary backstreet envelopes: draw in the existing facade generator.
 return false;
}
function landscape(api,{q,height,project,D}){
 const tones={grass:[0x799858,0x769359,0x809960],garden:[0x71865b,0x829164,0x6c8257],woods:[0x617954,0x637f56,0x698052],cover:[0x83956a,0x7e9362,0x7d9265]};
 for(const p of D.park77Ground||[]){
  const m=(p.ring||[]).map(project),holes=(p.holes||[]).map(r=>r.map(project)),V=[m,...holes].flat();
  if(m.length<3||m.some(q=>!Number.isFinite(height(...q))))continue;
  const shades=tones[p.kind]||tones.cover;
  const n=String(p.id).split('').reduce((s,c)=>s+c.charCodeAt(0),0),shade=shades[n%shades.length];
  const elevate=a=>at(a,height(...a)+.108);
  const paint=(a,b,c,k)=>{
   const ds=[len(a,b),len(b,c),len(c,a)],mx=Math.max(...ds);
   if(mx>9.4&&k<10){
    const i=ds.indexOf(mx),p=[a,b,c],u=p[i],v=p[(i+1)%3],w=p[(i+2)%3],m=mid(u,v);
    paint(u,m,w,k+1);paint(m,v,w,k+1);
   }else q.tri(shade,elevate(a),elevate(b),elevate(c));
  };
  for(const [a,b,c]of api.triangulate(m,holes))paint(V[a],V[b],V[c],0);
 }
 const H=(D.park77Objects||[]).find(a=>a.kind==='havel');if(!H)return;
 const c=project(H.point),base=height(...c);if(!Number.isFinite(base))return;
 const theta=.46,xz=(x,z)=>[c[0]+x*Math.cos(theta)-z*Math.sin(theta),c[1]+x*Math.sin(theta)+z*Math.cos(theta)];
 const pos=(x,z,y)=>at(xz(x,z),base+y);
 const wood=0x825a37,edge=0xab7b4c,metal=0x6d5641,stem=0x6d6b54;
 const box=(co,x,z,w,d,lo,hi)=>q.solid(co,[xz(x-w/2,z-d/2),xz(x+w/2,z-d/2),xz(x+w/2,z+d/2),xz(x-w/2,z+d/2)],()=>base+hi,()=>base+lo);
 const circle=(cx,cz,r,n)=>Array.from({length:n},(_,i)=>{const t=2*Math.PI*i/n;return xz(cx+Math.cos(t)*r,cz+Math.sin(t)*r);});
 // Real installation: two wooden armchairs with curving metal arms, and a round table around a tree.
 const o=circle(0,0,.60,24),inner=circle(0,0,.107,16);
 q.polygon(edge,o,[inner],()=>base+.787);
 q.polygon(wood,o,[inner],()=>base+.725);
 for(let j=0;j<24;j++)q.quad(wood,at(o[j],base+.725),at(o[(j+1)%24],base+.725),at(o[(j+1)%24],base+.787),at(o[j],base+.787));
 for(const [x,z]of [[.41,0],[-.41,0],[0,.41],[0,-.41]])box(metal,x,z,.052,.052,-.12,.74);
 q.solid(stem,circle(0,0,.079,10),()=>base+3.08,()=>base-.13);
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,b=(j+1)*Math.PI/4,l=2.95;
  q.tri(j%2?0x586e4a:0x6f8756,pos(Math.cos(a)*.76,Math.sin(a)*.76,l-.28),pos(Math.cos(b)*.76,Math.sin(b)*.76,l-.26),pos(0,0,l+1.08));
  q.tri(0x647c4a,pos(Math.cos(a)*.76,Math.sin(a)*.76,l-.28),pos(0,0,l-.86),pos(Math.cos(b)*.76,Math.sin(b)*.76,l-.26));
 }
 for(const s of [-1,1]){
  for(let j=0;j<7;j++)box(j%2?wood:edge,s*1.015,-.30+j*.068,.55,.050,.425,.475);
  for(const e of [-1,1])for(const w of [-1,1])box(metal,s*1.015+e*.245,w*.235,.047,.049,-.11,.48);
  for(let j=0;j<8;j++){
   const x=s*1.015-.255+j*.070;
   q.quad(wood,pos(x,-.218,.46),pos(x+.052,-.218,.46),pos(x+.052,-.305,.99),pos(x,-.305,.99));
  }
  for(const a of [-.31,.31]){
   box(metal,s*1.015+a,-.035,.045,.48,.657,.696);box(metal,s*1.015+a,.180,.040,.045,.45,.688);
  }
 }
}
globalThis.A21Park77={draw,landscape};
})();
