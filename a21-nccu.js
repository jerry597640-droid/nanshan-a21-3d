/* NCCU / Daonan exterior refinements on the native A21 canvas. */
(()=>{'use strict';
const v=(p,y)=>[p[0],y,p[1]],lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const cross=(r)=>r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-a[1]*b[0]},0);
function longest(p){
 let bestL=0,u=[1,0];
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],L=len(a,b);if(L>bestL){bestL=L;u=[(b[0]-a[0])/L,(b[1]-a[1])/L];}}
 return u;
}
function contains(P,x,z){let inside=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
function frame(P){
 const u=longest(P),proj=p=>[p[0]*u[0]+p[1]*u[1],-p[0]*u[1]+p[1]*u[0]],t=P.map(proj),k=[Math.min(...t.map(x=>x[0])),Math.min(...t.map(x=>x[1])),Math.max(...t.map(x=>x[0])),Math.max(...t.map(x=>x[1]))];
 const on=(a,b)=>{let x=k[0]+a*(k[2]-k[0]),z=k[1]+b*(k[3]-k[1]);return [x*u[0]-z*u[1],x*u[1]+z*u[0]]};
 return {on,proj,k,u};
}
function draw(_api,{b,q,groundAt,top}){
 if(!['nccu-wing','nccu-gym'].includes(b.variant))return false;
 const P=b.p, F=frame(P), isGym=b.variant==='nccu-gym';
 const ground=Math.max(...P.map(p=>groundAt(...p)));
 const wall=isGym?0xc3c4b7:0xc6aa96, base=isGym?0x9a9d90:0xb59681;
 const trim=isGym?0xe5e6d9:0xdfbdab,roof=isGym?0x707e84:0x898c82;
 const yR=p=>{
  if(!isGym)return top;
  const s=(F.proj(p)[1]-F.k[1])/(F.k[3]-F.k[1]);
  return top-2+3.5*s;
 };
 q.polygon(roof,P,b.holes,yR);
 for(const r of [P,...b.holes])for(let i=0;i<r.length;i++){
  const a=r[i],z=r[(i+1)%r.length],L=len(a,z);if(L<.15)continue;
  const dx=(z[0]-a[0])/L,dz=(z[1]-a[1])/L,sgn=Math.sign(cross(r))*(r===P?1:-1);
  const at=(f,h,d=0)=>[a[0]+f*L*dx+sgn*dz*d,h,a[1]+f*L*dz-sgn*dx*d];
  const wallSplit=ground+(isGym?3.4:4.3),ea=yR(a),ez=yR(z);
  q.quad(base,at(0,groundAt(...a)-.28),at(1,groundAt(...z)-.28),at(1,wallSplit),at(0,wallSplit));
  q.quad(wall,at(0,wallSplit),at(1,wallSplit),at(1,ez),at(0,ea));
  q.quad(trim,at(0,ea-.52,.08),at(1,ez-.52,.08),at(1,ez+.13,.08),at(0,ea+.13,.08));
  if(r!==P||L<3.1)continue;
  const floors=isGym?2:15,cols=Math.min(isGym?12:22,Math.max(1,Math.round(L/(isGym?5.1:2.8))));
  const step=(Math.min(ea,ez)-wallSplit-.60)/floors;
  for(let j=0;j<floors;j++){
   const lo=wallSplit+(j+(isGym?.25:.24))*step,hi=wallSplit+(j+(isGym?.77:.66))*step;
   if(isGym||j%5===4)q.quad(trim,at(.02,hi+.2,.07),at(.98,hi+.2,.07),at(.98,hi+.32,.07),at(.02,hi+.32,.07));
   for(let k=0;k<cols;k++){
    const pad=isGym?.13:.23,f=(k+pad)/cols,g=(k+1-pad)/cols;
    q.quad(0x8c7669,at(f-.04/cols,lo-.08,.033),at(g+.04/cols,lo-.08,.033),at(g+.04/cols,hi+.055,.033),at(f-.04/cols,hi+.055,.033));
    q.quad(isGym?0x4c7078:(j+k)%7===0?0x6f6463:0x554f50,at(f,lo,.055),at(g,lo,.055),at(g,hi,.055),at(f,hi,.055),2);
    if(isGym)q.quad(trim,at((f+g)/2-.015/cols,lo,.075),at((f+g)/2+.015/cols,lo,.075),at((f+g)/2+.015/cols,hi,.075),at((f+g)/2-.015/cols,hi,.075));
   }
  }
 }
 if(!isGym){
  for(const [a,c] of [[.28,.42],[.55,.70]]){
   const fp=[F.on(a,.38),F.on(c,.38),F.on(c,.64),F.on(a,.64)];
   if(fp.every(p=>contains(P,...p)&&!b.holes.some(h=>contains(h,...p))))q.solid(0xb4a896,fp,()=>top+2.1,()=>top-.05);
  }
 }
 return true;
}
function line(q,height,a,b,w,col,raise=.25,cont=null){
 const L=len(a,b);
 if(L<.06)return;
 const n=Math.max(1,Math.ceil(L/6)),dz=(b[1]-a[1])/L*w*.5,dx=(a[0]-b[0])/L*w*.5;
 for(let i=0;i<n;i++){
  const A=lerp(a,b,i/n),B=lerp(a,b,(i+1)/n);
  const r=[[A[0]+dz,A[1]+dx],[B[0]+dz,B[1]+dx],[B[0]-dz,B[1]-dx],[A[0]-dz,A[1]-dx]];
  if(!cont||r.every(p=>contains(cont,...p)))q.quad(col,...r.map(x=>v(x,height(...x)+raise)));
 }
}
function landscape(api,{q,height,project,D}){
 // Water color follows surveyed terrain, never a single level plane over banks or bridges.
 for(const f of D.nccuWater||[]){
  const p=f.ring.map(project),h=(f.holes||[]).map(r=>r.map(project)),verts=[p,...h].flat();
  const surface=(a,b,c,depth=0)=>{
   const edges=[len(a,b),len(b,c),len(c,a)],max=Math.max(...edges);
   if(max>29&&depth<8){
    const k=edges.indexOf(max),v=[a,b,c],A=v[k],B=v[(k+1)%3],C=v[(k+2)%3],m=lerp(A,B,.5);
    surface(A,m,C,depth+1);surface(m,B,C,depth+1);return;
   }
   const ys=[a,b,c].map(x=>height(...x));if(ys.some(x=>!Number.isFinite(x))||Math.max(...ys)-Math.min(...ys)>Math.max(3,max*.48))return;
   q.tri(0x527a83,v(a,ys[0]+.068),v(b,ys[1]+.068),v(c,ys[2]+.068));
  };
  for(const [a,b,c] of api.triangulate(p,h))surface(verts[a],verts[b],verts[c]);
 }

 const tones={tennis:0x568785,basketball:0x54978b,volleyball:0x5c9385,badminton:0x729785,soccer:0x719154,track:0xad6c71,multi:0x688b7c,baseball:0x7f9559,parking:0x828582,pond:0x546c64,roller_skating:0x8aaba9};
 for(const f of D.nccuGround||[]){
  const P=f.ring.map(project),holes=(f.holes||[]).map(r=>r.map(project));
  if(P.length<3||P.some(a=>!Number.isFinite(height(...a))))continue;
  const F=frame(P),pad=f.kind==='baseball'?0:.10;
  q.polygon(tones[f.kind]??tones.multi,P,holes,a=>height(...a)+.16);
  if(f.kind==='track'){
   for(const r of f.stripes||[])for(let j=0;j<r.length;j++)line(q,height,project(r[j]),project(r[(j+1)%r.length]),.11,0xe0d4c6,.26);
   continue;
  }
  if(f.kind==='baseball'){
   if(f.id==='nc-field-223359948'){
    const c=project([121.572823,24.984738]);
    const disk=Array.from({length:32},(_,i)=>{const t=i*Math.PI/16;return [c[0]+30*Math.cos(t),c[1]+23*Math.sin(t)]});
    if(disk.every(p=>contains(P,...p)))q.polygon(0xc38967,disk,[],p=>height(...p)+.24);
   }
   continue;
  }
  if(f.kind==='parking'){
   const size=F.k[2]-F.k[0],width=F.k[3]-F.k[1];
   if(size<12||width<7)continue;
   const spaces=Math.min(80,Math.floor(size/2.8));
   for(let i=1;i<spaces;i++)for(const j of [.11,.86])line(q,height,F.on(i/spaces,j),F.on(i/spaces,j+Math.min(.10,3.9/width)),.095,0xdad9ca,.21,P);
   continue;
  }
  if(f.kind==='pond'||f.kind==='roller_skating')continue;
  const r=[[pad,pad],[1-pad,pad],[1-pad,1-pad],[pad,1-pad]].map(([a,b])=>F.on(a,b));
  for(let i=0;i<4;i++)line(q,height,r[i],r[(i+1)%4],.13,0xebe6cc,.23,P);
  line(q,height,F.on(.5,pad),F.on(.5,1-pad),.12,0xece8d8,.23,P);
  if(f.kind==='tennis'||f.kind==='badminton'){
   for(const z of [.24,.76])line(q,height,F.on(.1,z),F.on(.9,z),.10,0xe4e3d7,.23,P);
   for(const side of [.30,.70])line(q,height,F.on(side,.24),F.on(side,.76),.11,0xe4e3d7,.23,P);
   const e=[F.on(.5,.095),F.on(.5,.905)],ys=e.map(p=>height(...p));
   if(ys.every(Number.isFinite)){
    q.quad(0x546d65,v(e[0],ys[0]+.38),v(e[1],ys[1]+.38),v(e[1],ys[1]+.94),v(e[0],ys[0]+.94));
    q.quad(0xd9dcd4,v(e[0],ys[0]+.94),v(e[1],ys[1]+.94),v(e[1],ys[1]+.995),v(e[0],ys[0]+.995));
   }
  }
 }
}
globalThis.A21Nccu={draw,landscape};
})();
