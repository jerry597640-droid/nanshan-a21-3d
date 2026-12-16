/* A21 | 臺北文化體育園區 • original geometry, metres in the host Three.js scene.
 * OSM contributors (ODbL) per-building and part outlines, Taipei UDD p.96
 * heights except roof plant, visual detailing informed by Taipei Dome.
 * Curvature, support grid, roof joints, colours and profiles are estimates.
 * The sunken field's *interior* height is NOT a building height above grade. */
globalThis.A21DomeHero=function(api,{b,q,ground,groundAt,project}){
 const id=b.variant;
 if(!['dome-main','dome-mall','dome-cinema','dome-office','dome-hotel','dome-link'].includes(id)||!b.parts)return false;
 const P=b.p||b.ring.map(project),H=b.height,C=project(b.point),Y=ground,
  V=([x,z],y)=>[x,Y+y,z],part=i=>b.parts[i].map(project),
  mid=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t),Q=q.quad,
  cap=(r,h,col)=>q.polygon(col,r,[],()=>Y+h),
  slab=(r,h,t,col)=>q.solid(col,r,()=>Y+t,()=>Y+h),
  base=([x,z])=>{const g=groundAt(x,z);return [x,Math.min(Number.isFinite(g)?g:Y,Y)-.38,z]},
  wall=0xb8bfc2,porcelain=0xe0e3df,alum=0xcad0d2,silver=0x949fa6,
  pale=0x9aafbc,gun=0x646f7a,shadow=0x2e3944,glass=0x536f81,steel=0x41566a,
  bronze=0xa58d71,sand=0xcebea5,stone=0x8e8e8a;
 function walk(r,fn){
  let area=0;
  for(let i=0;i<r.length;i++){const a=r[i],c=r[(i+1)%r.length];area+=(a[0]-C[0])*(c[1]-C[1])-(a[1]-C[1])*(c[0]-C[0])}
  for(let i=0;i<r.length;i++){
   const a=r[i],c=r[(i+1)%r.length],x=c[0]-a[0],z=c[1]-a[1],L=Math.hypot(x,z);
   if(L<.01)continue;
   const n=Math.sign(area)/L;
   const v=(u,y,d=0)=>[a[0]+x*u+z*d*n,Y+y,a[1]+z*u-x*d*n];
   const pane=(col,y,t,d=0,u=0,w=1,k=0)=>Q(col,v(u,y,d),v(w,y,d),v(w,t,d),v(u,t,d),k);
   fn(pane,v,L,i,a,c)
  }
 }
 function footing(r,h){walk(r,(f,v,L,i,a,c)=>Q(stone,base(a),base(c),v(1,h),v(0,h)))}
 if(id==='dome-main'){
  // Parameterize the actual 75-vertex roof part on its arc length,
  // preserving its broad west side and slightly off-centre apex.
  const R=part(1304278778),N=96,steps=20,dist=[0];
  for(let i=0;i<R.length;i++){const a=R[i],c=R[(i+1)%R.length];dist.push(dist[i]+Math.hypot(c[0]-a[0],c[1]-a[1]))}
  const at=i=>{const s=dist[R.length]*((i%N+N)%N)/N;
   let j=0;while(j+1<R.length&&dist[j+1]<s)j++;
   return mid(R[j],R[(j+1)%R.length],(s-dist[j])/(dist[j+1]-dist[j]))};
  const seat=Array.from({length:N},(_,i)=>at(i));
  const apex=[C[0]-9.3,C[1]+1.1],crown=V(apex,H);
  const rim=seat.map(([x,z])=>{const u=(x-C[0])/105,w=(z-C[1])/81;
   return 14.6+1.8*u+1.0*w+13.8*Math.pow(Math.min(1.14,Math.max(0,.8*u-.79*w)),1.45)});
  const shell=(i,t,lift=0)=>{
   const s=Math.sin(t*1.32)/Math.sin(1.32),
    drop=(1-Math.cos(t*1.32))/(1-Math.cos(1.32)),
    pos=mid(apex,seat[i],s);
   return V(pos,H-(H-rim[i])*drop+lift)
  };
  const raise=(p,y)=>[p[0],p[1]+y,p[2]],panels=[0xbec6ca,0xc3cacf,0xc7ced1,0xc5cbce];
  // Standing ribs and staggered end laps follow the same triangulated
  // envelope as the host surface. Matte titanium, not chrome. The panel
  // pattern is a visual approximation; it is not a shop drawing.
  const on=(A,B,D,E,u,v,y)=>raise(A.map((n,i)=>u>=v?n*(1-u)+B[i]*(u-v)+E[i]*v:n*(1-v)+E[i]*u+D[i]*(v-u)),y);
  const joint=(a,b,d,e,u,v,l,h,col,y)=>Q(col,on(a,b,d,e,u,l,y),on(a,b,d,e,v,l,y),on(a,b,d,e,v,h,y),on(a,b,d,e,u,h,y));
  for(let i=0;i<N;i++){
   const j=(i+1)%N;
   for(let k=1;k<=steps;k++){
    const t=k/steps,s=(k-1)/steps,A=shell(i,s),B=shell(j,s),D=shell(i,t),E=shell(j,t);
    const tint=panels[(i+Math.floor(k/4)+(i%3))%4];
    if(k===1)q.tri(tint,crown,E,D);else Q(tint,A,B,E,D);
    if(k<3)continue;
    // Break each longitudinal flange at the diagonal of its roof facet
    // to keep both bright and shaded folds seated on the curved surface.
    for(const u of [.003,.34,.67]){
     const w=.0095/Math.max(.24,t),cut=Math.max(.028,u);
     for(const [lo,hi] of [[.008,cut],[cut,.992]]){
      if(hi-lo<.018)continue;
      joint(A,B,D,E,u,u+w,lo,hi,k%2===0?0xe2e7e8:0x9dabb1,.066);
      if(k>steps-4&&i%2===0)joint(A,B,D,E,u+w,u+2*w,lo,hi,0x96a3aa,.047);
     }
    }
    if(k>4){
     // Alternating end laps instead of full-width dark lines.
     const weave=[.22,.42,.67];
     for(const n of [(k+i)%3]){
      const l=n*.333+.022,h=(n+1)*.333-.014,v=weave[(n+i+k)%3];
      joint(A,B,D,E,l,h,v-.009,v+.009,0xa3afb5,.040);
     }
    }
   }
  }
  // Plinth outline follows the public building (not a circular stand-in).
  // A low recessed entry band and separate annular fascia meet the eaves.
  footing(P,.5);
  walk(P,(f,v,L,i)=>{
   f(glass,.5,5.45,0,0,1,2);f(gun,5.45,6.1);f(alum,6.1,6.45);
   const n=Math.max(1,Math.round(L/3.35));
   for(let j=0;j<n;j++){
    const u=j/n,w=(j+1)/n;
    f(j%3===0?wall:steel,.5,5.45,.05,u,Math.min(w,u+.27/L));
    if(L>3)f(pale,4.1,4.31,.06,u,w)
   }
   if(L>6){f(shadow,.5,3.86,.07,.32,.64);f(sand,3.86,4.04,.08,.3,.66);f(alum,.5,3.86,.08,.47,.49)}
  });
  cap(P,6.45,silver);
  // Parapet and open terrace mullions at the outer edge of the public ring.
  walk(P,(f,v,L,i)=>{
   if(i>42||L<2)return;
   f(wall,6.44,6.78,.05);f(alum,7.45,7.6,.05);
   for(let j=0,n=Math.max(1,Math.round(L/2.6));j<n;j++)f(gun,6.78,7.45,.06,j/n,j/n+.12/L)
  });
  // Two continuous ribbons over the concourse. Exposed diamond frames
  // follow the slope of the vertical and curved perimeter bays.
  const per=(i,u,y,d=0)=>{const j=(i+1)%N,p=mid(seat[i],seat[j],u),a=p[0]-C[0],z=p[1]-C[1],m=(d-.245*Math.max(0,rim[i]+u*(rim[j]-rim[i])-y))/Math.hypot(a,z);
   return [p[0]+m*a,Y+y,p[1]+m*z]};
  for(let i=0;i<N;i++){
   const j=(i+1)%N,r=rim[i],t=rim[j],v=(u,y,o=0)=>per(i,u,y,o),
    band=(col,h,k,d=0,u=0,w=1,m=0)=>Q(col,v(u,h,d),v(w,h,d),v(w,k,d),v(u,k,d),m),
    fillet=(col,h,k,e,f,d)=>Q(col,v(0,h,d),v(1,k,d),v(1,f,d),v(0,e,d));
   const apr=v(0,r),bpr=v(1,t);
   band(steel,6.4,10.6,0,0,1,2);band(wall,7.35,7.92,.15);
   band(porcelain,9.1,10.65,.22);
   for(const u of [0,.5])band(silver,6.4,9.2,.18,u,u+.035);
   // Glazed circulation ribbon: slender extruded reveals, recessed panes,
   // and an underside seam below the sill keep the deck readable close up.
   const u=i%2?.39:.14;
   for(const a of [u,u+.22]){
    band(0x8798a0,7.98,9.04,.062,a,a+.014,2);
    band(0x364753,8.25,8.29,.075,a+.017,a+.207);
   }
   band(0x384654,6.94,7.04,.125,.04,.96);
   band(0xd0d6d7,7.04,7.10,.133,.04,.96);
   const glazing=r>17.9||seat[i][1]-C[1]<-50;
   Q(glazing?(i%4?glass:steel):alum,v(0,10.6),v(1,10.6),bpr,apr,2);
   const rib=(f,g,h,k,w,d,col)=>Q(col,v(f,h-w,d),v(g,k-w,d),v(g,k+w,d),v(f,h+w,d));
   const lerp=(f,z)=>10.6+(r+(t-r)*f-10.6)*z;
   for(const u of [0,.5])Q(pale,v(u,10.6,.16),v(u+.028,10.6,.16),v(u+.028,lerp(u+.028,1),.16),v(u,lerp(u,1),.16));
   const n=glazing?Math.max(1,Math.round((r-10.6)/6.5)):1;
   for(let k=0;k<n;k++){
    if(k>0)fillet(glazing?gun:wall,lerp(0,k/n)-.24,lerp(1,k/n)-.24,lerp(0,k/n)+.17,lerp(1,k/n)+.17,.14);
    if(glazing){
     rib(0,1,lerp(0,k/n),lerp(1,(k+1)/n),.21,.26,alum);
     rib(0,1,lerp(0,(k+1)/n),lerp(1,k/n),.21,.26,alum);
    }
   }
   fillet(shadow,r-1.06,t-1.06,r-.64,t-.64,.32);
   fillet(porcelain,r-.68,t-.68,r+.04,t+.04,.4);
   Q(alum,v(0,r+.04,.4),v(1,t+.04,.4),bpr,apr);
  }
  // A thin swept titanium scallop at the eastern end of the shell.
  for(let i=0;i<N;i++){
   const j=(i+1)%N;
   const w=k=>Math.max(0,(seat[k][0]-C[0]+16)/121),s=k=>1-.22*w(k)**1.6;
   if(w(i)+w(j)<.04)continue;
   const g=(k,u)=>shell(k,s(k)+u*w(k),.38);
   Q(alum,g(i,0),g(j,0),g(j,.029),g(i,.029),2);
   Q(silver,g(i,.029),g(j,.029),g(j,.033),g(i,.033));
   // Louvred reveals between the raised skirt and the main roof.
   for(const u of [.037,.046,.055])Q(silver,g(i,u),g(j,u),g(j,u+.003),g(i,u+.003));
  }
  // Unbranded geometric venue lettering built from quads on the curved
  // entry fascia (no texture download, no new labels or draw calls).
  const letters={T:['0616','1626','1610'],A:['0016','1620','0323'],I:['0626','1610','0020'],
   P:['0006','0626','2623','2303'],E:['0006','0626','0323','0020'],D:['0006','0616','1625','2521','2110','1000'],
   O:['0006','0626','2620','2000'],M:['0006','0613','1326','2620']};
  const logo=(x,y,d)=>{const j=23+x/6.12,p=Math.floor(j);return per(p,j-p,y,d)};
  for(let i=0;i<6;i++){
   const a=i*6.12,c=a+6.12;
   Q(shadow,logo(a,6.55,.41),logo(c,6.55,.41),logo(c,10.52,.41),logo(a,10.52,.41));
   Q(alum,logo(a,10.56,.43),logo(c,10.56,.43),logo(c,10.56,1.1),logo(a,10.56,1.1));
   Q(wall,logo(a,10.36,1.1),logo(c,10.36,1.1),logo(c,10.56,1.1),logo(a,10.56,1.1));
  }
  [...'TAIPEI DOME'].forEach((ch,k)=>{
   for(const code of letters[ch]||[]){
    const [x,y,x1,y1]=[...code].map(Number),X=2.52+k*2.97+x*.98,Z=7.09+y*.47,U=(x1-x)*.98,V=(y1-y)*.47,
     n=.142/Math.hypot(U,V),a=V*n,c=-U*n;
    Q(porcelain,logo(X-a,Z-c,.63),logo(X+a,Z+c,.63),logo(X+U+a,Z+V+c,.63),logo(X+U-a,Z+V-c,.63));
   }
  });
  for(const [num,h] of [[1304278779,21],[1304278780,18],[1304278781,20],[1304278782,23]]){
   const r=part(num);slab(r,6.43,h,gun);cap(r,h+.03,wall);
   walk(r,(f,v,L)=>{if(L>3)for(const y of [7.6,11.9,16.2])f(alum,y,y+.68,.07)})
  }
  return true
 }
 // Retail and hospitality buildings are independent, including the
 // shared lower connecting block, not a large rectangular site podium.
 const mall=id==='dome-mall',cinema=id==='dome-cinema',office=id==='dome-office',hotel=id==='dome-hotel',tower=office||hotel,
  podium=mall?15.8:cinema?15.1:id==='dome-link'?H:23.6;
 function mechanical(key,h,t){
  const r=part(key);slab(r,h-.08,t,silver);cap(r,t+.03,alum);
  walk(r,(f,v,L)=>{
   if(L<2)return;
   f(gun,h+.27,t-.3,.045,.08,.92);
   for(let k=h+.64;k<t-.3;k+=.53)f(wall,k,k+.11,.082,.08,.92)
  })
 }
 function face(r,a,t,n,kind){
  const guest=kind==='hotel',shop=kind==='mall',isFilm=kind==='cinema';
  const major=kind==='office'?alum:guest?bronze:shop?wall:sand;
  const gap=guest?3.22:shop||isFilm?3.94:2.02;
  const height=(t-a)/n;
  walk(r,(f,v,L,i)=>{
   f(shop?wall:isFilm?gun:guest?steel:glass,a,t,0,0,1,shop||isFilm?0:2);
   const N=Math.max(1,Math.round(L/gap));
   if(L>.48){
    for(let j=0;j<n;j++){
     const y=a+height*j;
     if(shop){
      f(i%6===0?steel:glass,y+.66,y+height*.71,.07,0,1,2);
      f(alum,y+height*.71,y+height*.77,.14);
      f(silver,y+.18,y+.48,.12)
     }else if(isFilm){
      f(wall,y,y+.48,.12);f(silver,y+.61,y+.78,.17);
      if(j===0)f(glass,y+.89,y+height-.8,.08,0,1,2);
     }else{
      f(guest?shadow:steel,y,y+(guest?1.28:.76),.062);
      f(guest?bronze:pale,y+.68,y+.84,.106);
     }
    }
   }
   if(L>1.2)for(let j=0;j<N;j++){
    const u=j/N,W=Math.min((j+1)/N,u+(guest?.49:shop?.29:isFilm?.61:.165)/L),d=guest?.41:.24;
    f(major,a,t,d,u,W);f(guest?shadow:gun,a,t,d+.045,u,u+(W-u)*.31);
    if(tower||isFilm){
     Q(guest?gun:wall,v(u,a,.02),v(u,t,.02),v(u,t,d),v(u,a,d));
     Q(steel,v(W,a,.02),v(W,a,d),v(W,t,d),v(W,t,.02));
    }
   }
   if(L>19&&isFilm){
    f(shadow,a+3.5,t-2.6,.32,.15,.85);f(steel,a+3.9,t-3,.37,.16,.84);
    for(const u of [.166,.328,.49,.652])f(pale,a+4.1,t-3.2,.41,u,u+.014)
   }
   // Refine exterior bands without changing the original building outlines.
   // These shallow panels model the visible tonal rhythm, not precise modules.
   if((guest||office)&&L>7){
    for(let j=0;j<n;j++){
     const y=a+height*j;
     for(let k=0;k<N;k++){
      const u=(k+.18)/N,v=(k+.81)/N;
      f(guest?(k%4===0?0x71838b:0x657d88):(k%5===0?0x7e9eab:0x607e90),y+height*.37,y+height*.76,.071,u,v,2);
     }
    }
   }
   if(shop&&L>11){
    for(let j=0;j<n;j++)for(let k=0;k<N;k++){
     const y=a+height*j,u=(k+.45)/N;
     f(j%2===0?0x9eaaa6:0xbbc3bd,y+height*.37,y+height*.66,.102,u,Math.min(.97,u+.015));
    }
   }
   if(office&&L>24)for(const u of [.09,.85]){
    f(alum,a,t,.35,u,u+.06);
    f(sand,a,t,.37,u+.014,u+.028);
    f(gun,a,t,.4,u+.036,u+.05);
   }
   f(major,t-.56,t,.36)
  });
  cap(r,t,silver);
 }
 footing(P,.5);
 walk(P,(f,v,L,i)=>{
  const tint=tower||id==='dome-link'?bronze:alum;
  f(glass,.5,podium,0,0,1,2);
  for(let y=5.2;y<podium-.7;y+=4.62){
   f(steel,y-.52,y+.15,.075);f(tint,y+.15,y+.66,.17);
   f(wall,y+.66,y+.79,.25)
  }
  if(L>1.2){
   const n=Math.max(1,Math.round(L/2.76));
   for(let j=0;j<n;j++){
    const u=j/n,w=Math.min(1,u+(j%3===0?.51:.19)/L);
    f(j%3===0?tint:pale,.5,podium,.2,u,w);
    if(j%3===0)Q(steel,v(u,.5,0),v(u,.5,.2),v(u,podium,.2),v(u,podium,0));
   }
  }
  if(L>10){
   f(shadow,.5,4.24,.24,.33,.67);
   f(tint,4.24,4.55,.26,.28,.72);
   Q(silver,v(.28,4.28,.05),v(.72,4.28,.05),v(.72,4.28,.72),v(.28,4.28,.72));
   for(const u of [.33,.412,.5,.588,.66])f(alum,.5,4.24,.29,u,u+.13/L)
  }
  f(gun,podium-.84,podium-.64,.22);f(tint,podium-.64,podium,.31)
 });
 cap(P,podium,silver);
 if(mall){
  face(part(1304278757),podium,H,5,'mall');
  face(part(1304278776),podium,32.8,3,'mall');
  face(part(1304278777),podium,21.7,1,'mall');
  // A curved podium and infill risers nest into the west block.
  for(let key=1304278769;key<=1304278775;key++)face(part(key),podium,32.8,3,'mall');
  for(let key=1304278758;key<=1304278767;key++)
   mechanical(key,H,key===1304278766?H+5.3:key===1304278760||key===1304278761?H+4.2:H+2.61);
  // This particular L-shaped part is in a recess; start it on the podium.
  face(part(1304278768),podium,H+.16,5,'mall');
 }else if(cinema){
  face(part(1304278755),podium,32.2,3,'cinema');
  for(const key of [1304278750,1304278752])mechanical(key,32.2,H);
  mechanical(1304278753,podium,H);
  mechanical(1304278751,H,H+2.82);
 }else if(tower){
  face(P,podium,H,16,office?'office':'hotel');
  if(office)mechanical(1304298886,H,H+7.65);
  // Bronze and aluminium louvred parapet around the rooftop screen.
  walk(P,(f,v,L,i)=>{
   f(office?steel:gun,H-.02,H+2.16);
   f(office?alum:bronze,H+2.16,H+2.43);
   if(L>2)for(let j=0,n=Math.max(1,Math.round(L/1.96));j<n;j++)f(office?wall:bronze,H,H+2.32,.1,j/n,j/n+.195/L)
  });
  cap(P,H+2.16,silver);
 }
 return true
};
