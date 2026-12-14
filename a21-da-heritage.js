/* C-LAB / Taipei Tech / Xing'an. OSM public outlines including concavities and courts.
   Exterior palettes and partial heights are schematic. No imported photographic meshes. */
(()=>{
'use strict';
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const pt=(p,y)=>[p[0],y,p[1]], size=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const arc=(a,b)=>{const v=(t,h)=>pt(mix(a,b,t),h);return v};
const signed=P=>P.reduce((s,b,i)=>{const a=P[(i+1)%P.length];return s+b[0]*a[1]-b[1]*a[0]},0);
function edges(P,inner,f){
 const sign=(signed(P)>0?1:-1)*(inner?-1:1);
 for(let i=0;i<P.length;i++){
  const x=P[i],y=P[(i+1)%P.length],L=size(x,y);if(L<.012)continue;
  const u=(y[0]-x[0])/L,v=(y[1]-x[1])/L;
  const F=(t,h,d=0)=>[x[0]+L*t*u+sign*d*v,h,x[1]+L*t*v-sign*d*u];
  f(F,L,i,x,y)
 }
}
const palette={
 lab:[0x796357,0xab503d,0x39454a,0xbbb19d,0x9e806c],
 red:[0x984f40,0x555952,0x334547,0xe6dbc0,0xc49b82],
 gallery:[0xb7ad9d,0x706e66,0x505552,0xd0c7b8,0x968575],
 screen:[0xc2b999,0x928e83,0x4e5550,0xe6dcc3,0xb3a088],
 library:[0xb3aa94,0x8c8277,0x4c5759,0xc8bda5,0x888177],
 culture:[0xab9989,0x877766,0x505956,0xd9c9b2,0x9c8a7b],
 hall:[0xc6b8a1,0x9a5643,0x495558,0xd7ccb7,0x9c9488],
 school:[0xc9b79a,0x938878,0x536965,0xe4d8b5,0xba806d],
 college:[0xc1b7a3,0x88857a,0x425561,0xd6d0bd,0xaa9f8b],
 portico:[0xd6cbb6,0x91887c,0x54615e,0xe9e2ce,0xbeae92],
 admin:[0xc5b9a6,0x888981,0x46606b,0xd7d1c1,0x968373],
 materials:[0xbaa48f,0x827765,0x3a5559,0xdbcbac,0x916956],
 science:[0xb8aa9a,0x848985,0x39515f,0xd5c4ad,0x90735e],
 dorm:[0xc6baa8,0x908e84,0x536467,0xe5d8c6,0x9f7f69],
 campTower:[0x9ca69e,0x7f8989,0x415c68,0xbac3c0,0x667d84]
};
function labRoof(q,P,Y){
 // Each face is bounded by one line of the U-shaped outline; the two inside
 // valleys reach the courtyard corners without filling the open north side.
 const [a,b,c,d,e,f,g,h]=P;
 const L=mix(mix(b,a,.5),mix(c,h,.5),.28),R=mix(mix(e,f,.5),mix(d,g,.5),.28);
 const X=mix(c,h,.5),Z=mix(d,g,.5),H=Y+3.81;
 const ridge=[L,X,Z,R];
 const s=[L,L,X,Z,R,R,Z,X], outer=[a,b,c,d,e,f,g,h];
 for(let i=0;i<8;i++){
  const j=(i+1)%8,A=pt(outer[i],Y),B=pt(outer[j],Y),C=pt(s[j],H),D=pt(s[i],H);
  const color=[0xa74e37,0xa65342,0xb45d47,0x9d5041,0x9f5239,0xaa5943,0xb85c47,0x9e4c3d][i];
  if(s[i]===s[j])q.tri(color,A,B,C);else q.quad(color,A,B,C,D);
  // Tapered ceramic seams slope from the ridge to the individual eave.
  const n=Math.max(2,Math.floor(size(outer[i],outer[j])/1.34));
  for(let k=1;k<n;k++){
   const u=k/n,w=.034/size(outer[i],outer[j]),t=(p,r,v)=>{const m=mix(p,r,v);m[1]+=.034;return m};
   const x=t(A,B,u-w),y=t(A,B,u+w),z=t(D,C,u+w),r=t(D,C,u-w);
   if(s[i]===s[j])q.tri(0x8a483b,x,y,z);else q.quad(0x8a483b,x,y,z,r)
  }
 }
 for(let i=0;i<3;i++){
  const p=ridge[i],r=ridge[i+1],d=size(p,r),a=[(p[1]-r[1])*.16/d,(r[0]-p[0])*.16/d];
  for(const k of [1,-1])q.quad(0x905344,pt(p,H+.13),pt(r,H+.13),pt([r[0]+a[0]*k,r[1]+a[1]*k],H-.014),pt([p[0]+a[0]*k,p[1]+a[1]*k],H-.014));
 }
}
function draw(api,{b,q,ground,top,height,project,rect}){
 const kind=b.variant?.startsWith('dc-')?b.variant.slice(3):'';
 if(!palette[kind])return false;
 const [wall,roof,glass,stone,accent]=palette[kind];
 const small=kind==='lab'||kind==='red',academic=['college','materials','admin','science','dorm','school'].includes(kind);
 const groundAt=p=>height(...p)??ground;
 const base=Math.max(ground,...b.p.map(groundAt)),Y=base+b.height;
 const box=(p,w,d,y,t,color)=>q.solid(color,rect(p,w,d),()=>t,()=>y);
 function shell(P,holes,yT,count,upper=false){
  const yB=upper?base+3.2:base,step=(yT-yB)/Math.max(1,count);
  const roofU=kind==='lab'&&P.length===8, gable=(kind==='red'||kind==='hall')&&P.length===4;
  if(roofU)labRoof(q,P,yT);
  else if(gable){
   const m=size(P[0],P[1])>=size(P[1],P[2])?0:1,A=P[m],B=P[(m+1)%4],C=P[(m+2)%4],D=P[(m+3)%4];
   const a=pt(A,yT),e=pt(B,yT),f=pt(C,yT),g=pt(D,yT);
   const H=yT+(kind==='red'?1.48:2.54),x=pt(mix(A,D,.5),H),z=pt(mix(B,C,.5),H);
   q.quad(roof,a,e,z,x);q.quad(roof,g,f,z,x);q.tri(wall,a,g,x);q.tri(wall,f,e,z)
  }else q.polygon(roof,P,holes,()=>yT);
  for(const ring of [P,...holes])edges(ring,ring!==P,(F,L,i,A,B)=>{
   const y0=upper?yB:groundAt(A)-.21,y1=upper?yB:groundAt(B)-.21;
   const panel=(c,t,u,lo,hi,d=.05,k=0)=>{if(u>t&&hi>lo)q.quad(c,F(t,lo,d),F(u,lo,d),F(u,hi,d),F(t,hi,d),k)};
   const fascia=(c,t,u,lo,d,e=.105)=>{
    panel(c,t,u,lo-e,lo,d);
    q.quad(c,F(t,lo,.015),F(u,lo,.015),F(u,lo,d),F(t,lo,d))
   };
   if(kind==='portico'){
    panel(stone,0,1,yT-.54,yT,.0);fascia(accent,0,1,yT,.11);
    const n=Math.ceil(L/4.6);
    for(let r=0;r<n;r++){
     const t=(r+.5)/n,p=F(t,0,-.21),c=[p[0],p[2]];
     box(c,.34,.34,groundAt(c)-.15,yT-.49,wall)
    }
    return
   }
   q.quad(wall,F(0,y0),F(1,y1),F(1,yT),F(0,yT));
   if(!upper)q.quad(accent,F(0,y0,.042),F(1,y1,.042),F(1,yB+.52,.042),F(0,yB+.52,.042));
   fascia(stone,0,1,yT,small?.26:.14,.23);
   if(L<1.7||step<1.4)return;
   const n=Math.min(39,Math.max(1,Math.round(L/(kind==='red'?2.1:small?3.72:kind==='campTower'?2.65:3.65))));
   const fold=kind==='lab'&&[1,3,5,7].includes(i)&&L>10;
   for(let j=0;j<count;j++){
    const y=yB+j*step;
    const open=j===0&&['admin','campTower'].includes(kind);
    const lo=y+step*(open?.10:kind==='hall'?.42:.24),hi=y+step*(small?.84:.79);
    if(academic||small||kind==='gallery'||kind==='campTower')fascia(kind==='school'?accent:stone,.005,.995,y+step*.9,academic?.19:.14);
    for(let l=0;l<n;l++){
     const wide=kind==='campTower'?.87:kind==='school'?.78:kind==='red'?.57:fold?.74:.66;
     const m=(l+.5)/n,t=m-.5*wide/n,u=m+.5*wide/n;
     if(fold){
      // Straight and 45-degree side lights recessed between narrow outer piers.
      const dx=Math.min(.42,(u-t)*L*.27),T=t+dx/L,U=u-dx/L,d=dx+.065;
      for(const [a,e,r,v] of [[t,T,.065,d],[T,U,d,d],[U,u,d,.065]]){
       q.quad(glass,F(a,lo,r),F(e,lo,v),F(e,hi,v),F(a,hi,r),2);
       q.quad(stone,F(a,hi,.03),F(e,hi,.03),F(e,hi,v),F(a,hi,r));
       q.quad(accent,F(a,lo,.03),F(e,lo,.03),F(e,lo,v),F(a,lo,r))
      }
      panel(stone,m-.04/L,m+.04/L,lo,hi,d+.025);
      if(l%2===0)panel(0x5f564b,t-.10/L,t-.015/L,y,y+step,.14);
     }else{
      const door=(kind==='red'||kind==='lab')&&!j&&l===Math.floor(n/2)&&L>5;
      if(kind==='red')panel(stone,t-.11/L,u+.11/L,(door?y+.14:lo)-.13,hi+.13,.049);
      panel(glass,t,u,door?y+.14:lo,hi,.08,2);
      if(L/n>2.1)panel(kind==='red'?stone:accent,m-.037/L,m+.037/L,door?y+.14:lo,hi,.113);
      if(door)fascia(stone,t,u,hi+.15,kind==='red'?.44:.36,.11);
      if(kind==='gallery'||kind==='screen'){
       for(let k=1;k<4;k++)panel(accent,t+(u-t)*k/4-.048/L,t+(u-t)*k/4+.048/L,lo,hi,.16);
       panel(accent,t,u,(hi+lo)/2-.04,(hi+lo)/2+.04,.17)
      }
      if(academic&&L>4&&l>0)panel(stone,l/n-.07/L,l/n+.07/L,y,y+step,.15);
     }
    }
   }
  })
 }
 if(b.wings?.length){
  shell(b.p,b.holes,base+3.2,1);
  for(const v of b.wings)if(v.n>1)shell(v.ring.map(project),(v.holes||[]).map(x=>x.map(project)),base+3.2+(v.n-1)*(kind==='dorm'?3.15:3.81),v.n-1,true);
 }else shell(b.p,b.holes,Y,b.levels);
 return true
}
function landscape(api,{q,height,project,D}){
 for(const part of D.cultureGround||[]){
  const p=part.ring.map(project),holes=(part.holes||[]).map(h=>h.map(project));
  if([...p,...holes.flat()].some(t=>!Number.isFinite(height(...t))))continue;
  const tones={green:0x788c64,track:0xaa5845,volleyball:0x549489,basketball:0x608876,tennis:0x667b79,pond:0x497d82};
  const k=part.kind,h=t=>height(...t)+(k==='green'?.112:k==='pond'?.187:.215);
  q.polygon(tones[k]||0x889888,p,holes,h);
  if(k==='track'||['volleyball','basketball','tennis'].includes(k)){
   for(const ring of [p,...holes])edges(ring,ring!==p,(F,L,i,A,B)=>{
    const s=(u,v)=>{const P=F(u,0,v),x=[P[0],P[2]];P[1]=(height(...x)??h(A))+.256;return P};
    q.quad(0xe8e2cc,s(0,.055),s(1,.055),s(1,-.055),s(0,-.055));
   });
   if(k!=='track'&&p.length===4){
    const i=size(p[0],p[1])>size(p[1],p[2])?0:1,A=p[i],B=p[(i+1)%4],C=p[(i+2)%4],E=p[(i+3)%4];
    const s=(t,u)=>{const P=mix(mix(A,B,t),mix(E,C,t),u);return pt(P,(height(...P)??h(A))+.255)};
    for(const t of (k==='tennis'?[.24,.5,.76]:[.5]))q.quad(0xe8e2cc,s(t-.002,0),s(t+.002,0),s(t+.002,1),s(t-.002,1))
   }
  }
 }
}
globalThis.A21DaCulture={draw,landscape}
})();
