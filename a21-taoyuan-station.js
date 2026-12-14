/* A21 Taoyuan | temporary station, not the future underground station.
   Footprints: OpenStreetMap. Cladding, support pattern and elevations schematic.
   Keep existing TRA and native Minzu / Taoying viaducts. No second rail or bridge deck. */
(()=>{'use strict';
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const area=p=>p.reduce((v,[x,z],i)=>{let [a,b]=p[(i+1)%p.length];return v+(x-p[0][0])*(b-p[0][1])-(z-p[0][1])*(a-p[0][0])},0);
// Subdivide triangulated roofs/terrain without bridging courtyards or concavities.
function surface(api,q,p,holes,shade,sample,n){
 const v=[p,...holes].flat();
 function split(a,b,c,k){
  if(k===0){q.tri(shade,sample(a),sample(b),sample(c));return}
  const u=mix(a,b,.5),w=mix(b,c,.5),r=mix(c,a,.5);
  split(a,u,r,k-1);split(b,w,u,k-1);split(c,r,w,k-1);split(u,w,r,k-1);
 }
 for(const [a,b,c] of api.triangulate(p,holes))if(Math.abs(area([v[a],v[b],v[c]]))>1e-5)split(v[a],v[b],v[c],n)
}
// Lathe from horizontal rings, including a closed apex. Radius and elevation in metres.
function spin(q,p,c,profile,n){
 const f=([y,r],j)=>[p[0]+Math.cos(2*Math.PI*j/n)*r,y,p[1]+Math.sin(2*Math.PI*j/n)*r];
 for(let i=1;i<profile.length;i++)for(let j=0;j<n;j++){
  const u=profile[i-1],v=profile[i];
  if(v[1]===0)q.tri(c,f(u,j),f(u,j+1),f(v,j));
  else if(u[1]===0)q.tri(c,f(u,j),f(v,j+1),f(v,j));
  else q.quad(c,f(u,j),f(u,j+1),f(v,j+1),f(v,j))
 }
}


function walls(q,p,lo,hi,colors,main=false){
 const sign=Math.sign(area(p))||1;
 for(let e=0;e<p.length;e++){
  const a=p[e],b=p[(e+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
  if(L<.01)continue;
  const at=(u,h,k=0)=>[a[0]+(u*dx+sign*k*dz)/L,h,a[1]+(u*dz-sign*k*dx)/L];
  const panel=(c,u,v,y,Y,k=0,m=0)=>q.quad(c,at(u,y,k),at(v,y,k),at(v,Y,k),at(u,Y,k),m);
  const face=(c,i,j,h,k)=>q.quad(c,at(i,h),at(j,h),at(j,h,k),at(i,h,k));
  const [shell,glass,trim,steel]=colors;
  panel(shell,0,L,lo,hi);panel(steel,0,L,lo,lo+.32,.025);
  panel(trim,0,L,hi-.35,hi,.13);face(trim,0,L,hi,.13);
  if(L<1.2)continue;
  const bot=lo+(hi-lo)*.23,head=hi-(hi-lo)*.22;
  panel(glass,.17,L-.17,bot,head,.033,2);
  panel(steel,.1,L-.1,bot-.14,bot,.07);face(steel,.1,L-.1,bot,.07);
  panel(trim,0,L,head,head+.14,.068);face(trim,0,L,head+.14,.068);
  const n=Math.max(1,Math.ceil(L/(main?4.35:3.1))),w=L/n;
  for(let i=0;i<n;i++){
   const x=i*w;
   panel(trim,x,x+.115,bot-.06,head+.06,.086);
   panel(steel,x+.5*w-.035,x+.5*w+.035,bot,head,.056);
   panel(steel,x+.11,x+w,head-.58,head-.51,.076);
   if(main&&i%3===0)panel(trim,x+.04,x+.32,lo+.03,hi-.18,.113);
   if(!main){
    const l=i%2?bot:head,r=i%2?head:bot;
    q.quad(trim,at(x+.03,l-.085,.091),at(x+w-.03,r-.085,.091),at(x+w-.03,r+.085,.091),at(x+.03,l+.085,.091))
   }
  }
  if(main)for(let r=0;r<4;r++)panel(0x9da7a9,.07,L-.07,hi-.53-r*.16,hi-.48-r*.16,.051)
 }
}
function station(api,{b,q,height,ground,project,rect}){
 const main=b.variant==='tys-station',p=b.p;
 // Shared maximum of BOTH attached outlines. Don't stretch a facade across the living rail corridor.
 const sample=[...p,...b.peer.map(project)];
 const terrain=sample.map(a=>height(...a));
 if(!terrain.every(Number.isFinite))return false;
 const base=Math.max(...terrain),deck=base+b.deckElev,top=base+b.height;
 const trim=0xe1e2de,steel=0x606f7b;
 q.solid(0x707b82,p,()=>deck+.64,()=>deck);
 surface(api,q,p,[],0x8c9699,v=>[v[0],deck,v[1]],0);
 walls(q,p,deck+.63,top,[0xbfc6c8,0x486777,trim,steel],main);
 surface(api,q,p,[],0xc5cbce,v=>[v[0],top,v[1]],0);
 for(const t of b.posts||[]){
  const a=project(t),y=height(...a);if(!Number.isFinite(y))continue;
  spin(q,a,0x8b9292,[[y-.19,.36],[y+.57,.36],[y+.58,.26],[deck-.79,.26],[deck-.02,.48],[deck+.03,.48]],10)
 }
 for(const s of b.landings||[]){
  const a=s.ring.map(project);
  q.solid(0x9da7ab,a,()=>deck+.02,v=>(height(...v)??ground)-.19);
  const start=Math.min(base,deck-4.7);
  walls(q,a,start,deck+.02,[0xb6bfc2,0x476775,trim,steel])
 }
 if(main){
  const origin=project([121.3138032,24.9888443]),ang=-17.2*Math.PI/180;
  const at=(x,z)=>[origin[0]+Math.cos(ang)*x-Math.sin(ang)*z,origin[1]+Math.sin(ang)*x+Math.cos(ang)*z];
  // Narrow translucent north-light strips, curb flashing and vents remain inside the surveyed-map shell.
  for(let j=0;j<6;j++){
   const x=9+j*17,mid=at(x,14.5),pad=rect(mid,8.8,18.2,ang);
   q.solid(0x8c9699,pad,()=>top+.29,()=>top-.04);
   for(let k=-2;k<=2;k++)q.polygon(0x91a5ac,rect(at(x,14.5+k*3.45),8.3,3.18,ang),[],()=>top+.33,2)
  }
  for(let j=0;j<4;j++)q.solid(0xa7afb1,rect(at(40+j*18.7,32),7.8,3.7,ang),()=>top+.91,()=>top-.04)
 }
 return true
}
function draw(api,opt){
 const {b,q,project,ground,top,height,rect}=opt;
 if(!b.variant?.startsWith('tys-'))return false;
 const kind=b.variant.slice(4);
 if(kind==='station'||kind==='link')return station(api,opt);
 const cls=({school:'primary',mall:'city',city:'city',heritage:'heritage',terminal:'primary',tower:'tower',garage:'park'})[kind]||'city';
 if(!globalThis.A21CkNtnu?.draw?.(api,{...opt,b:{...b,variant:'nt-'+cls}}))return false;
 if(kind==='mall'||kind==='tower'){
  const sign=Math.sign(area(b.p))||1;
  const tone=b.id==='osm-170129878'?0xa14d54:b.id==='osm-1431642545'?0x626c76:b.id==='osm-170129762'?0x9f846e:0x738080;
  for(let i=0;i<b.p.length;i++){
   const v=b.p[i],w=b.p[(i+1)%b.p.length],dx=w[0]-v[0],dz=w[1]-v[1],L=Math.hypot(dx,dz);
   if(L<8)continue;
   const Z=b.steps?.length?top-b.height+b.steps[0][0]:top;
   const a=(u,h,k=.085)=>[v[0]+(u*dx+sign*k*dz)/L,h,v[1]+(u*dz-sign*k*dx)/L];
   const pane=(c,x,X,y,Y,k,m=0)=>q.quad(c,a(x,y,k),a(X,y,k),a(X,Y,k),a(x,Y,k),m);
   if(kind==='mall'){
    pane(tone,.16,L-.16,ground+4.5,Z-1.4,.072);
    const bays=Math.max(1,Math.floor(L/6));
    for(let j=0;j<bays;j++)pane(0xccbfb0,j*L/bays,j*L/bays+.16,ground+4.5,Z-1.4,.096);
    pane(0x4d6573,.19,L-.19,ground+.6,ground+3.92,.07,2);
    pane(0xe0dbcf,.09,L-.09,ground+3.92,ground+4.41,.14);
    for(let j=1;j<L-.22;j+=2.38)pane(0xd8cfbc,j,j+.104,ground+.57,ground+3.93,.115)
   }else{
    for(let j=1.7;j<L-.3;j+=7.3)pane(0x6a8290,j,j+.29,ground+2.25,Z-.5,.105,2)
   }
  }
 }
 return true
}
function platform(api,{s,q,project,height}){
 const p=s.ring.map(project),hs=(s.holes||[]).map(r=>r.map(project));
 if(!p.every(t=>Number.isFinite(height(...t))))return false;
 const h=v=>height(...v)+1.08;
 // Platform follows terrain; main longitudinal railways are not redrawn here.
 surface(api,q,p,hs,0xafadaa,v=>[v[0],h(v),v[1]],2);
 function edge(r,c1,c2,f,g){
  for(let i=0;i<r.length;i++){
   const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
   if(L<.05)continue;
   const n=Math.max(1,Math.ceil(L/6)),sign=Math.sign(area(r))||1;
   for(let j=0;j<n;j++){
    const A=mix(a,b,j/n),B=mix(a,b,(j+1)/n);
    const at=(v,y,k=0)=>[v[0]-sign*k*dz/L,y,v[1]+sign*k*dx/L];
    q.quad(c1,at(A,f(A)),at(B,f(B)),at(B,g(B)),at(A,g(A)));
    if(c2)q.quad(c2,at(A,g(A)+.04),at(B,g(B)+.04),at(B,g(B)+.04,.145),at(A,g(A)+.04,.145))
   }
  }
 }
 edge(p,0x7e8281,0xe5c874,v=>height(...v)-.13,h);
 for(const r of s.canopies||[]){
  const shape=r.ring.map(project),ys=v=>height(...v)+5.03;
  surface(api,q,shape,[],0xc6ccca,v=>[v[0],ys(v),v[1]],2);
  edge(shape,0x536e7c,0,v=>ys(v)-.26,ys)
 }
 for(const v of s.posts.map(project)){
  const y=height(...v);if(Number.isFinite(y))spin(q,v,0x6c7475,[[y+1.02,.119],[y+4.53,.12],[y+4.84,.27],[y+5.01,.27]],8)
 }
 return true
}
function landscape(api,{q,D,height,project}){
 const colors={works:0xae9783,plaza:0x94a186,pathRing:0xad7970,park:0x77916d,lawn:0x829767,track:0xb25e56,blueTrack:0x4785a3,field:0x8c9d65,tennis:0xad6857,volleyball:0xcc8774,basketball:0x609184,court:0x5990a3,multi:0x6d9ba7,lake:0x4e7979,soccer:0x609565,parking:0x777976};
 let count=0;
 for(const s of D.stationGround||[]){
  const k=s.kind;
  if(k==='platform'){if(platform(api,{s,q,project,height}))count++;continue}

  if(k==='canopy'){
   for(const [i,v]of s.pts.map(project).entries()){
    const y=height(...v);if(!Number.isFinite(y))continue;
    const m=.85+.09*(i%4);
    spin(q,v,0x725339,[[y-.17,.16],[y+3.81,.13]],6);
    spin(q,v,[0x4d7248,0x507351,0x638052,0x486345][i%4],[[y+2.4*m,0],[y+3.4*m,2.12*m],[y+5.4*m,2.55*m],[y+6.75*m,1.89*m],[y+7.5*m,0]],7)
   }
   count++;continue
  }
  const p=s.ring.map(project),holes=(s.holes||[]).map(r=>r.map(project));
  const lift=['park','lawn'].includes(k)?.086:k==='lake'?.117:k==='parking'?.115:.17;
  const at=(a,h=0)=>[a[0],height(...a)+lift+h,a[1]];
  if([p,...holes].some(r=>r.some(v=>!Number.isFinite(height(...v)))))continue;
  surface(api,q,p,holes,colors[k]||colors.lawn,v=>at(v),k==='lake'||k==='park'||k.includes('rack')?2:1);
  function line(a,b){
   const u=b[0]-a[0],v=b[1]-a[1],r=.06/Math.hypot(u,v);
   if(!Number.isFinite(r))return;
   const end=(t,m)=>at([a[0]+u*t-v*r*m,a[1]+v*t+u*r*m],.032);
   for(let i=0,n=Math.max(1,Math.ceil(Math.hypot(u,v)/5));i<n;i++)q.quad(0xe7ded0,end(i/n,-1),end((i+1)/n,-1),end((i+1)/n,1),end(i/n,1))
  }
  if(k==='track'||k==='blueTrack')for(const r of [p,...holes])r.forEach((a,i)=>line(a,r[(i+1)%r.length]));
  if(p.length===4&&['tennis','basketball','volleyball'].includes(k)){
   const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   if(dist(p[0],p[1])<dist(p[1],p[2]))p.push(p.shift());
   const [a,b,c,d]=p,pt=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v);
   for(const u of [.03,.5,.97])line(pt(u,.04),pt(u,.96));
   for(const v of [.04,.96])line(pt(.03,v),pt(.97,v));
   if(k==='volleyball'){
    for(const u of [.34,.66])line(pt(u,.04),pt(u,.96));
   }else if(k==='tennis'){
    for(const v of [.15,.85])line(pt(.03,v),pt(.97,v));
    for(const u of [.25,.75])line(pt(u,.15),pt(u,.85));
    line(pt(.25,.5),pt(.75,.5));
   }else for(const u of [.22,.78]){
    line(pt(u,.33),pt(u,.67));
    for(const v of [.33,.67])line(pt(u,v),pt(u>.5?.97:.03,v))
   }
  }
  count++
 }
 return count
}
globalThis.A21TaoStation={draw,landscape};
})();
