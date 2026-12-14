/* Taipei campus belt. OpenStreetMap geometry and public campus information.
   Facade materials, bay spacing and unreported heights are design estimates. */
(()=>{
'use strict';
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const area=p=>p.reduce((v,[x,z],i)=>{let [a,b]=p[(i+1)%p.length];return v+(x-p[0][0])*(b-p[0][1])-(z-p[0][1])*(a-p[0][0])},0);
const palette={
 school:[0xd7cdba,0x82a89e,0x485d60,0x938070,0xede4cf],
 hall:[0xc5ad93,0x918c82,0x425559,0x986554,0xe8ddc8],
 health:[0xd0c7b8,0xbab5a8,0x465967,0x957d70,0xebe4da],
 college:[0xc2b19e,0x958d82,0x485d60,0x986554,0xe8ddc8],
 business:[0xd0b9a6,0x958d82,0x485d60,0x986554,0xe8ddc8],
 timber:[0xab8765,0x545753,0x425559,0x553f32,0xe8ddc8],
 glass:[0x91b2af,0x8ba6a2,0x58777a,0x485d60,0xe8ddc8],
 historic:[0xb7785e,0x625850,0x425559,0x804d3c,0xe8ddc8],
 renai:[0xb5a692,0x918c82,0x425559,0x75604e,0xd6ccbd],
 city:[0xbab2a5,0x908783,0x4c5c62,0x988f87,0xc9c0ad],
 res:[0xd0b9a6,0x958d82,0x485d60,0x75604e,0xe8ddc8]
};
// Subdivide triangulated roofs/terrain without bridging courtyards or concavities.
function surface(api,q,p,holes,shade,sample,n){
 const v=[p,...holes].flat();
 function split(a,b,c,k){
  if(k===0){q.tri(shade,sample(a),sample(b),sample(c));return}
  const u=mix(a,b,.5),w=mix(b,c,.5),r=mix(c,a,.5);
  split(a,u,r,k-1);split(b,w,u,k-1);split(c,r,w,k-1);split(u,w,r,k-1);
 }
 for(const [a,b,c] of api.triangulate(p,holes))split(v[a],v[b],v[c],n)
}
function draw(api,{b,q,ground,top,height,project}){
 if(!b.variant?.startsWith('cs-'))return false;
 const kind=b.variant.slice(3),timber=kind==='timber',heritage=kind==='historic'||timber,health=kind==='health',school=kind==='school',tower=kind==='hall'||kind==='renai',glasshouse=kind==='glass';
 const [wall,roof,glass,accent,trim]=palette[kind]||palette.city;
 const base=top-b.height, storey=b.height/b.levels;
 function mass(p,holes,lo,hi){
  const y=base+hi,equipment=lo>=b.height-.02;
  if(heritage){
   // Hipped tiles: nearest wall run controls the rise, including L-shaped wings.
   const rise=([x,z])=>[x,y+Math.min(timber?1.8:2.6,...p.map(([a,b],i)=>{
    const [u,v]=p[(i+1)%p.length],dx=u-a,dz=v-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
    return Math.hypot(a+dx*t-x,b+dz*t-z)*(timber?.38:.29)
   })),z];
   surface(api,q,p,holes,roof,rise,timber?3:2)
  }else{
   const points=[p,...holes].flat();
   for(const indices of api.triangulate(p,holes)){
    const rr=indices.map(i=>points[i]);
    if(Math.abs(area(rr))>1e-6)q.tri(roof,...rr.map(([x,z])=>[x,y,z]),glasshouse?2:0)
   }
  }
  for(const ring of [p,...holes]){
   const dir=(Math.sign(area(ring))||1)*(ring===p?1:-1);
   for(let i=0;i<ring.length;i++){
    const a=ring[i],d=ring[(i+1)%ring.length],dx=d[0]-a[0],dz=d[1]-a[1],len=Math.hypot(dx,dz);
    if(len<.01)continue;
    const at=(t,h,o=0)=>[a[0]+(t*dx+dir*o*dz)/len,h,a[1]+(t*dz-dir*o*dx)/len];
    const panel=(c,l,r,bot,up,o,m=0)=>q.quad(c,at(l,bot,o),at(r,bot,o),at(r,up,o),at(l,up,o),m);
    const ledge=(c,l,r,h,w)=>q.quad(c,at(l,h),at(r,h),at(r,h,w),at(l,h,w));
    const down=v=>lo?base+lo-.02:(height(...v)??ground)-.22;
    q.quad(equipment?trim:wall,at(0,down(a)),at(len,down(d)),at(len,y),at(0,y));
    if(len<.9||equipment)continue;
    panel(heritage?accent:trim,0,len,y-.26,y,.035);
    if(heritage||school){ledge(roof,0,len,y,.14);panel(roof,0,len,y-.12,y,.14)}
    const floors=Math.max(1,Math.round((hi-lo)/storey)),step=(hi-lo)/floors;
    if(!lo)panel(accent,0,len,base-.03,base+.46,.025);
    if(len<2)continue;
    const num=Math.max(1,Math.floor(len/(timber||glasshouse?2.15:health?4.7:school?3.45:4.05))),pitch=len/num;
    for(let j=0;j<floors;j++){
     const fl=base+lo+j*step;
     const wl=fl+step*(glasshouse?.09:heritage?.24:.28),wh=fl+step*.8;
     const band=school||health||tower||kind==='business';
     if(band){
      panel(school?accent:glass,.14,len-.14,wl,wh,.027,2);
      panel(trim,.12,len-.12,wl-.13,wl,.075);
      if(len>7)ledge(trim,.12,len-.12,wl,.12)
     }
     for(let k=0;k<num;k++){
      const x=pitch*k;
      if(band){panel(health&&k%3===0?accent:wall,x,x+pitch*(health?.17:.12),wl,wh,.053)}
      else panel(glass,x+.16*pitch,x+.84*pitch,wl,wh,.04,2);
      if(school)panel(glass,x+pitch*.15,x+pitch*.94,wl+.055,wh-.055,.049,2);
      if(timber||glasshouse||health||school||kind==='historic'){
       const post=x+pitch*.53;
       panel(timber?accent:trim,post-.042,post+.042,wl,wh,.076);
       panel(timber?accent:trim,x+.14*pitch,x+.86*pitch,wh-.42,wh-.37,.075)
      }
      if(timber||glasshouse)panel(accent,x,x+.12,fl,fl+step,.081);
      if(!lo&&!j&&len>11&&k===Math.floor(num*.5)&&!heritage){
       panel(glass,x+.16*pitch,x+.84*pitch,fl+.03,wh,.087,2);
       panel(trim,x+.5*pitch-.04,x+.5*pitch+.04,fl,wh,.098);
       ledge(accent,x+.04*pitch,x+.96*pitch,wh+.12,.14)
      }
     }
    }
    if((health||tower||kind==='business')&&len>8){
     for(let k=0;k<num;k+=health?3:4){
      const x=pitch*k;panel(accent,x,x+.33,base+lo+.24,y-.26,.094);
      panel(trim,x+.33,x+.43,base+lo+.24,y-.26,.10)
     }
    }
   }
  }
 }
 mass(b.p,b.holes||[],0,b.steps?.[0]?.[0]||b.height);
 for(const [lo,hi,parts] of b.steps||[])for(const s of parts)mass(s.ring.map(project),(s.holes||[]).map(r=>r.map(project)),lo,hi);
 return true
}
function landscape(api,{q,D,height,project}){
 const colors={track:0xb16453,field:0x75956a,grass:0x738762,tennis:0x547870,volleyball:0xc08767,basketball:0x63918a};
 let count=0;
 for(const s of D.successGround||[]){
  const p=s.ring.map(project),holes=(s.holes||[]).map(r=>r.map(project)),k=s.kind;
  const lift=k==='grass'?.115:k==='field'?.15:k==='track'?.165:.205;
  const at=(a,h=0)=>[a[0],height(...a)+lift+h,a[1]];
  if([p,...holes].some(r=>r.some(v=>!Number.isFinite(height(...v)))))continue;
  surface(api,q,p,holes,colors[k]||colors.grass,v=>at(v),k==='track'||k==='field'?2:1);
  function line(a,b){
   const u=b[0]-a[0],v=b[1]-a[1],r=.06/Math.hypot(u,v);
   if(!Number.isFinite(r))return;
   const end=(t,m)=>at([a[0]+u*t-v*r*m,a[1]+v*t+u*r*m],.032);
   for(let i=0,n=Math.max(1,Math.ceil(Math.hypot(u,v)/5));i<n;i++)q.quad(0xe7ded0,end(i/n,-1),end((i+1)/n,-1),end((i+1)/n,1),end(i/n,1))
  }
  if(k==='track')for(const r of [p,...holes])r.forEach((a,i)=>line(a,r[(i+1)%r.length]));
  if(p.length===4&&!['grass','track','field'].includes(k)){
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
globalThis.A21DaSuccess={draw,landscape};
})();
