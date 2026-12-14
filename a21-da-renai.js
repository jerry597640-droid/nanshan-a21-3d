/* Eastern Taipei: original exterior detail in the existing Three.js A21 batch.
 * OSM building and part outlines; classified finishes and vegetation are illustrative.
 * No duplicate road, indoor circulation or Google tile geometry.
 */
(()=>{
'use strict';
const center=p=>p.reduce((s,[x,z])=>[s[0]+x/p.length,s[1]+z/p.length],[0,0]);
function edges(r,fn){
 const winding=Math.sign(r.reduce((s,[x,y],i)=>s+x*r[(i+1)%r.length][1]-y*r[(i+1)%r.length][0],0))||1;
 for(let i=0;i<r.length;i++){
  const [x,z]=r[i],b=r[(i+1)%r.length],dx=b[0]-x,dz=b[1]-z,L=Math.hypot(dx,dz);
  if(L<.05)continue;
  const u=winding*dz/L,v=-winding*dx/L;
  fn((t,h,d=0)=>[x+dx*t+d*u,h,z+dz*t+d*v],L,u,v);
 }
}
function draw(api,{b,q,ground,top,height,project,rect}){
 if(!b.variant?.startsWith('renai-'))return false;
 const k=b.variant.slice(6),[wall,roof,glass,base,trim]=b.colors;
 const levels=Math.max(1,b.levels),school=k==='school'||k==='clock',medical=k==='hospital'||k==='clinic';
 const body=b.raParts?.map(x=>({...x,p:x.ring.map(project),holes:(x.holes||[]).map(r=>r.map(project))}))||[{p:b.p,holes:b.holes||[],lo:0,hi:levels}];
 const y=a=>height(...a)??ground,F=Math.max(ground,...b.p.map(y));
 const step=b.height/levels;
 for(const part of body){
  const {p,holes}=part,Y=F+step*part.hi,y0=F+step*part.lo,H=Y-y0,c=center(p);
  q.polygon(roof,p,holes,()=>Y);
  if(part.lo>0)q.polygon(base,p,holes,()=>y0);
  for(const loop of [p,...holes])edges(loop,(pt,L,nx,nz)=>{
   const low=t=>part.lo?y0:y([pt(t,0)[0],pt(t,0)[2]])-.23;
   const panel=(paint,a,z,h,r,d=.04,m=0)=>{
    if(r-h>.002&&z>a)q.quad(paint,pt(a,h,d),pt(z,h,d),pt(z,r,d),pt(a,r,d),m);
   };
   const slab=(paint,a,z,h,d,t=.13)=>{
    panel(paint,a,z,h-t,h,d);
    q.quad(paint,pt(a,h,.015),pt(z,h,.015),pt(z,h,d),pt(a,h,d));
   };
   q.quad(wall,pt(0,low(0)),pt(1,low(1)),pt(1,Y),pt(0,Y));
   if(loop!==p||L<.4)return;
   if(!part.lo)panel(base,0,1,F,F+Math.min(3.4,H*.5));
   const count=Math.max(1,Math.min(30,Math.round(L/(school?4.2:medical?3.4:3.1))));
   const topBand=(col,a,b)=>panel(col,0,1,Y-a,Y-b,.081);
   if(k==='sogo-green'){
    if(!part.lo){
     panel(0x32545b,.012,.988,F+.39,F+6.2,.074,2);
     if(L>3)for(let i=1;i<count;i++)panel(0x647679,(i-.057)/count,(i+.057)/count,F+.4,F+6.28,.112);
     slab(0x959998,0,1,F+6.40,.34,.27);
    }
    panel(0x365962,.002,.998,Y-10.75,Y-.57,.058,2);
    for(let i=1;i<count;i++)panel(0x8eafaa,(i-.026)/count,(i+.026)/count,Y-10.66,Y-.52,.08);
    topBand(0x77b6ae,.64,.03);
    if(L>7.5){
     const y1=Math.max(y0+.25,F+7.1),y2=Y-11.10;
     for(let i=1;i<count;i++)panel(0x568b87,(i-.012)/count,(i+.012)/count,y1,y2,.055);
     if(nz<-.6||nx>.8){
      q.quad(0x334e57,pt(.61,y1,.09),pt(.73,y1,.09),pt(.88,y2,.09),pt(.84,y2,.09),2);
      for(let j=2;j<=8;j++)panel(0x79aca9,.82,.93,F+step*j,F+step*j+.1,.083);
      if(L>18){
       panel(0x9bb7b5,.055,.49,y1+4,y2-8,.079);
       panel(0x91a8a5,.065,.48,y1+4.5,y2-8.5,.104);
      }
     }
    }
    return
   }
   if(k==='sogo-white'||k==='sogo-stone'){
    const white=k==='sogo-white';
    if(!part.lo){
     panel(0x36474d,.01,.99,F+.43,F+3.62,.09,2);
     slab(0xb6afa0,0,1,F+3.68,.50,.31);
     if(L>4)for(let i=1;i<count;i++)panel(0xa9aca1,(i-.06)/count,(i+.06)/count,F+.4,F+3.65,.11);
    }
    for(let j=part.lo+1;j<part.hi;j++){
     const h=F+j*step;
     if(white&&j>3&&j%2===0)panel(0x6b7674,0,1,h-.62,h+.02,.088,2);
     if(!white)panel(glass,.05,.95,h-.77,h+.30,.058,2);
     if(j%2===0||!white)slab(trim,0,1,h+.22,.17,.21);
    }
    if(!part.lo&&part.hi>4&&L>=10)panel(white?0xb9b9aa:0x977166,.11,.89,F+4.05,F+10.7,.15);
    topBand(trim,.7,.1);return
   }
   if(k==='taishin'||k==='finance'||k==='bank'||k==='cathay'){
    const copper=k==='cathay',blue=k==='taishin',fin=k==='finance',accent=copper?0x9d6a60:trim;
    if(H>2.9)panel(glass,0,1,y0+1.1,Y-.89,.036,2);
    for(let j=part.lo+1;j<part.hi;j++){
     const h=F+j*step;
     panel(blue?0x677484:wall,0,1,h-(copper?.82:.52),h+.17,.065);
     if(j%3===0||blue)panel(accent,0,1,h+.16,h+.25,.087);
    }
    for(let i=0;i<count;i++){
     const mid=(i+.5)/count,w=Math.min(.36,(copper?.42:fin?.36:.10)*count/L);
     panel(accent,mid-w/count,mid+w/count,y0+.5,Y-.29,.099);
    }
    if(copper&&L>13)for(const a of [0,.945])panel(wall,a,a+.055,y0+.2,Y+.1,.21);
    if(fin&&L>14)panel(trim,.45,.55,y0+.5,Y+.08,.176);
    topBand(trim,blue?1.36:.9,.06);
    return
   }
   if(H<2.9||L<1.26)return;
   for(let j=part.lo;j<part.hi;j++){
    const h=F+j*step,h1=h+(j?.78:.42),h2=Math.min(Y-.32,h+step-.51);
    if(h1>h2)continue;
    if(medical||school)panel(glass,.032,.968,h1,h2,.064,2);
    for(let i=0;i<count;i++){
     const a=(i+.12)/count,z=(i+.88)/count,r=(a+z)/2;
     if(!medical&&!school)panel(glass,a,z,h1,h2,.066,2);
     else panel(wall,i/count,(i+.103)/count,h1-.05,h2+.03,.084);
     if(L>3)panel(trim,r-.032/L,r+.032/L,h1,h2,.09);
    }
    if(L>2.7)slab(medical&&j%3===0?0x8c9e9c:trim,0,1,h2+.18,school?.28:k==='apt'?.22:.15,medical?.28:.13);
    if(k==='apt'&&L>6&&j>0)panel(0x7f8986,.03,.97,h+.58,h+.72,.22);
   }
   topBand(trim,.26,.03);
  });
  if(k==='clock'&&p.length>3){
   const rr=rect(c,4.1,4.1);
   q.solid(0xa08b70,rr,()=>Y+1.75,()=>Y);
   const peak=[c[0],Y+3.48,c[1]];
   for(let i=0;i<4;i++)q.tri(0x4b645e,[rr[i][0],Y+1.75,rr[i][1]],[rr[(i+1)%4][0],Y+1.75,rr[(i+1)%4][1]],peak)
  }
  if(k==='sogo-green'&&part.hi===12&&b.raRoof)for(const s of b.raRoof){
   const pts=s.ring.map(project);
   q.solid(0xa3acaa,pts,()=>Y+2.28,()=>Y+.028);
   q.polygon(s.tone,pts,[],()=>Y+2.32);
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 for(const r of D.renai||[]){
  const p=r.ring.map(project),holes=(r.holes||[]).map(h=>h.map(project)),h0=height(...p[0]);
  if(!Number.isFinite(h0)||!p.every(a=>Number.isFinite(height(...a))))continue;
  const z=a=>height(...a)??h0;
  const court=r.kind==='court',wood=r.kind==='wood';
  const c=court?0x618f82:wood?0x486942:0x7c905f;
  const verts=[p,...holes].flat();
  const tri=(a,b,c0,depth=0)=>{
   const v=(a)=>[a[0],z(a)+.183,a[1]];
   const len=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
   const d=len(a,b),e=len(a,c0),f=len(b,c0);
   if(depth>9||Math.max(d,e,f)<95){q.tri(c,v(a),v(b),v(c0));return}
   if(e>d&&e>=f)[b,c0]=[c0,b];else if(f>d&&f>e)[a,c0]=[c0,a];
   const m=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];tri(a,m,c0,depth+1);tri(m,b,c0,depth+1)
  };
  for(const [a,b,c0] of api.triangulate(p,holes))tri(verts[a],verts[b],verts[c0]);
  edges(p,(pt,L)=>{
   const n=Math.ceil(L/3.5);
   for(let i=0;i<n;i++){
    const at=(t,d=0)=>{const a=pt(t,0,d);a[1]=z([a[0],a[2]])+.224;return a};
    q.quad(court?0xe0dbbd:0x9b9887,at(i/n),at((i+1)/n),at((i+1)/n,-.18),at(i/n,-.18));
   }
  });
  for(const [j,t] of (r.trees||[]).entries()){
   const [x,w]=project(t),g=z([x,w]),h=4.2+(j*1.7)%3.8,b=2.55+(j*.467)%1.19;
   const pt=(a,r,v)=>[x+r*Math.cos(a),g+v,w+r*Math.sin(a)];
   for(let i=0;i<8;i++){
    const u=i*Math.PI*.25,v=(i+1)*Math.PI*.25;
    q.quad(0x5f5746,pt(u,.13,-.15),pt(v,.13,-.15),pt(v,.13,.63*h),pt(u,.13,.63*h));
    q.tri(j%3?0x547351:0x4a6748,pt(u,b,h*.66),pt(v,b,h*.66),[x,g+h,w]);
    q.tri(0x304a39,pt(u,b,h*.66),pt(v,b,h*.66),[x,g+h*.31,w]);
   }
  }
 }
}
globalThis.A21DaRenai={draw,landscape}
})();
