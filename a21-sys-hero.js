/* A21 | 中山公園：原創、原圖層共用的 Three.js 三角網格，不載入影像紋理。
 * 民國112年2月館刊 p.2 與文化部資料：主體100 × 100 m、高30.4 m、54支圓柱。
 * © OpenStreetMap contributors (ODbL) ways 189788192,1305268833–40,1334676795,
 * 312174837/38/40,1334831338/62. Local control points rounded from public outlines;
 * arc profiles, bay spacing, grades and colors are estimated, not as-built. */
globalThis.A21SysHero=function(api,{b,q,ground,groundAt,project,rect}){
 if(b.variant==='xc-council'&&globalThis.A21XYCivicHero)return globalThis.A21XYCivicHero(api,{b,q,ground,groundAt,project,rect});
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
  // Culture Ministry building study shows the 3.45 m south doors and
  // simple square aluminum window patterns. Keep the recessed wall, but
  // break up the broad flat glazing with a frame that's legible from the steps.
  const f=width/n,facade=40.585,doorH=s===0?3.45:3.23;
  for(let i=0;i<n;i++){
   const u=-half+i*f+.16,v=u+f-.32,doorW=s===0?.8625:.81;
   for(const sign of [-1,1]){
    const a=(u+v)*.5+sign*.48-doorW*.5,d=a+doorW;
    strip(s,a,d,facade,deck+.05,deck+doorH,0x42565b,2);
    strip(s,a,a+.06,facade+.035,deck+.05,deck+doorH,0xa59a7c);
    strip(s,d-.05,d,facade+.035,deck+.05,deck+doorH,0xa59a7c);
    strip(s,a,d,facade+.035,deck+doorH-.075,deck+doorH,0xc2ac80);
    strip(s,a,d,facade+.036,deck+.93,deck+1.01,0x999689);
   }
   if(s===0)for(let r=0;r<2;r++)for(let j=0;j<3;j++){
    const x=u+j*(v-u)/3,h=deck+3.48+r*.25;
    strip(s,x+.018,x+(v-u)/3-.045,facade+.018,h,h+.214,0x647675,2);
   }
  }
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
   // Use the existing two roof facets as the surface for narrow tile ribs.
   // Ribs stop just short of the geometric joints, preserving the upswept roof.
   const p=(u,v,y)=>raise(A.map((a,i)=>u>=v?a*(1-u)+B[i]*(u-v)+E[i]*v:a*(1-v)+E[i]*u+D[i]*(v-u)),y);
   for(const u of [.32,.69]) {
    q.quad(0xd58619,p(u-.030,.025,.032),p(u+.019,.025,.046),p(u+.019,.971,.046),p(u-.030,.971,.032));
    if(u===.69&&A[1]<Y+23)q.quad(0xf1b342,p(u+.019,.025,.046),p(u+.051,.025,.034),p(u+.051,.971,.034),p(u+.019,.971,.046));
   }

 }
 const eaves=(a,d)=>{
  skirt(raise(a,.06),raise(d,.06),1.00,stone);skirt(raise(a,.16),raise(d,.16),.165,shade);
  // Edge tiles have an actual convex lip and shadowed back, not an orange
  // stripe painted over the fascia. Fit each bay, including the rising hip.
  const mid=a.map((v,i)=>(v+d[i])*.5),L=Math.hypot(d[0]-a[0],d[2]-a[2]),nx=(mid[0]-O[0]),nz=(mid[2]-O[1]),D=Math.hypot(nx,nz);
  if(L<.12||!D)return;
  const count=Math.max(1,Math.round(L/.72));
  for(let j=0;j<count;j++){
   const u=(j+.5)/count,w=.377/count;
   const tip=(k,o,y)=>[a[0]+(d[0]-a[0])*k+o*nx/D,a[1]+(d[1]-a[1])*k+y,a[2]+(d[2]-a[2])*k+o*nz/D];
   const p=tip(u-w,.065,-.041),c=tip(u,.084,.1),r=tip(u+w,.065,-.041),x=tip(u,-.14,.061);
   q.tri(0xd99121,p,r,c);
   q.tri(0xf0ae36,p,c,x);q.tri(0xe2a126,c,r,x);
  }
 };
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
 // Shallow ruyi-inspired relief on the outer face of the south lintel.
 // A simplified twin-scroll silhouette, not a tracing or image texture.
 const scroll=(x,z,h,w)=>{
  const samples=[[-1,-.55],[-.91,-.18],[-.78,.22],[-.56,.62],[-.30,.48],[0,.13],[.30,.48],[.56,.62],[.78,.22],[.91,-.18],[1,-.55]];
  const at=(p,y)=>V(x+p[0]*w,z,h+p[1]*.46+y);
  for(let j=0;j<samples.length-1;j++){
   q.quad(0xcfc7b5,at(samples[j],-.08),at(samples[j+1],-.08),at(samples[j+1],.092),at(samples[j],.092));
   q.quad(0xece4cf,at(samples[j],.092),at(samples[j+1],.092),at(samples[j+1],.132),at(samples[j],.132));
  }
 };
 for(const x of [-9.55,0,9.55])scroll(x,53.151,17.10,1.89);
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


// The Xinyi and Dome owners are exclusive. Reuse the same council data and
// renderer while looking north from the park; do not copy or overlay geometry.
globalThis.A21XinyiDataReady?.then(()=>{
 const d=globalThis.A21DomeData, council=globalThis.A21XinyiData?.buildings?.find(v=>v.id==='osm-229737339'&&v.variant==='xc-council');
 if(d&&council&&globalThis.A21XYCivicHero&&!d.buildings.some(b=>b.id===council.id))d.buildings.push(council);
});
// Zhongshan Park after its landscape renewal. OSM contributors, ODbL:
// original greenery polygons, water 228940805 + 18296187, paths in A21DomeData.
// Tree rhythm, crowns, seats and curb thickness are illustrative.
(()=>{
 const main=globalThis.A21SysHero,trees=new Map();
 const axis=(O,x,z)=>[O[0]+.99945555*x-.032994*z,O[1]+.032994*x+.99945555*z];
 const inside=([x,z],p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [u,v]=p[i],[a,b]=p[j];if((v>z)!==(b>z)&&x<(a-u)*(z-v)/(b-v)+u)r=!r
 }return r};
 const lawns=[[[-380.49,-261.95],[-380.0,-276.57],[-391.92,-276.67],[-391.8,-290.76],[-388.53,-290.72],[-388.42,-304.26],[-383.88,-304.22],[-383.89,-303.3],[-372.7,-303.21],[-372.66,-308.7],[-367.35,-308.66],[-367.25,-321.95],[-403.09,-323.17],[-402.52,-340.03],[-382.67,-339.35],[-382.37,-348.23],[-427.98,-349.77],[-430.91,-263.65]],[[-494.3,-265.8],[-477.88,-265.24],[-474.94,-351.35],[-520.23,-352.88],[-520.28,-345.49],[-509.7,-345.48],[-508.63,-308.51],[-517.66,-308.35],[-516.53,-302.49],[-511.76,-284.34],[-516.77,-282.85],[-516.51,-281.97],[-494.13,-270.56]],[[-521.55,-357.05],[-521.3,-363.82],[-519.93,-365.1],[-519.77,-369.28],[-521.05,-370.65],[-520.71,-379.77],[-519.34,-381.09],[-519.18,-385.06],[-520.45,-386.42],[-520.11,-395.73],[-518.74,-397.01],[-518.59,-401.13],[-519.86,-402.49],[-519.63,-408.7],[-572.9,-410.53],[-574.22,-409.31],[-575.27,-381.67],[-576.05,-379.12],[-577.17,-377.2],[-579.08,-375.65],[-579.08,-374.76],[-578.01,-374.75],[-567.38,-384.43],[-562.55,-390.8],[-550.59,-391.71],[-539.18,-387.16],[-534.71,-387.2],[-534.5,-362.98],[-531.97,-362.89],[-532.06,-360.48],[-528.15,-360.33],[-528.26,-357.3]],[[-380.45,-365.96],[-380.15,-374.85],[-381.53,-376.33],[-381.39,-380.33],[-379.92,-381.71],[-379.61,-390.69],[-380.95,-393.23],[-380.84,-396.32],[-379.37,-397.7],[-379.15,-404.27],[-345.17,-403.12],[-345.61,-390.2],[-351.05,-390.38],[-351.11,-388.65],[-356.7,-388.84],[-356.9,-382.79],[-351.53,-382.61],[-353.08,-351.63],[-369.49,-352.45],[-369.7,-346.08],[-374.35,-346.23],[-374.15,-352.25],[-380.91,-352.47],[-380.68,-359.25],[-382.06,-360.59],[-381.93,-364.52]],[[-473.93,-277.51],[-474.35,-265.12],[-477.88,-265.24],[-474.94,-351.35],[-471.42,-351.23],[-471.9,-337.18],[-473.86,-337.25],[-474.0,-333.27],[-472.03,-333.21],[-472.85,-309.33],[-474.81,-309.4],[-474.95,-305.42],[-472.98,-305.36],[-473.8,-281.48],[-475.75,-281.55],[-475.89,-277.57]],[[-431.9,-331.85],[-432.71,-307.98],[-430.83,-307.92],[-430.97,-303.94],[-432.85,-304.0],[-433.66,-280.13],[-431.78,-280.07],[-431.92,-276.09],[-433.8,-276.16],[-434.22,-263.76],[-430.91,-263.65],[-427.98,-349.77],[-431.28,-349.88],[-431.76,-335.83],[-429.88,-335.76],[-430.01,-331.79]],[[-439.41,-291.28],[-440.34,-263.97],[-437.3,-263.87],[-436.36,-291.18]],[[-435.34,-321.01],[-434.42,-348.15],[-437.47,-348.25],[-438.39,-321.12]],[[-470.34,-292.33],[-471.27,-265.01],[-468.31,-264.91],[-467.38,-292.23]],[[-466.36,-322.06],[-465.44,-349.19],[-468.39,-349.29],[-469.32,-322.16]],[[-438.45,-319.13],[-439.34,-293.27],[-436.3,-293.17],[-435.41,-319.03]],[[-467.31,-294.21],[-466.42,-320.07],[-469.39,-320.18],[-470.27,-294.31]]];
 let park,last;
 main.sync=(api,on)=>{
  if(!on){for(const [mesh,rows] of trees){for(const [i,m] of rows)mesh.setMatrixAt(i,m);mesh.instanceMatrix.needsUpdate=true}trees.clear();park=null;last=null;return}
  const grp=api.manager.scene.getObjectByName('OSM_Greenery');
  if(!grp||park===grp&&last===grp.children.length)return;
  const d=globalThis.A21DomeData,pr=p=>api.geoToWorld(...p),o=pr(d.buildings.find(b=>b.variant==='sys-hall').point);
  const ponds=d.surfaces.slice(0,2).map(v=>v.ring.map(pr));
  for(const m of grp.children){
   // Only touch the native estimated trunk/crown pair, not surveyed trees.
   if(!m.isInstancedMesh||m.count!==1205||trees.has(m))continue;
   const rows=[],mat=m.matrix.clone();
   for(let i=0;i<m.count;i++){
    m.getMatrixAt(i,mat);const X=mat.elements[12],Z=mat.elements[14],dx=X-o[0],dz=Z-o[1];
    if(dx>80||dx< -230||dz<35||dz>250)continue;
    const x=.99945555*dx+.032994*dz,z=.99945555*dz-.032994*dx;
    if(!(Math.abs(x)<27&&z>50&&z<236||Math.abs(x)<68&&z>65&&z<143||ponds.some(p=>inside([X,Z],p))))continue;
    rows.push([i,mat.clone()]);mat.elements[13]=-80;m.setMatrixAt(i,mat);
   }
   if(rows.length){m.instanceMatrix.needsUpdate=true;trees.set(m,rows)}
  }
  park=grp;last=grp.children.length;
 };
 main.landscape=(api,{q,height,project,D})=>{
  const O=project(D.buildings.find(b=>b.variant==='sys-hall').point),loc=(x,z)=>axis(O,x,z);
  // The local legacy map's flat infill and park are at -0.02 / +0.07,
  // while the DEM reads -0.30 here. Never let the original base bury water.
  const g=p=>Math.max(.215,height(...p)+.135),v=(p,y)=>[p[0],g(p)+y,p[1]];
  const box=(x,z,w,h)=>[loc(x-w/2,z-h/2),loc(x+w/2,z-h/2),loc(x+w/2,z+h/2),loc(x-w/2,z+h/2)];
  const flat=(x,z,w,l,h,c)=>q.polygon(c,box(x,z,w,l),[],p=>g(p)+h,2);
  const slab=(x,z,w,l,a,b,c)=>q.solid(c,box(x,z,w,l),p=>g(p)+b,p=>g(p)+a);
  // Paved central axis and open apron; preserve the original hall stairs.
  const stone=0xc5bfb4,border=0x9e9b94,block=0xb4b0a9;
  flat(0,107.25,134,71.5,0,block);
  flat(0,187.8,40.3,89.6,0,stone);
  for(let i=0;i<15;i++)flat(0,144+i*6,40,.24,.022,border);
  for(const s of [-1,1]){
   flat(s*18.5,187.5,.35,89,.026,border);
   flat(s*13.3,187.5,.37,89,.026,border);
   flat(s*35,106,.51,68,.022,stone);
   for(const z of [160,188,216]){
    for(const k of [-1,1])slab(s*21,z+k*.8,.53,.21,0,.45,0x6a6964);
    slab(s*21,z,.67,2.45,.42,.53,0x97745a)
   }
  }
  for(const p of lawns)q.polygon(0x759556,p,[],a=>g(a)+.042,2);
  const line=(a,b,w,y,c)=>{
   const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.01)return;
   const t=(p,k)=>v([p[0]+k*dz*w/l,p[1]-k*dx*w/l],y);
   q.quad(c,t(a,1),t(b,1),t(b,-1),t(a,-1),2)
  };
  for(const f of D.paths){
   const p=f.pts?.map(project);if(!p)continue;
   for(let j=1;j<p.length;j++)if([p[j-1],p[j]].every(([x,z])=>x>O[0]-231&&x<O[0]-63&&z>O[1]+126&&z<O[1]+228))line(p[j-1],p[j],.83,.05,stone)
  }
  for(const a of D.surfaces.slice(0,2)){
   const pool=a.id==='dome-w228940805',p=a.ring.map(project),holes=a.holes.map(r=>r.map(project));
   if(p.some(t=>!Number.isFinite(g(t))))continue;
   q.polygon(pool?0x458688:0x4b7974,p,holes,t=>g(t)+.069,2);
   for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length];
    line(a,b,pool?.68:.32,.17,pool?0xe1dfd7:0x827d6e);
    if(pool)q.quad(border,v(a,.14),v(b,.14),v(b,.035),v(a,.035))
   }
   for(const r of holes)q.polygon(0x617e51,r,[],a=>g(a)+.103);
  }
  // Align paired allées with mapped planting strips, keeping the two paths clear.
  for(const s of [-1,1])for(let row=0;row<2;row++)for(let i=0;i<12;i++){
   const x=s*(row?22.28:15.45),z=148.4+i*7.17+(row?1.7:0),t=loc(x,z),Y=g(t);
   if(!Number.isFinite(Y))continue;
   const r=2.31+.31*Math.cos(8*i+s*2+row),dy=5.35+.39*Math.sin(i+row*9);
   const ring=(R,h)=>Array.from({length:8},(_,j)=>[t[0]+R*Math.cos(j*Math.PI/4),Y+h,t[1]+R*Math.sin(j*Math.PI/4)]);
   const trunk=ring(.17,0).map(([x,y,z])=>[x,z]);
   q.solid(0x6a5542,trunk,()=>Y+dy,()=>Y-.15);
   const a=ring(r*.69,dy-r*.74),b=ring(r,dy),c=ring(r*.73,dy+r*.70);
   for(let j=0;j<8;j++){
    const k=(j+1)%8;
    q.tri(0x426745,a[j],a[k],v(t,dy-r*.92));
    q.quad(0x426745,a[j],a[k],b[k],b[j]);
    q.quad((i+j)%3?0x58804b:0x648d54,b[j],b[k],c[k],c[j]);
    q.tri(0x739755,c[j],c[k],v(t,dy+r))
   }
  }
 };
})();
