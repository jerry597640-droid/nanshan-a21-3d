/* Large Dazhi retail complex and riverside, in the host A21 Three.js batch.
 * OSM outlines, Taiwan travel references (diameter/cabin count), owner views 44–48.
 * All roofs, heights without survey tags, cladding and wheel placement are visual estimates. */
(() => {
'use strict';
const T=2*Math.PI, point=(a,y)=>[a[0],y,a[1]], area=p=>p.reduce((s,a,j)=>s+a[0]*p[(j+1)%p.length][1]-a[1]*p[(j+1)%p.length][0],0);
function screen(q,p,low,hi,col,band,glass,rows=0,cols=5,inv=false) {
 const dir=(Math.sign(area(p))||1)*(inv?-1:1);
 for(let j=0;j<p.length;j++){
  const a=p[j],b=p[(j+1)%p.length],u=b[0]-a[0],v=b[1]-a[1],l=Math.hypot(u,v);if(l<.025)continue;
  const pos=(s,y,off=0)=>[a[0]+u*s+dir*v*off/l,y,a[1]+v*s-dir*u*off/l];
  const panel=(c,t,k,x,y,h,m=0)=>q.quad(c,pos(x,t,h),pos(y,t,h),pos(y,k,h),pos(x,k,h),m);
  const y0=typeof low==='function'?low(a):low,y1=typeof low==='function'?low(b):low;
  q.quad(col,pos(0,y0),pos(1,y1),pos(1,hi),pos(0,hi));
  if(!rows||l<1.5)continue;
  const base=Math.max(y0,y1),step=(hi-base)/rows;
  panel(band,hi-.24,hi+.055,0,1,.12);
  for(let k=0;k<rows;k++){
   const s=base+k*step;panel(band,s+step*.18,s+step*.235,0,1,.04);
   if(!glass)continue;
   const n=Math.max(1,Math.round(l/cols));
   if(cols<0){
    panel(glass,s+step*.25,s+step*.85,.012,.988,.055,2);
   }else for(let m=0;m<n;m++)panel(glass,s+step*.27,s+step*.79,(m+.085)/n,(m+.915)/n,.065,2);
  }
 }
}
function line(q,a,b,r,t,n=5){
 const delta=b.map((v,i)=>v-a[i]),len=Math.hypot(...delta);if(len<.001)return;
 const [x,y,z]=delta.map(k=>k/len),h=Math.hypot(x,z),u=h<1e-8?[1,0,0]:[-z/h,0,x/h],v=[y*u[2]-z*u[1],z*u[0]-x*u[2],x*u[1]-y*u[0]];
 const at=(p,i)=>p.map((k,j)=>k+r*(Math.cos(i*T/n)*u[j]+Math.sin(i*T/n)*v[j]));
 for(let i=0;i<n;i++)q.quad(t,at(a,i),at(b,i),at(b,i+1),at(a,i+1),2);
}
function wheel(q,c,g){
 const steel=0xe2e1d6,shadow=0x838c94,axle=0xc1c7c7,cabin=0x547891;
 const at=(x,y,z=0)=>[c[0]+x,g+y,c[1]+z], rim=(i,r=35,z=0)=>at(Math.cos(i*T/48)*r,65+Math.sin(i*T/48)*r,z);
 for(const z of [-6.4,1.38]){
  for(const x of[-18,18]){
   const a=at(x,24.75,z),b=at(0,65,z<0?-2.5:2.55);
   line(q,a,b,.86,steel,8);
   line(q,at(x,24.7,z),at(x,26.05,z),1.26,shadow,8);
   for(let j=1;j<5;j++)line(q,at(x*(1-j/5),24.75+j*8.05,z+(z<0?3.9:1.17)*j/5),
       at(-x*(1-j/5),24.75+j*8.05,z+(z<0?3.9:1.17)*j/5),.094,axle,4);
  }
 }
 for(let i=0;i<48;i++){
  for(const s of[-1,1]){
   line(q,rim(i,35,s*1.05),rim(i+1,35,s*1.05),.285,steel);
   line(q,rim(i,32.75,s),rim(i+1,32.75,s),.127,steel,4);
   line(q,rim(i,35,1.05*s),rim(i+.5,32.75,s),.088,steel,4);
   line(q,rim(i+.5,32.75,s),rim(i+1,35,1.05*s),.088,steel,4);
   line(q,rim(i,18.1,s*.8),rim(i+1,18.1,s*.8),.135,steel,4);
   if(i%2===0)line(q,rim(i+.5,3,1.62*s),rim(i,32.75,s),.115,steel,4);
   else line(q,rim(i-.5,3,1.62*s),rim(i,32.75,s),.072,shadow,3);
  }
  line(q,rim(i,35,-1.46),rim(i,35,1.46),.103,steel,4);
  const [x,y,z]=rim(i),pt=(j,v,s)=>[x+Math.cos(j*T/8)*s,y+v,z+Math.sin(j*T/8)*s*.96];
  const slices=[[-.48,.72],[-.86,1.12],[-2.28,1.1],[-2.81,.73]],shade=[steel,i%24===0?0x9eb4b9:cabin,i%3===0?0x9b5250:0xdee0dc];
  line(q,[x,y+.05,z],[x,y-.56,z],.128,shadow);
  for(let j=0;j<8;j++){
   q.tri(steel,[x,y-.43,z],pt(j,...slices[0]),pt(j+1,...slices[0]));
   q.tri(shadow,[x,y-2.85,z],pt(j,...slices[3]),pt(j+1,...slices[3]));
   for(let k=0;k<3;k++)q.quad(shade[k],pt(j,...slices[k]),pt(j+1,...slices[k]),pt(j+1,...slices[k+1]),pt(j,...slices[k+1]),k===1?2:0);
  }
 }
 line(q,at(0,65,-3.4),at(0,65,3.4),2.5,shadow,24);
 for(const s of [-1,1])for(let i=0;i<24;i++){
   q.tri(steel,at(0,65,3.54*s),rim(i*2,2.58,3.4*s),rim(i*2+2,2.58,3.4*s));
   line(q,rim(i*2,5.5,1.98*s),rim(i*2+2,5.5,1.98*s),.17,steel,4);
 }
}
function draw(api,{b,q,ground,groundAt,top,project}){
 const kind=b.variant||'';if(!kind.startsWith('mr-')||kind==='mr-street')return false;
 const [wall,roof,glass,base,trim]=b.colors,foot=a=>(groundAt(...a)??ground)-.24,g=top-b.height;
 const standard=(p,y,h,co,cap,band,glass,n,sw=4,holes=[])=>{
  q.polygon(cap,p,holes,()=>h);screen(q,p,y,h,co,band,glass,n,sw);
  for(const t of holes)screen(q,t,y,h,co,band,glass,n,sw,true);
 };
 const anchor=project([121.55763,25.08281]),dx=project([121.55863,25.08281])[0]-anchor[0],dz=project([121.55763,25.08181])[1]-anchor[1];
 const xy=(x,z)=>[anchor[0]+dx*x/100.86,anchor[1]+dz*z/110.775],w=(x,z,y)=>point(xy(x,z),g+y);
 const block=(x0,z0,x1,z1,y,h,co,cap=co,n=0,gl=null,ed=trim,sw=4)=>standard([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(a=>xy(...a)),g+y,g+h,co,cap,ed,gl,n,sw);
 if(kind==='mr-mall'){
  const gold=0xd9cba7,tile=0xb9a28d,sep=0x938275,rib=0xebe2cf,ink=0x39434d;
  standard(b.p,foot,g+8.4,base,0xc8c1b0,trim,ink,2,4.75);
  const shell=(p,y,h,c,cap,levels,glas=null)=>standard(p.map(a=>xy(...a)),g+y,g+h,c,cap,sep,glas,levels);
  shell([[-99,-4.6],[-35,-5.2],[-40,-23.3],[-65,-65],[-99,-84]],8.3,22.6,wall,tile,6);
  shell([[-27,-2.25],[-18,-2.25],[-18,2.7],[58.4,2],[58.4,-6.1],[49.7,-6.1],[49.7,-28],[4.3,-28],[-2,-19],[-31,-19]],8.3,25.02,tile,0x9e9589,6);
  block(4.36,-101,49.7,-23,8.32,42.75,wall,0xb3a694,12,null,sep);
  block(45.72,-100,59,-56,8.34,38,wall,0xa49887,8,glass,sep,-1);
  block(10,-98.2,42,-90,42.74,44.5,tile,0xf1e7d3,1);
  for(let j=0;j<5;j++){
   block(13.4+j*6,-85,17.5+j*6,-69,42.72,44.47,0x776f68,0x8e8983);
   for(let s=0;s<3;s++)block(14+j*6,-83.9+s*5,16.8+j*6,-80.9+s*5,44.46,44.76,0x59595a);
  }
  // The entrance arch faces the open courtyard, west of the tall cinema volume.
  const center=-42.5,cy=27.4;
  block(3.9,-52.5,4.37,-32.5,12.0,27.4,ink,ink,2,glass,0x6c7478,2.8);
  for(let j=0;j<24;j++){
   const v=(k,r,x)=>w(x,center+r*Math.cos(Math.PI*k/24),cy+r*1.3*Math.sin(Math.PI*k/24));
   q.tri(ink,w(3.88,center,cy),v(j,10,3.88),v(j+1,10,3.88),2);
   q.quad(rib,v(j,10,3.45),v(j+1,10,3.45),v(j+1,11.36,3.45),v(j,11.36,3.45));
   q.quad(0xbfbeb7,v(j,11.36,3.45),v(j+1,11.36,3.45),v(j+1,11.36,4.4),v(j,11.36,4.4));
   if(j%3===0)line(q,w(3.71,center,cy),v(j,10,3.71),.08,0x9aa4aa,4);
  }
  for(const s of [-1,1])block(3.45,center+s*10.68-.68,4.37,center+s*10.68+.68,12,27.41,rib);
  // Tapering canopies surround the sunken atrium, with a blue-grey glazed diagonal.
  const cover=(p,r,c,o=0)=>{for(let j=0;j<24;j++){const a=j/24,b=(j+1)/24;q.quad(c,p(a),p(b),r(b),r(a),o);if(j%4===0)line(q,p(a),r(a),.073,rib,4)}};
  const edge=k=>w(-99,-5-k*79,27.6-10.6*k*k),gut=k=>w(-38-36*k,-5.3-k*72,30.6-13.3*k*k),
  crest=k=>w(-31-39*k,-6-k*68,30.5-13.3*k*k),curve=k=>w(-31-36*k+16*Math.sin(k*Math.PI),-13-k*60,27-10*k*k);
  cover(edge,gut,gold);cover(gut,crest,0x526875,2);cover(crest,curve,gold);
  for(let j=0;j<24;j++){
   const p=edge(j/24),r=edge((j+1)/24);
   q.quad(wall,p,r,[r[0],g+8.38,r[2]],[p[0],g+8.38,p[2]]);
  }
  q.quad(tile,edge(0),gut(0),w(-38,-5.3,22.4),w(-99,-5,22.4));
  for(let j=0;j<11;j++)line(q,w(-98.9,-4.48,9.4+j*1.6),w(-36,-5,9.4+j*1.6),.075,sep,4);
  const a=k=>w(-51+55*k,-103+1.7*k,15.45+6.7*k),v=k=>w(-53+56.7*k,-96+34*k-9*Math.sin(k*Math.PI),15.4+6.66*k);
  cover(a,v,gold);
  for(let j=0;j<3;j++){
   const y=10+j*4.6,arc=(k,r)=>w(-20+Math.cos(k*Math.PI*1.48+.53)*r,-56+Math.sin(k*Math.PI*1.48+.53)*r,y);
   for(let i=0;i<20;i++){const u=i/20,h=(i+1)/20,C=arc(u,17),D=arc(h,17);
    q.quad(gold,C,D,arc(h,10),arc(u,10));
    q.quad(i%4===0?tile:glass,C,D,[D[0],D[1]-3.7,D[2]],[C[0],C[1]-3.7,C[2]],2);
   }
  }
  for(let j=0;j<6;j++){
   const x=-48+9*j,z=-101+2*j;
   line(q,w(x,z,8.33),w(x,z,15.34+j*1.13),.3,sep);
  }
  for(let j=0;j<4;j++){const x=-35+10.3*j,z=-19;line(q,w(x,z,8.36),w(x,z,19),.23,sep)}
  cover(k=>w(-35+39*k,-22,19),k=>w(-34+38*k,-29-5*Math.sin(Math.PI*k),19.1),gold);
  const circles=[0xbf5962,0x538c87,0xd6a34c,0x819fc1];
  for(let j=0;j<9;j++){
   const p=(x,y)=>w(-66+(j%2?2.6:-1.8)+x,-4.49,10.8+j*1.73+y);
   for(let i=0;i<12;i++){const a=n=>p(Math.cos(n*T/12)*.94,Math.sin(n*T/12)*.94);q.tri(circles[j%4],p(0,0),a(i),a(i+1))}
  }
  wheel(q,project(b.wheel),g);return true;
 }
 if(kind==='mr-station'){
   // Stand clear of the existing elevated line: only lateral station volumes, hall, and roof.
   for(const r of b.parts){
    const i=r.kind,p=r.ring.map(project);
    if(i===1238853827)standard(p,foot,g+8.4,0xc1c7c8,0xc3ccd0,0xedece4,0x43606b,2,3.2);
    else if(i===1238853810||i===948277348){
     q.solid(0xe2e6e9,p,()=>g+9.1,()=>g+8.62);
     for(const a of p){line(q,point(a,foot(a)),point(a,g+8.63),.27,0xa0a5a6)}
    }
    else if(i===1238853813||i===1238853826){
     standard(p,g+8.3,g+15.7,0xc8ced0,0xe4e5e0,0xf1f1ed,0x415462,1,3.5);
     q.polygon(0x8a9299,p,[],()=>g+8.29);
     for(const a of p.filter((_,k)=>k%3===0))if(a[1]<anchor[1]-207)line(q,point(a,foot(a)),point(a,g+8.31),.49,0xb3b2b1);
    }else if(i===1238853814)q.solid(0x9eaeb5,p,()=>g+15.74,()=>g+15.39);
    else standard(p,g+15.68,g+17.84,0xe3e4dd,0xe9efed,0xd1dbdc,0x778894,1,3.1);
   }
   for(let j=0;j<14;j++){
    const r=k=>k/14*Math.PI,h=k=>15.67+3.9*Math.sin(r(k)),p=(k,s)=>w(-210.5+s*.952-3.9*Math.cos(r(k)),-227+s*.305+12.4*Math.cos(r(k)),h(k));
    q.quad(j%7===3?0xc3d7db:0xf0f0ec,p(j,-10),p(j,10),p(j+1,10),p(j+1,-10));
   }
   return true;
 }
 if(kind==='mr-marriott'){
   standard(b.p,foot,g+22,wall,roof,trim,glass,5,-1,b.holes);
   block(112,214,148,277,21.9,145,wall,roof,29,glass,trim,-1);
   block(151,238,219,281,21.9,31,wall,roof,2,glass,trim,4);
   for(const x of [112.2,144.7])block(x,214.3,x+3.1,276,22,146,trim);
   for(let j=0;j<7;j++)block(116+j*4,213.77,116.31+j*4,214.2,22,145,0x7d8796);
   return true;
 }
 if(kind==='mr-fubon'||kind==='mr-office'){
   standard(b.p,foot,top,wall,roof,trim,glass,b.levels,-1,b.holes);
   for(let j=0;j<b.p.length;j++){
    const a=b.p[j],d=b.p[(j+1)%b.p.length],n=Math.max(1,Math.round(Math.hypot(d[0]-a[0],d[1]-a[1])/3.34));
    for(let k=0;k<n;k++){
     const p=a.map((u,i)=>u+(d[i]-u)*k/n);
     line(q,point(p,foot(p)),point(p,top+.2),k===0?.43:.102,k===0?trim:0x84909b,4);
    }
   }
   return true;
 }
 if(kind==='mr-temple'){
   standard(b.p,foot,g+5.3,0xab5941,roof,0xf5b869,0x51362d,1,3.6,b.holes);
   const xs=b.p.map(a=>a[0]),zs=b.p.map(a=>a[1]),x=(Math.max(...xs)+Math.min(...xs))/2,z=(Math.max(...zs)+Math.min(...zs))/2,W=(Math.max(...xs)-Math.min(...xs))*.43,D=(Math.max(...zs)-Math.min(...zs))*.31;
   for(const s of [-1,1]){
    const pos=(u,v)=>[x+u*(W-4*v),g+5.24+(b.height-5.24)*v+1.2*Math.pow(u,6),z+s*D*(1-v)];
    for(let j=0;j<14;j++){
     const l=j/7-1,r=(j+1)/7-1;
     q.quad(0xb2653c,pos(l,0),pos(r,0),pos(r,1),pos(l,1));line(q,pos(l,0),pos(r,0),.144,0xe6af62);
     if(s===1)line(q,pos(l,1),pos(r,1),.25,0xce902d);
    }
   }
   return true;
 }
 const school=kind==='mr-school',res=kind==='mr-tower',retail=kind==='mr-noke';
 standard(b.p,foot,top,wall,roof,trim,glass,b.levels,retail?-1:school?3.93:3.15,b.holes);
 for(const p of [b.p,...b.holes]){
  const sign=Math.sign(area(p))*(p===b.p?1:-1);
  for(let j=0;j<p.length;j++){
   const a=p[j],d=p[(j+1)%p.length],u=d[0]-a[0],v=d[1]-a[1],L=Math.hypot(u,v);
   if(L<5.3)continue;
   const at=(k,y,r=.26)=>[a[0]+k*u+sign*r*v/L,y,a[1]+k*v-sign*r*u/L];
   for(let k=1;k<=b.levels;k++){
    const y=g+k*b.height/b.levels;
    q.quad(k===b.levels?roof:trim,at(0,y-.24),at(1,y-.24),at(1,y),at(0,y));
    q.quad(trim,at(0,y),at(1,y),at(1,y,0),at(0,y,0));
   }
   const n=Math.max(1,Math.round(L/(res?6.2:5.8)));
   for(let i=0;i<n;i++){
    const y=Math.max(foot(a),foot(d))+.1;
    q.quad(res?wall:base,at(i/n,y,.15),at(i/n+.26/L,y,.15),at(i/n+.26/L,top,.15),at(i/n,top,.15));
   }
  }
 }
 return true;
}
const tau=T;
function landscape(api,{q,height,project,D}){
 const turf={tennis:0x559987,baseball:0x7a935f,track:0xbe6267,track2:0x729b94,field:0x90a265,field2:0x82aba0,grass:0x829765,playground:0x7799aa,garden:0x68875c,basketball:0x549487,court:0x559589,volleyball:0x75b3a6,badminton:0x79a4a7};
 const local=(x,z,u,r,y)=>[x+r*Math.cos(u),y,z+r*Math.sin(u)];
 const shaft=(x,z,y,Y,r,R,tone,n=12)=>{
  for(let j=0;j<n;j++){const a=j*tau/n,e=(j+1)*tau/n;q.quad(tone,local(x,z,a,r,y),local(x,z,e,r,y),local(x,z,e,R,Y),local(x,z,a,R,Y))}
 };
 for(const b of D.miramarGround||[]){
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
  const track=b.kind.startsWith('track'),court=['court','tennis','volleyball','basketball','badminton'].includes(b.kind);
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
globalThis.A21Miramar={draw,landscape};})();
