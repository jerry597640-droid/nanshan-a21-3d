/* 銘傳國小，公館。外觀示意。Footprints, building parts and outdoor pitches:
   © OpenStreetMap contributors (ODbL). No image tiles, indoor plans or texture copies. */
(()=>{'use strict';
const finite=Number.isFinite;
function draw(api,{b,q,ground,groundAt,top,project}){
 if(!b.msParts?.length||!b.variant?.startsWith('mcs-'))return false;
 const [wall,roof,glass,base,trim]=b.colors,mc=b.variant==='mcs-mc',aq=b.variant==='mcs-aq';
 // All adjoining volumes share a local datum. Omit walls buried in higher adjoining parts.
 const datum=top-b.height;
 for(const part of b.msParts){
  const p=part.ring.map(project),y=datum+part.h,anchor=v=>{const g=groundAt(...v);return (finite(g)?g:ground)-.23};
  if(part.shade){
   q.solid(0xb0b7b1,p,()=>y,()=>y-.2);
   for(const a of [p[0],p[2]])q.solid(base,[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[a[0]+.09*u,a[1]+.09*v]),()=>y-.16,anchor);
   continue;
  }
  const crown=mc&&part.levels===6,skin=crown?0xd1a784:wall;
  if(part.gable){
   for(const panel of part.gable.panels){
    const r=panel.map(pt=>project(pt.slice(0,2))),H=new Map(r.map((v,i)=>[v,y+panel[i][2]+.083]));
    q.polygon(roof,r,[],v=>H.get(v));
    for(let i=0;i<r.length;i++){
     const a=r[i],e=r[(i+1)%r.length];q.quad(skin,[a[0],y,a[1]],[e[0],y,e[1]],[e[0],H.get(e),e[1]],[a[0],H.get(a),a[1]]);
    }
   }
   for(const line of part.gable.ridge){
    const a=project(line[0].slice(0,2)),e=project(line.at(-1).slice(0,2)),H=y+line[0][2]+.115;
    const dx=e[0]-a[0],dz=e[1]-a[1],L=Math.hypot(dx,dz);if(L<.05)continue;
    const K=(a,s)=>[a[0]+s*dz/L,H,a[1]-s*dx/L];
    q.quad(aq?0xe69b7d:trim,K(a,-.14),K(e,-.14),K(e,.14),K(a,.14));
   }
  }else q.polygon(crown?0xbba89b:roof,p,[],()=>y);
  const area=p.reduce((s,[x,z],i)=>{const [X,Z]=p[(i+1)%p.length];return s+(x-p[0][0])*(Z-p[0][1])-(X-p[0][0])*(z-p[0][1])},0),sgn=area>0?1:-1;
  for(let i=0;i<p.length;i++){
   const a=p[i],e=p[(i+1)%p.length],dx=e[0]-a[0],dz=e[1]-a[1],L=Math.hypot(dx,dz),under=part.under[i];
   if(L<.05||under>=part.h)continue;
   const pt=(u,v,r=0)=>[a[0]+(dx*u+sgn*dz*r)/L,v,a[1]+(dz*u-sgn*dx*r)/L];
   const band=(c,l,h,b,t,r=.04,m=0)=>{if(h-l>.01&&t-b>.01)q.quad(c,pt(l,b,r),pt(h,b,r),pt(h,t,r),pt(l,t,r),m)};
   const shelf=(c,l,h,Y,v,r)=>{
    band(c,l,h,Y,Y+v,r);
    for(const level of [Y,Y+v])q.quad(c,pt(l,level),pt(h,level),pt(h,level,r),pt(l,level,r));
    for(const u of [l,h])q.quad(c,pt(u,Y),pt(u,Y+v),pt(u,Y+v,r),pt(u,Y,r));
   };
   const floor=datum+(under||.42);
   if(!under){
    const N=Math.max(1,Math.ceil(L/4)),low=u=>{const [x,,z]=pt(u,0);return pt(u,anchor([x,z]))};
    for(let j=0;j<N;j++){const l=L*j/N,r=L*(j+1)/N;q.quad(base,low(l),low(r),pt(r,floor),pt(l,floor))}
   }
   band(skin,0,L,floor,y,0);
   if(L<1.45)continue;
   if(!part.gable)shelf(crown?base:trim,0,L,y-.17,.185,.15);
   const n=Math.max(1,Math.round(L/(crown?5.45:3.81))),span=L/n;
   if(mc&&part.way===1323145146&&i===11){
    // Repeated shallow roof joints parallel to the classroom facade.
    for(let j=1;j<13;j++){const r=-1.72*j;q.quad(0xcfafa0,pt(.3,y+.026,r),pt(L-.44,y+.026,r),pt(L-.44,y+.026,r-.077),pt(.3,y+.026,r-.077))}
   }
   if(L<2.36)continue;
   for(let f=0;f<part.levels;f++){
    const g=datum+3.58*f;if(g+.5<floor)continue;
    if(!crown&&L>7){
     band(base,0,L,g+3.14,g+3.35,.038);
     shelf(trim,0,L,g+3.36,.15,.205);
    }
    for(let k=0;k<n;k++){
     const u=(k+.5)*span,r=span*(crown?.184:.405),l=u-r,h=u+r;
     const low=g+(crown?1.27:.97),high=g+(crown?2.84:2.77);
     band(trim,l-.083,h+.083,low-.085,high+.075,.053);
     band(glass,l,h,low,high,.071,2);
     if(!crown){
      for(const t of [-.5,0,.5])band(trim,u+t*r-.031,u+t*r+.031,low,high,.091);
      band(trim,l,h,high-.40,high-.354,.093);
      if(L>7){
       band(skin,l-.148,l-.016,g+.52,g+3.34,.106);
       if(!mc)shelf(0x7d9fa1,l-.055,h+.055,high+.059,.086,.29);
      }
     }
     if(mc&&((part.way===1323145146&&((i===11&&f===2)||(i===0&&f===3)))||(part.way===1323145150&&[3,5,7].includes(i)&&f===0))){
      const end=low-.07;
      shelf(0xac8168,l+.05,h-.05,end-.24,.21,.36);
      const m0=(l+h)*.5;
      for(const [s,t,c] of [[l+.095,m0,0x69844e],[m0,h-.095,0x527457]])shelf(c,s,t,end-.026,.23+((k+f)%3)*.057,.33);
     }
    }
   }
  }
 }
 return true;
}
function landscape(api,{q,height,project,D}){
 if(!D.mschoolGround?.length)return;
 const pos=(a,h)=>[a[0],height(...a)+h,a[1]];
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 // Split long terrain triangles to follow the live A21 surface, not a static plane.
 function face(c,a,b,d,h){
  const ab=Math.hypot(a[0]-b[0],a[1]-b[1]),bd=Math.hypot(b[0]-d[0],b[1]-d[1]),da=Math.hypot(d[0]-a[0],d[1]-a[1]);
  if(Math.max(ab,bd,da)>6.5){
   if(bd>=ab&&bd>=da)[a,b,d]=[b,d,a];else if(da>=ab)[a,b,d]=[d,a,b];
   const m=mix(a,b,.5);face(c,a,m,d,h);face(c,m,b,d,h);return;
  }
  const v=[a,b,d].map(p=>pos(p,h));if(v.every(k=>finite(k[1])))q.tri(c,...v);
 }
 function patch(c,p,h,holes=[]){
  const all=[p,...holes].flat();
  if(!api.triangulate){q.polygon(c,p,holes,v=>height(...v)+h);return}
  for(const [a,b,d] of api.triangulate(p,holes))face(c,all[a],all[b],all[d],h);
 }
 function stroke(a,b,h,w=.044,c=0xf3ecdb){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.015)return;
  const n=Math.max(1,Math.ceil(l/4.5)),p=(u,s)=>pos([a[0]+u*dx/n+s*w*dz/l,a[1]+u*dz/n-s*w*dx/l],h);
  for(let i=0;i<n;i++){
   const v=[p(i,-1),p(i+1,-1),p(i+1,1),p(i,1)];if(v.every(k=>finite(k[1])))q.quad(c,...v);
  }
 }
 function loop(r,h,w,c){r.forEach((a,i)=>stroke(a,r[(i+1)%r.length],h,w,c))}
 for(const o of D.mschoolGround){
  const p=o.ring.map(project);if(p.length<3||!p.every(a=>finite(height(...a))))continue;
  if(o.kind==='grass'){patch(0x829564,p,.124);continue}
  if(o.kind==='track'){
   const inner=o.inner.map(project);
   patch(0xb95a52,p,.212,[inner]);patch(0x729484,inner,.206);
   loop(inner,.255,.052);for(const line of o.stripes)loop(line.map(project),.255,.056);
   continue;
  }
  const basketball=o.kind==='basketball',h=.25;
  patch(basketball?0x539686:0x62aa91,p,h);
  const cnt=p.reduce(([x,z],v)=>[x+v[0]/p.length,z+v[1]/p.length],[0,0]);
  loop(p.map(v=>mix(v,cnt,.058)),h+.04,.066);
  if(!basketball||p.length!==4)continue;
  const dist=(i,j)=>Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]),i=dist(0,1)>dist(1,2)?0:1;
  const at=(x,z)=>mix(mix(p[i],p[i+1],x),mix(p[(i+3)%4],p[i+2],x),z);
  const line=(x,z,X,Z)=>stroke(at(x,z),at(X,Z),h+.04,.065);
  const circle=(x,r,fill)=>{
   const ring=Array.from({length:24},(_,j)=>at(x+r*Math.cos(j*Math.PI/12)/dist(i,i+1),.5+r*Math.sin(j*Math.PI/12)/dist(i+1,i+2)));
   if(fill)patch(0xc27b67,ring,h+.014);loop(ring,h+.04,.055);
  };
  line(.5,.029,.5,.971);circle(.5,1.64,true);
  for(const s of [-1,1]){
   const a=.5+s*.471,b=.5+s*.283;
   const key=[at(a,.37),at(a,.63),at(b,.63),at(b,.37)];
   patch(0xbc7869,key,h+.015);loop(key,h+.041,.056);circle(b,1.64,false);
   let last;
   for(let j=0;j<=26;j++){
    const t=Math.PI*j/26,v=at(.5+s*(.407-.212*Math.sin(t)),.5+.351*Math.cos(t));
    if(last)stroke(last,v,h+.041,.048);last=v;
   }
   for(const z of [.149,.851])line(a,z,.5+s*.407,z);
  }
 }
}
globalThis.A21Mingchuan53={draw,landscape};
})();

/* 福和橋臺北端、師大公館、羅斯福路四段。公開外輪廓分層示意。
 * © OpenStreetMap contributors (ODbL). No survey claims or copied image textures.
 * Native roads, ramps and river spans remain the sole carriageway geometry. */
(()=>{'use strict';
const mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
const sign=p=>Math.sign(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+(a[0]-p[0][0])*(b[1]-p[0][1])-(a[1]-p[0][1])*(b[0]-p[0][0])},0))||1;
const cover=(q,p,h,c,dy)=>{for(let i=0;i<p.length;i++){
 const a=p[i],b=p[(i+1)%p.length];
 q.quad(c,[a[0],h,a[1]],[b[0],h,b[1]],[b[0],h+dy,b[1]],[a[0],h+dy,a[1]]);
}};
const basis={
 pump:[0xc48b76,0x907a70,0x4e575b,0x98766a],arc:[0xd2987a,0x918a81,0x303942,0xe0b399],corner:[0xd8d2c3,0x999989,0x536a77,0xbdb5a5],
 market:[0x79a4bc,0xabada7,0x405d70,0xacc9d3],tower:[0x8e8980,0x88877f,0x49545b,0xd3d1c9],metro:[0xb6baba,0x889391,0x486261,0x27816d],lift:[0xa6afae,0x9da4a2,0x597877,0x478a78],
 gym:[0xbbb39f,0xdddacc,0x455761,0x978a82],hall:[0xc3ae95,0x8f8f88,0x547174,0xb09c83],school:[0xd1b899,0x9d9d91,0x485f68,0xc4ac92],step:[0xb3937e,0xb19d91,0x435862,0xd9c2a1],
 brick:[0xad765e,0x8f8e89,0x494f57,0xc19473],hotel:[0xca9577,0x9d9081,0x4c5964,0xc49270],cinema:[0xb9b2a6,0x8e9496,0x4d626b,0xab9482]
};
function draw(api,o){
 const {b,q,ground,groundAt,top,project:pr,rect}=o;
 if(b.variant?.startsWith('mcs-'))return globalThis.A21Mingchuan53?.draw?.(api,o);
 if(!b.variant?.startsWith('gg-'))return false;
 const K=b.variant.slice(3),base=top-b.height;
 const floor=p=>{const g=groundAt(...p);return (Number.isFinite(g)?g:ground)-.24};
 if(K==='shade'){
   q.solid(0xc3c9bd,b.p,()=>top,()=>top-.28);
   for(const v of b.p)q.solid(0x8f8175,rect(mix(v,b.c,.105),.26,.26),()=>top-.2,floor);
   q.solid(0x976b57,b.p,()=>base+.68,floor);return true;
 }
 if(!basis[K])return false;
 const [wall,roof,glass,trim]=basis[K],exit=K==='metro'||K==='lift';
 const piece=(p,holes,n,Y)=>{
  if(p.length<3||n<1)return;
  const f=(Y-base)/n; q.polygon(roof,p,holes,()=>Y);
  for(const ring of [p,...holes]){
   let sg=sign(ring)*(ring===p?1:-1);
   for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+1)%ring.length],dx=e[0]-a[0],dz=e[1]-a[1],L=Math.hypot(dx,dz);
    if(L<.05)continue;
    const nx=sg*dz/L,nz=-sg*dx/L;
    const P=(s,h,k=0)=>[a[0]+s*dx+nx*k,h,a[1]+s*dz+nz*k];
    const panel=(c,x,X,y,H,d=.045,m=0)=>{if(y<H&&x<X)q.quad(c,P(x,y,d),P(X,y,d),P(X,H,d),P(x,H,d),m)};
    const ledge=(c,x,X,y,d=.13,v=.17)=>{
      panel(c,x,X,y-v,y,d);
      for(const h of [y-v,y])q.quad(c,P(x,h),P(X,h),P(X,h,d),P(x,h,d));
    };
    const pil=(c,x,w,y,H,k)=>panel(c,x-w/(2*L),x+w/(2*L),y,H,k);
    q.quad(wall,P(0,floor(a)),P(1,floor(e)),P(1,Y),P(0,Y));
    if(exit){
      panel(glass,.012,.988,base+.44,Y-.58,.06,2);
      const N=Math.ceil(L/2.3);
      for(let j=1;j<N;j++)pil(0xd2d4c7,j/N,.105,base+.2,Y-.3,.09);
      ledge(trim,0,1,Y-.075,.16,.42);continue;
    }
    if(L<.81)continue;
    panel(trim,0,1,Y-.22,Y+.09,.052);
    const N=Math.max(1,Math.round(L/3.35));
    if(K==='arc'&&i>=16){
      // Continuous recessed glazing, warm terracotta spandrels on the mapped convex corner.
      const arc=i>=17&&i<=25;
      if(arc)for(let j=0;j<n;j++){
        const y=base+j*f;
        panel(glass,0,1,y+.33*f,y+.80*f,.043,2);
        ledge(0xdfad91,0,1,y+.34*f,.18,.15);
        panel(0x945e50,0,1,y+.79*f,y+.83*f,.085);
        for(let k=0;k<N;k++)pil(0x576061,k/N,.061,y+.34*f,y+.79*f,.077);
      }
      continue;
    }
    if(K==='pump'){
      // Exterior only. Preserve an unbroken brick end wall on the short elevations.
      if(L>22){
       const bays=Math.max(4,Math.round(L/4.8));
       for(let j=0;j<bays;j++){
        const x=j/bays,X=(j+1)/bays;
        pil(0xd4a48f,x+.013,.3,base+.46,Y-.34,.097);
        for(const r of [.23,.61])panel(0x676763,x+.16/bays,X-.12/bays,base+r*(Y-base),base+(r+.15)*(Y-base),.06,2);
       }
       ledge(0xab7760,0,1,Y-1.04,.13,.27);
      }
      continue;
    }
    if(K==='market'&&nx>.50&&nz<-.45&&L>2.2){
      // Folded fins change apparent colour as the viewer passes the front.
      const count=Math.max(3,Math.ceil(L/.62));
      for(let j=0;j<count;j++){
        const x=j/count,X=(j+1)/count,u=(x+X)/2;
        for(let k=0;k<5;k++){
          const y=base+4+(Y-base-4.6)*k/5,H=base+4+(Y-base-4.6)*(k+1)/5;
          const pal=[0x6e95ac,0x759db5,0x98b8c3,0x5384a6,0x82a8b4],c=pal[(Math.floor(j/5)+k+Math.floor(i/2))%5];
          q.quad(c,P(x,y,.064),P(u,y,.29),P(u,H,.29),P(x,H,.064),2);
          q.quad((k+j)%4===0?0x687e9d:0xacc6ce,P(u,y,.29),P(X,y,.064),P(X,H,.064),P(u,H,.29),2);
        }
      }
      for(let j=1;j<n-1;j++)panel(0x3d6074,.035,.965,base+(j+.64)*f,base+(j+.82)*f,.305,2);
      panel(glass,.06,.94,base+.36,base+3.48,.08,2);ledge(0xd0cfc0,0,1,base+3.91,.48,.3);
      continue;
    }
    if(K==='gym'||K==='hall'){
      if(L>4)for(let j=0;j<N;j++){
       const a=(j+.09)/N,b=(j+.91)/N;
       panel(glass,a,b,base+.19*(Y-base),Y-2,.068,2);
       pil(0x918275,(j+.49)/N,.13,base+1.2,Y-.76,.09);
      }
      ledge(0x988b7b,0,1,Y-1,.15,.51);continue;
    }
    if(L<1.88||ring!==p)continue;
    const front=nx>.52&&nz<-.51,tower=K==='tower'&&front;
    if(tower&&L>14){
     const flank=nx>.5&&((i===15&&b.id==='osm-232744653')||(b.id!=='osm-232744653'));
     panel(0xdddcd6,flank?0:.855,flank?.145:1,base+.05,Y,.09);
     for(let j=0;j<n;j++){
      const y=base+j*f;
      for(let k=0;k<N;k++){
       if((k/N<.13&&flank)||((k+1)/N>.87&&!flank))continue;
       panel(glass,(k+.12)/N,(k+.84)/N,y+.76,y+f-.5,.08,2);
       pil(0x7b7772,(k+.50)/N,.096,y+.58,y+f-.33,.12);
      }
      ledge(j<4?0x968677:0x888884,.11,.89,y+f-.11,.23,.16);
     }
     continue;
    }
    for(let j=0;j<n;j++){
     const y=base+f*j;
     if((K==='corner'&&L>4)||(K==='school'&&L>6&&j===0)){
       panel(glass,.026,.974,y+.22*f,y+.78*f,.05,2);
       for(let k=1;k<N;k++)pil(trim,k/N,.18,y+.16*f,y+.84*f,.09);
       ledge(0xdcd6c5,.01,.99,y+.2*f,.21,.22);continue;
     }
     if((K==='brick'||K==='step')&&L<3.1)continue;
     for(let k=0;k<N;k++){
       const x=(k+.15)/N,X=(k+.85)/N;
       panel(glass,x,X,y+.25*f,y+.76*f,.045,2);
       if(L/N>2.3)pil(0xa6a59a,(k+.5)/N,.078,y+.26*f,y+.77*f,.084);
     }
     if(L>5)ledge(trim,.01,.99,y+.24*f,.11,.14);
    }
   }
  }
  if(exit){q.solid(0x8a9b9b,p,()=>Y+.19,()=>Y-.02);return}
  cover(q,p,Y,trim,.32);
 };
 if(b.parts?.length){
   for(const [r,n,holes=[]]of b.parts)piece(r.map(pr),holes.map(h=>h.map(pr)),n,base+n*b.height/b.levels);
 }else piece(b.p,b.holes,b.levels,top);
 if(b.cap){
   let cap=b.cap.map(pr);
   if(Math.hypot(cap[1][0]-cap[0][0],cap[1][1]-cap[0][1])<Math.hypot(cap[2][0]-cap[1][0],cap[2][1]-cap[1][1]))cap.push(cap.shift());
   if(['gym','hall','market'].includes(K)){
    const stripe=K==='market'?0xd5d2c4:0xe2ddcb;
    const arc=(i,u)=>{const p=mix(cap[i],cap[3-i],u);return [p[0],top+.48+(K==='market'?1.7:2.15)*Math.sin(Math.PI*u),p[1]]};
    for(let i=0;i<12;i++){
     const a=i/12,c=(i+1)/12;
     q.quad(i%3===0?0xcac8bc:stripe,arc(0,a),arc(1,a),arc(1,c),arc(0,c));
     for(const t of [0,1]){const A=arc(t,a),C=arc(t,c);q.quad(trim,A,C,[C[0],top,C[2]],[A[0],top,A[2]])}
    }
    cover(q,cap,top,trim,.48)
   }else{
    const core=[mix(cap[0],cap[1],.12),mix(cap[0],cap[1],.49),mix(cap[3],cap[2],.49),mix(cap[3],cap[2],.12)];
    q.solid(wall,core,()=>top+2.42,()=>top);q.solid(roof,core,()=>top+2.61,()=>top+2.42);
   }
 }
 return true;
}
function landscape(api,o){
 globalThis.A21Mingchuan53?.landscape?.(api,o);
 const {q,height,project:pr,D}=o;
 const V=(p,h)=>[p[0],height(...p)+h,p[1]],ok=p=>Number.isFinite(height(...p));
 const surface=(p,holes,c,h)=>{
  const all=[p,...holes].flat();
  const sub=(a,b,e,n)=>{
   if(n===0){q.tri(c,V(a,h),V(b,h),V(e,h));return}
   const m=mix(a,b,.5),w=mix(b,e,.5),t=mix(e,a,.5);
   sub(a,m,t,n-1);sub(b,w,m,n-1);sub(e,t,w,n-1);sub(w,t,m,n-1);
  };
  for(const [i,j,k] of api.triangulate(p,holes))sub(all[i],all[j],all[k],2)
 };
 const line=(a,b,w,h,c)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
  if(L<.01)return;
  const v=(t,n)=>V([a[0]+dx*t+dz*w*n/L,a[1]+dz*t-dx*w*n/L],h);
  const n=Math.ceil(L/5);for(let i=0;i<n;i++){
   const e=(i+1)/n,f=i/n;
   q.quad(c,v(f,-.5),v(e,-.5),v(e,.5),v(f,.5));
  }
 };
 for(const r of D.ggGround||[]){
  if(r.kind==='trees'){
   for(const [j,t]of r.points.entries()){
    const a=pr(t);if(!ok(a))continue;
    const y=height(...a),R=1.65+(j%7)*.171,H=3.4+(j%5)*.51;
    const v=(i,r,h)=>[a[0]+r*Math.cos(i*2*Math.PI/6),y+h,a[1]+r*Math.sin(i*2*Math.PI/6)];
    for(let i=0;i<6;i++){
      const c=[0x48684d,0x527953,0x617e51,0x64865a][j%4];
      q.quad(0x715d4a,v(i,.155,-.25),v(i+1,.155,-.25),v(i+1,.125,H),v(i,.125,H));
      q.tri(c,v(i,R,H),v(i+1,R,H),v(i,0,H+1.13*R));q.tri(c,v(i,R,H),v(i+1,R,H),v(i,0,H-.72*R));
    }
   }continue;
  }
  const p=r.ring.map(pr);if(!p.every(ok))continue;
  if(r.kind==='track'){
    const inner=r.inner.map(pr);if(!inner.every(ok))continue;
    surface(p,[inner],0xb3574f,.225);surface(inner,[],0x8f9c65,.215);
    for(const ring of [p,inner])for(let i=0;i<ring.length;i++)line(ring[i],ring[(i+1)%ring.length],.18,.291,0xf1d9b3);
  }else if(r.kind==='garden')surface(p,[],0x6e885b,.116);
  else {
   surface(p,[],r.kind==='basketball'?0x52938b:0x668985,.209);
   for(let i=0;i<p.length;i++)line(p[i],p[(i+1)%p.length],.13,.261,0xe8dbb6);
   if(p.length===4)line(mix(p[0],p[1],.5),mix(p[2],p[3],.5),.14,.258,0xe8dbb6);
  }
 }
}
globalThis.A21Jingmei52={draw,landscape};
})();
