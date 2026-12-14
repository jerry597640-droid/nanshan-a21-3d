/* Taipei City Hall, Civic Terminal and Xinyi skyline. OpenStreetMap contributors,
 * ODbL. Source and height notes live on individual building entries. Recesses,
 * fenestration, roof fit-out and chromatic values are visual approximations. */
(()=>{
'use strict';
const ash=0x848782, ivory=0xe1dfd6, stone=0xbdb29d, blue=0x354956, pewter=0xadbbbe, warm=0xa08a7a, dark=0x524d49;
const styles={
 city:[0xc4b394,ash,0x50595d,0x968469,0xe0d0ad],
 council:[0xb1a899,ash,0x475461,0x837d71,0xd3cdc0],
 w:[0xd7d8d2,ash,0x354a5b,0x526572,0xf3f0e7],
 far:[warm,0x746968,0x43484f,0x736159,0xc7b3a0],
 uni:[0xb9bdbc,ash,0x485762,0x6d787d,0xd0d0c6],
 cathay:[0x91a1a8,ash,0x40586b,0x566977,0xc1c9c9],
 walsin:[0x6d818a,ash,blue,0x4c626e,pewter],
 news:[0x96a3a6,ash,blue,0x536372,ivory],
 rose:[warm,ash,dark,0x796659,stone],far2:[warm,ash,dark,0x796659,stone],
 blue:[0x48709a,ash,0x385a81,0x3e6490,pewter],sun:[stone,ash,blue,0x8d8173,ivory]
};
function draw(api,{b,q,ground,project,height,groundAt,rect}){
 const k=b.variant?.slice(0,3)==='xc-'?b.variant.slice(3):'';
 if(!styles[k]||!b.parts?.length)return false;
 const [wall,roof,glass,shadow,trim]=styles[k],groundY=p=>(height||groundAt)(...p)??ground;
 const y=Math.max(ground,...b.p.map(groundY)),o=project(b.point),turn=.020;
 const loc=(x,z)=>[o[0]+Math.cos(turn)*x-Math.sin(turn)*z,o[1]+Math.sin(turn)*x+Math.cos(turn)*z];
 const box=(c,x,z,w,d,a,h,r=0)=>q.solid(c,rect(loc(x,z),w,d,turn+r),()=>y+h,()=>y+a);
 const mat=(c,r,h)=>q.polygon(c,r,[],()=>y+h);
 const ell=(x,z,a,d,n=24,t=0)=>Array.from({length:n},(_,i)=>loc(x+a*Math.cos(t+i*2*Math.PI/n),z+d*Math.sin(t+i*2*Math.PI/n)));
 const loft=(A,B,h,t,c,c2=c)=>{
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length,v=(p,h)=>[p[0],y+h,p[1]];
   q.quad(i%4===0?c2:c,v(A[i],h),v(A[j],h),v(B[j],t),v(B[i],t))}
 };
 const office=k==='city'||k==='council',cast=k==='far'||k==='far2'||k==='rose';
 
 let floor=0,below=0;
 for(const [cap,level,shapes] of b.parts){
  const count=level-floor,lo=y+below,hi=y+cap,isBase=below===0;
  const podium=(k==='w'&&cap<=42.5)||(k==='cathay'&&cap<=32)||(k==='uni'&&cap<=39.3);
  const step=(hi-lo)/Math.max(1,count);
  for(const sh of shapes){
   const ext=sh.ring.map(project),holes=(sh.holes||[]).map(r=>r.map(project));
   q.polygon(roof,ext,holes,()=>hi);
   for(const r of [ext,...holes]){
    const sign=(r===ext?1:-1)*Math.sign(r.reduce((s,a,i)=>{const n=r[(i+1)%r.length];return s+(a[0]-o[0])*(n[1]-o[1])-(n[0]-o[0])*(a[1]-o[1])},0));
    for(let i=0;i<r.length;i++){
     const a=r[i],c=r[(i+1)%r.length],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);
     if(L<.015)continue;
     const p=(s,h,e=0)=>[a[0]+(dx*s+sign*dz*e)/L,h,a[1]+(dz*s-sign*dx*e)/L];
     const band=(col,x,z,h,t,e=.08,m=0)=>{if(z>x&&t>h)q.quad(col,p(x,h,e),p(z,h,e),p(z,t,e),p(x,t,e),m)};
     const plate=(col,h,t,e)=>{q.quad(col,p(0,t),p(L,t),p(L,t,e),p(0,t,e));band(col,0,L,h,t,e)};
     const vbars=(s,w,col,h,t,e=.13)=>{const n=Math.max(1,Math.round(L/s));for(let j=0;j<n;j++){const x=(j+.5)*L/n;band(col,x-w/2,x+w/2,h,t,e)}};
     const under=v=>isBase?groundY(v)-.24:lo-.015;
     q.quad(wall,p(0,under(a)),p(L,under(c)),p(L,hi),p(0,hi));
     if(L<1.12||count<=0){if(L>1.6)band(shadow,0,L,hi-.22,hi);continue}
     if(office){
      const city=k==='city';
      for(let j=0;j<count;j++){
       const s=lo+j*step,bh=s+step*(j===0&&isBase?.14:.235),th=s+step*(city?.79:.87);
       band(glass,.19,L-.19,bh,th,.054,2);
       band(shadow,0,L,bh-.14,bh,.10);band(trim,0,L,th,th+.18,.13);
       if(!city&&L>4.8)plate(trim,th,th+.12,.28)
      }
      vbars(city?3.4:3.05,city?.80:.42,wall,lo+.05,hi,.18);
      if(L>10)vbars(city?6.8:6.1,.14,trim,lo+.045,hi,.23);
      if(isBase&&L>9)plate(trim,lo+step*.78,lo+step*.87,.77);
      plate(trim,hi-.2,hi+.025,.24);continue
     }
     if(podium){
      const entrance=lo+Math.min(step*.82,5.6);
      if(isBase){band(glass,.1,L-.1,lo+.15,entrance,.055,2);vbars(2.5,.11,trim,lo+.16,entrance);if(L>4.4)plate(trim,entrance-.16,entrance,.53)}
      if(!isBase&&cap<42.5){
       band(shadow,.03,L-.03,lo+.1,hi-.13,.061);
       vbars(2.8,.21,wall,lo+.1,hi-.12);
       for(let j=0;j<count;j++){const s=lo+j*step;band(trim,0,L,s+step*.80,s+step*.86,.175)}
       if(L>14&&cap-lo>4.8){
        const gap=Math.max(1.2,L*.21);
        band(wall,gap,L-gap,lo+.41,hi-.48,.21);
        band(glass,gap+.3,L-gap-.3,lo+.68,hi-.75,.236,2)
       }
      }
      plate(trim,hi-.19,hi+.025,.22);continue
     }
     const frame=k==='w',grid=k==='cathay',news=k==='news',uni=k==='uni';
     const opening=frame?Math.min(L*.21,L>17?3:1.5):cast?.37:.128;
     band(glass,opening,L-opening,lo+.11,hi-.16,.06,2);
     const pane=frame?2.13:grid?1.78:cast?2.84:2.25;
     vbars(pane,frame?.098:cast?.44:.1,cast?wall:shadow,lo+.12,hi-.11,.099);
     for(let j=0;j<count;j++){
      const s=lo+j*step;
      band(cast||k==='sun'?wall:shadow,opening,L-opening,s+.03,s+step*(cast?.36:.235),.112);
      band((news&&cap>100&&j>count*.65)||k==='walsin'?trim:wall,opening,L-opening,s,s+(news&&j>count*.65?1.02:k==='walsin'?.72:grid?.29:.17),.141)
     }
     if(frame){
      band(trim,0,opening,lo,hi,.162);band(trim,L-opening,L,lo,hi,.162);
      if(cap>110){band(trim,0,L,hi-3.9,hi,.167);plate(trim,hi-.31,hi,.24)}
      if(cap>110&&L>18&&Math.abs(dx)>L*.95&&sign*dx>0&&a[1]-o[1]<-10){
       const xa=4.6,z=hi-1.12,pts=[[-2.5,0],[-1.32,3.26],[0,.22],[1.32,3.26],[2.5,0]];
       for(let j=0;j<4;j++){const [u,v]=pts[j],[x,w]=pts[j+1];q.quad(0x8c3e58,p(xa+u-.29,z-v,.256),p(xa+u+.29,z-v,.256),p(xa+x+.29,z-w,.256),p(xa+x-.29,z-w,.256))}
      }
     }else if(cast){
      if(L>7){const d=k==='far'?.45:.33;vbars(5.45,d,trim,lo+.02,hi,.183)}
      if(k==='far'&&cap>100)plate(trim,hi-.38,hi,.36)
     }else if(grid||uni||news){
      if(L>3)vbars(grid?4.35:uni?6.9:4.92,grid?.37:uni?.56:.21,trim,lo+.03,hi,.211);
      plate(trim,hi-.35,hi,.29)
     }else if(k==='sun')vbars(3.6,.36,wall,lo+.03,hi,.19)
    }
   }
  }
  floor=level;below=cap;
 }
 if(k==='city'){
  const fs=b.features.map(r=>r.map(project));
  mat(0x696967,fs[0],50.47);
  for(let i=1;i<fs.length;i++)mat(i<3?0x59847d:0x788c76,fs[i],i===1?21.08:16.88);
  for(const x of [7.4,16.6])box(ivory,x,.1,1.25,14,50.47,50.55);
  box(ivory,12,.1,9.9,1.35,50.47,50.55);
  for(const s of [-1,1]){
   for(let i=0;i<7;i++)box(0x657857,-26,s*(54+i*6.1),3.7,4.9,16.85,17.68);
   for(let i=0;i<8;i++)box(0x657857,2+i*2.85,s*35.8,1.78,1.8,54.55,55.05);
   for(let i=0;i<9;i++)box(0x488478,11.9,s*(53+6.2*i),14.3,4.8,46.2,46.38);
  }
 }
 if(k==='council'){
  const [court,...frames]=b.features.map(r=>r.map(project));mat(0x995c52,court,46.08);
  const pitch=(c,x,z,w,d,h)=>box(c,x-2.7,z-25.1,w,d,46.08,h);
  pitch(0x567e72,0,0,26.4,13.4,46.12);
  for(const v of [-1,1]){
   pitch(ivory,v*11.9,0,.09,11,46.16);pitch(ivory,v*6.4,0,.09,8.2,46.16);
   for(const z of [4.1,5.5])pitch(ivory,0,v*z,23.83,.09,46.16)
  }
  pitch(ivory,0,0,12.82,.08,46.16);pitch(0x4c5458,0,0,.10,11.55,47.06);
  for(const r of frames)q.solid(0x898984,r,()=>y+49.7,()=>y+45.98);
 }
 if(k==='w'){
  // Oval forecourt sits on the low, western terminal roof, not on the street.
  mat(0xb1aaa0,ell(-39,1,30.1,19.5,48),7.08);
  mat(0x8b918e,ell(-39,1,26.7,16.3,48),7.11);
  mat(0xb9b7ab,ell(-39,1,22.8,13.6,48),7.14);
  mat(0x54797f,ell(-39,1,6.57,5.64),7.21);
  for(let i=0;i<12;i++){
   const a=(i+.5)*Math.PI/6;
   box(pewter,-39+28.5*Math.cos(a),1+17.7*Math.sin(a),1.5,1.04,7.08,7.72,a)
  }
  box(0x4395a3,10,-8,5.45,22,37.01,37.15);
 }
 if(k==='uni'){
  const axisX=-27.8,axisZ=2.1;
  for(const s of [-1,1]){
   box(pewter,axisX+15.8*s,axisZ,1.0,31.6,153.79,157.55);
   box(pewter,axisX,axisZ+15.8*s,32.6,.95,153.79,157.55)
  }
  mat(0x5b686e,ell(axisX,axisZ,14.2,14.2,36),153.87);
  loft(ell(axisX,axisZ,14,14,36),ell(axisX,axisZ,14,14,36),153.85,157.55,pewter,ivory);
  for(let i=0;i<12;i++){const a=Math.PI*i/6;box(ivory,axisX+15*Math.cos(a),axisZ+15*Math.sin(a),4.5,.53,157.45,157.88,a)}
 }
 if(k==='cathay'){
  box(0x6b7375,4.4,10.9,29.4,8.5,212,212.085);
  for(let i=0;i<6;i++)box(ash,-7+i*4.56,10.9,3.5,4.5,212.04,212.87)
 }
 if(k==='far'){
  // Architect's nominal 164.5 m body. The ornament and slender tip are schematic.
  const rings=[[164.5,14,9.8],[167.3,13.5,9.55],[171,12.2,8.76],[175,10.6,7.9],[179.1,8.05,6.2],[182.15,5.5,4.8],[183.5,4,3.2],[184,1,1]];
  for(let j=1;j<rings.length;j++){
   const [h,a,d]=rings[j-1],[t,A,D]=rings[j];
   loft(ell(0,-1,a,d,32),ell(0,-1,A,D,32),h,t,j%2===0?0x514f53:0x665955,trim);
   if(j===3||j===5||j===6)loft(ell(0,-1,A+.34,D+.34,32),ell(0,-1,A+.25,D+.25,32),t-.52,t+.23,trim)
  }
  loft(ell(0,-1,1.17,1.17,8),ell(0,-1,.17,.17,8),183.85,b.tip||208,shadow,trim)
 }
 return true
}
globalThis.A21XYCivicHero=draw;
})();
