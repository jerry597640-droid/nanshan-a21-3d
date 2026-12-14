/* Minsheng East Rd, Xisong schools and Tayou riverbank. Site outlines © OpenStreetMap contributors (ODbL).
   The external facades, bay spacing, colours and roof fittings are visual estimates. */
(()=>{'use strict';
const tau=Math.PI*2;
function draw(api,{b,q,ground,groundAt,top,project}) {
 const gym=b.variant==='ms-gym',school=b.variant==='ms-school'||gym,tower=b.variant==='ms-tower',row=b.variant==='ms-row';
 if(!school&&!tower&&!row)return false;
 const [wall,skin,glass,base,trim]=b.colors,h=top-ground,n=Math.max(1,b.levels|0),step=h/n;
 q.polygon(skin,b.p,b.holes||[],()=>top);
 for(const R of [b.p,...(b.holes||[])]){
  let sum=0;for(let i=0;i<R.length;i++){const a=R[i],t=R[(i+1)%R.length];sum+=(a[0]-R[0][0])*(t[1]-R[0][1])-(a[1]-R[0][1])*(t[0]-R[0][0])}
  const sign=(sum>=0?1:-1)*(R===b.p?1:-1);
  for(let i=0;i<R.length;i++){
   const a=R[i],e=R[(i+1)%R.length],dx=e[0]-a[0],dz=e[1]-a[1],L=Math.hypot(dx,dz);
   if(L<.012)continue;
   const pt=(u,y,o=0)=>[a[0]+(dx*u+sign*dz*o)/L,y,a[1]+(dz*u-sign*dx*o)/L];
   const band=(c,u,v,y,z,k=.042,t=0)=>{if(v-u>.01&&z-y>.01)q.quad(c,pt(u,y,k),pt(v,y,k),pt(v,z,k),pt(u,z,k),t)};
   const slab=(c,y,z,w)=>{band(c,0,L,y,z,w);for(const Y of [y,z])q.quad(c,pt(0,Y,.006),pt(L,Y,.006),pt(L,Y,w),pt(0,Y,w))};
   const g0=groundAt(...a),g1=groundAt(...e),sill=ground+.46;
   q.quad(base,pt(0,(Number.isFinite(g0)?g0:ground)-.17),pt(L,(Number.isFinite(g1)?g1:ground)-.17),pt(L,sill),pt(0,sill));
   band(wall,0,L,sill,top,0);
   if(L<1.5)continue;
   const count=Math.max(1,Math.round(L/(tower?3.1:school?4.05:3.04))),D=L/count;
   if(row){
    const dark=0x637075;
    for(let j=0;j<n;j++){
     const y=ground+j*step;
     band(j?glass:dark,.22,L-.22,y+(j?.91:.23),y+step-.54,.055,2);
     band(trim,0,L,y+step-.53,y+step-.38,.092);
    }
    for(let j=1;j<count;j++){
     const k=D*j;band(j%3===0?trim:wall,k-.25,k+.25,ground+.12,top-.27,.121);
    }
    slab(skin,top-.225,top+.16,.15);continue;
   }
   if(tower){
    band(glass,.08,L-.08,ground+1.15,top-.65,.028,2);
    for(let j=1;j<n;j++){const y=ground+j*step;band(wall,0,L,y-.47,y+.32,.069);band(trim,0,L,y+.31,y+.41,.11)}
    for(let k=0;k<=count;k++){
     const x=k*D,w=k===0||k===count?.36:k%3===0?.19:.08;
     band(k%3===0?trim:wall,Math.max(x-w,0),Math.min(x+w,L),ground+.11,top+.28,.126);
    }
    slab(trim,top-.35,top+.17,.19);slab(base,ground+step-.26,ground+step,.27);continue;
   }
   for(let f=0;f<n;f++){
    const y=ground+step*f;
    if(school){
     slab(trim,y+step-.27,y+step-.075,.17);
     band(base,0,L,y+.65,y+.78,.074);
    }
    for(let j=0;j<count;j++){
     const x=(j+.5)*D,w=D*(school?.385:.30),lo=y+step*.24,hi=y+step*.78;
     band(trim,x-w-.07,x+w+.07,lo-.08,hi+.085,.072);
     band(glass,x-w,x+w,lo,hi,.09,2);
     for(const k of school?[-.5,0,.5]:[0])band(trim,x+k*w-.028,x+k*w+.028,lo,hi,.108);
     band(trim,x-w,x+w,hi-.46,hi-.412,.106);
     if(gym&&f===n-1&&D>2.1)for(let k=0;k<3;k++)band(base,x-w,x+w,lo+.17+k*.3,lo+.235+k*.3,.147);
    }
   }
   if(school)for(let j=0;j<=count;j++)band(wall,Math.max(0,j*D-.105),Math.min(L,j*D+.105),ground+.06,top,.198);
   slab(skin,top-.08,top+.16,school?.265:.16);
  }
 }
 for(const p of b.patches||[]){
  const ring=p.ring.map(project), cut=(p.holes||[]).map(r=>r.map(project));
  q.polygon(p.color,ring,cut,()=>top+.075);
 }
 for(const p of b.lifts||[]){
  const r=p.ring.map(project);q.solid(wall,r,()=>top+p.h,()=>top-.17);
  q.solid(p.color,r,()=>top+p.h+.17,()=>top+p.h-.11);
 }
 return true;
}
function landscape(api,{q,height,project,D}){
 const turf={track:0xbe6267,track2:0x729b94,field:0x90a265,field2:0x82aba0,grass:0x829765,playground:0x7799aa,garden:0x68875c,basketball:0x549487,court:0x559589,volleyball:0x75b3a6,badminton:0x79a4a7};
 for(const b of D.msGround||[]){
  if(b.kind==='wall'){
   const P=b.pts.map(project);
   for(let i=1;i<P.length;i++){
    const a=P[i-1],e=P[i],dx=e[0]-a[0],dz=e[1]-a[1],L=Math.hypot(dx,dz);if(L<.02)continue;
    const ya=height(...a),ye=height(...e);if(!Number.isFinite(ya+ye))continue;
    const V=(p,y,t)=>[p[0]+dz/L*t,(p===a?ya:ye)+y,p[1]-dx/L*t];
    for(const t of [-.21,.21]){
     q.quad(0x767c82,V(a,-.21,t),V(e,-.21,t),V(e,3.53,t),V(a,3.53,t));
     q.quad(0xb8b7ad,V(a,3.53,t),V(e,3.53,t),V(e,3.71,t),V(a,3.71,t));
    }
    q.quad(0xd3cfc6,V(a,3.71,-.21),V(e,3.71,-.21),V(e,3.71,.21),V(a,3.71,.21));
   }
   continue;
  }
  const p=b.ring.map(project),holes=(b.holes||[]).map(r=>r.map(project));if(p.length<3||!p.every(v=>Number.isFinite(height(...v))))continue;
  const track=b.kind.startsWith('track'),court=['court','volleyball','basketball','badminton'].includes(b.kind);
  const y=v=>height(...v)+(court?.269:track?.234:b.kind==='playground'?.222:b.kind==='grass'?.122:.16);
  q.polygon(turf[b.kind]??0x748962,p,holes,y);
  const strip=(a,b,w)=>{
   const u=b[0]-a[0],v=b[1]-a[1],L=Math.hypot(u,v);if(L<.03)return;
   const G=(c,r)=>[c[0]+v*r/L,y(c)+.027,c[1]-u*r/L];
   q.quad(0xe9ddc6,G(a,-w),G(b,-w),G(b,w),G(a,w));
  };
  if(track||court)for(const r of [p,...holes])for(let i=0;i<r.length;i++)strip(r[i],r[(i+1)%r.length],.049);
  if(court&&p.length===4){
   const mid=(i,j)=>[(p[i][0]+p[j][0])*.5,(p[i][1]+p[j][1])*.5],a=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])>Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])?0:1;
   strip(mid(a,a+1),mid(a+2,(a+3)%4),.054);
   if(b.kind==='basketball'){
    const m=mid(0,2);for(let j=0;j<20;j++){const v=k=>[m[0]+1.8*Math.cos(k*tau/20),m[1]+1.8*Math.sin(k*tau/20)];strip(v(j),v(j+1),.041)}
   }
  }
 }
}
globalThis.A21Minsheng51={draw,landscape};
})();
