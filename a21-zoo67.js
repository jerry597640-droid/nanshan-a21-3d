/* BR01 · exterior study, A21. Local U follows the station toward the zoo depot;
 * V points uphill. Plan: OSM way 307449194. Sections, textures, foliage and
 * vehicles are illustrative, not engineering, routing or operating information. */
(()=>{
'use strict';
const shell=0xe0e3df, rib=0xf0efe9, metal=0x9faeb4, concrete=0x949c9e,
  shadow=0x46535c, blue=0x354f5f, steel=0x677d87, glass=0x456979, brown=0x925b38;
const a=-Math.atan2(44.7,67.8),C=Math.cos(a),S=Math.sin(a);
function make({q,height,project}){
 const [X,Z]=project([121.5794478,24.9983168]),Y=height(X,Z);
 if(!Number.isFinite(Y))return null;
 const xz=(u,v)=>[X+C*u-S*v,Z+S*u+C*v],g=(u,v)=>height(...xz(u,v))-Y;
 const P=(u,v,y)=>[X+C*u-S*v,Y+y,Z+S*u+C*v];
 const face=(color,a,b,c,d,k=0)=>q.quad(color,P(...a),P(...b),P(...c),P(...d),k);
 function box(col,x1,x2,z1,z2,y0,y1,cap=true){
  const w=[[x1,z1],[x2,z1],[x2,z2],[x1,z2]],lo=w.map(([x,z])=>P(x,z,typeof y0==='function'?y0(x,z):y0)),hi=w.map(p=>P(...p,y1));
  if(!lo.every(p=>Number.isFinite(p[1])))return;
  for(let i=0;i<4;i++){const j=(i+1)%4;q.quad(col,lo[i],lo[j],hi[j],hi[i])}
  q.quad(col,...hi);if(cap)q.quad(col,...lo.reverse());
 }
 return {P,g,face,box};
}
function draw(_api,o){
 const {b,q,top,height}=o;
 if(b.variant==='zoo-gondola'){
  const ring=b.p, sign=Math.sign(ring.reduce((t,p,i)=>{const n=ring[(i+1)%ring.length];return t+(p[0]-n[0])*(p[1]+n[1])},0));
  q.solid(steel,ring,()=>top,p=>height(...p)-.24);q.polygon(shell,ring,[],()=>top+.07);
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],L=Math.hypot(x-u,z-v);if(L<.45)continue;
   const V=(t,h,d=.08)=>[x+t*(u-x)+(v-z)*sign*d/L,top-h,z+t*(v-z)-(u-x)*sign*d/L];
   const panel=(col,l,r,h,j,d=.08)=>q.quad(col,V(l,h,d),V(r,h,d),V(r,j,d),V(l,j,d),col===blue?2:0);
   const n=Math.max(1,Math.round(L/2.5));
   for(let k=0;k<4;k++){
    panel(k===0?shell:metal,0,1,k*4.8-.22,k*4.8+.75,.14);
    for(let j=0;j<n;j++)panel(j%5===0?glass:blue,(j+.04)/n,(j+.96)/n,k*4.8+.8,k*4.8+4.50);
   }
   for(let j=0;j<n;j+=3)panel(shell,j/n,(j+.13)/n,-.4,18.95,.23);
  }
  return true;
 }
 if(b.variant!=='zoo-station')return false;
 const K=make(o);if(!K)return false;
 const {P,g,box,face}=K,ground=(x,z)=>g(x,z)-.22;
 // Side platforms over Xinguang Road. No footprint extrusion under either
 // carriageway. Support feet sit in the central reservation only.
 for(const u of [-34,-17,5,26,39]){
  box(concrete,u-1.2,u+1.2,-.22,2.16,ground,10.9);
  box(metal,u-1.65,u+1.65,-5.5,7.4,10.62,12.04);
  for(const s of [-1,1])for(const t of [-1.2,1.2]){
   const x=u+t;
   face(concrete,[x,1+s,6.8],[x,1+5*s,10.68],[x,1+3.5*s,10.68],[x,1+s,8.8]);
  }
 }
 box(shadow,-39.1,42,-6.45,8.5,11.92,13.49);
 box(metal,-39.1,42,-6.55,8.58,13.46,13.84);
 for(const side of [-1,1]){
  const v=1+side*5.86;
  box(concrete,-39.1,42,v-1.68,v+1.68,13.84,14.62);
  box(0xd5ba70,-39.1,42,v-side*1.56-.10,v-side*1.56+.10,14.62,14.66);
 }
 // Glass curtain divided into bays, with angled white bracing and continuous fascia.
 function wall(x1,x2,z,lo,hi,s,bays,brace){
  box(metal,x1,x2,z-.17,z+.17,lo,lo+.60);
  box(shell,x1,x2,z-.23,z+.23,hi-.29,hi);
  const d=(x2-x1)/bays;
  for(let i=0;i<bays;i++){
   const x=x1+i*d,z1=z+s*.14;
   for(let j=0;j<3;j++){
    const l=x+j*d/3+.04,r=l+d/3-.08;
    face((i+j)%5===0?glass:blue,[l,z,lo+.6],[r,z,lo+.6],[r,z,hi-.25],[l,z,hi-.25],2);
   }
   box(rib,x-.07,x+.07,z-.15,z+.15,lo+.31,hi);
   if(brace){
    const x0=i%2?x+d:x,x3=i%2?x:x+d;
    face(shell,[x0-.20,z1,lo+.55],[x0+.20,z1,lo+.55],[x3+.20,z1,hi-.18],[x3-.20,z1,hi-.18]);
   }
  }
  for(const y of [lo+.92,lo+1.58])box(metal,x1,x2,z-.16,z+.16,y,y+.09);
 }
 // Segmented rolled-metal roofs and open trusses over the eastern lead.
 function arch(x0,x1,z,r,y,h,n){
  const pt=(x,j,up=0)=>[x,z-r*Math.cos(j*Math.PI/12),y+h*Math.sin(j*Math.PI/12)+up];
  for(let j=0;j<12;j++){
   face(j===0||j===11?metal:shell,pt(x0,j),pt(x1,j),pt(x1,j+1),pt(x0,j+1));
   for(let i=0;i<=n;i++){
    const x=x0+(x1-x0-.12)*i/n;
    face(i===0||i===n?rib:metal,pt(x,j,.032),pt(x+.12,j,.032),pt(x+.12,j+1,.032),pt(x,j+1,.032));
   }
   for(const x of [x0,x1])q.tri(metal,P(...pt(x,j)),P(...pt(x,j+1)),P(x,z,y-.13));
  }
 }
 for(const s of [-1,1]){
  wall(-39,42,1+s*7.4,13.6,18.1,s,18,false);
  arch(-39,42,1+s*5.3,2.57,18.11,.74,18);
  const z=1+s*10.55;
  box(metal,-20,9.5,z-2.85,z+2.85,12.2,14);
  wall(-20,9.5,1+s*12.76,13.9,18.25,s,7,false);
  wall(-20,9.5,1+s*12.76,18.25,21.7,s,7,true);
  arch(-21.2,10.4,1+s*10.7,3.06,21.65,1.61,8);
  for(const x of [-19.94,9.44]){
   const e=1+s*7.3,f=1+s*12.76;
   face(glass,[x,e,14],[x,f,14],[x,f,21.66],[x,e,21.66],2);
   for(const y of [14,17.82,21.29])box(rib,x-.13,x+.13,Math.min(e,f),Math.max(e,f),y,y+.39);
  }
 }
 box(steel,-18,7.5,-7.45,9.45,18.56,19.03);
 box(glass,-18,7.5,-7.3,9.25,19.04,21.35);
 box(shell,-18.3,8,-7.51,9.51,21.29,21.73);
 for(let x=-16;x<8;x+=3.9)box(metal,x,x+.13,-7.3,9.38,21.72,21.79);
 for(let x=-38.9;x<=41.9;x+=4.45){
  box(rib,x,x+.17,-2,4,18,18.24);
  face(metal,[x,-1.95,18.16],[x+.21,-1.95,18.16],[x+4.36,3.92,18.16],[x+4.15,3.92,18.16]);
 }
 // Sloping enclosed connector. The public path remains open beneath it.
 function ramp(u,v,start,end,y0,y1,h){
  const H=z=>y0+(y1-y0)*(z-start)/(end-start);
  for(const [c,y] of [[concrete,0],[shell,h]])face(c,[u,start,y0+y],[v,start,y0+y],[v,end,y1+y],[u,end,y1+y]);
  const n=Math.ceil((end-start)/3.4);
  for(const x of [u,v]){
   for(const [l,r,c]of [[0,.63,metal],[.63,h-.42,glass],[h-.42,h,shell]])
    face(c,[x,start,y0+l],[x,end,y1+l],[x,end,y1+r],[x,start,y0+r]);
   for(let i=0;i<=n;i++){
    const z=start+(end-start)*i/n;
    box(rib,x-.11,x+.11,z-.068,z+.068,H(z),H(z)+h);
    if(x===v)box(metal,u,v,z-.052,z+.052,H(z)+h-.08,H(z)+h+.05);
   }
  }
 }
 ramp(-19.85,7.34,13.9,26.2,13.2,10.8,4.5);
 box(steel,-19.6,7.3,26.1,37.15,ground,11.1);
 wall(-19.5,7.2,26.09,1.5,6,-1,9,false);
 wall(-19.5,7.2,26.09,6,11.1,-1,9,true);
 box(shell,-19.98,7.45,25.97,37.22,10.96,11.35);
 ramp(-29.17,-18.76,29.3,63.36,10.82,Math.max(0,g(-24,63))+.12,4.65);
 box(glass,-29.2,-19.6,25.3,30.2,ground,15.42);
 box(shell,-29.32,-19.55,25.17,30.4,15.34,15.75);
 // 1 toward the zoo and 2 toward the gondola. Both are on the uphill side.
 box(metal,7.25,39.2,26.17,37.2,ground,5.23);
 wall(7.35,39.19,26.11,1.3,5.34,-1,12,false);
 arch(7.21,39.24,31.67,5.63,5.3,1.55,10);
 for(const [u,v,du,dv]of [[39.25,32,0,1],[-23.4,25.25,1,0]]){
  const y=g(u,v),at=(t,z,d)=>P(u+du*t+dv*d,v+dv*t-du*d,y+z);
  const panel=(t0,t1,l,h,d,c)=>q.quad(c,at(t0,l,d),at(t1,l,d),at(t1,h,d),at(t0,h,d));
  panel(-3.62,3.62,-.15,3.8,.06,blue);
  for(let j=-3;j<=3;j++)panel(j-.055,j+.055,0,3.41,.08,rib);
  panel(-3.65,3.65,3.4,4.28,.11,brown);
  panel(-3.69,3.69,4.3,4.47,.14,shell);
  for(const t of [-3.51,3.51])panel(t-.12,t+.12,-.13,4.34,.16,metal);
 }
 return true;
}
function landscape(api,o){
 const {q,D}=o, G=D.zooGround?.[0],K=make(o);
 if(!G||!K)return;
 const {P,g,box}=K;
 const ground=([x,z],dy)=>P(x,z,g(x,z)+dy);
 function carpet(p,color,dy){
  const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  function mesh(a,b,c,dep=0){
   const x=len(a,b),y=len(b,c),z=len(c,a);
   if(Math.max(x,y,z)>16&&dep<10){
    if(y>x&&y>=z)[a,b,c]=[b,c,a];else if(z>x&&z>y)[a,b,c]=[c,a,b];
    const d=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    mesh(a,d,c,dep+1);mesh(d,b,c,dep+1);
   }else q.tri(color,ground(a,dy),ground(b,dy),ground(c,dy));
  }
  for(const [a,b,c]of api.triangulate(p,[]))mesh(p[a],p[b],p[c]);
 }
 carpet(G.parking,0x84878a,.18);
 G.pitch.forEach((p,i)=>carpet(p,i===1?0x697c7c:0x719454,.15));
 const vehicles=[0,shell,rib,shell,metal,0x555d64,blue,0xb1b2ad,0x975649,shadow];
 for(const [u,v,s,id] of G.stalls){
  const y=g(u,v)+.25;if(!Number.isFinite(y))continue;
  const mark=(x1,x2,z1,z2)=>q.quad(shell,...[[x1,z1],[x2,z1],[x2,z2],[x1,z2]].map(([x,z])=>ground([u+x,v+z],.27)));
  mark(-1.34,-1.23,-2.38,2.38);mark(-1.3,1.3,2.29*s,2.38*s);
  if(!id)continue;
  box(vehicles[id],u-.89,u+.89,v-2.03,v+2.03,y-.08,y+.77,false);
  box(blue,u-.82,u+.82,v-1.38,v+1.38,y+.77,y+1.34,false);
  box(vehicles[id],u-.77,u+.77,v-1.17,v+1.17,y+1.34,y+1.46,false);
 }
}
function roads(api,o){
 const K=make(o);if(!K)return 0;
 const {P,box}=K;
 const line=[[-529,-341],[-455,-265],[-422,-230],[-352,-159],[-294,-100],[-262,-68],[-242,-49],[-228,-37],[-217,-29],[-207,-22],[-196,-17],[-185,-12.5],[-170,-8.5],[-153,-5.8],[-130,-4],[-103,-3.6],[-70,-1.3],[-39,1],[42,1],[86,-2.7],[155,-3.3],[345,-3.6],[375,-3.4],[396,-.8],[440,12],[470,18],[515,15]];
 const edges=line.map(([u,v],i)=>{const [x,z]=line[Math.max(0,i-1)],[t,w]=line[Math.min(line.length-1,i+1)],l=Math.hypot(t-x,w-z);
  return (d,y)=>P(u-(w-z)*d/l,v+(t-x)*d/l,y)});
 for(let i=1;i<line.length;i++){
  const A=edges[i-1],B=edges[i],inner=line[i][0]===42;
  function strip(c,a,b,y,w=y){o.q.quad(c,A(a,y),B(a,y),B(b,w),A(b,w))}
  if(!inner){strip(shadow,-4,4,12.13);strip(steel,-4,4,13.84)}
  for(const s of [-1,1]){
   if(!inner){strip(concrete,4*s,4*s,12.13,14.36);strip(shell,4*s,3.69*s,14.36)}
   strip(shadow,3.6*s,.3*s,13.88);
   for(const k of [.89,2.83])strip(metal,(k-.17)*s,(k+.17)*s,14);
  }
 }
 for(const [x,z] of [[-501,-312],[-470,-280],[-435,-243],[-400,-208],[-365,-172],[-320,-126],[-294,-100],[-235,-42],[-210,-24],[-151,-1.1],[-119,-1.1],[-87,-1.1],[-60,-.56],[63,-.76],[95,-2.78],[129,-3.07],[166,-3.34],[202,-3.4],[238,-3.46],[274,-3.5],[310,-3.55],[346,-3.6],[382,-2.5],[411,3.6],[445,13],[483,17.26],[513,15.13]]){
  box(concrete,x-.93,x+.93,z-.93,z+.93,(u,v)=>K.g(u,v)-.20,11.6,false);
  const reach=x===-151?5.85:x===-119?4.15:2.61;
  box(metal,x-1.44,x+1.44,z-reach,z+2.61,11.38,12.3);
 }
 return 1;
}
globalThis.A21Zoo67={draw,landscape,roads};
})();
