/* 萬芳交流道，A21 既有畫布及高架。© OSM contributors, ODbL.
   Shi et al. (2023), East Asian Buildings via Overture (2026-11-18);
   simplified & road-clipped footprints, https://zenodo.org/records/8174931
   https://creativecommons.org/licenses/by/4.0/ . Facade, trees & posts estimated. */
(()=>{'use strict';
const pt=(p,y)=>[p[0],y,p[1]],mid=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const stats={green:0,trees:0,edges:0,studs:0};
function draw(api,{b,q,height,top}){
 if(b.variant!=='mz68-house')return false;
 const r=b.p,[wall,roof,glass,base,trim]=b.colors;
 const sign=Math.sign(r.reduce((sum,a,i)=>{let t=r[(i+1)%r.length];return sum+a[0]*t[1]-t[0]*a[1]},0));
 const y=top-b.height,n=b.levels;
 const pitch=r.length===4&&n<6;
 if(pitch){
  const d=len(r[0],r[1])>len(r[1],r[2])?1:0,f=i=>r[(i+d)%4];
  const c1=pt(mid(f(0),f(1)),top+1.05),c2=pt(mid(f(2),f(3)),top+1.05);
  q.tri(trim,pt(f(0),top),pt(f(1),top),c1);q.tri(trim,pt(f(2),top),pt(f(3),top),c2);
  q.quad(roof,pt(f(1),top),pt(f(2),top),c2,c1);q.quad(roof,pt(f(3),top),pt(f(0),top),c1,c2);
 }else q.polygon(roof,r,b.holes,()=>top);
 for(let i=0;i<r.length;i++){
  const a=r[i],z=r[(i+1)%r.length],L=len(a,z);if(L<.06)continue;
  const dx=(z[0]-a[0])/L,dz=(z[1]-a[1])/L;
  const at=(s,h,d=0)=>[a[0]+s*dx+sign*dz*d,h,a[1]+s*dz-sign*dx*d];
  const band=(c,l,u,bt,tp,depth)=>q.quad(c,at(l,bt,depth),at(u,bt,depth),at(u,tp,depth),at(l,tp,depth),c===glass?2:0);
  const k=Math.max(1,Math.ceil(L/2.6));
  for(let j=0;j<k;j++){
   let l=L*j/k,u=L*(j+1)/k;
   const foot=t=>at(t,Math.min(y,height(a[0]+dx*t,a[1]+dz*t))-.42);
   q.quad(base,foot(l),foot(u),at(u,y+.58),at(l,y+.58));
  }
  band(wall,0,L,y+.58,top,0);
  band(trim,0,L,top-.26,top+.015,.07);
  if(L<2.7)continue;
  const count=Math.max(1,Math.floor(L/3.25)),w=L/count;
  for(let j=0;j<n;j++){
   const t=y+3.1*j;
   if(j>0)band(trim,0,L,t-.13,t+.08,.065);
   for(let h=0;h<count;h++){
    const l=h*w+.21*w,u=(h+.79)*w;
    band(glass,l,u,t+.90,t+2.49,.042);
    band(trim,.5*(l+u)-.042,.5*(l+u)+.042,t+.90,t+2.49,.06);
    if(j>0&&L>9&&h%3===1){
     q.quad(base,at(l,t+.38),at(u,t+.38),at(u,t+.38,.45),at(l,t+.38,.45));
     band(trim,l,u,t+.36,t+.95,.45);
     for(const x of [l,u])q.quad(trim,at(x,t+.36),at(x,t+.36,.45),at(x,t+.95,.45),at(x,t+.95));
    }
   }
  }
 }
 return true;
}
function landscape(api,{q,height,project,D}){
 stats.green=stats.trees=0;
 const colors={woods:0x55794d,grass:0x9da869,park:0x709351,meadow:0x9ea962};
 const at=a=>pt(a,height(...a)+.106);
 function patch(c,a,b,d,depth){
  const ab=len(a,b),bd=len(b,d),da=len(d,a),L=Math.max(ab,bd,da);
  if(depth<=0||L<6.3){q.tri(c,at(a),at(b),at(d));return}
  if(L===bd)[a,b,d]=[b,d,a];else if(L===da)[a,b,d]=[d,a,b];
  const m=mid(a,b);
  patch(c,a,m,d,depth-1);patch(c,m,b,d,depth-1);
 }
 for(const s of D.mzGround||[]){
  const r=s.ring.map(project),holes=s.holes.map(h=>h.map(project)),v=[r,...holes].flat();
  if(!v.every(a=>Number.isFinite(height(...a))))continue;
  for(const [i,j,k]of api.triangulate(r,holes))patch(colors[s.kind],v[i],v[j],v[k],11);
  stats.green++;
  for(const [x,z,h] of s.trees){
   const p=project([x,z]),y=height(...p);if(!Number.isFinite(y))continue;
   const cap=pt(p,y+h),low=pt(p,y+h*.17),t=Math.round(10*h);
   const w=Math.min(3.9,h*.49);
   const c=[0x3f694b,0x4e7654,0x597e4c,0x446c4a][t%4];
   const crown=i=>[p[0]+w*Math.cos(i*1.256637+t),y+.49*h,p[1]+w*Math.sin(i*1.256637+t)];
   for(let i=0;i<5;i++){const a=crown(i),b=crown(i+1);q.tri(c,a,cap,b);q.tri(c,a,b,low)}
   q.quad(0x6e5941,[p[0]-.16,y-.2,p[1]],[p[0]+.16,y-.2,p[1]],[p[0]+.16,y+.44*h,p[1]],[p[0]-.16,y+.44*h,p[1]]);
   q.quad(0x6e5941,[p[0],y-.2,p[1]-.16],[p[0],y-.2,p[1]+.16],[p[0],y+.44*h,p[1]+.16],[p[0],y+.44*h,p[1]-.16]);stats.trees++;
  }
 }
 return stats.green;
}
function roads(api,{q,height,project,D,old}){
 stats.edges=stats.studs=0;
 const match=globalThis.A21Street3D?.roadIndex?.((old||[]).filter(r=>r.kind===0&&!(r.flags&15)&&r.pts?.some(([x,z])=>x>1160&&x<1800&&z>3000&&z<3990)));
 if(!match)return 0;
 for(const s of D.mzStuds||[]){
  let placed=0;
  for(const [a,b,p] of s.pts){
   const A=project(a),B=project(b);
   if(!match(A,B,false,11))continue;
   const [x,z]=project(p),y=height(x,z);if(!Number.isFinite(y))continue;
   for(const [col,t,u]of [[0xe2e1d7,-.22,.99],[0x414748,.99,1.32],[0xf8b949,1.32,1.51]]){
    const ring=[[x-.115,z-.115],[x+.115,z-.115],[x+.115,z+.115],[x-.115,z+.115]];
    q.solid(col,ring,()=>y+u,()=>y+t);
   }
   placed++;stats.studs++;
  }
  if(placed)stats.edges++;
 }
 return stats.edges;
}
globalThis.A21Muzha68={draw,landscape,roads,inspect:()=>({...stats})};
})();
