/* A21｜市民大道、三創及光華。© OpenStreetMap contributors (ODbL).
   Public footprints, independent open-air materials, no imagery or Google geometry.
   All profile dimensions are illustrative except the documented 48.36 m Hope Plaza. */
(()=>{
'use strict';
const AXIS=[[-3333.5,-1082.3],[-3341.85,-1083.45],[-3350.2,-1084.6]];
let linked=null;
// The legacy mesh included a street-level hump for the same indoor footbridge.
// Only adjust this exact three-vertex profile, retaining one native walking deck.
function alignLink(lines,ground){
 const rows=globalThis.A21DaanData?.buildings;
 if(!rows||typeof ground!=='function'||!['syn','market','link'].every(v=>rows.some(r=>r.variant==='gh72-'+v)))return false;
 const matches=lines.filter(l=>l.kind===8&&l.flags===5&&l.width===3&&l.pts?.length===3&&l.lift?.length===3&&AXIS.every(([x,z],i)=>x===l.pts[i][0]&&z===l.pts[i][1]&&l.lift[i]===[.136,.9806,.136][i]));
 if(matches.length!==1)return false;
 const g=AXIS.map(([x,z])=>ground(x,z));if(g.some(v=>!Number.isFinite(v)))return false;
 const y=Math.max(...g)+14.45;
 matches[0].lift=g.map(t=>y-t);linked={y};return true;
}
const steel=0xd5d6d1, pearl=0xe2e2dc, grey=0x9fa5a6, slate=0x586371,glass=0x445868,ink=0x2a3e4c,shadow=0x697378;
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const at=(p,y)=>[p[0],y,p[1]],edge=(a,b)=>{const d=dist(a,b),dx=(b[0]-a[0])/d,dz=(b[1]-a[1])/d;return (t,s=0)=>[a[0]+dx*t-dz*s,a[1]+dz*t+dx*s]};
function each(P,f){const side=P.reduce((s,p,i)=>s+p[0]*P[(i+1)%P.length][1]-P[(i+1)%P.length][0]*p[1],0)>0?-1:1;
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=dist(a,b);if(l<.035)continue;const e=edge(a,b);f((x,d=0)=>e(x,d*side),l,a,b)}}
function draw(api,{b,q,ground,top,height,project,rect}){
 if(!b.variant?.startsWith('gh72-'))return false;
 const v=b.variant.slice(5),parts=(b.parts||[]).map(r=>r.map(project)),H=b.height,G=top-H,terrain=p=>(height(...p)??ground)-.28;
 const solid=(c,p,h0,h1)=>q.solid(c,p,()=>G+h1,h0===null?terrain:()=>G+h0);
 const wall=(c,e,x0,x1,y0,y1,d=0,m=0)=>q.quad(c,at(e(x0,d),G+y0),at(e(x1,d),G+y0),at(e(x1,d),G+y1),at(e(x0,d),G+y1),m);
 const rim=(P,c,a,b,d=.04)=>each(P,(e,l)=>wall(c,e,0,l,a,b,d));
 const box=(c,p,w,l,h0,h1,a=0)=>solid(c,rect(p,w,l,a),h0,h1);
 function windows(e,l,h0,h1,n,width){
  if(l<1)return;
  const dx=l/Math.max(1,Math.round(l/width)),dy=(h1-h0)/n;
  for(let i=0;i<n;i++){
   const y=h0+dy*i;wall(i%2?glass:ink,e,.12,l-.12,y+.18*dy,y+.85*dy,.045,2);
   wall(steel,e,.08,l-.08,y+.84*dy,y+.88*dy,.09);
  }
  for(let i=dx;i<l-.3;i+=dx)wall(steel,e,i-.075,i+.075,h0,h1,.11);
 }
 // Local dimensions expressed along the long parcel edges, not geographic north.
 const o=project([121.531,25.0456]),E=project([121.532,25.0456]),S=project([121.531,25.0446]);
 function uv(x,z){const a=(.96523*x-.2614*z)/100.86,c=(.2614*x+.96523*z)/110.775;return [o[0]+(E[0]-o[0])*a+(S[0]-o[0])*c,o[1]+(E[1]-o[1])*a+(S[1]-o[1])*c]}
 const block=(c,x0,x1,z0,z1,a,b)=>solid(c,[uv(x0,z0),uv(x1,z0),uv(x1,z1),uv(x0,z1)],a,b);
 if(v==='link'){
  // Native deck controls the soffit and floor; build its enclosed glazed truss only.
  const [a,,c]=linked?AXIS:[project(b.axis[0]),null,project(b.axis[1])],e=edge(a,c),L=dist(a,c);
  const base=(linked?.y??G+14.45)-G;
  if(!linked)solid(slate,[e(0,-1.68),e(L,-1.68),e(L,1.68),e(0,1.68)],base-.53,base);
  // End offsets meet the mapped west return of the Guanghua facade.
  const span=[e(-.85,-2.16),e(L+.22,-2.16),e(L+.22,2.16),e(-.85,2.16)];
  solid(steel,span,base+4.54,base+4.95);
  for(const s of [-1,1]){
   wall(slate,e,-.78,L+.18,base-.42,base+.38,s*2.1);wall(0x617787,e,-.69,L+.15,base+.38,base+4.54,s*2.04,2);
   for(let i=0;i<8;i++){
    const x=L*i/8,y=L*(i+1)/8,h0=base+(i%2?4.54:.22),h1=base+(i%2?.22:4.54);
    q.quad(pearl,at(e(x-.16,2.14*s),G+h0),at(e(x+.16,2.14*s),G+h0),at(e(y+.16,2.14*s),G+h1),at(e(y-.16,2.14*s),G+h1));
    wall(grey,e,x-.075,x+.075,base+.31,base+4.5,s*2.08);
   }
  }
  return true;
 }
 if(v==='syn'){
  const [tower,wing,stairs,north,south,light,awning]=parts;
  // Recessed retail base and shaded, two-depth modular ceramic grid.
  solid(ink,tower,null,H-.5);solid(grey,tower,H-.5,H);solid(steel,awning,5.59,6.05);
  each(tower,(e,l,a,c)=>{
   const n=Math.max(1,Math.round(l/1.76)),w=l/n,m=33,dy=(H-6.45)/m;
   for(let i=0;i<n;i+=2)wall(steel,e,i*w,Math.min(l,i*w+.57),.06,5.85,.15);
   wall(slate,e,0,l,5.98,H-.43,.01);
   if(l<1.6)return;
   const vd=.44;
   for(let i=0;i<=n;i++){
    const x=w*i;wall(grey,e,x-.13,x+.13,6.1,H-.15,vd);
    q.quad(shadow,at(e(x+.13,.045),G+6.1),at(e(x+.13,vd),G+6.1),at(e(x+.13,vd),G+H-.15),at(e(x+.13,.045),G+H-.15));
   }
   for(let i=0;i<=m;i++){
    const y=6.31+dy*i;wall(i%3?0xbec4c4:0xd1d4d0,e,0,l,y-.105,y+.105,vd+.035);
    q.quad(0x889598,at(e(0,vd),G+y+.105),at(e(l,vd),G+y+.105),at(e(l,.02),G+y+.105),at(e(0,.02),G+y+.105));
   }
   // Corner LED housing spans the two public street faces, with abstract light bars.
   const d0=dist(a,uv(-11.1,18)),d1=dist(c,uv(-11.1,18));
   if(l>22&&Math.min(d0,d1)<3){
    const x=d0<d1?0:l-16;
    wall(ink,e,x,x+16,H-13.6,H-2.3,.61);wall(0x385768,e,x+.43,x+15.57,H-13.1,H-2.8,.64);
    for(let j=0;j<7;j++)wall(0x719ca3,e,x+2+j*1.52,x+2.73+j*1.52,H-11.05,H-8.33+Math.sin(j*1.2)*2,.69);
    wall(0x9fbec0,e,x+2,x+13.4,H-11.8,H-11.47,.68);
   }
  });
  rim(tower,steel,H-.31,H+.41,.55);rim(tower,grey,5.83,6.16,.53);
  // Open roof perimeter plus two mapped plant rooms and skylight.
  for(const p of [north,south]){solid(0xb8bab7,p,H-.13,H+3.7);rim(p,steel,H+3.37,H+3.76)}
  solid(0x869299,light,H-.08,H+.39);
  for(let j=0;j<6;j++)block(grey,2.1+j*2.6,2.39+j*2.6,34,57,H+.36,H+.67);
  for(let j=0;j<4;j++)block(0x929c9c,-7+j*3.1,-4.8+j*3.1,64,69,H+3.66,H+4.52);
  // East hall: continuous curved barrel skin, articulated white ribs, end glazing.
  solid(0xd6d9d8,wing,null,24.18);solid(shadow,stairs,null,10.9);
  rim(stairs,pearl,6,6.8);rim(stairs,steel,10,10.88);
  each(wing,(e,l,a,c)=>{
   if(l<5)return;
   wall(slate,e,0,l,.45,5.5,.028);wall(ink,e,0,l,19.05,24.31,.03,2);
   for(let i=0;i<l;i+=3.15)wall(grey,e,i,i+.11,19.04,24.28,.12);
   for(let i=0;i<l;i+=4.7)wall(steel,e,i,i+.31,.1,5.56,.16);
   for(const [j,y] of [7.8,12.28,16.74].entries()){
    const n=Math.max(1,Math.round(l/15.1)),dx=l/n,jitter=j%2?1.25:0;
    for(let k=0;k<n;k++){
     const start=dx*k+.72+(k?jitter:0),end=dx*(k+1)-.72+(k<n-1?jitter:0),r=Math.min(1.4,(end-start)/3);
     const t=(x,v)=>at(e(x,.09),G+y+v);wall(glass,e,start+r,end-r,y-r,y+r,.09,2);
     for(const s of [-1,1]){
      const x=s<0?start+r:end-r;
      for(let a=0;a<8;a++){const pt=k=>t(x+s*r*Math.sin(Math.PI*k/8),r*Math.cos(Math.PI*k/8));q.tri(glass,t(x,0),pt(a),pt(a+1),2)}
     }
    }
   }
  });
  const arch=(x,j,dy=0)=>at(uv(x,26.14-23*Math.cos(Math.PI*j/24)),G+24.18+9.25*Math.sin(Math.PI*j/24)+dy);
  for(let j=0;j<24;j++){
   const quad=(c,x,r,y=0,m=0)=>q.quad(c,arch(x,j,y),arch(r,j,y),arch(r,j+1,y),arch(x,j+1,y),m);
   const left=j<9?7.5:26.35;quad(j<4||j>=20?0x415564:0x66838d,left,56.74,0,2);
   for(let i=0;i<=8;i++){
    const x=7.5+i*6.15;if(x<left-.01)continue;
    quad(pearl,x-.27,x+.27,.24);
    if(i<8&&(j<5||j>=19))quad(steel,x+.27,x+4.11,.12);
    for(const s of [-.27,.27])q.quad(grey,arch(x+s,j),arch(x+s,j+1),arch(x+s,j+1,.24),arch(x+s,j,.24));
   }
   q.tri(ink,at(uv(56.74,26.14),G+24.18),arch(56.74,j),arch(56.74,j+1),2);
   q.quad(pearl,arch(56.79,j,-.44),arch(56.79,j+1,-.44),arch(56.79,j+1,.26),arch(56.79,j,.26));
   if(j%2===0)q.quad(grey,at(uv(56.8,26.14-23*Math.cos(Math.PI*j/24)),G+24.18),arch(56.8,j),arch(56.9,j),at(uv(56.9,26.14-23*Math.cos(Math.PI*j/24)),G+24.18));
  }
  for(let i=1;i<8;i++){const z=26.14-23*Math.cos(Math.PI*i/8),y=24.18+9.25*Math.sin(Math.PI*i/8);block(grey,56.74,56.89,z-.085,z+.085,24.18,y)}
  return true;
 }
 if(v==='market'){
  // Projected outer and inner rings retain the central light well.
  q.polygon(0xb6b4ad,b.p,b.holes,()=>top);
  for(const ring of [b.p,...b.holes])each(ring,(e,l,a,c)=>{
   q.quad(0xbab9b4,at(a,terrain(a)),at(c,terrain(c)),at(c,top),at(a,top));
   if(ring!==b.p||l<1.1)return;
   wall(slate,e,.02,l-.02,.14,4.22,.055,2);
   for(let j=1;j<6;j++)wall(grey,e,0,l,4.61*j,4.61*j+.27,.07);
   if(l>40){
    const x=l*.19,w=l*.62;wall(pearl,e,x-1.35,x+w+1.35,5.31,23.36,.22);wall(ink,e,x,x+w,6.55,22.16,.28,2);
    for(let j=0;j<14;j++)wall(0x647782,e,x,x+w,6.74+j*1.1,6.93+j*1.1,.32);
    for(let j=1;j<8;j++)wall(slate,e,x+w*j/8-.07,x+w*j/8+.07,6.66,22.17,.34);
    for(const off of [.055,.937])wall(steel,e,l*off-.34,l*off+1.07,.04,H,.27);
   }else if(l>6)windows(e,l,5,H-1.25,5,2.01);
  });
  rim(b.p,steel,H-.48,H+.32,.08);
  for(const p of parts.slice(0,2)){solid(0xcdcbc5,p,H-.12,H+4.15);rim(p,grey,H+3.79,H+4.23);}
  solid(grey,parts[2],4.18,4.68);
  for(let j=0;j<4;j++){const x=99+j*1.94;block(0x9c9b95,x,x+1.51,13.5,19,H-.04,H+1.34);block(slate,x+.15,x+1.36,13.7,18.75,H+1.32,H+1.45)}
  return true;
 }
 if(v==='hope'){
  const P=b.skin.ring.map(project),holes=b.skin.holes.map(r=>r.map(project));
  q.polygon(0x9dadae,P,holes,()=>top);
  for(const p of [P,...holes])each(p,(e,l,a,c)=>{
   q.quad(0x44656e,at(a,terrain(a)),at(c,terrain(c)),at(c,top),at(a,top),2);
   for(let i=0;i<9;i++){
    const y=H*i/9;
    wall(i===0?0x415861:0x80999d,e,0,l,y+.15,y+.85,.06);
    wall(steel,e,0,l,y+.85,y+1.05,.11);
   }
   const n=Math.max(1,Math.round(l/1.63));
   if(l>.9)for(let i=0;i<n;i++)wall(i%2?0x9caaa9:0xc4ceca,e,i*l/n,i*l/n+.103,.2,H,.13);
  });
  for(const p of parts.slice(0,3)){solid(0x8fa0a0,p,H-.2,H+2.44);rim(p,steel,H+2.19,H+2.5)}
  solid(grey,parts[3],null,26.46);rim(parts[3],pearl,26.1,26.6);
  solid(0x9caaab,parts[4],4.6,5.12);
  rim(P,steel,H-.29,H+.57,.095);return true;
 }
 if(v==='band'){
  const [wallC,roof,,base,trim]=b.colors;solid(wallC,b.p,null,H);rim(b.p,base,0,3.35);
  each(b.p,(e,l)=>{if(l<2)return;windows(e,l,3.5,H-.73,b.levels-1,2.44);if(l>10)for(let i=3;i<l;i+=4.3)wall(trim,e,i-.21,i+.21,.23,H,.15)});
  q.polygon(roof,b.p,[],()=>top+.075);rim(b.p,trim,H-.41,H+.42);
  return true;
 }
 return false;
}
function landscape(api,{q,project,height,D}){
 for(const a of D.guanghuaGround||[]){
  const P=a.ring.map(project),holes=a.holes.map(v=>v.map(project));
  if([...P,...holes.flat()].some(p=>!Number.isFinite(height(...p))))continue;
  if(a.kind!=='basket'||P.length!==4){q.polygon(0x799065,P,holes,p=>height(...p)+.182);continue}
  const [A,B,C,E]=P,f=(t,s)=>{const p=lerp(lerp(A,B,t),lerp(E,C,t),s);return at(p,height(...p)+.213)};
  q.polygon(0x66877e,P,holes,p=>height(...p)+.16);
  const line=(a,b,c,d)=>q.quad(pearl,f(a,b),f(c,b),f(c,d),f(a,d));
  for(const x of [.07,.5,.925])line(x,.073,x+.003,.927);
  for(const z of [.073,.922])line(.07,z,.928,z+.005);
  for(let i=0;i<22;i++){
   const t=(j,r)=>f(.5+Math.cos(j*Math.PI/11)*r*.055,.5+Math.sin(j*Math.PI/11)*r*.113);
   q.quad(pearl,t(i,1),t(i+1,1),t(i+1,.946),t(i,.946));
  }
 }
 for(const t of D.guanghuaTrees||[]){
  const p=project(t.point),g=height(...p);if(!Number.isFinite(g))continue;
  const r=t.old?7.34:1.64,h=t.old?13.5:5.25;
  const ring=(w,c=p)=>Array.from({length:10},(_,i)=>[c[0]+Math.cos(Math.PI*.2*i)*w,c[1]+Math.sin(Math.PI*.2*i)*w]);
  q.solid(0x685743,ring(r*.086),()=>g+h*.68,()=>g-.2);
  for(let k=0;k<(t.old?5:1);k++){
   const c=k===0?p:[p[0]+Math.cos(k*1.57)*r*.46,p[1]+Math.sin(k*1.57)*r*.46],a=ring(r*(k?.54:.80),c),b=ring(r*(k?.33:.57),c);
   for(let j=0;j<10;j++){
    const u=(j+1)%10,leaf=[0x487350,0x658650,0x537b50][k%3];
    q.tri(leaf,at(a[j],g+h*.55),at(a[u],g+h*.55),at(c,g+h*.35));
    q.quad(leaf,at(a[j],g+h*.55),at(a[u],g+h*.55),at(b[u],g+h*.82),at(b[j],g+h*.82));
    q.tri(leaf,at(b[j],g+h*.82),at(b[u],g+h*.82),at(c,g+h*(k?.91:1)));
   }
  }
 }
}
// The common road writer checks the native road index before adding ground markings.
function roads(){return 0}
globalThis.A21Guanghua72={alignLink,draw,landscape,roads,get aligned(){return linked?.y??null}};
})();
