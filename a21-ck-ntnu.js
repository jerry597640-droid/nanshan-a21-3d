/* Heping campus, Jinhua Park, Xinsheng & Taipei Grand Mosque exterior. OpenStreetMap geometry and public campus information.
   Facade materials, bay spacing and unreported heights are design estimates. */
(()=>{
'use strict';
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const area=p=>p.reduce((v,[x,z],i)=>{let [a,b]=p[(i+1)%p.length];return v+(x-p[0][0])*(b-p[0][1])-(z-p[0][1])*(a-p[0][0])},0);
const palette={
 brick:[0xb67460,0xc2bdb2,0x40515a,0x814b40,0xe5dac3],
 admin:[0xae6451,0x585857,0x3f4a50,0x794733,0xe5dac3],
 heritage:[0xae6451,0x585857,0x3f4a50,0x794733,0xe5dac3],
 gym:[0xb67460,0xd1cabe,0x40515a,0x814b40,0xe5dac3],
 pool:[0xb67460,0xc4b9a8,0x607b82,0x814b40,0xe5dac3],
 junior:[0xd9cdb6,0x93b48b,0x485d60,0x637962,0xede4cf],
 primary:[0xd7cdba,0xd1cabe,0x485d60,0x938070,0xede4cf],
 mosque:[0xe1ddcf,0xa9aca9,0x46565c,0xc8bb9d,0xf3eddc],
 tower:[0xc5ad93,0x918c82,0x425559,0x986554,0xe8ddc8],
 park:[0xd7cdba,0x82a89e,0x485d60,0x938070,0xede4cf],
 city:[0xbab2a5,0x908783,0x4c5c62,0x988f87,0xc9c0ad]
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
function draw(api,{b,q,ground,top,height,project,rect}){
 if(!b.variant?.startsWith('nt-'))return false;
 const kind=b.variant.slice(3),heritage=kind==='heritage'||kind==='admin',mosque=kind==='mosque',school=kind==='primary'||kind==='junior',gym=kind==='gym'||kind==='pool';
 const [wall,roof,glass,accent,trim]=palette[kind]||palette.city;
 const base=top-b.height, storey=b.height/b.levels;
 if(kind==='stand'){
  q.solid(0xaba595,b.p,()=>top,()=>top-.4);
  for(const p of b.p){
   const v=mix(p,b.c||b.p[0],.05),h=height(...v);
   if(Number.isFinite(h))spin(q,v,0x8c7563,[[h-.2,.23],[top-.2,.23]],8)
  }
  return true
 }
 function mass(p,holes,lo,hi){
  const y=base+hi;
  if(heritage){
   const rise=([x,z])=>[x,y+Math.min(2.75,...p.map(([a,b],i)=>{
    const [u,v]=p[(i+1)%p.length],dx=u-a,dz=v-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
    return Math.hypot(a+dx*t-x,b+dz*t-z)*.39
   })),z];
   surface(api,q,p,holes,roof,rise,3)
  }else{
   const points=[p,...holes].flat();
   for(const indices of api.triangulate(p,holes)){
    const rr=indices.map(i=>points[i]);
    if(Math.abs(area(rr))>1e-6)q.tri(roof,...rr.map(([x,z])=>[x,y,z]))
   }
  }
  for(const ring of [p,...holes]){
   const dir=(Math.sign(area(ring))||1)*(ring===p?1:-1);
   for(let i=0;i<ring.length;i++){
    const a=ring[i],d=ring[(i+1)%ring.length],dx=d[0]-a[0],dz=d[1]-a[1],len=Math.hypot(dx,dz);
    if(len<.02)continue;
    const at=(t,h,o=0)=>[a[0]+(t*dx+dir*o*dz)/len,h,a[1]+(t*dz-dir*o*dx)/len];
    const panel=(c,l,r,bot,up,o,m=0)=>q.quad(c,at(l,bot,o),at(r,bot,o),at(r,up,o),at(l,up,o),m);
    const ledge=(c,l,r,h,w)=>q.quad(c,at(l,h),at(r,h),at(r,h,w),at(l,h,w));
    const down=v=>lo?base+lo-.02:(height(...v)??ground)-.22;
    q.quad(wall,at(0,down(a)),at(len,down(d)),at(len,y),at(0,y));
    if(len<.75)continue;
    panel(trim,0,len,y-.24,y,.038);
    if(heritage||school||mosque){ledge(roof,0,len,y,.14);panel(roof,0,len,y-.11,y,.14)}
    if(!lo)panel(accent,0,len,base-.03,base+.46,.025);
    if(len<2)continue;
    const floors=mosque||kind==='pool'?1:kind==='gym'?3:Math.max(1,Math.round((hi-lo)/storey)),step=(hi-lo)/floors;
    const num=Math.max(1,Math.floor(len/(mosque?3.36:gym?5.35:school?3.76:4.21))),pitch=len/num;
    for(let j=0;j<floors;j++){
     const fl=base+lo+j*step;
     const wl=fl+step*(mosque?.08:heritage?.19:.27),wh=fl+step*.8;
     if(school||gym){
      panel(glass,.14,len-.14,wl,wh,.034,2);
      panel(trim,.12,len-.12,wl-.13,wl,.075);
      if(len>7)ledge(trim,.12,len-.12,wl,.12)
     }else if(heritage||mosque)panel(trim,0,len,wl-.17,wl,.055);
     for(let k=0;k<num;k++){
      const x=pitch*k;
      if(school||gym){
       panel(gym?accent:wall,x,x+pitch*(gym?.17:.12),wl,wh,.053);
       panel(trim,x+pitch*.51,x+pitch*.51+.064,wl,wh,.08);
       panel(trim,x+.1*pitch,x+pitch,wh-.51,wh-.45,.078)
      }else if((heritage&&j===0)||mosque){
       const u=x+.5*pitch,r=Math.min(pitch*.37,1.9),spring=wh-.95;
       panel(glass,u-r,u+r,wl,spring,.054,2);
       for(let seg=0;seg<6;seg++){
        const arch=(i,t)=>{const w=(i-3)/3;return at(u+w*(r+t),spring+(1-Math.pow(Math.abs(w),1.38))*(.95+t),.055)};
        q.tri(glass,at(u,spring,.055),arch(seg,0),arch(seg+1,0),2);
        q.quad(trim,arch(seg,0),arch(seg+1,0),arch(seg+1,.14),arch(seg,.14))
       }
       panel(trim,u-r-.14,u-r,wl,spring,.057);panel(trim,u+r,u+r+.14,wl,spring,.057)
      }else{
       panel(glass,x+.16*pitch,x+.84*pitch,wl,wh,.04,2);
       if(heritage||kind==='brick'){
        panel(trim,x+.12*pitch,x+.88*pitch,wl-.115,wl,.058);
        panel(heritage?trim:accent,x+.5*pitch-.035,x+.5*pitch+.035,wl,wh,.064);
       }
      }
     }
    }
   }
  }
 }
 mass(b.p,b.holes||[],0,b.steps?.[0]?.[0]||b.height);
 for(const [lo,hi,parts] of b.steps||[])for(const s of parts)mass(s.ring.map(project),(s.holes||[]).map(r=>r.map(project)),lo,hi);
 if(kind==='admin'){
  const p=project([121.527538,25.0260501]),z=p[1]-.14;
  const pt=(x,y)=>[p[0]+x,y,z+.076*x];
  q.quad(wall,pt(-1.87,top-4.56),pt(1.87,top-4.56),pt(1.87,top+1.26),pt(-1.87,top+1.26));
  q.tri(wall,pt(-1.87,top+1.26),pt(1.87,top+1.26),pt(0,top+2.73));
  const c=[p[0],top-.57,z-.07];
  for(let j=0;j<24;j++){
   const dial=(n,r)=>[c[0]+r*Math.cos(n*Math.PI/12),c[1]+r*Math.sin(n*Math.PI/12),c[2]+r*.076*Math.cos(n*Math.PI/12)];
   q.tri(trim,c,dial(j,1.14),dial(j+1,1.14));
   q.quad(accent,dial(j,1.14),dial(j,1.28),dial(j+1,1.28),dial(j+1,1.14));
  }
  for(const [x,y] of [[.03,.84],[-.71,.07]])q.tri(glass,[c[0]-.068,c[1]-.062,c[2]-.04],[c[0]+.068,c[1]+.062,c[2]-.04],[c[0]+x,c[1]+y,c[2]-.04+.076*x])
 }
 if(gym){
  const gymHall=kind==='gym',centre=project(gymHall?[121.526564,25.025866]:[121.526274,25.02515]);
  for(let i=-2;i<=2;i++){
   const v=[centre[0]-i*.56,centre[1]+i*6.52];
   const panel=rect(v,45.6,4.89,.084);
   q.solid(0xa7a096,panel,()=>top+.55,v=>top-.02);
   for(let j=-3;j<=3;j++)q.polygon(gymHall?0x859295:0xb9b3a6,rect([v[0]+j*6.41,v[1]+j*.54],6.19,4.22,.084),[],()=>top+.59,2)
  }
 }
 if(mosque){
  // Public exterior only. Ministry of the Interior: paired 20 m minarets.
  const c=project(b.cap);
  spin(q,c,trim,[[top-.03,7.35],[top+.48,7.35]],32);
  const arc=Array.from({length:11},(_,i)=>[top+.43+6.81*Math.sin(i*Math.PI/20),i===10?0:7.23*Math.cos(i*Math.PI/20)]);
  spin(q,c,0x7d8e8d,arc,32);
  spin(q,c,0x8c7551,[[top+7,.16],[top+8.7,0]],10);
  for(const src of b.towers){
   const p=project(src);
   spin(q,p,wall,[[8.99,1.86],[10.4,1.86],[10.6,1.51],[15.45,1.33],[15.85,1.82],[16.2,1.82],[16.3,1.17],[17.68,1.12]].map(([y,r])=>[base+y,r]),12);
   spin(q,p,0x7d8e8d,[[base+17.68,1.24],[base+20,0]],12);
   spin(q,p,accent,[[base+15.83,1.83],[base+16.13,1.83]],12)
  }
 }
 return true
}
function landscape(api,{q,D,height,project}){
 const colors={park:0x708a62,plaza:0xbcae98,track:0xa55759,field:0x959765,grass:0x738762,tennis:0x547870,volleyball:0xc08767,basketball:0x63918a};
 let count=0;
 for(const s of D.ntnuGround||[]){
  const p=s.ring.map(project),holes=(s.holes||[]).map(r=>r.map(project)),k=s.kind;
  const lift=k==='grass'||k==='park'||k==='plaza'?.115:k==='field'?.15:k==='track'?.165:.205;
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
  if(k==='park'){
   // One individually mapped tree plus schematic canopy groupings inside the public park.
   const pts=[project([121.531468,25.0297437])];
   for(let i=1;i<9;i++)for(const v of [.23,.72]){
    const a=mix(p[0],p[1],v),b=mix(p[3],p[2],v),c=mix(a,b,i/9);
    if(i<3&&v>.6)continue;
    pts.push(c)
   }
   for(let i=0;i<pts.length;i++){
    const v=pts[i],h=height(...v);
    if(!Number.isFinite(h))continue;
    const m=1+(i%4)*.09;
    spin(q,v,0x745438,[[h-.12,.25],[h+3.1,.19]],7);
    spin(q,v,[0x53704b,0x496443,0x62814d][i%3],[[h+2,0],[h+3,2.8*m],[h+5*m,3.16*m],[h+6.75*m,1.97*m],[h+7*m,0]],8)
   }
  }
  count++
 }
 return count
}
globalThis.A21CkNtnu={draw,landscape};
})();
