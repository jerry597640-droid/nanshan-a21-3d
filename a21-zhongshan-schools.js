/* Zhongshan schools and park pair. Site outlines © OpenStreetMap contributors (ODbL).
   The external facades, bay spacing, colours and roof fittings are visual estimates. */
(()=>{'use strict';
const tau=Math.PI*2;
function draw(api,{b,q,ground,groundAt,top,project}) {
 const school=b.variant==='zs-school',mill=b.variant==='zs-factory',tower=b.variant==='zs-tower';
 if(!school&&!mill&&!tower)return false;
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
     if(mill&&D>2.05){
      for(let k=0;k<6;k++){
       const arch=(t,d)=>pt(x+(w+d)*Math.cos(t*Math.PI/6),hi+(.32+d)*Math.sin(t*Math.PI/6),.116);
       q.tri(glass,pt(x,hi,.116),arch(k,0),arch(k+1,0),2);
       q.quad(trim,arch(k,0),arch(k,.089),arch(k+1,.089),arch(k+1,0));
      }
     }
    }
   }
   if(school)for(let j=0;j<=count;j++)band(wall,Math.max(0,j*D-.105),Math.min(L,j*D+.105),ground+.06,top,.198);
   slab(skin,top-.08,top+.16,school?.265:.16);
  }
 }
 if(b.roofRect?.length===4){
  const A=b.roofRect.map(project),v=i=>[A[i][0],top+.11,A[i][1]],M=(i,j)=>[(A[i][0]+A[j][0])/2,top+1.27,(A[i][1]+A[j][1])/2],l=M(0,3),r=M(1,2);
  q.quad(0x7d7b72,v(0),v(1),r,l);q.quad(0x696a65,v(2),v(3),l,r);
  q.tri(wall,v(0),v(3),l);q.tri(wall,v(1),v(2),r);
 }
 return true;
}
function landscape(api,{q,height,project,D}){
 const turf={track:0xbe6267,track2:0x729b94,field:0x90a265,field2:0x82aba0,grass:0x829765,playground:0x7799aa,garden:0x68875c,basketball:0x549487,court:0x559589,volleyball:0x75b3a6,badminton:0x79a4a7};
 const local=(x,z,u,r,y)=>[x+r*Math.cos(u),y,z+r*Math.sin(u)];
 const shaft=(x,z,y,Y,r,R,tone,n=12)=>{
  for(let j=0;j<n;j++){const a=j*tau/n,e=(j+1)*tau/n;q.quad(tone,local(x,z,a,r,y),local(x,z,e,r,y),local(x,z,e,R,Y),local(x,z,a,R,Y))}
 };
 for(const b of D.zsGround||[]){
  if(b.point){
   const [x,z]=project(b.point),g=height(x,z);if(!Number.isFinite(g))continue;
   if(b.kind==='chimney'){
    const H=b.height;shaft(x,z,g-.17,g+H,1.05,.675,0x99563c,18);
    for(let j=3;j<=H;j+=4){const r=1.05-.375*j/H+.025;shaft(x,z,g+j-.079,g+j,r,r,0x523f36,18)}
    shaft(x,z,g+H-.7,g+H,.775,.775,0xbd8565,18);
    for(let j=0;j<18;j++){const a=j*tau/18,e=(j+1)*tau/18;q.tri(0x4e3e36,[x,g+H-.02,z],local(x,z,a,.758,g+H-.02),local(x,z,e,.758,g+H-.02))}
   }else if(b.kind==='torii'){
    const s=b.size,H=g+4.15*s;
    for(const side of [-1,1]){
     const u=x+side*1.52*s;shaft(u,z,g-.22,g+.23,.38*s,.35*s,0x68655c);
     shaft(u,z,g+.23,H,.22*s,.185*s,0x9a9790);
    }
    const rect=(w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+s*u,z+s*v]);
    q.solid(0x99958a,rect(1.93,.105),()=>H-.57*s,()=>H-.8*s);
    for(let j=0;j<10;j++){
     const v=(k,i)=>[x+k*s*2.33,H+.18*s*Math.sin(i*tau/10),z+.18*s*Math.cos(i*tau/10)];
     q.quad(0xa8a399,v(-1,j),v(1,j),v(1,j+1),v(-1,j+1));
     for(const k of [-1,1])q.tri(0x989282,[x+k*s*2.33,H,z],v(k,j),v(k,j+1));
    }
   }continue;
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
globalThis.A21ZhongshanSchools={draw,landscape};
})();
