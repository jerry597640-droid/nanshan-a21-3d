/* A21 • 臺北總統府 public architectural study, not a survey.
   Outer + two voids © OpenStreetMap contributors, ODbL relation/206817.
   5 floors, ~60 m tower, materials and typology: president.gov.tw/Page/91,
   /qrcode/03c, /qrcode/06e. All subdivisions and shades are interpretive. */
globalThis.A21PresExterior=function(api,{b,q,ground,top,height,project}){
 if(b.id!=='pres-main'&&b.variant!=='pres-main')return false;
 if(!Number.isFinite(ground)||!b.p?.length||b.holes?.length!==2)return false;
 const brick=0xb24e3e,deep=0x903a30,plaster=0xf1e7d4,stone=0xc8bbab,sill=0x958d85,roof=0x71968a,shade=0x456a66,glass=0x24323c,lit=0x455762;
 const H=21.7,Y=Number.isFinite(top)?top-(+b.height||H):ground;
 // Local east and south, rotated in the tangent plane of the mapped outer wall.
 const mid=[121.51197525,25.0399972],cs=Math.cos(.08808),sn=Math.sin(.08808);
 const xy=(x,z)=>project([mid[0]+(x*cs-z*sn)/100860,mid[1]-(x*sn+z*cs)/110780]);
 const pos=(p,y)=>[p[0],Y+y,p[1]],p=(x,z,y)=>pos(xy(x,z),y);
 const {quad,tri}=q;
 const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 function block(c,x,z,w,d,a,h){q.solid(c,rect(x,z,w,d).map(t=>xy(...t)),()=>Y+h,()=>Y+a)}
 function hip(x,z,w,d,a,h,runX){
  const vs=rect(x,z,w,d).map(v=>p(...v,a)),[u,v]=runX?[Math.max(0,(w-d)*.5),0]:[0,Math.max(0,(d-w)*.5)];
  const l=p(x-u,z-v,h),r=p(x+u,z+v,h);
  if(runX){quad(roof,vs[0],vs[1],r,l);quad(shade,vs[2],vs[3],l,r);tri(shade,vs[1],vs[2],r);tri(roof,vs[3],vs[0],l)}
  else{quad(roof,vs[1],vs[2],r,l);quad(shade,vs[3],vs[0],l,r);tri(shade,vs[0],vs[1],l);tri(roof,vs[2],vs[3],r)}
 }
 function cylinder(c,x,z,r,a,h,n=8){q.solid(c,Array.from({length:n},(_,i)=>xy(x+r*Math.cos(i*2*Math.PI/n),z+r*Math.sin(i*2*Math.PI/n))),()=>Y+h,()=>Y+a)}
 function side(x,z,dx,dz){return (u,y,t=0)=>p(x+dx*t-dz*u,z+dx*u+dz*t,y)}
 function panel(F,c,l,r,a,h,t=.1,i=0){quad(c,F(l,a,t),F(r,a,t),F(r,h,t),F(l,h,t),i)}
 function arch(F,u,y,w,h,rim=.22,t=.19,c=plaster,n=8){
  const r=w*.5,cy=y+h-r,O=F(u,cy,t);
  panel(F,glass,u-r,u+r,y,cy,t,2);
  for(const s of [-1,1])panel(F,c,u+s*r,u+s*(r+rim),y,cy,t+.01);
  const pt=(j,R,off)=>F(u+R*Math.cos(j*Math.PI/n),cy+R*Math.sin(j*Math.PI/n),t+off);
  for(let i=0;i<n;i++){tri(glass,O,pt(i,r,0),pt(i+1,r,0),2);quad(c,pt(i,r,.01),pt(i+1,r,.01),pt(i+1,r+rim,.01),pt(i,r+rim,.01))}
  panel(F,stone,u-.05,u+.05,y,y+h,t+.03);panel(F,stone,u-r,u+r,cy-.06,cy+.06,t+.03);
  panel(F,c,u-.14,u+.14,y+h-.08,y+h+rim*1.5,t+.04);
 }
 function eye(F,u,y,r){
  for(let i=0;i<12;i++){
   const a=(j,R)=>F(u+R*Math.cos(j*Math.PI/6),y+R*Math.sin(j*Math.PI/6),.23);
   tri(glass,F(u,y,.23),a(i,r),a(i+1,r),2);quad(i%3===0?stone:plaster,a(i,r),a(i+1,r),a(i+1,r*1.39),a(i,r*1.39));
  }
 }
 function gable(F,w,y,h,t){
  tri(plaster,F(-w,y,t),F(0,y+h,t),F(w,y,t));
  for(const s of [-1,1])quad(sill,F(0,y+h,t+.03),F(w*s,y,t+.03),F(w*s,y+.28,t+.03),F(0,y+h+.28,t+.03));
 }
 // Continuous terrain skirts along the exact OSM perimeter and both inner rings.
 // The curved bays of way 39239021 are low porticoes, not five-storey cylinders.
 const omit=new Set();
 if(b.p.length===95)for(const i of [10,36,57,84]){
  const arc=b.p.slice(i,i+11);
  for(let j=1;j<10;j++)omit.add(i+j);
  q.solid(stone,arc,()=>Y+4.68,()=>Y+4.16);
  q.solid(plaster,arc,()=>Y+4.84,()=>Y+4.68);
  for(const j of [1,3,5,7,9]){
   const [x,z]=arc[j],g=height(x,z),base=(Number.isFinite(g)?g:ground)-.27;
   const disc=r=>Array.from({length:8},(_,k)=>[x+r*Math.cos(k*Math.PI/4),z+r*Math.sin(k*Math.PI/4)]);
   q.solid(stone,disc(.27),()=>Y+4.21,()=>base);
   q.solid(plaster,disc(.39),()=>Y+4.17,()=>Y+3.77)
  }
 }
 const outline=b.p.filter((_,i)=>!omit.has(i));
 q.polygon(shade,outline,b.holes,()=>Y+H);
 for(const ring of [outline,...b.holes]){
  const outer=ring===outline;
  const sign=(outer?1:-1)*(Math.sign(ring.reduce((s,a,j)=>{const d=ring[(j+1)%ring.length];return s+(a[0]-ring[0][0])*(d[1]-ring[0][1])-(d[0]-ring[0][0])*(a[1]-ring[0][1])},0))||1);
  const elev=ring.map(a=>{const h=height(...a);return (Number.isFinite(h)?h:ground)-Y-.35});
  for(let i=0;i<ring.length;i++){
   const j=(i+1)%ring.length,A=ring[i],B=ring[j],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz);if(L<.02)continue;
   const F=(u,y,t=0)=>[A[0]+(u*dx+sign*t*dz)/L,Y+y,A[1]+(u*dz-sign*t*dx)/L];
   quad(stone,F(0,elev[i]),F(L,elev[j]),F(L,3.68),F(0,3.68));
   panel(F,brick,0,L,3.68,H,0);
   for(const [lo,hi,k] of [[3.57,4,plaster],[4,4.19,sill],[8.23,8.65,plaster],[17.8,18.35,plaster],[20.95,21.35,stone],[21.35,H,plaster]])panel(F,k,0,L,lo,hi,.055);
   const wing=L>15, n=Math.max(1,Math.round(L/(outer?4.57:4.15))),step=L/n;
   if(outer&&!wing){for(const y of [4.63,5.46,6.34,7.22,15.1,15.82,16.54])panel(F,plaster,0,L,y,y+.22,.064)}
   if(L<2.32||outer&&omit.size&&[10,36,57,84].some(j=>A===b.p[j]))continue;
   for(let k=0;k<n;k++){
    const u=(k+.5)*step,w=step*(wing?.58:.41);
    for(const [a,h] of [[.63,2.96],[5.07,7.79],[9.43,12.65],[14.17,17.24],[19.03,20.12]]){
     if(a===14.17&&outer&&wing){arch(F,u,a,w*1.11,h-a,.24,.155,plaster,6);continue}
     const r=w*(a>18?.35:.5);
     panel(F,(k%3&&a<13)?lit:glass,u-r,u+r,a,h,.12,2);
     panel(F,plaster,u-r-.16,u+r+.16,a-.16,a,.145);
     if(outer&&a<18){panel(F,stone,u-.042,u+.042,a,h,.15);panel(F,plaster,u-r-.12,u+r+.12,h,h+.13,.15)}
    }
    if(wing&&outer){
     const v=k*step;
     panel(F,deep,v,v+.14,4.2,17.8,.12);panel(F,brick,v+.14,v+.55,4.2,13.5,.135);
     panel(F,plaster,v-.17,v+.75,12.94,13.52,.16);
     panel(F,plaster,v+.07,v+.54,13.52,17.84,.14);
     panel(F,plaster,u-step*.49,u+step*.49,13.32,13.68,.175);
     panel(F,stone,u-step*.49,u+step*.49,18.35,18.66,.12);
    }
   }
  }
 }
 // Five hipped wings stay over solid ground; no generic roof crossing the voids.
 for(const [x,z,w,d,rx] of [[30.3,0,16.3,105,0],[-28.15,0,15.3,105,0],[.6,53.52,56,14.1,1],[-.1,-55.2,56,17.35,1],[1,0,43,23.1,1]]){
  hip(x,z,w,d,H,rx&&z===0?25.3:24.35,rx)
 }
 for(const s of [-1,1]){
  for(const x of [30.25,-28])for(const z of [22,39]){
   block(stone,x,z*s,1.83,2.2,23.6,25.46);block(shade,x,z*s,1.6,2.08,25.46,26.42);
   block(plaster,x,z*s,1.98,2.35,26.42,26.58);hip(x,z*s,2.48,2.8,26.58,27.18,false)
  }
  // Raised corner pavilions and the two flat-roofed flanking turrets.
  for(const facing of [1,-1]){
   const x=facing===1?31:-30.4,z=54.75*s;
   block(brick,x,z,13,11,21.55,26.15);
   for(const [y,k] of [[21.91,stone],[24.68,plaster],[25.65,stone],[26.15,plaster]])block(k,x,z,13.26,11.25,y,y+.34);
   hip(x,z,13.42,11.54,26.49,28.5,true);
   const f=side(x+facing*6.5,z,facing,0);
   for(const d of [-4.55,4.55])eye(f,d,23.73,.57);
   const gx=facing>0?(s>0?42.22:41.91):(s>0?-41.96:-40.07),F=side(gx,z,facing,0);
   const proj=.52;
   // Return walls and two roof planes join the pediment to the raised pavilion.
   const back=-5.9;
   for(const d of [-1,1]){
    quad(roof,F(0,23.92,proj),F(d*5.55,21.16,proj),F(d*5.55,21.16,back),F(0,23.92,back));
    quad(brick,F(d*5.55,21.16,proj),F(d*5.55,18.11,proj),F(d*5.55,18.11,back),F(d*5.55,21.16,back));
   }
   panel(F,brick,-5.55,5.55,18.11,20.92,proj-.05);
   panel(F,plaster,-5.62,5.62,17.85,18.35,proj-.03);
   gable(F,5.55,20.88,2.76,proj);
   arch(F,0,17.87,3.32,3.05,.32,proj+.05);
   for(const h of [5.45,9.93,14.62]){panel(F,plaster,-2.16,2.16,h-.2,h+2.85,proj);panel(F,glass,-1.85,1.85,h,h+2.56,proj+.025,2);panel(F,stone,-.06,.06,h,h+2.56,proj+.08)}
  }
  const z=10*s;
  block(brick,37.1,z,10.4,5.45,21.53,26.75);
  for(const [y,c] of [[21.74,stone],[24.75,plaster],[25.52,stone],[26.56,plaster]])block(c,37.1,z,10.75,5.73,y,y+.35);
  const f=side(42.3,z,1,0);arch(f,0,22.15,1.65,2.16,.2,.21);panel(f,sill,-1.4,1.4,25.88,26.51,.25);
  for(let i=-2;i<=2;i++)panel(f,plaster,i*.58-.1,i*.58+.1,25.83,26.59,.31);
 }
 // Principal elevation and portico. The projecting entrance is schematic.
 block(plaster,37.4,0,7.0,14.34,20.93,23.38);
 const front=side(40.92,0,1,0);
 arch(front,0,20.8,4.05,2.56,.48,.24);
 for(const s of [-1,1])eye(front,s*5.15,22.1,.86);
 gable(front,3.7,23.4,1.8,.29);
 for(const d of [-1,1])quad(roof,front(0,25.48,.29),front(d*3.7,23.68,.29),front(d*3.7,23.68,-3.11),front(0,25.48,-3.11));
 for(const s of [-1,1])for(const d of [2.91,3.52])panel(front,plaster,s*d-.15,s*d+.15,9,20.36,.25);
 q.solid(stone,rect(43,0,5.35,18.55).map(v=>xy(...v)),()=>Y+10.4,v=>(height(...v)??ground)-.21);
 block(sill,43,0,5.78,19.28,10.36,10.81);block(stone,43,0,5.97,19.4,10.81,11.17);
 const gate=side(45.68,0,1,0);
 arch(gate,0,1.26,4.85,8.07,.41,.16,plaster,12);
 for(const s of [-1,1]){
  arch(gate,5.87*s,2.8,1.16,4.81,.19,.18,stone);
  for(const d of [3.65,4.65,7.56,8.58]){
   cylinder(plaster,45.94,d*s,.425,1.52,9.62);
   for(const a of [1.17,9.54])block(stone,45.94,d*s,1.12,1.06,a,a+.58);
  }
 }
 for(let i=0;i<7;i++)q.solid(i%2===0?stone:plaster,rect(46.77+i*.37,0,.38,19.65).map(v=>xy(...v)),()=>Y+1.30-i*.18,v=>(height(...v)??ground)-.29);
 // Central brick shaft. Repeated chamfered crown, paired pilasters and oculi.
 const cx=32.5;
 function crown(c,w,r,a,h){
  const shp=[[-w,-w+r],[-w+r,-w],[w-r,-w],[w,-w+r],[w,w-r],[w-r,w],[-w+r,w],[-w,w-r]];
  q.solid(c,shp.map(([x,z])=>xy(cx+x,z)),()=>Y+h,()=>Y+a)
 }
 crown(deep,5.63,.92,21.46,46.65);crown(brick,5.85,1.84,46.65,57.46);
 for(const [h,r,col] of [[25.5,5.8,plaster],[26.48,5.72,plaster],[45.13,5.94,stone],[46.12,6.35,plaster],[46.65,6.19,sill],[48.79,5.99,plaster],[50.31,5.99,plaster],[51.83,5.99,plaster],[53.35,5.99,plaster],[54.87,5.99,plaster],[56.02,6.12,stone],[56.93,6.16,plaster],[57.46,6.08,sill]])crown(col,r,1.95,h,h+.34);
 for(const [dx,dz] of [[1,0],[-1,0],[0,-1],[0,1]]){
  const F=side(cx,0,dx,dz);
  for(const s of [-1,1]){
   const pos=s*2.79;
   block(brick,cx+dx*5.64-dz*pos,dz*5.64+dx*pos,dx?.9:2.86,dx?2.86:.9,26.91,45.15);
   for(const m of [1.82,2.65]){
    const x=cx+dx*6.12-dz*m*s,z=dz*6.12+dx*m*s;
    cylinder(plaster,x,z,.29,47.25,56.16,7);
    for(const y of [47.24,49.02,50.13,51.27,52.41,53.55,54.69,55.81])block(stone,x,z,.75,.75,y,y+.31)
   }
  }
  for(const y of [29.39,34.92,40.28]){
   panel(F,glass,-.93,.93,y,y+3.08,5.73,2);panel(F,stone,-.043,.043,y,y+3.08,5.78);
   for(const h of [y-.21,y+3.08])panel(F,plaster,-1.14,1.14,h,h+.21,5.8);
  }
  panel(F,stone,-1.4,1.4,44.01,45.12,5.78);
  const G=side(cx+dx*6.22,dz*6.22,dx,dz);
  panel(G,plaster,-1.65,1.65,46.92,49.19,.04);eye(G,0,47.95,.87);
  arch(G,0,49.62,2.37,4.66,.29,.13,plaster,9);
  gable(G,3.0,56.21,1.18,.15);
 }
 crown(roof,5.41,1.94,57.79,58.28);hip(cx,0,8.14,8.14,58.28,60,true);
 cylinder(plaster,cx,0,.113,59.3,66.21,8);
 // Flag in the same coordinate frame; geometric, no externally hosted images.
 const flag=(d,y,t=0)=>p(cx+Math.sin(d*1.8)*.23+t,d,y-.12*d);
 const cloth=(c,l,r,a,h,t)=>quad(c,flag(l,a,t),flag(r,a,t),flag(r,h,t),flag(l,h,t));
 for(let i=0;i<8;i++){cloth(0xc02325,i*.42,(i+1)*.42,63.7,65.94,0);if(i<4)cloth(0x173a7a,i*.42,(i+1)*.42,64.82,65.94,.025)}
 for(let i=0;i<24;i++){
  const sun=j=>{const a=Math.PI*j/12,r=j%2?.225:.41;return flag(.84+Math.cos(a)*r,65.38+Math.sin(a)*r,.06)};
  tri(0xffffff,flag(.84,65.38,.06),sun(i),sun(i+1))
 }
 return true
};
