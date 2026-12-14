/* 辛亥三段：依現況重建，不把照片中的舊黎元大樓覆蓋在停車場。
 * Exterior silhouettes © OpenStreetMap contributors (ODbL); Taipei City public sources in A21DaanData.
 * No imported textures, surveyed dimensions, internal plant details or substitute road decks. */
(()=>{'use strict';
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),V=([x,z],y)=>[x,y,z];
const sign=p=>Math.sign(p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+(x-p[0][0])*(v-p[0][1])-(u-p[0][0])*(z-p[0][1])},0))||1;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function draw(api,{b,q,ground,groundAt,top,project:pr,rect}){
 if(!b.variant?.startsWith('wl-'))return false;
 const K=b.variant.slice(3),base=top-b.height,g=p=>{const h=groundAt(...p);return (Number.isFinite(h)?h:ground)-.24};
 const wall=(p,Y,c)=>{for(let i=0;i<p.length;i++){
  const a=p[i],e=p[(i+1)%p.length],n=Math.max(1,Math.ceil(dist(a,e)/5));
  for(let k=0;k<n;k++){const u=mix(a,e,k/n),v=mix(a,e,(k+1)/n);q.quad(c,V(u,g(u)),V(v,g(v)),V(v,Y),V(u,Y))}
 }};
 if(K==='shade'){
  q.solid(0xc6bdb0,b.p,()=>top,()=>top-.32);
  let last;
  for(const u of b.p){if(last&&dist(last,u)<2)continue;last=u;
   q.solid(0x797874,rect(u,.23,.23),()=>top-.31,g)}
  return true;
 }
 if(K==='roof'||K==='silhouette'){
  wall(b.p,top,K==='roof'?0xc4c1b9:0x89747b);
  q.polygon(K==='roof'?0xdddcd3:0x7a7270,b.p,[],()=>top);
  if(K==='roof'){
   const p=b.cap.map(pr);
   if(dist(p[0],p[1])<dist(p[1],p[2]))p.push(p.shift());
   const X=(s,t,h)=>V(mix(mix(p[0],p[1],s),mix(p[3],p[2],s),t),top+h);
   for(let j=0;j<3;j++){
    const x=j/3,y=(j+1)/3;
    q.quad(0xebe9dd,X(0,x,.02),X(1,x,.02),X(1,y,.55),X(0,y,.55));
    q.quad(0xa8a79d,X(0,y,.01),X(1,y,.01),X(1,y,.55),X(0,y,.55));
    for(let i=0;i<2;i++)q.tri(0xc5c3bd,X(i,x,.02),X(i,y,.02),X(i,y,.55));
    for(let i=1;i<13;i++)q.quad(0xc3c4c1,X(i/13,x,.04),X(i/13+.002,x,.04),X(i/13+.002,y,.57),X(i/13,y,.57));
   }
  }
  return true;
 }
 const temple=K==='temple',yang=K==='yang',xing=K==='xing',pale=0xe0dbcb,glass=0x45515a,sand=0xd7c39c;
 function piece(p,holes,n,Y){
  q.polygon(temple?0xa85444:0xbcbab0,p,holes,()=>Y);
  wall(p,Y,temple?0xdec39d:yang?0xa69c8e:0xc8c4bb);
  for(const r of holes)wall(r,Y,0x858581);
  const h=Y-base,sg=sign(p);
  for(let i=0;i<p.length;i++){
   const a=p[i],e=p[(i+1)%p.length],l=dist(a,e);if(l<2)continue;
   const nx=sg*(e[1]-a[1])/l,nz=-sg*(e[0]-a[0])/l;
   const M=(s,y,d=0)=>[a[0]+s*(e[0]-a[0])+d*nx,base+y,a[1]+s*(e[1]-a[1])+d*nz];
   const box=(c,x,X,y,H,d=.04,depth=0)=>{
    if(y>=H||x>=X)return;
    q.quad(c,M(x,y,d),M(X,y,d),M(X,H,d),M(x,H,d));
    if(!depth)return;
    for(const u of [x,X])q.quad(c,M(u,y,d),M(u,y,d-depth),M(u,H,d-depth),M(u,H,d));
    for(const k of [y,H])q.quad(c,M(x,k,d),M(x,k,d-depth),M(X,k,d-depth),M(X,k,d));
   };
   const front=nx<-.55&&nz<-.5,side=nx>.5&&nz<-.5;
   if(temple){
    box(0x99493a,.025,.975,.10,.63);box(0xc7734b,.01,.99,h-.53,h,.15,.16);
    const n=Math.ceil(l/4.3);
    for(let j=0;j<n;j++){
     box(0x704038,(j+.13)/n,(j+.87)/n,.62,h-1.4);
     box(0xb04532,(j+.02)/n,(j+.10)/n,.15,h-.2,.16,.16);
    }
    continue;
   }
   if(l<4.2)continue;
   const grid=Math.ceil(l/4.8);
   for(let f=0;f<n;f++){
    const y=f*h/n;
    box(glass,.015,.985,y+.41,y+.87*h/n,.065);
    for(let j=0;j<grid;j++)box(0xb2afa9,(j+.03)/grid,(j+.13)/grid,y,y+h/n,.15,.11);
    box(pale,.01,.99,y+h/n-.27,y+h/n,.29,.29);
   }
   if(n===1)continue;
   // Jingyang: pale perforated screen on the northwest face, top glazing and cantilevered eave.
   if(yang&&front&&l>20){
    box(sand,.015,.94,h*.245,h*.817,.72,.72);
    for(let j=0;j<14;j++)for(let k=0;k<2;k++){
     const x=.053+j*.065,y=h*(.315+k*.225+.098*(j%2)),w=(j%3===0?.28:.41);
     box(0x403e40,x-w/l,x+w/l,y-w,y+w,.733);
    }
    for(let j=0;j<22;j++)box(0x8a928f,.025+j*.043,.029+j*.043,h*.822,h-.53,.19);
    box(0x737274,0,1,h-.44,h+.13,1.42,1.44);
   }else if(xing&&front&&l>20){
    box(0xd8d6cb,.07,.49,h*.21,h,.53,.54);
    for(let j=0;j<5;j++)for(let k=0;k<3;k++){
     const x=.105+j*.08,y=h*(.325+k*.225+.06*(j%2));
     box(0x736f68,x-.24/l,x+.24/l,y-.29,y+.29,.544);
    }
    box(0xe4d2ab,.018,.985,h+.26,h+.70,1.16,1.17);
    for(let j=0;j<4;j++)box(0x56534d,.5+.147*j,.506+.147*j,h-.24,h+.34,.85,.20);
   }
   if(l>8&&(side||front||nx<-.55)){
    const a=front?(xing?.49:.941):.02,u=Math.ceil((.985-a)*l/(xing?.86:1.09));
    for(let j=0;j<u;j++){
     const x=a+(.985-a)*j/u,c=(xing?[0x947660,0x908983,0x725f54,0x9e835d,0x717979]:[0x705c50,0x8f7566])[j%(xing?5:2)];
     const dx=.146/l;
     q.quad(c,M(x,h*.235,.28),M(x+dx,h*.235,.64),M(x+dx,h-.44,.64),M(x,h-.44,.28));
     box(c,x+dx,x+dx+.10/l,h*.235,h-.44,.64);
    }
   }
  }
 }
 if(b.wlParts?.length)for(const t of b.wlParts)piece(t.ring.map(pr),(t.holes||[]).map(r=>r.map(pr)),t.n,base+b.height*t.n/b.levels);
 else piece(b.p,b.holes||[],b.levels,top);
 if(temple)for(const [i,c]of b.caps.entries()){
  const p=c.map(pr),high=i?1.76:2.81;
  const pt=(s,t)=>V(mix(mix(p[0],p[1],s),mix(p[3],p[2],s),t),top+.1+high*(1-Math.abs(2*t-1))**1.3+.45*(2*s-1)**6);
  for(let j=0;j<8;j++)for(let k=0;k<8;k++){
   const u=j/8,v=(j+1)/8,x=k/8,y=(k+1)/8;
   q.quad(i?0x628c9a:0xb85341,pt(u,x),pt(v,x),pt(v,y),pt(u,y));
   if(k===0||k===7){const t=k?1:0;const a=pt(u,t),b=pt(v,t);q.quad(0x844939,a,b,[b[0],top,b[2]],[a[0],top,a[2]])}
   if(j===0||j===7){const s=j?1:0;const a=pt(s,x),b=pt(s,y);q.quad(0xc77c51,a,b,[b[0],top,b[2]],[a[0],top,a[2]])}
  }
 }
 return true;
}
function landscape(api,{q,height,project:pr,D}){
 const h=(p,y=0)=>height(...p)+y,at=(p,y)=>V(p,h(p,y)),valid=p=>Number.isFinite(h(p));
 function paint(a,b,c,shade,y,n){
  if(n>0&&Math.max(dist(a,b),dist(b,c),dist(c,a))>8){
   const m=mix(a,b,.5),w=mix(b,c,.5),t=mix(a,c,.5);
   paint(a,m,t,shade,y,n-1);paint(b,w,m,shade,y,n-1);paint(c,t,w,shade,y,n-1);paint(m,t,w,shade,y,n-1);
  }else q.tri(shade,at(a,y),at(b,y),at(c,y));
 }
 function band(a,b,w,y0,y1,c){
  const d=dist(a,b);if(d<.01)return;
  const u=w*.5*(b[1]-a[1])/d,v=w*.5*(a[0]-b[0])/d;
  q.quad(c,at([a[0]+u,a[1]+v],y0),at([b[0]+u,b[1]+v],y1),at([b[0]-u,b[1]-v],y1),at([a[0]-u,a[1]-v],y0));
 }
 for(const g of D.wolongGround||[]){
  if(g.kind==='trees'){
   for(const [i,pt]of g.points.entries()){
    const p=pr(pt);if(!valid(p))continue;
    const r=2.05+(i*7%11)*.095,y=h(p),t=y+r*1.59,c=[0x59765a,0x687f52,0x4c6950,0x5b7350][i%4];
    const ring=(r,y,j)=>[p[0]+r*Math.cos(j*Math.PI/3),y,p[1]+r*Math.sin(j*Math.PI/3)];
    for(let j=0;j<6;j++){
     q.quad(0x70634e,ring(.16,y-.3,j),ring(.16,y-.3,j+1),ring(.14,t,j+1),ring(.14,t,j));
     const a=ring(r,t,j),b=ring(r,t,j+1);q.tri(c,a,b,V(p,t+r*1.38));q.tri(c,a,b,V(p,t-r*.81));
    }
   }
  }else if(g.kind==='walk'){
   const p=g.pts.map(pr);if(!p.every(valid))continue;
   const lift=k=>.27+.94*Math.sin(k*Math.PI/(p.length-1));
   for(let j=1;j<p.length;j++)band(p[j-1],p[j],1.83,lift(j-1),lift(j),0xbda886);
  }else{
   const p=g.ring.map(pr),holes=(g.holes||[]).map(x=>x.map(pr)),all=[p,...holes].flat();
   if(!all.every(valid))continue;
   const lot=g.kind==='lot',pond=g.kind==='pond';
   for(const [i,j,k]of api.triangulate(p,holes))paint(all[i],all[j],all[k],lot?0x737579:pond?0x638f93:0x8e9d74,lot?.186:pond?.13:.083,3);
   if(lot)for(const [a,b]of g.stalls)band(pr(a),pr(b),.118,.29,.29,0xe5e0cc);
  }
 }
}
globalThis.A21Wolong61={draw,landscape};
})();
