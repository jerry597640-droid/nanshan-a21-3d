/* A21 · 中正紀念堂與兩廳院。原創程序幾何，OSM 圖形出處及建築基準見 ck 資料。
   公開高度以外之尺寸、漆色、園景均為視覺估算，不複製影像或外部網格。 */
(()=>{
'use strict';
const pi=Math.PI, step=pi/4, mix=(a,b,t)=>a+(b-a)*t, a0=28.3416601445*pi/180;
const pt=(p,h)=>[p[0],h,p[1]],white=0xe3e2db,snow=0xf5f3e8,gray=0xc4c4bf,granite=0xa19f97,slate=0x687476,blue=0x1c3d76,sky=0x365987,navy=0x142b54;
const gold=0xf2c355,ochre=0xd28a32,amber=0xb66523,red=0xa33928,rust=0x732920,teal=0x22736d,green=0x2f5154,bronze=0x42494a;
// Map views share the same west Taipei terrain and models. Distances are camera offsets (m).
const memorialSource='https://nchdb.boch.gov.tw/assets/overview/monument/20071109000001';
const hallsSource='https://npac-ntch.org/about/introduction/design';
const views=[
 {id:'ck-campus',button:'園區全景',name:'中正紀念堂園區｜自由廣場與兩廳院',point:[121.5200319,25.0355161],d:285,approach:[-1.44,-.93],targetAbove:12,source:memorialSource,note:'沿民主大道查看主堂、自由廣場門、兩廳院與周邊園景。外觀近似，地形高程非測量成果。'},
 {id:'ck-memorial-roof',button:'紀念堂近景',name:'中正紀念堂｜白石基座、89 階與八角藍瓦',point:[121.5218208,25.0346376],d:73,approach:[-1.92,-.77],targetAbove:24,source:memorialSource,note:'白石基座、雙側石階、八角重簷、藍色琉璃瓦、寶頂；屋瓦細部為視覺建模。'},
 {id:'ck-opera-detail',button:'國家戲劇院',name:'國家戲劇院｜重簷廡殿頂',point:[121.5181953,25.0352724],d:53,approach:[.49,-1.6],targetAbove:15,source:hallsSource,note:'四面斜坡的重簷廡殿頂，與音樂廳的歇山山牆不同。金色琉璃瓦和朱柱為視覺近似。'},
 {id:'ck-concert-detail',button:'國家音樂廳',name:'國家音樂廳｜重簷歇山頂',point:[121.5192463,25.0370461],d:55,approach:[-1.19,1.05],targetAbove:16,source:hallsSource,note:'重簷歇山頂保留兩側山牆、金色琉璃瓦與朱柱。精細屋脊線條非測繪。'},
 {id:'ck-liberty-gate',button:'自由廣場門',name:'自由廣場門｜六柱五間十一樓',point:[121.5177177,25.0366527],d:40,approach:[-2.17,-1.05],targetAbove:10,source:memorialSource,note:'五個門洞保持開放，沿廣場軸線可看向紀念堂。'}
];
// Work on the exact existing split of each roof quad, not the analytic curve.
// This keeps the decorative ribs above its triangles rather than intermittently buried.
function roofTile(q,c,A,B,C,D,u,width,peak){
 const ridge=(t,s,h)=>{const p=t===0?A.map((x,i)=>mix(x,B[i],s)):D.map((x,i)=>mix(x,C[i],s));p[1]+=h;return p};
 const [a,b,e,f]=[ridge(0,u-width,.018),ridge(0,u+width,.018),ridge(1,u+width,.018),ridge(1,u-width,.018)];
 const g=ridge(0,u,peak),h=ridge(1,u,peak);
 q.quad(c,a,g,h,f);q.quad(c,g,b,e,h);
}
function draw(api,{b,q,ground,top,height,project,rect}){
 if(!b.variant?.startsWith('ck-'))return false;
 const kind=b.variant.slice(3),A=project(b.point),a=a0+(kind==='west'?pi/2:0),C=Math.cos(a),S=Math.sin(a);
 const p=(x,z)=>[A[0]+C*x-S*z,A[1]+S*x+C*z],G=t=>height(...t)??ground,H=(x,z)=>G(p(x,z));
 const base=Math.max(G(A),...b.p.map(G)),v=(x,z,h)=>pt(p(x,z),base+h);
 const box=(c,x,z,w,d,l,h)=>q.solid(c,rect(p(x,z),w,d,a),()=>base+h,t=>l==null?G(t)-.26:base+l);
 function post(c,x,z,r,l,h,n=8){
  q.solid(c,Array.from({length:n},(_,i)=>p(x+r*Math.cos(2*pi*i/n),z+r*Math.sin(2*pi*i/n))),()=>base+h,t=>l==null?G(t)-.19:base+l)
 }
 function run(F,start,end,n,w,lo,hi,rails,fill=false){
  const A=F(start,0),y0=lo??(G(A)-base+.085),endP=F(end,0);
  const V=(u,r,j)=>pt(F(mix(start,end,u),r),base+j);
  for(let i=0;i<n;i++){
   const t=i/n,s=(i+1)/n,L=mix(y0,hi,t),D=mix(y0,hi,s);
   q.quad(i%5?gray:granite,V(t,-w,i?L:L-.63),V(t,w,i?L:L-.63),V(t,w,D),V(t,-w,D));
   q.quad(i%3?snow:white,V(t,-w,D),V(s,-w,D),V(s,w,D),V(t,w,D));
   if(fill)for(const side of [-w,w])q.quad(gray,V(t,side,-.65),V(s,side,-.65),V(s,side,D),V(t,side,D));
  }
  if(!rails)return;
  for(const x of [-w,w]){
   for(const r of [x-.17,x+.17])q.quad(white,V(0,r,y0-.5),V(1,r,hi-.48),V(1,r,hi+.76),V(0,r,y0+.76));
   q.quad(snow,V(0,x-.17,y0+.76),V(1,x-.17,hi+.76),V(1,x+.17,hi+.76),V(0,x+.17,y0+.76));
   for(let i=0;i<=Math.ceil(n/6);i++){const t=i/Math.ceil(n/6),P=F(mix(start,end,t),x),L=base+mix(y0,hi,t);q.solid(white,rect(P,.44,.44,a),()=>L+1.05,()=>L-.14)}
  }
 }
 // Four concave roof planes rising to a crest; a gabled upper hall ends in
 // upright pediments instead of hip planes. Apron leaves a raised clerestory.
 function roof(x,z,w,d,h,rise,crest,col,gable=false,apron=false){
  const [tile,rib,dark]=col,hw=w/2,hd=d/2,up=Math.min(1.32,rise*.29);
  const points=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]],ph=apron?hd*.77:gable?hd*.60:0;
  const end=[[-crest,-ph],[crest,-ph],[crest,ph],[-crest,ph]],cut=gable?.40:1;
  for(let j=0;j<4;j++){
   const r=(j+1)%4,n=w>40?(j%2?12:20):6;
   const val=(s,t,offset=0)=>{
    const xx=mix(mix(points[j][0],points[r][0],s),mix(end[j][0],end[r][0],s),t);
    const yy=mix(mix(points[j][1],points[r][1],s),mix(end[j][1],end[r][1],s),t);
    return v(x+xx,z+yy,h+rise*cut*(.51*t+.49*t*t)+up*Math.pow(Math.abs(s*2-1),5)*(1-t)**2+offset)
   };
   for(let i=0;i<n;i++){
    const s=i/n,t=(i+1)/n;
    q.quad(dark,val(s,0,-.31),val(t,0,-.31),val(t,0),val(s,0));
    for(let k=0;k<4;k++){
     const c=i===0||i===n-1?rib:tile;
     if(k===3&&!apron&&!gable&&j%2)q.tri(c,val(s,.75),val(t,.75),val(t,1));
     else {
      const A=val(s,k/4),B=val(t,k/4),C=val(t,(k+1)/4),D=val(s,(k+1)/4);
      q.quad(c,A,B,C,D);
      if(w>38 && i>0 && i<n-1)for(const u of [.21,.69,.86])roofTile(q,u===.69?0xe9b64a:0xe1a743,A,B,C,D,u,.045,.145);
     }
    }
    if(w>33)for(let k=0;k<4;k++){
     const c=(i+.43)/n,ds=.019/n,hi=(k+1)/4;
     if(k===3&&!apron&&!gable&&j%2)q.tri(rib,val(c-ds,.75,.04),val(c+ds,.75,.04),val(c,1,.04));
     else q.quad(rib,val(c-ds,k/4,.04),val(c+ds,k/4,.04),val(c+ds,hi,.04),val(c-ds,hi,.04))
    }
   }
  }
  if(gable)for(const side of [-1,1]){
   const U=(l,f,t=0)=>v(x+l,z+side*ph*(1-f),h+rise*(cut+(1-cut)*(.65*f+.35*f*f))+t);
   for(let i=0;i<5;i++){
    const s=i/5,t=(i+1)/5;q.quad(tile,U(-crest,s),U(crest,s),U(crest,t),U(-crest,t));
    for(const k of [-crest,crest]){
     q.tri(red,U(k,s),U(k,t),v(x+k,z,h+cut*rise));
     q.quad(rib,U(k,s,.05),U(k,t,.05),U(k,t,-.39),U(k,s,-.39))
    }
   }
  }
  if(!apron)box(rib,x,z,crest*2+.45,.56,h+rise-.09,h+rise+.24)
 }
 const golden=[ochre,gold,amber],glaze=[blue,sky,navy];
 if(kind==='hall'){
  // Three concentric platforms, not a single extrusion of the low podium.
  // Keep both stair cuts clear of the upper decks, including the sloping centre.
  for(const [r,h,lo] of [[61.55,4.25,null],[49.7,8.85,4.2],[39.66,13.69,8.8]]){
   const color=r>60?granite:r>45?gray:white;
   const slab=(x1,z1,x2,z2)=>box(color,(x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1,lo,h);
   if(r>40){
    slab(-39.63,-39.63,39.63,39.63);slab(39.63,-r,r,r);
    for(const s of [-1,1]){
     slab(-r,s>0?20:-r,-39.63,s>0?r:-20);
     slab(-39.63,s>0?39.63:-r,-4.36,s>0?r:-39.63);
     slab(4.36,s>0?39.63:-r,39.63,s>0?r:-39.63)
    }
   }else slab(-r,-r,r,r);
   for(let k=0;k<4;k++){
    const F=(x,o,H)=>k%2?v(x,(r+o)*(k===1?1:-1),H):v((r+o)*(k===2?1:-1),x,H);
    const cut=k===0?20:k===2?0:4.4;
    for(const [i,j] of cut?[[-r,-cut],[cut,r]]:[[-r,r]]){
     for(const [x,y,c] of [[h-.34,h,snow],[h+.62,h+.79,white]])q.quad(c,F(i,.07,x),F(j,.07,x),F(j,.07,y),F(i,.07,y));
     for(let z=i;z<j;z+=3.67){
      const t=F(z,-.17,0);q.solid(white,rect([t[0],t[2]],.38,.38,a),()=>base+h+.99,()=>base+h-.11)
     }
    }
   }
  }
  for(const s of [-1,1]){
   run((x,y)=>p(x,s*13.66+y),-85.25,-39.63,84,6.18,null,13.69,true,true);
   run((z,x)=>p(x,s*z),83,39.63,84,4.17,null,13.69,true,true)
  }
  const Y=H(-85,0)-base+.21;
  q.quad(0x71845d,v(-85.22,-7.48,Y),v(-39.63,-7.48,13.72),v(-39.63,7.48,13.72),v(-85.22,7.48,Y));
  for(const s of [-1,1])q.quad(0x4e673e,v(-85.21,6.61*s,Y+.07),v(-39.63,6.61*s,13.81),v(-39.63,6.2*s,13.81),v(-85.21,6.2*s,Y+.07));
  run((x,z)=>p(x,z),-28.65,-24.34,5,10.35,13.69,14.5,false);
  box(white,0,0,48.82,48.82,13.62,14.5);
  box(white,0,0,41.6,41.6,14.4,38.5);
  for(let k=0;k<4;k++){
   const F=(x,z,h)=>{for(let j=0;j<k;j++)[x,z]=[-z,x];return v(x,z,h)};
   const V=(x,z,h)=>{const t=F(x,z,h);return [t[0],t[2]]};
   const lo=[[-24.45,-24.45],[-12.15,-24.45],[-10.94,-26.87],[-6.44,-24.45],[-6.44,-19],[-19,-6.44],[-24.45,-6.44],[-26.87,-10.94],[-24.45,-12.15]];
   const high=lo.map(([x,z])=>[x*.855,z*.855]);
   for(let j=0;j<lo.length;j++){
    const i=(j+1)%lo.length;
    q.quad(j%3?white:snow,F(...lo[j],14.46),F(...lo[i],14.46),F(...high[i],37.33),F(...high[j],37.33))
   }
   q.polygon(gray,high.map(t=>V(...t)),[],()=>base+37.33);
   for(const side of [-1,1]){
    const x=side*9.5;
    q.quad(snow,F(x-1.8,-24.81,14.48),F(x+1.8,-24.81,14.48),F(x+1.8,-21.2,38.4),F(x-1.8,-21.2,38.4))
   }
   const z=-20.86;
   if(k===3||k===1){
    const V=(s,h,off=0)=>F(s,z-off,h);
    const arc=(r,t)=>V(r*Math.cos(t),24.16+r*Math.sin(t),.18);
    q.quad(bronze,V(-6.29,14.49),V(6.29,14.49),V(6.29,24.16),V(-6.29,24.16));
    for(let j=0;j<20;j++){
     const i=pi*j/20,t=pi*(j+1)/20;
     q.tri(bronze,arc(6.3,i),arc(6.3,t),V(0,24.16,.18));
     q.quad(gray,arc(6.29,i),arc(6.29,t),arc(7.12,t),arc(7.12,i))
    }
    for(const r of [-6.3,-3.2,0,3.2,6.3])q.quad(0x988050,V(r-.063,14.5,.23),V(r+.063,14.5,.23),V(r+.063,24.16,.23),V(r-.063,24.16,.23));
    for(let j=1;j<5;j++)q.quad(0x87714d,V(-6.3,14.5+j*1.92,.22),V(6.3,14.5+j*1.92,.22),V(6.3,14.63+j*1.92,.22),V(-6.3,14.63+j*1.92,.22));
   }
   q.quad(gray,F(-10.8,-21.07,34.73),F(10.8,-21.07,34.73),F(10.8,-21.07,35.12),F(-10.8,-21.07,35.12))
  }
  // Eight scalloped roof faces per tier, raised corner ridges, ceramic roll seams.
  function ring(rad,h,j){return Array.from({length:8},(_,i)=>v(rad*Math.cos((i+.5)*step),rad*Math.sin((i+.5)*step),h+j))}
  function oct(r,R,h,H,up){
   for(let j=0;j<8;j++){
    const f=(s,t,off=0)=>{
     const a=(j+.5)*step,b=a+step,L=mix(r,R,t),lift=up*(1-t)**2*Math.abs(2*s-1)**4;
     return v(L*mix(Math.cos(a),Math.cos(b),s),L*mix(Math.sin(a),Math.sin(b),s),mix(h,H,.34*t+.66*t*t)+lift+off)
    };
    for(let i=0;i<12;i++){
     const s=i/12,t=(i+1)/12;
     q.quad(navy,f(s,0,-.51),f(t,0,-.51),f(t,0),f(s,0));
     for(let z=0;z<6;z++){
      const a=z/6,u=(z+1)/6;
      const A=f(s,a),B=f(t,a),C=f(t,u),D=f(s,u);
      q.quad(i%3===1?0x203f77:blue,A,B,C,D);
      for(const k of [.24,.55,.82])roofTile(q,k===.55?0x3e5f91:0x2b4c81,A,B,C,D,k,.04,.12);
      q.quad(sky,f(s,a,.066),f(s+(i?.0038:.036),a,.066),f(s+(i?.0038:.036),u,.066),f(s,u,.066))
     }
    }
   }
  }
  const drum=(r,lo,hi,c)=>q.solid(c,ring(r,0,0).map(a=>[a[0],a[2]]),()=>base+hi,()=>base+lo);
  drum(23.2,37.15,40.5,navy);drum(24.9,38.33,39.1,teal);
  oct(29.15,20.5,39.15,45.4,2.0);drum(20.6,44.94,48.32,navy);drum(21.6,46.64,47.35,sky);
  for(let j=0;j<8;j++)for(let k=0;k<8;k++){
   const A=(j+.5)*step,B=A+step,t=(k+.5)/8;
   for(const [r,h] of [[25,38.85],[21.4,47.31]]){
    const x=r*mix(Math.cos(A),Math.cos(B),t),z=r*mix(Math.sin(A),Math.sin(B),t);
    box(sky,x,z,1.06,1.06,h-1.32,h+.06)
   }
  }
  oct(26.6,1.18,47.55,65.35,1.55);
  for(const [h,r,l] of [[65.8,1.42,65.26],[67.64,.95,65.71],[68.6,1.14,67.56],[69.17,.67,68.56],[70,.29,69.06]])post(gold,0,0,r,l,h,12)
 }

 else if(kind==='concert'||kind==='opera'){
  const music=kind==='concert',sgn=music?1:-1,L=music?46:48,D=25.8;
  box(granite,0,0,L*2+3,2*D+1,null,4.32);
  box(gray,0,sgn*34,60,17,null,4.32);
  box(snow,0,sgn*34,61,17.5,4.18,4.62);
  run((t,x)=>p(x,t*sgn),57.0,42.62,27,9.86,null,4.6,true,true);
  box(white,0,0,L*2+3.6,D*2+1.8,4.26,4.64);
  box(rust,0,0,(L-4)*2,40.45,4.6,19.64);
  box(red,0,sgn*28.4,54,17.2,4.62,16.56);
  // Leave a continuous open passage at the rear at grade, under the projecting portico.
  box(white,0,-sgn*33.95,62,17.22,6.16,6.51);
  box(rust,0,-sgn*34,54,8.24,6.5,16.56);
  for(const side of [-1,1]){
   const front=side===sgn,Z=side*38.19;
   for(let i=-5;i<=5;i++){
    const x=i*5.92;
    for(const [t,h,r,c] of [[front?4.6:null,front?5.39:1.01,.89,white],[front?5.28:.92,15.23,.625,red],[14.97,15.42,.93,gold],[15.4,15.85,1.14,teal],[15.82,16.68,1.39,green]])post(c,x,front?Z:side*40.5,r,t,h)
   }
   for(let j=-4;j<=4;j++){
    const x=5.79*j,z=side*(front?36.97:38.15);
    box(bronze,x,z,4.59,.124,front?4.7:6.7,13.77);
    for(const k of [-1,0,1])box(red,x+k*1.36,z+side*.081,.11,.12,front?4.69:6.61,13.8)
   }
   for(let j=-7;j<=7;j++)if(Math.abs(j)>=5){
    const x=j*(L-1.0)/7;
    box(green,x,side*20.45,4.81,.34,5.1,14.81);
    post(red,x,24*side,.67,4.6,16.87)
   }
   for(let i=-3;i<=3;i++){
    const z=7.1*i;
    post(red,side*(L-.24),z,.63,4.56,16.93);
    box(green,side*(L-3.91),z,1.4,5.23,5.37,14.52)
   }
   for(const [lo,hi,c] of [[14.01,14.77,teal],[14.77,15.05,gold],[15.05,15.81,green],[15.81,16.51,teal]])box(c,0,side*39,61,1.3,lo,hi);
   box(gold,0,side*39.97,14,.42,12.27,15.32);box(0x173653,0,side*40.27,13.64,.23,12.5,15.11);
   if(b.glyphs)letters(b.glyphs,0,side*40.47,side,12.54,2.47,12.45,gold);
   roof(0,side*33.39,music?68.7:73.6,23.2,16.38,5.65,24.65,golden);
  }
  box(teal,0,0,L*2+3.09,53.89,16.18,17.12);
  roof(0,0,L*2+10,58.9,17.0,5.24,L-4,golden,false,true);
  box(red,0,0,2*L-7,46.15,21.87,25.49);
  for(const s of [-1,1]){
   for(let j=-7;j<=7;j++)box(teal,j*(L-5)/7,s*23.2,2.35,.65,22.11,24.89);
   for(let j=-3;j<=3;j++)box(teal,s*(L-3.35),j*6.4,.74,2.4,22.11,24.89)
  }
  box(green,0,0,L*2-4,47.51,24.66,25.4);
  roof(0,0,L*2+5,55.5,25.26,11.5,music?37:27,golden,music)
 }
 else if(kind==='west'||kind==='gate'){
  const west=kind==='west';
  if(west){
   const stops=[-33.64,-22.4,-8.48,8.48,22.4,33.64],beam=[12.3,15.8,20.6,15.8,12.3];
   for(let j=0;j<6;j++){
    const x=stops[j],h=[15.95,19.39,23.63,23.63,19.39,15.95][j];
    box(gray,x,0,2.51,11.4,null,1.34);box(white,x,0,2.02,8.16,1.28,h);
    for(const s of [-1,1]){
     box(snow,x,s*5.48,1.98,4.9,null,1.05);
     const f=(ix,z,y)=>v(x+ix,s*z,y);
     for(const a of [-1,1]){
      q.quad(white,f(.83*a,3.87,1.02),f(.83*a,7.83,1.02),f(.83*a,7.83,2.86),f(.83*a,3.87,6.49))
     }
     q.quad(snow,f(-.83,7.83,2.86),f(.83,7.83,2.86),f(.83,3.87,6.49),f(-.83,3.87,6.49))
    }
    box(white,x,0,3.43,8.66,h-.48,h+.14);
    roof(x,0,j===0||j===5?12.4:6.02,8.72,h,2.11,j===0||j===5?2.46:1,glaze)
   }
   for(let j=0;j<5;j++){
    const x=(stops[j]+stops[j+1])/2,w=stops[j+1]-stops[j],h=beam[j],r=j===2?4.21:3.24;
    box(white,x,0,w,5.78,h-2.95,h+r-.45);
    for(const side of [-1,1]){
     box(gray,x,side*2.94,w,.33,h-2.92,h-2.61);
     box(snow,x,side*3.01,w,.39,h-.33,h+.04);
     box(white,x,side*3.11,w-.69,.42,h+.01,h+r-.54);
     if(j===2){
      box(snow,x,side*3.27,13.06,.25,h+.1,h+3.42);
      if(b.glyphs)letters(b.glyphs,x,side*3.45,side,h+.21,3.07,11.76,bronze)
     }else for(let i=-2;i<=2;i++)box(gray,x+i*(w-3)/5,side*3.37,1.3,.14,h+.44,h+1.94);
     for(let i=0;i<8;i++)box(gray,x+(i-3.5)*w/8,side*3.61,.62,.93,h+r-.79,h+r+.03)
    }
    box(white,x,0,w+1,8,h+r-.5,h+r+.05);
    roof(x,0,w+3.09,10.08,h+r,j===2?4.95:3.68,w*.32,glaze)
   }
  }else{
   for(const s of [-1,1]){
    box(white,7.17*s,0,5.24,3.85,null,5.89);box(white,5.27*s,0,2.62,5.58,null,9.83);
    box(gray,5.72*s,0,2.21,5.94,null,.89);
    roof(s*7.29,0,5.1,4.2,5.82,1.53,1.18,glaze)
   }
   box(white,0,0,12.81,5.78,7.08,10.45);
   for(const s of [-1,1]){
    box(snow,0,s*2.93,7.48,.44,7.5,9.89);
    if(b.glyphs)letters(b.glyphs,0,s*3.21,s,7.72,1.91,5.71,bronze)
   }
   roof(0,0,14.13,7.02,10.48,3.08,4.28,glaze)
  }
 }
 else if(kind==='arcade'||kind==='wall'){
  const wall=kind==='wall',h=wall?3.45:5.49;
  q.solid(blue,b.p,P=>G(P)+h,P=>G(P)+h-.35);
  if(wall)q.solid(white,b.p,P=>G(P)+h-.34,P=>G(P)-.17);
  for(let i=0;i<b.p.length;i++){
   const A=b.p[i],B=b.p[(i+1)%b.p.length],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ang=Math.atan2(dz,dx);
   if(L<.32)continue;
   const n=Math.max(1,Math.round(L/4.5)),f=t=>[A[0]+t*dx,A[1]+t*dz];
   const tint=(t,l)=>pt(f(t),G(f(t))+l);
   for(let idx=0;idx<n;idx++){
    const t=(idx+.5)/n,x=f(t);
    if(!wall)q.solid(white,rect(x,.32,.32,ang),P=>G(P)+h-.25,P=>G(P)-.21);
    q.quad(white,tint(idx/n,h-.72),tint((idx+1)/n,h-.72),tint((idx+1)/n,h-.33),tint(idx/n,h-.33))
   }
  }
 }
 else if(kind==='pavilion'){
  const r=Math.sqrt(b.a||Math.abs(b.p.reduce((s,a,i)=>{let c=b.p[(i+1)%b.p.length];return s+a[0]*c[1]-a[1]*c[0]},0))*.5)*.52;
  const t=b.height-2.91;
  for(const x of [-.58,.58])for(const z of [-.58,.58])post(white,r*x,r*z,.285,null,t);
  box(white,0,0,r*1.67,r*1.67,t-.39,t+.07);
  roof(0,0,r*2.01,r*2.01,t,2.64,.38,glaze)
 }
 else if(kind==='garden'){
  const h=b.height;
  q.solid(white,b.p,()=>base+h-.71,P=>G(P)-.13);
  q.solid(blue,b.p,()=>base+h,()=>base+h-.78);
  for(let i=0;i<b.p.length;i++){
   const A=b.p[i],B=b.p[(i+1)%b.p.length],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ang=Math.atan2(dz,dx);
   if(L<3)continue;const n=Math.floor(L/3);
   for(let j=0;j<n;j++){
    const u=(j+.5)/n,P=[A[0]+dx*u,A[1]+dz*u];
    q.solid(green,rect(P,1.46,.19,ang),()=>base+h-1.27,()=>base+1.23)
   }
  }
 }else return false;
 function letters(gs,x,z,s,y,h,w,color){
  const n=gs.length,wd=w/n;
  for(const [i,g] of gs.entries()) for(const [r,...holes] of g){
   const f=t=>t.map(([a,d])=>[x+s*((i+a/1000)*wd-w/2),y+h*d/1000]);
   const R=f(r),H=holes.map(f),pts=[R,...H].flat();
   if(api.triangulate)for(const t of api.triangulate(R,H)){const p=t.map(j=>v(pts[j][0],z,pts[j][1]));q.tri(color,...p)}
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 const colors={pond:0x448383,grass:0x889967,wood:0x687c53,parterre:0x73894e,square:0xcac7bf,paving:0xd1cdc0,spine:0xc3bdb1,path:0xbab5a4};
 for(const part of D.ckGround||[]){
  if(part.kind==='trees'){
   for(const [i,t] of part.pts.entries()){
    const [x,z]=project(t),h=height(x,z);if(!Number.isFinite(h))continue;
    const r=2.55+(i*13%19)*.108,ht=r*2.1;
    const f=(i,r,y)=>[x+r*Math.cos(pi*i/3),h+y,z+r*Math.sin(pi*i/3)];
    q.solid(0x705842,Array.from({length:5},(_,j)=>[x+.27*Math.cos(2*pi*j/5),z+.27*Math.sin(2*pi*j/5)]),()=>h+ht*.57,()=>h-.15);
    const c=i%2?0x425d41:0x59734f;
    for(let j=0;j<6;j++){
     q.tri(c,f(j,r,ht*.65),f(j+1,r,ht*.65),[x,h+ht,z]);
     q.tri(0x395740,f(j,r,ht*.65),f(j+1,r,ht*.65),[x,h+ht*.28,z])
    }
   }
   continue
  }
  const P=part.ring.map(project),holes=(part.holes||[]).map(a=>a.map(project)),c=colors[part.kind];
  if(!c||[...P,...holes.flat()].some(t=>!Number.isFinite(height(...t))))continue;
  const off=part.kind==='pond'?.175:part.kind==='wood'?.088:.137;
  q.polygon(c,P,holes,u=>height(...u)+off);
  if(part.kind==='parterre'||part.kind==='square'){
   const F=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
   for(let j=0;j<P.length;j++){
    const A=P[j],B=P[(j+1)%P.length],L=Math.hypot(A[0]-B[0],A[1]-B[1]);
    if(L<3.1)continue;
    const d=part.kind==='parterre'?.54:.12,n=Math.ceil(L/8),dh=part.kind==='parterre'?.48:.19;
    const v=(t,s,h)=>{const [x,z]=F(A,B,t);return [x+s*(A[1]-B[1])*d/L,(height(x,z)??height(...A))+h,z+s*(B[0]-A[0])*d/L]};
    for(let k=0;k<n;k++){
     const t=k/n,u=(k+1)/n;
     q.quad(part.kind==='parterre'?0x526441:granite,v(t,-1,dh),v(t,1,dh),v(u,1,dh),v(u,-1,dh));
     if(part.kind==='parterre')for(const r of [-1,1]) q.quad(0x53693c,v(t,r,.08),v(u,r,.08),v(u,r,dh),v(t,r,dh))
    }
   }
  }
 }
}
globalThis.A21CkHero={draw,landscape,views};
})();

