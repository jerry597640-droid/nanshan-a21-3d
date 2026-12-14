/* Photo 70 • Daan Park / Xinyi Rd. Modelled from OSM building and part outlines,
   public architecture references and approximate colours. Original A21 terrain and
   highway remain untouched. No imported imagery, source tiles or underground cuts. */
(()=>{
'use strict';
const pi=Math.PI, len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),
 mix=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t),v3=(p,y)=>[p[0],y,p[1]],
 area=r=>r.reduce((n,p,i)=>{const b=r[(i+1)%r.length];return n+p[0]*b[1]-p[1]*b[0]},0);
function rim(q,r,upper,lower,c){
 for(let i=0;i<r.length;i++){
  const a=r[i],b=r[(i+1)%r.length];q.quad(c,v3(a,lower(a)),v3(b,lower(b)),v3(b,upper(b)),v3(a,upper(a)))
 }
}
// The station has one continuous glazed middle span and two much taller, transverse
// lanterns. Preserve the five surface shells of relation 16774318, not the station box.
function sunlight({b,q,height,project,top,ground},k){
 const steel=0xb8c3c4,edge=0x617884,glass=0x73919f,slat=0xb69a79;
 function vault(r,orientation,h,rise,bays,isTower=false){
  const ang=.0178+orientation,ax=[Math.cos(ang),Math.sin(ang)],az=[-ax[1],ax[0]],
   val=(p,d)=>d[0]*p[0]+d[1]*p[1], range=d=>[Math.min(...r.map(p=>val(p,d))),Math.max(...r.map(p=>val(p,d)))],
   [l,u]=range(ax),[a,z]=range(az),base=h-rise,steps=14;
  const pt=(s,t,r=0)=>{const x=l+(u-l)*s,w=(a+z)/2+Math.sin(t*pi/2)*((z-a)/2+r);return [x*ax[0]+w*az[0],base+(rise+r)*Math.cos(t*pi/2),x*ax[1]+w*az[1]]};
  const foot=p=>[p[0],(height(p[0],p[2])??ground)-.15,p[2]];
  for(let n=0;n<steps;n++){
   let t=n*2/steps-1,T=t+2/steps;
   q.quad(n%4===0?0x89a7b5:glass,pt(0,t),pt(1,t),pt(1,T),pt(0,T),0);
   for(let j=0;j<=bays;j++){let s=j/bays,w=(isTower?.17:.13)/(u-l),s0=Math.max(0,s-w/2),s1=Math.min(1,s+w/2);
    q.quad(isTower&&j%3!==0?slat:steel,pt(s0,t,.052),pt(s1,t,.052),pt(s1,T,.052),pt(s0,T,.052))}
   if(n%2===0||isTower)q.quad(isTower?slat:edge,pt(0,t,.028),pt(1,t,.028),pt(1,t+.016,.028),pt(0,t+.016,.028));
   for(const s of [0,1]){const A=pt(s,t),B=pt(s,T);q.quad(0x617e8a,A,B,foot(B),foot(A),0)}
  }
  for(const t of [-1,1]){
   const A=pt(0,t),B=pt(1,t);q.quad(0x547381,foot(A),foot(B),B,A,0);
   for(let j=0;j<=bays;j++){
    const a=pt(Math.max(0,(j-.04)/bays),t,.06),b=pt(Math.min(1,(j+.04)/bays),t,.06);
    q.quad(steel,a,b,foot(b),foot(a))
   }
   const e=pt(0,t,.09),f=pt(1,t,.09);q.quad(edge,e,f,[f[0],f[1]-.24,f[2]],[e[0],e[1]-.24,e[2]])
  }
 }
 if(k==='hall'){
  const [main,W,E]=b.hallParts.map(r=>r.map(project));
  vault(main,0,top-4.55,2.94,18);vault(W,pi/2,top,3.6,13,true);vault(E,pi/2,top,3.6,13,true);
 }else if(k==='entry'){
  vault(b.p,0,top,2.6,10)
 }else{
  // Curved low ventilation/sunlight structures at the two ends of the plaza.
  const r=b.p,c=b.c,U=p=>[p[0]*.94+c[0]*.06,p[1]*.94+c[1]*.06];
  const floor=p=>(height(...p)??ground)-.14;rim(q,r,()=>top-.31,floor,0x56727c);
  q.polygon(0x859797,r,[],()=>top-.22);
  const s=r.map(U);q.polygon(0x93aab1,s,[],()=>top-.15,2);
  for(let j=0;j<r.length;j++){
   const a=r[j],z=r[(j+1)%r.length],n=Math.ceil(len(a,z)/2.75);
   for(let s=0;s<n;s++){
    const p=mix(a,z,s/n),t=mix(a,z,(s+.074)/n);
    q.quad(steel,v3(p,floor(p)),v3(t,floor(t)),v3(t,top-.1),v3(p,top-.1));
   }
  }
 }
 return true
}
const colors={
 pj:[0x637382,0x304957,0xabb4b7,0x384957,0x798890],
 moea:[0xd7d6cf,0x476c72,0xe2e2da,0x545552,0x8b9192],
 brick:[0xb5775d,0x524a47,0xe2ad8b,0x9d6453,0xb89f86],
 post:[0x82bba4,0x355e60,0xb8d0b5,0x5e836d,0x828c83],
 terrace:[0x9e948c,0x4d5456,0xd1c3b3,0x685b50,0x9c968b],
 hs:[0xd6c4ad,0x56696b,0xe1dbca,0xa18872,0x9a8478],
 yp:[0xb47160,0x505e63,0xe4c8ac,0x906454,0xaba9a1],
 gym:[0xb8bbb2,0x505f68,0xdad4c7,0x8a857c,0x97a5a8],
 dark:[0x745655,0x3d474e,0xb08073,0x493d38,0x938584],
 blue:[0x6d95a2,0x416a80,0xa2c1c9,0x52666d,0x879da4],
 stone:[0xbeb4a3,0x576268,0xe2d5bc,0x706a5d,0xa79d8f],
 clay:[0xbb806d,0x526265,0xd4af91,0x936653,0x9d8b80]
};
function draw(api,opt){
 const {b,q,height,ground,top,project}=opt;
 if(!b.variant?.startsWith('dn70-'))return false;
 const k=b.variant.slice(5);
 if(['hall','entry','arc'].includes(k))return sunlight(opt,k);
 if(!colors[k])return false;
 const [wall,glass,trim,base,roof]=colors[k],pj=k==='pj',brick=k==='brick',agency=k==='moea',post=k==='post',
  school=k==='yp'||k==='hs'||k==='gym',ter=k==='terrace',rib=agency||post||k==='blue'||k==='dark',
  n=b.section70?.at(-1)?.[1]||b.levels, h=(top-ground)/n,
  foot=p=>(height(...p)??ground)-.24;
 const paint=(r,from,to,hole)=>{
  const low=ground+from*h,high=ground+to*h,sign=(area(r)>0?1:-1)*(hole?-1:1);
  for(let j=0;j<r.length;j++){
   const a=r[j],v=r[(j+1)%r.length],L=len(a,v);if(L<.015)continue;
   const dx=(v[0]-a[0])/L,dz=(v[1]-a[1])/L,nx=sign*dz,nz=-sign*dx;
   const pt=(s,y,d)=>[a[0]+s*dx+nx*d,y,a[1]+s*dz+nz*d],
    panel=(c,s,e,b,t,d,i=0)=>{if(e>s&&t>b)q.quad(c,pt(s,b,d),pt(e,b,d),pt(e,t,d),pt(s,t,d),i)},
    postAt=(x,w,y,Y,d,c)=>panel(c,Math.max(0,x-.5*w),Math.min(x+.5*w,L),y,Y,d),
    shelf=(c,s,e,y,d,t=.13)=>{
     if(e<=s)return;panel(c,s,e,y-t,y,d);
     q.quad(c,pt(s,y,.015),pt(e,y,.015),pt(e,y,d),pt(s,y,d));
     q.quad(base,pt(s,y-t,.015),pt(e,y-t,.015),pt(e,y-t,d),pt(s,y-t,d))};
   const pilaster=agency&&((a[0]+v[0])/2<b.c[0]-7||L<3.8),
    back=school&&nz<-.65,
    cWall=pilaster?0x979693:pj&&(L<2.3||nz<-.7)?0x536170:wall;
   q.quad(cWall,v3(a,from?low:foot(a)),v3(v,from?low:foot(v)),v3(v,high),v3(a,high));
   if(L<(pj?.61:1.43)||hole||pj&&from>=29||agency&&from>=12||brick&&from>=18)continue;
   const offset=pj?.16:.12;
   if(!from)panel(base,0,L,ground-.11,ground+(pj?6.2:h*.88),.024);
   if(pilaster){
    if(L>3)panel(0x797f80,L*.42,L*.57,low+.4,high-.38,.054);
    continue
   }
   const bays=Math.max(1,Math.round(L/(pj?2.3:school?3.9:brick?2.6:ter?3.2:3.45)));
   const isFront=nz>.90, center=(a[0]+v[0])*.5-b.c[0],middle=pj&&isFront&&Math.abs(center)<3.7&&L>5,
    porch=pj&&isFront&&L>7&&!middle;
   if(pj||rib||school||ter){
    const pad=Math.min(L*.19,(post?.92:pj?.16:school?.54:.24));
    panel(middle?0x324c68:glass,pad,L-pad,low+(from?.03:.26),high-.27,.045,0);
    if(L>2.5)for(let m=1;m<bays;m++)postAt(m*L/bays,pj?.104:post?.16:school?.28:.097,low+.03,high-.14,.079,pj?0x8998a0:post?0xc6d1bf:trim)
   }
   for(let s=from;s<to;s++){
    const y=ground+s*h,Y=y+h;
    if(pj){
     if(s<2){panel(0x3c4b59,.025,L-.025,y,Y-.18,.084);
      if(L>3.2){panel(0x263945,.63,L-.63,y+.13,Y-.20,.102,2);postAt(.57,.105,y,Y,.13,0xceaa76);postAt(L-.57,.105,y,Y,.13,0xceaa76)}
      continue}
     if(middle){panel(0x8b9295,.08,L-.08,Y-.105,Y-.025,.114);continue}
     panel(0x495560,0,L,y,y+.58,.098);
     if(porch){
      shelf(0xc9c6b7,.20,L-.2,y+.27,.58,.19);
      panel(0x7c919d,.33,L-.33,y+.28,y+.97,.46,2);
      panel(0xc2cbc9,.33,L-.33,y+.95,y+1.035,.47)
     }else panel(L<2.4?0x9ca9ae:0x82949a,.02,L-.02,y+.25,y+.42,.15)
    }else if(rib||school||ter){
     const edge=post?.25:agency?.51:k==='dark'?.22:ter?.33:school?.43:.26;
     panel(k==='dark'?0xa77269:wall,0,L,Y-edge*h,Y-.015,.093);
     if(!s&&post)panel(0x256349,0,L,Y-.95,Y-.20,.126);
     if(school||ter||agency)panel(trim,0,L,Y-.18,Y-.04,.143);
     if(isFront&&(ter||school)&&L>5.3){shelf(trim,.28,L-.28,y+.32,school?.61:.54,.14);panel(ter?0x726e67:0x9f998c,.30,L-.30,y+.32,y+.87,.50)}
    }else{
     if(!s&&L>3.2){panel(glass,.38,L-.38,y+.18,Y-.31,.048,2);continue}
     for(let m=0;m<bays;m++){
      const x=(m+(brick?.22:.17))*L/bays,X=(m+(brick?.8:.86))*L/bays;
      panel(glass,x,X,y+h*(brick?.31:.27),Y-h*(brick?.22:.20),.048,2);
      if(isFront||brick)panel(trim,x-.08,X+.08,y+h*(brick?.31:.27)-.12,y+h*(brick?.31:.27),.096)
     }
    }
   }
   if(pj&&nz<-.54&&L>5.6&&from<29){
    // North-rear frame from photos 79 and 80. Keep the documented stepped sections.
    const r=Math.max(.45,L*.095),edge=0x77868c;
    panel(0x354654,r,L-r,low+.19,high-.17,.115);
    const rows=Math.max(1,Math.round((high-low)/h));
    for(let f=0;f<rows;f++){
     const z=low+f*h,top=z+h;
     panel(0x576b7c,r+.2,L-r-.2,z+.85,top-.52,.141,0);
     panel(0x9ca1a0,.14,L-.14,top-.11,top-.015,.163);
    }
    for(const d of [r,L*.38,L*.60,L-r])postAt(d,.135,low+.03,high-.13,.204,edge);
   }
   if(pj&&L>3.4){
    for(const end of [false,true]){
     const x=end?L-.27:.27,w=porch?.56:.28;
     postAt(x,w,low,high,.21,0x344451);
     if(porch)for(let i=-1;i<=1;i++)postAt(x+i*.158,.057,low,high,.265,0x89969a)
    }
   }
   if(post&&L>7)for(const x of [.69,L-.69])postAt(x,1.36,low,high,.18,0x8dbfa8);
   if(brick&&L>6)for(let x=1;x<bays;x+=2)postAt(x*L/bays,.19,low,high,.12,0x955f4b);
   if(!b.section70||to===n)shelf(trim,0,L,high,offset+.13,.21);
  }
 };
 if(b.section70){
  for(const [a,z,profiles,caps,bottoms] of b.section70){
   for(const rings of profiles)rings.forEach((r,i)=>paint(r.map(project),a,z,i));
   for(const [r,...holes] of caps)q.polygon(roof,r.map(project),holes.map(w=>w.map(project)),()=>ground+z*h);
   for(const [r,...holes] of bottoms)q.polygon(base,r.map(project),holes.map(w=>w.map(project)),()=>ground+a*h)
  }
 }else{
  paint(b.p,0,n,false);q.polygon(roof,b.p,b.holes,()=>top);
  if(school||post||ter){
   rim(q,b.p,()=>top+.34,()=>top,trim);
   const inset=b.p.map(p=>mix(p,b.c,.085));
   // Use parapets along the original ring. No displaced roof slabs for nonconvex schools.
   for(let i=0;i<b.p.length;i++){
    const a=b.p[i],z=b.p[(i+1)%b.p.length],l=len(a,z);if(l<7)continue;
    const f=(p,t)=>v3(mix(p,t,Math.min(1,.6/Math.max(.001,len(p,t)))),top+.34);
    q.quad(trim,v3(a,top+.34),v3(z,top+.34),f(z,inset[(i+1)%b.p.length]),f(a,inset[i]))
   }
  }
 }
 return true
}
function landscape(api,{q,height,project,D}){
 const y=(u,h)=>height(...u)+h, p=(u,h)=>v3(u,y(u,h)), count=D.park70Ground||[];
 const bar=(a,b,w,h,c)=>{
  const L=len(a,b);if(L<.03)return;
  const x=(b[1]-a[1])*w/L*.5,z=(a[0]-b[0])*w/L*.5;
  q.quad(c,p([a[0]+x,a[1]+z],h),p([b[0]+x,b[1]+z],h),p([b[0]-x,b[1]-z],h),p([a[0]-x,a[1]-z],h))
 };
 const line=(r,w,h,c)=>r.forEach((a,i)=>bar(a,r[(i+1)%r.length],w,h,c));
 for(const item of count){
  const r=item.ring.map(project),k=item.kind,white=0xe6e1c8;
  if(!r.every(u=>Number.isFinite(height(...u))))continue;
  if(k==='green'){q.solid(0x78925c,r,u=>y(u,.26),u=>y(u,-.18));continue}
  if(k==='rim'){rim(q,r,u=>y(u,.54),u=>y(u,.08),0x5b686b);line(r,.36,.54,0xddd7bf);continue}
  if(k==='court'){q.polygon(0xbdb4a1,r,[],u=>y(u,.16));continue}
  if(k==='track'){
   const inner=item.inner.map(project);
   q.polygon(0xb67157,r,[inner],u=>y(u,.29));
   q.polygon(0x75985f,inner,[],u=>y(u,.30));
   line(r,.22,.33,white);line(inner,.23,.34,white);
   // Lane marks are schematic and follow the existing inner track rather than a new field.
   for(let i=0;i<inner.length;i++){
    const a=inner[i],b=inner[(i+1)%inner.length],v=len(a,b);if(v<3)continue;
    const s=area(inner)>0?1:-1;
    for(let c=1;c<=4;c++){
     const step=t=>[t[0]+s*c*1.21*(b[1]-a[1])/v,t[1]-s*c*1.21*(b[0]-a[0])/v];
     bar(step(a),step(b),.086,.36,white)
    }
   }
   continue
  }
  q.polygon(k==='basket'?0x577c7b:0x547992,r,[],u=>y(u,.28));
  line(r,.15,.34,white);
  if(r.length===4){
   const [A,B,C,E]=r;
   bar(mix(A,B,.5),mix(E,C,.5),.135,.35,white);
   bar(mix(A,E,.5),mix(B,C,.5),.135,.35,white);
   const m=mix(A,C,.5);
   if(k==='basket')line(Array.from({length:18},(_,i)=>[m[0]+1.8*Math.sin(i*pi/9),m[1]+1.8*Math.cos(i*pi/9)]),.105,.37,white)
  }
 }
}
function roads(api,{q,height,project,D}){
 let n=0;
 for(const r of D.roads||[])if(r.kind==='median70'){
  const path=r.pts.map(project);
  for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],L=len(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;
   if(L<.3)continue;
   const pt=(d,w)=>[a[0]+dx*d-dz*w,a[1]+dz*d+dx*w];
   for(const s of [-1,1]){
    const num=Math.ceil(L/6);
    for(let j=0;j<num;j++){
     const start=L*j/num,end=L*(j+1)/num,v=s*4.47;
     const slab=(w,x,h,h0,c)=>{
      const z=[pt(start,v-w),pt(end,v-w),pt(end,v+w),pt(start,v+w)];
      if(z.every(p=>Number.isFinite(height(...p))))q.solid(c,z,p=>height(...p)+h,p=>height(...p)+h0)
     };
     slab(.73,0,.405,.05,0xbab5a1);
     if(L>13)slab(.52,0,.65,.40,0x758752)
    }
   }
  }
  n+=2
 }
 return n
}
globalThis.A21Park70={draw,landscape,roads};
})();
