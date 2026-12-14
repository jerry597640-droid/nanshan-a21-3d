/* 臺北和平籃球館、辛亥路廊帶。地上外觀模型，不是施工圖或實測。
 * Public source contours © OpenStreetMap contributors ODbL, references in A21DaanData.
 * Glazing, elevations, concrete reveal, court markings and vegetation are illustrative. */
(()=>{'use strict';
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),pi=Math.PI,cs=Math.cos,sn=Math.sin;
const V=([x,z],y)=>[x,y,z],ok=Number.isFinite,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const sign=p=>Math.sign(p.reduce((s,[x,z],i)=>{const [X,Z]=p[(i+1)%p.length];return s+(x-p[0][0])*(Z-p[0][1])-(X-p[0][0])*(z-p[0][1])},0))||1;
const palette={
 hs:[0xb99c87,0x865f4e,0x59696d,0xdcc4b2],sports:[0xcccac2,0xe2e2d8,0x47575c,0xb29b83],
 gym:[0xb9776a,0xbccab6,0x577b84,0xe1d1b5],ntue:[0xc88978,0x97b5ac,0x5c777d,0xe7d6c4],school:[0xd5cbb4,0x999e99,0x536b72,0xe0dcca],
 white:[0xd2d3ce,0x9bafa2,0x506172,0xb1b4b3],intl:[0xb28c85,0xaaa79c,0x52666c,0xd4c8b6],
 law:[0xbc9f8f,0xb6b7ae,0x5f6975,0xd3c8b7],civil:[0xb88b78,0xa9a69f,0x3f515e,0xdddad3],
 quake:[0xac8579,0xb5a99e,0x445969,0xc6b3a7],greenhouse:[0xdad5bb,0xe7e5d3,0xa0b0aa,0xa9aaa4],tower:[0x948475,0x989591,0x465661,0xd1c4af]
};
function hall({q,b,project:pr,top,groundAt,ground}){
 const body=b.circle.map(pr),roof=b.roof56.map(pr),link=b.link.map(pr),base=top-b.height;
 const center=([0,1]).map(i=>{const arr=body.map(p=>p[i]);return (Math.min(...arr)+Math.max(...arr))*.5});
 const R=body.reduce((s,p)=>s+dist(p,center),0)/body.length;
 const floor=p=>{const y=groundAt(...p);return (ok(y)?y:ground)-.24};
 const N=136,at=(i,k=0)=>[center[0]+cs(2*pi*i/N)*(R+k),center[1]+sn(2*pi*i/N)*(R+k)];
 const H=(i,y,k)=>V(at(i,k),base+y);
 const join=(c,i,a,r,b,R,m=0)=>q.quad(c,H(i,a,r),H(i+1,a,r),H(i+1,b,R),H(i,b,R),m);
 const rims=[0x6eaca3,0x649994,0x5f9397,0x7ba7a1,0x8eb6aa,0x74a19b],glass=[0x456b72,0x3d6470,0x506e76,0x4e787c,0x648984],silver=0xcbd2d4;
 for(let i=0;i<N;i++){
  q.quad(0x747c7b,V(at(i,-.57),floor(at(i,-.57))),V(at(i+1,-.57),floor(at(i+1,-.57))),H(i+1,.62,-.57),H(i,.62,-.57));
  join(0x31474d,i,.62,-.57,4.67,-.57,2);
  join(0x89918f,i,4.67,-.57,4.78,-.18);
  join(0x526c72,i,4.78,-.18,5.39,-.18);
  for(let j=0;j<10;j++){
   const y=5.39+j*1.925,c=rims[(Math.floor(i/4+j*.36)+Math.floor(i/13)+j%2)%rims.length];
   join(glass[(Math.floor(i/5)+Math.floor(j/3))%5],i,y,-.18,y+1.925,-.18,2);
   join(c,i,y+.08,-.18,y+.29,.074,2);join(c,i,y+.29,.074,y+.89,.074,2);
   join(0x93bcb2,i,y+.89,.074,y+.99,-.18,2);
   if(j===2||j===7)join(0x9bbdb6,i,y+1.82,-.123,y+1.921,-.123,2);
  }
  for(const [y,z,k,c]of[[.32,4.78,-.52,0x959e98],[4.77,24.64,.105,0x5d8385]]){
    q.quad(c,H(i,y,k),H(i+.044,y,k),H(i+.044,z,k),H(i,z,k));
  }
  join(0x84aca3,i,24.64,-.18,25.14,.02,2);
  join(silver,i,25.14,.02,25.58,.02,2);
  join(i%5?0xd2d6d5:0xc6cece,i,25.58,.02,25.62,-5.7,2);
  join(0x505f65,i,25.62,-5.7,22.72,-5.7);
  join(0xb7c0c3,i,22.72,-5.7,22.72,-6.1);
  if(i%2===0)q.quad(0x939f9d,H(i,25.64,.005),H(i+.052,25.64,.005),H(i+.052,25.64,-5.68),H(i,25.64,-5.68));
 }
 const disk=Array.from({length:N},(_,i)=>at(i,-6.05));
 q.polygon(0xabb5bc,disk,[],()=>base+22.71);
 q.solid(0x8c9694,link,()=>base+14.6,floor);
 q.solid(0x63717c,roof,()=>base+26.03,()=>base+22.69);
 q.solid(0xd4d8d8,roof,()=>base+26.35,()=>base+26.03);
 // Public part 1327484627: retain the two short rectangular shoulders.
 const [l,r,t,u]=[roof[0],roof[11],roof[6],roof[5]];
 const panel=(s,v)=>V(mix(mix(l,r,s),mix(u,t,s),v),base+26.36+1.24*(1-Math.abs(v*2-1)));
 for(let j=0;j<31;j++){
  const a=j/31,b=(j+1)/31;
  for(const v of [0,.5]){
   q.quad(j%7===0?0xc6ced4:0xd6dadd,panel(a,v),panel(b,v),panel(b,v+.5),panel(a,v+.5),2);
   q.quad(0xaab3b9,panel(a,v),panel(a+.0014,v),panel(a+.0014,v+.5),panel(a,v+.5));
  }
 }
 for(const a of [0,1]){
  const m=panel(a,.5);
  q.tri(0x747f87,panel(a,0),panel(a,1),m);
 }
 return true;
}
function draw(api,o){
 const {q,b,project:pr,top,groundAt,ground}=o;
 if(!b.variant?.startsWith('hp-'))return false;
 const K=b.variant.slice(3);if(K==='hall')return hall(o);
 const [wall,roof,glass,trim]=palette[K],base=top-b.height,sp=K==='sports',civil=K==='civil';
 const floor=p=>{const y=groundAt(...p);return (ok(y)?y:ground)-.25};
 const parts=b.hpParts||[{i:0,h:b.height,n:b.levels}];
 for(const r of parts){
  const p=r.ring?r.ring.map(pr):b.p,holes=r.ring?(r.holes||[]).map(a=>a.map(pr)):b.holes;
  const y=base+r.h,step=r.h/r.n,main=r.i===1327486751,yellow=r.i===1327486757,warm=r.i===1327484623;
  const skin=warm?0x9e7967:yellow?0xdcaa56:civil&&r.i!==1324981856?0xd9dcda:wall;
  q.polygon(warm?0xc0c3bd:roof,p,holes,()=>y);
  for(const ring of [p,...holes]){
   const sg=sign(ring)*(p===ring?1:-1);
   for(let j=0;j<ring.length;j++){
    const a=ring[j],e=ring[(j+1)%ring.length],L=dist(a,e);if(L<.04)continue;
    const nx=sg*(e[1]-a[1])/L,nz=-sg*(e[0]-a[0])/L;
    const P=(u,h,d=0)=>[a[0]+u*(e[0]-a[0])+d*nx,h,a[1]+u*(e[1]-a[1])+d*nz];
    const band=(c,l,h,u,v,d=.06,m=0)=>q.quad(c,P(l,u,d),P(h,u,d),P(h,v,d),P(l,v,d),m);
    const ledge=(c,h,d,t)=>{band(c,0,1,h-t,h,d);q.quad(c,P(0,h,d),P(1,h,d),P(1,h,0),P(0,h,0));};
    q.quad(skin,P(0,floor(a)),P(1,floor(e)),P(1,y),P(0,y));
    if(L<.54||p!==ring)continue;
    const count=Math.max(1,Math.round(L/3.6)),pil=(u,w,h,g,c=trim)=>band(c,u-w/L/2,u+w/L/2,h,g,.135);
    ledge(0xc5c6c0,y+.015,.14,.27);
    if(yellow||L<1.62)continue;
    if(sp&&main&&nx<-.35&&nz<-.35){
     band(0xd4a451,0,1,base+12.56,y-.54,.11);
     band(glass,.012,.988,base+5,base+9.4,.075,2);ledge(0x949a94,base+9.5,.48,.26);
     for(let f=0;f<count;f++)pil((f+.5)/count,.13,base+4.75,base+9.45);
     continue;
    }
    if((sp&&nx<-.44&&nz>.44)||K==='greenhouse'){
     band(glass,0,1,base+.37,y-.37,.09,2);
     for(let u=0;u<count;u++)pil((u+.45)/count,.19,base+.23,y-.23);
     for(let h=base+1.35;h<y-.83;h+=1.33)band(0x9ca4a1,0,1,h,h+.09,.18);
     continue;
    }
    if((warm||K==='gym')&&L>7){
     band(0x5b6770,.005,.995,base+3.9,base+6.1,.092,2);
     for(let v=0;v<count;v++)pil((v+.47)/count,.18,base+.23,base+6.49);
     ledge(trim,base+6.6,.28,.24);continue;
    }
    for(let f=0;f<r.n;f++){
     const h=base+f*step;
     if(K==='tower'){
      band(glass,0,1,h+.30,h+step-.28,.06,2);
      for(let v=0;v<count;v++)pil((v+.45)/count,.52,h,h+step);
     }else if(['white','intl','law','school'].includes(K)||f===0||K==='quake'){
      band(glass,.027,.973,h+step*.29,h+step*.77,.075,2);
      for(let v=0;v<count;v++)pil((v+.47)/count,(v%3===0?.32:.11),h+.39,h+step-.32);
      ledge(trim,h+.29*step,.16,.12);
     }else{
      for(let v=0;v<count;v++){
        band(glass,(v+.17)/count,(v+.81)/count,h+.28*step,h+.76*step,.072,2);
        pil((v+.49)/count,.071,h+.28*step,h+.76*step);
      }
      if(L>7)ledge(trim,h+.21*step,.14,.1);
     }
    }
   }
  }
  if(main||warm||yellow||K==='gym'){
   const [a,b,c,d]=main?[p[3],p[15],p[12],p[8]]:warm?[p[0],p[1],p[5],p[7]]:p.length===4?p:[p[0],p[5],p[4],p[1]];
   if(![a,b,c,d].every(Boolean))continue;
   const slope=(u,v)=>V(mix(mix(a,b,u),mix(d,c,u),v),y+.045+(main?1.96:1.08)*sn(pi*v));
   for(let s=0;s<12;s++){
    const u=s/12,v=(s+1)/12;
    q.quad(s%4===0?0xc1c7c6:0xd6d9d6,slope(0,u),slope(1,u),slope(1,v),slope(0,v),2);
    for(let x of [0,1]){
     const l=slope(x,u),h=slope(x,v);
     q.quad(yellow?0xddab57:0x57616a,l,h,[h[0],y,h[2]],[l[0],y,l[2]]);
    }
   }
  }
 }
 return true;
}
function landscape(api,{q,height,project:pr,D}){
 const at=(p,h)=>V(p,height(...p)+h);
 function face(c,a,b,d,h){
  const u=dist(a,b),v=dist(b,d),w=dist(d,a);
  if(Math.max(u,v,w)<10){q.tri(c,at(a,h),at(b,h),at(d,h));return}
  if(v>=u&&v>=w)[a,b,d]=[b,d,a];else if(w>=u)[a,b,d]=[d,a,b];
  const t=mix(a,b,.5);face(c,a,t,d,h);face(c,t,b,d,h);
 }
 function patch(c,p,h,holes=[]){
  const v=[p,...holes].flat();for(const [a,b,d]of api.triangulate(p,holes))face(c,v[a],v[b],v[d],h);
 }
 function line(a,b,h=.31,w=.072,c=0xefe9d9){
  const L=dist(a,b);if(L<.01)return;
  const n=Math.ceil(L/5),u=(b[1]-a[1])*w/L,v=(a[0]-b[0])*w/L;
  const pos=(i,k)=>{let [x,z]=mix(a,b,i/n);return at([x+k*u,z+k*v],h)};
  for(let i=0;i<n;i++)q.quad(c,pos(i,-1),pos(i+1,-1),pos(i+1,1),pos(i,1));
 }
 const loop=(p,h,w,c)=>p.forEach((u,i)=>line(u,p[(i+1)%p.length],h,w,c));
 const disk=(a,r,n=18)=>Array.from({length:n},(_,i)=>[a[0]+r*cs(2*pi*i/n),a[1]+r*sn(2*pi*i/n)]);
 for(const g of D.hpGround||[]){
  if(g.pts){
   for(const [i,a]of g.pts.map(pr).entries()){
    if(!ok(height(...a)))continue;
    if(g.kind==='dots'){
     const d=disk(a,1.11);patch(0x405050,d,.31);loop(d,.34,.085,0x889290);
     if(i%2===0)q.solid(0x5e736a,disk(a,.088,6),p=>height(...a)+3.9,p=>height(...a)-.04);
    }else{
     const y=height(...a),r=1.88+.26*(i%6),h=3.8+(i%5)*.83;
     q.solid(0x7b6a56,disk(a,.14,5),()=>y+h,()=>y-.2);
     const leaves=disk(a,r,7),c=[0x5c784f,0x5e805b,0x4f7052,0x778853][i%4];
     for(let j=0;j<7;j++){
      const A=V(leaves[j],y+h),B=V(leaves[(j+1)%7],y+h);
      q.tri(c,A,B,V(a,y+h+r*1.18));q.tri(c,A,B,V(a,y+h-r*.81));
     }
    }
   }
   continue;
  }
  const p=g.ring.map(pr),holes=(g.holes||[]).map(a=>a.map(pr));if(!p.every(t=>ok(height(...t))))continue;
  if(g.kind==='plaza'){patch(0xd9ceba,p,.172,holes);continue}
  if(g.kind==='green'||g.kind==='park'){patch(g.kind==='park'?0x73935b:0x728c5c,p,.135,holes);continue}
  if(g.kind==='track'){
   const r=g.inner.map(pr);patch(0xbb6158,p,.213,[r]);patch(0x949c62,r,.204);
   loop(p,.286,.082);loop(r,.284,.066);
   continue;
  }
  const ball=g.kind==='basketball',multi=g.kind==='multi';
  patch(ball?0x549bae:multi?0x5ca68c:0x5a9689,p,.23);loop(p,.29,.075);
  if(p.length!==4)continue;
  if(dist(p[0],p[1])<dist(p[1],p[2]))p.push(p.shift());
  const n=Math.max(1,Math.round(dist(p[0],p[1])/(ball?16.2:29)));
  for(let k=0;k<n;k++){
   const pos=(x,t)=>mix(mix(p[0],p[1],(k+t)/n),mix(p[3],p[2],(k+t)/n),x);
   const bound=(a,b,u,v)=>[pos(a,u),pos(b,u),pos(b,v),pos(a,v)];
   if(ball||multi){
    const r=bound(.055,.945,.064,.936);
    patch(ball&&k%2?0x469d9d:0x9f655e,r,.25);loop(r,.31,.062);
    for(let i of [0,1]){
     const a=.055+i*.89,u=.244+i*.512;
     const lane=bound(a,u,.335,.665);patch(ball?0x71b3bc:0x708b85,lane,.271);loop(lane,.32,.056);
     if(ball){
      const v=pos(.04+i*.92,.5),H=height(...v);
      q.solid(0x635e55,disk(v,.081,6),()=>H+3.63,()=>H-.07);
      const x=pos(.086+i*.828,.44),z=pos(.086+i*.828,.56);
      q.quad(0xdfe0db,V(x,H+3.08),V(z,H+3.08),V(z,H+4.12),V(x,H+4.12));
      line(v,pos(.086+i*.828,.5),3.54,.087,0x635e55);
      loop(disk(pos(.106+i*.788,.5),.245,12),3.27,.038,0xce7451);
     }
    }
    line(pos(.5,.064),pos(.5,.936));loop(disk(pos(.5,.5),1.57),.315,.067);
   }else{loop(bound(.052,.948,.09,.91));line(pos(.5,.09),pos(.5,.91))}
  }
 }
}
// A single pair of open cuts, limited to the two OSM approach rectangles.
// Clip the original terrain and its ground street skin only; do not touch the
// elevated Keelung Road mesh or the surface street passing over the box.
const enabled={value:0},seen=new WeakSet(),state={ready:false,cuts:0,replaced:0};
function cuts(api,axes){
 const terrain=api.manager.scene.getObjectByName('Terrain_Hills')?.material;
 const street=api.manager.district?.roadMat;
 if(!terrain||!street)return false;
 const f=n=>n.toFixed(6);
 const tests=axes.map(({a,u,L})=>'hpDelta=hpXZ-vec2('+a.map(f)+');hpT=dot(hpDelta,vec2('+u.map(f)+'));if(hpT>0.0 && hpT<'+f(L)+' && abs(dot(hpDelta,vec2('+[-u[1],u[0]].map(f)+')))<16.82) discard;').join('\n');
 const base=api.manager.baseMap;
 for(const mat of [terrain,street,base?.groundBaseMat,base?.tileMat,base?.gridHelper?.material,base?.subGridHelper?.material].filter(Boolean)){
  if(seen.has(mat))continue;
  const prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  mat.onBeforeCompile=function(sh,renderer){
    prior.call(this,sh,renderer);
    sh.uniforms.hpOpen=enabled;
    sh.vertexShader='varying vec2 hpXZ;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nhpXZ=(modelMatrix*vec4(transformed,1.0)).xz;');
    sh.fragmentShader='varying vec2 hpXZ;uniform float hpOpen;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(hpOpen>0.5){vec2 hpDelta;float hpT;'+tests+'}');
  };
  mat.customProgramCacheKey=()=>key+'-hp56';mat.needsUpdate=true;seen.add(mat);
 }
 return true;
}
function roads(api,{q,height,project:pr,D}){
 state.ready=false;enabled.value=0;
 const axes=(D.hpRamps||[]).map(row=>{
  const [a,b]=row.map(pr),L=dist(a,b),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];
  return {a,b,L,u};
 });
 if(axes.length!==2||axes.some(t=>!ok(height(...t.a))||!ok(height(...t.b)))||!cuts(api,axes))return 0;
 for(const {a,b,L,u}of axes){
  const pos=(t,x)=>[a[0]+u[0]*t-u[1]*x,a[1]+u[1]*t+u[0]*x];
  const y0=height(...a)+.22,y1=height(...b)+.16;
  const lane=t=>y0+(y1-6.2-y0)*Math.min(1,t/L);
  const V0=(t,x,h=0)=>V(pos(t,x),lane(t)+h);
  const V1=(t,x,h=0)=>V(pos(t,x),height(...pos(t,x))+h);
  const slab=(t,f,x,X,h,c)=>q.quad(c,V0(t,x,h),V0(f,x,h),V0(f,X,h),V0(t,X,h));
  const n=Math.ceil(L/5.7),white=0xf1eee1,slate=0x56606a;
  for(let j=0;j<n;j++){
   const t=L*j/n,f=L*(j+1)/n;
   slab(t,f,-17.12,17.12,0,j>=n-3?0x3c454e:slate);
   slab(t,f,-.58,.58,.24,0x919289);
   for(const s of [-1,1]){
    const x=16.56*s,X=17.11*s;
    q.quad(0xc9c7b9,V0(t,x,-.08),V0(f,x,-.08),V1(f,x,.94),V1(t,x,.94));
    q.quad(0x999e9a,V1(t,X,-.32),V1(f,X,-.32),V1(f,X,.94),V1(t,X,.94));
    q.quad(0xe2dcd1,V1(t,x,.94),V1(f,x,.94),V1(f,X,.94),V1(t,X,.94));
    q.quad(0x85857b,V0(t,.57*s,-.04),V0(f,.57*s,-.04),V0(f,.57*s,.26),V0(t,.57*s,.26));
    for(const d of [.79,16.02])slab(t,f,(d-.085)*s,(d+.085)*s,.042,d<1?0xe5be71:white);
    for(let k=1;k<5;k++){const d=s*(.8+3.05*k);slab(t,t+(f-t)*.50,d-.085,d+.085,.041,white)}
    if(j%3===0&&j>0)q.quad(0x808680,V0(t,x-s*.045,.22),V0(t+.14,x-s*.045,.22),V1(t+.14,x-s*.045,.87),V1(t,x-s*.045,.87));
   }
  }
  const face=(x,X,h,H,t,c)=>q.quad(c,V0(t,x,h),V0(t,X,h),V0(t,X,H),V0(t,x,H));
  face(-16.67,16.67,-.14,5.18,L+.12,0x202932);
  face(-.46,.46,-.15,6.73,L-.26,0xbebeb7);
  face(-17.15,17.15,4.96,6.92,L-.21,0xd3d2c8);
  for(const s of [-1,1]){
   face(s*16.31,s*17.11,-.13,6.89,L-.34,0xb9bcb4);
   face(s*3.2,s*12.45,5.34,6.43,L-.30,0x287564);
   for(let k=0;k<5;k++)face(s*(4.12+1.67*k),s*(4.92+1.67*k),5.74,5.92,L-.335,white);
  }
  slab(L-.21,L+1.29,-17.15,17.15,6.92,0x919994);
  slab(L-.21,L+.18,-16.56,16.56,4.96,0x666d73);
 }
 state.cuts=axes.length;state.ready=true;return 2;
}
function sync(on){enabled.value=on&&state.ready?1:0}
function replace(line){
 if(line.name!=='辛亥路車行地下道'||line.kind!==2||!(line.flags&8)||line.width!==7.5||globalThis.A21DaanData?.hpRamps?.length!==2)return false;
 state.replaced++;return true;
}
globalThis.A21Heping56={draw,landscape,roads,replace,sync,inspect:()=>({...state,active:!!enabled.value})};
})();
