/* A21 | 中山公園：原創、原圖層共用的 Three.js 三角網格，不載入影像紋理。
 * 民國112年2月館刊 p.2 與文化部資料：主體100 × 100 m、高30.4 m、54支圓柱。
 * © OpenStreetMap contributors (ODbL) ways 189788192,1305268833–40,1334676795,
 * 312174837/38/40,1334831338/62. Local control points rounded from public outlines;
 * arc profiles, bay spacing, grades and colors are estimated, not as-built. */
globalThis.A21SysHero=function(api,{b,q,ground,groundAt,project,rect}){
 const park=b.variant==='sys-gazebo';
 if(!park&&b.variant!=='sys-hall')return false;
 const O=project(b.point),theta=park?.0084:.033,C=Math.cos(theta),S=Math.sin(theta),
   g=groundAt(...O),Y=Number.isFinite(g)?g:ground,
   loc=(x,z,s=0)=>{const X=[x,-z,-x,z][s],Z=[z,x,-z,-x][s];return [O[0]+C*X-S*Z,O[1]+S*X+C*Z]},
   V=(x,z,h,s=0)=>{const p=loc(x,z,s);return [p[0],Y+h,p[1]]},
   raise=([x,y,z],d)=>[x,y+d,z],
   at=p=>{const h=groundAt(...p);return Number.isFinite(h)?h:Y},
   box=(x,z,w,d,s=0)=>rect(loc(x,z,s),w,d,theta+s*Math.PI/2),
   slab=(p,lo,hi,c)=>q.solid(c,p,()=>Y+hi,lo===null?a=>Math.min(at(a)-.26,Y-.25):()=>Y+lo),
   block=(x,z,w,d,a,t,c,s=0)=>slab(box(x,z,w,d,s),a,t,c),
   pier=(x,z,r,a,t,c,s=0,n=12)=>slab(Array.from({length:n},(_,i)=>loc(x+r*Math.cos(2*Math.PI*i/n),z+r*Math.sin(2*Math.PI*i/n),s)),a,t,c),
   skirt=(a,d,h,c)=>q.quad(c,a,d,raise(d,-h),raise(a,-h)),
   strip=(s,x1,x2,z,lo,hi,c,m=0)=>q.quad(c,V(x1,z,lo,s),V(x2,z,lo,s),V(x2,z,hi,s),V(x1,z,hi,s),m),
   beam=(a,d,w,c)=>{const dx=d[0]-a[0],dz=d[2]-a[2],r=.5*w/Math.max(.0001,Math.hypot(dx,dz)),
    off=(p,k)=>[p[0]-dz*r*k,p[1],p[2]+dx*r*k],a1=off(a,-1),a2=off(a,1),d1=off(d,-1),d2=off(d,1);
    q.quad(c,a1,d1,d2,a2);skirt(a1,d1,w,c);skirt(a2,d2,w,c)},
   stone=0xbeb9ac,light=0xe0dacf,shade=0x726e66,rail=0x716057,glass=0x35444a,
   amber=0xf4aa24,tile=0xe99a1e,brick=0xa84432,red=0x8c362c,cream=0xe3d5b3;
 if(park){
  // 翠亨亭：保留中央通透空間；方亭歇山式外觀為示意。
  block(0,0,5.52,4.04,null,.32,stone);
  for(const x of [-2.36,2.36])for(const z of [-1.68,1.68]){
   pier(x,z,.19,.30,.57,stone);pier(x,z,.13,.56,3.13,red);
   block(x,z,.51,.46,2.83,3.07,rail);
  }
  for(let s=0;s<4;s++){
   const a=s%2?1.68:2.36,d=s%2?2.36:1.68,w=s%2?2.52:3.37,l=s%2?3.37:2.52;
   block(0,d,2*a+.48,.2,2.94,3.14,red,s);
   for(const k of [-1,1]){
    const x=k*(a+.63)*.5,dx=a-.63;
    block(x,d,dx,.32,.68,.77,rail,s);block(x,d,dx,.12,1.15,1.23,red,s);
    for(let j=0;j<4;j++)block(k*(.63+dx*j/4),d,.06,.06,.32,1.16,rail,s);
   }
   // A short ridge, low-slung skirts and upswept tips.
   const P=(u,t)=>V(u*((s%2?0:.98)*(1-t)+w*t),(s%2?.98:0)*(1-t)+l*t,5.53-3.98*t+1.67*t*t+.43*t*t*u**4,s);
   for(let j=0;j<8;j++)for(let i=0;i<10;i++){
    const u=i/5-1,t=j/8,A=P(u,t),B=P(u+.2,t),D=P(u,t+.125),E=P(u+.2,t+.125);
    if(s%2&&j===0)q.tri(0x57625d,A,E,D);else q.quad(0x57625d,A,B,E,D);
    if(j===7)skirt(D,E,.15,rail);
    if(i===0)beam(raise(A,.055),raise(D,.055),.105,stone);
   }
  }
  block(0,0,2.10,.15,5.48,5.60,stone);return true;
 }
 // The stairs stop short of each service lane. Outside steps start on the
 // sampled surface; the landing and colonnade share a level datum.
 const deck=3.0;
 block(0,0,99.55,99.55,null,deck-.25,shade);block(0,0,100,100,deck-.28,deck,stone);
 block(0,53.85,33.65,8.0,null,deck-.22,shade);block(0,53.83,34,8.26,deck-.26,deck,stone);
 function stairs(s,x,w,start,end,count){
  const dz=(end-start)/count,grade=at(loc(x,end,s))-Y,dh=(deck-grade)/count;
  for(let j=0;j<count;j++){
   const a=start+j*dz,h=deck-j*dh,p=box(x,a+dz*.5,w,dz+.005,s);
   q.solid(j%3===0?0xcac5bb:stone,p,()=>Y+h,a=>Math.min(at(a)-.14,Y+h-.16));
   strip(s,x-w/2,x+w/2,a+dz+.014,h-.055,h,light);
  }
  for(const k of [-1,1]){
   const X=x+k*(w*.5-.18),A=V(X,start+.15,deck+.93,s),B=V(X,end-.18,grade+1.03,s);
   beam(A,B,.095,rail);
   for(let j=0;j<=6;j++){
    const z=start+.15+(end-start-.33)*j/6,h=deck-(deck-grade)*j/6;
    block(X,z,.085,.085,h-.18,h+.94+.1*j/6,rail,s);
   }
  }
 }
 stairs(0,0,29.7,57.96,70.05,18);
 stairs(1,0,14.6,50,64.25,18);stairs(3,-.65,14.6,50,64.25,18);
 for(const x of [-23.46,23.04])stairs(2,x,10.05,50,65.84,18);
 // Recessed brick walls, stone altar plinth and slab-edged covered walks.
 block(0,0,80,80,deck,18.56,brick);
 block(0,0,80.38,80.38,deck,deck+.51,shade);
 block(0,0,80.26,80.26,11.46,11.98,red);
 block(0,0,80.53,80.53,15.2,15.8,cream);
 for(let s=0;s<4;s++){
  const width=[27.7,13.45,18,13.45][s],n=[11,5,7,5][s],half=width*.5;
  strip(s,-half,half,40.28,deck,15.18,glass,2);
  for(let i=0;i<=n;i++){
   const x=-half+width*i/n;
   block(x,40.38,.23,.28,deck,15.2,light,s);
   if(i<n){
    const a=x+.18,d=x+width/n-.18;
    strip(s,a,d,40.46,deck+.09,deck+3.92,0x536465,2);
    strip(s,a,d,40.49,deck+3.9,deck+4.14,rail);
    strip(s,(a+d)*.5-.05,(a+d)*.5+.05,40.5,deck,deck+3.93,cream);
   }
  }
  block(0,40.52,width+.5,.48,deck+4.11,deck+4.48,cream,s);
  for(const side of [-1,1]){
   const end=s===0?17:s===2?28.55:7.5;
   block(side*(49.75+end)/2,49.71,49.75-end,.34,deck,deck+.57,shade,s);
   block(side*(49.75+end)/2,49.71,49.75-end,.49,deck+.57,deck+.73,light,s);
   for(let i=0;i<4;i++)block(side*(17.5+i*6.54),40.11,.29,.45,deck,15.2,red,s);
  }
 }
 // Hip rings meet at identical corner samples. At the south side the
 // portal forks into its own uplift, leaving an undercut below both wings.
 const capHeight=28.78,roof=(s,u,t,portal=false)=>{
   const odd=s%2,inner=odd?26.06:25.8,depth0=odd?25.8:26.06,depth1=odd?51.32:51.46;
   const d=odd?54.42:54.29,far=odd?54.29:54.42,
    x=portal?u*(17.5-2.5*t):Math.sign(u)*(17.5+(inner-17.5+(d-inner)*t)*Math.abs(u)),
    z=portal?depth0+(57.98-depth0)*t:depth0+(depth1-depth0)*t+(far-depth1)*t*Math.abs(u)**5,
    y=portal?capHeight-13.80*t+7.68*t*t+1.08*t*t*u**6:capHeight-21.15*t+8.28*t*t+5.86*t*t*Math.abs(u)**5;
   return V(x,z,y,s)
  };
 function panel(A,B,D,E,tone){
  q.quad(tone,A,B,E,D);q.quad(0xb49960,raise(A,-.90),raise(D,-.90),raise(E,-.90),raise(B,-.90));
 }
 const eaves=(a,d)=>{skirt(raise(a,.06),raise(d,.06),1.00,stone);skirt(raise(a,.16),raise(d,.16),.165,shade)};
 const N=12;
 for(let s=0;s<4;s++){
  for(let j=0;j<N;j++){
   const t=j/N,h=(j+1)/N;
   for(const k of [-1,1]){
    // Avoid signed-zero ambiguity at the inner edge of either wing.
    const wing=(v,r)=>roof(s,k*Math.max(1e-10,v),r);
    for(let i=0;i<24;i++){
     const a=i/24,d=(i+1)/24,A=wing(a,t),B=wing(d,t),D=wing(a,h),E=wing(d,h);
     panel(A,B,D,E,i%4===0?0xefA21e:amber);
     if(j===N-1)eaves(D,E);
     if(i===23&&k===1)beam(raise(B,.21),raise(E,.21),.40,light);
     if(i%3===0&&j>=6)beam(raise(A,-.89),raise(D,-.89),.22,cream);
    }
    if(!s){
     const A=wing(0,t),D=wing(0,h),B=roof(0,k,t,true),E=roof(0,k,h,true);
     if(!j){q.tri(tile,A,D,E);q.tri(cream,raise(A,-.90),raise(E,-.90),raise(D,-.90))}
     else panel(A,B,D,E,tile);
     if(j===N-1)eaves(D,E);
     beam(raise(B,.24),raise(E,.24),.43,light);
    }
   }
   const P=(u,r)=>s?V(u*17.50,(s%2?25.8:26.06)+((s%2?51.32:51.46)-(s%2?25.8:26.06))*r,capHeight-21.15*r+8.28*r*r,s):roof(0,u,r,true);
   for(let i=0;i<24;i++){
    const a=i/12-1,d=(i+1)/12-1,A=P(a,t),B=P(d,t),D=P(a,h),E=P(d,h);
    panel(A,B,D,E,i%4===0?0xefa21e:amber);
    if(j===N-1)eaves(D,E);
    if(!s&&j===5)beam(raise(A,.11),raise(B,.11),.22,cream);
    if(i%3===0&&j>=5)beam(raise(A,-.89),raise(D,-.89),.24,cream);
   }
  }
  const end=roof(s,1,1);
  beam(raise(end,.91),raise(roof(s,1,.95),.13),.52,stone);
 }
 // Exposed red deck, parapet edge and small corner caps per museum aerial.
 block(0,0,51.66,52.18,27.28,capHeight+.09,0xad5645);
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  const x=(i-5.5)*4.21,z=(j-5.5)*4.25;
  q.polygon([0xb95442,0xc65d47,0xb7503e,0xc96448][(i*7+j*3+i*j)%4],box(x,z,4.15,4.19),[],()=>Y+capHeight+.125);
 }
 for(let s=0;s<4;s++){
  const d=s%2?25.78:26,w=s%2?52.24:51.74;
  block(0,d,w,.40,capHeight-.18,29.92,light,s);
  for(let i=-6;i<=6;i++)block(i*3.95,d-.33,.29,.62,capHeight,29.92,stone,s);
  block(s%2?26.0:25.78,d,.64,.64,capHeight-.3,30.4,stone,s);
 }
 // Fourteen end-to-end supports per edge (shared corners); four south
 // supports are replaced by six in the projecting porch: 52 - 4 + 6.
 // Evaluate the soffit on each actual capital vertex: a flat lintel
 // would leave visible daylight under the four rising corners.
 function seat(p){
  const X=(p[0]-O[0])*C+(p[1]-O[1])*S,Z=(p[1]-O[1])*C-(p[0]-O[0])*S;
  const odd=Math.abs(X)*54.42>Math.abs(Z)*54.29,x=Math.abs(odd?Z:X),z=Math.abs(odd?X:Z);
  if(Z>0&&x<17.5-2.5*(Z-26.06)/31.92&&!odd){
   const t=(Z-26.06)/31.92;
   return roof(0,x/(17.5-2.5*t),t,true)[1]-.49;
  }
  const inner=odd?26.06:25.8,d=odd?54.42:54.29;
  const U=t=>Math.min(1,Math.max(0,(x-17.5)/(inner-17.5+(d-inner)*t)));
  let lo=0,hi=1;
  for(let i=0;i<12;i++){
   const t=(lo+hi)/2,u=U(t),r=(odd?25.8:26.06)+(odd?25.52:25.4)*t+(odd?2.97:2.96)*t*u**5;
   if(r<z)lo=t;else hi=t;
  }
  return roof(odd?1:0,U(hi),hi)[1]-.49;
 }
 const support=(s,x,z,h)=>{
  pier(x,z,.816,deck,deck+.34,stone,s);
  pier(x,z,.67,deck+.32,h-.28,0xbbb9ae,s);
  q.solid(stone,box(x,z,1.27,1.50,s),seat,()=>Y+h-1.50);
 };
 for(let s=0;s<4;s++){
  for(let i=0;i<13;i++){
   const x=-45.5+i*7;if(!s&&Math.abs(x)<14)continue;
   const h=16.58+2.39*Math.pow(Math.abs(x)/45.5,6);
   support(s,x,45.5,h);
   if(Math.abs(x)<42)block(x,42.64,.64,6.2,14.41,15.06,stone,s);
  }
  block(0,45.5,92,.75,14.4,15.32,stone,s);
 }
 for(const x of [-13.75,-8.25,-2.75,2.75,8.25,13.75]){
  support(0,x,52.75,21.52+.64*(x/13.75)**6);
  block(x,46.94,.72,15.68,17.50,18.3,stone);
  block(x,53.29,.75,2.85,18.15,18.94,cream);
 }
 block(0,52.75,28.9,.78,16.73,17.55,light);
 block(0,53.05,6.06,.32,17.58,19.16,0x182654);
 // Original single-line lettering on the five-character right-to-left tablet.
 const letters=[
  ['1018','10808878','1888','2373','5155657665','6172','2434352524','2636','7447'],
  ['3012','5082','23355788','63553708'],
  ['200232','421545','3445','2528','1608','3648','50808353587887'],
  ['403102','405182','2353','136445','1608','26287887','3546','6687'],
  ['2012','2042','1218','12424616','1444','1837','3548','6071','5181','5153','8183','53838555','5358','56868858']
 ];
 letters.forEach((glyph,i)=>glyph.forEach(line=>{
  for(let j=2;j<line.length;j+=2){
   const x=(2-i)*1.05-.4+.1*+line[j-2],h=18.82-.114*+line[j-1],d=(2-i)*1.05-.4+.1*+line[j],l=18.82-.114*+line[j+1],
    a=d-x,v=l-h,r=.037/Math.hypot(a,v);
   q.quad(0xffda67,V(x+v*r,53.238,h-a*r),V(d+v*r,53.238,l-a*r),V(d-v*r,53.238,l+a*r),V(x-v*r,53.238,h+a*r));
  }
 }));
 return true;
};

