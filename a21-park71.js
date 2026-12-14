/* Photo 71: A21, public OSM footprints and the school/city/contractor reference links in the panel.
 * Exterior colors, modeled heights and roof equipment are visual studies. */
(()=>{
'use strict';
const vec=(p,y)=>[p[0],y,p[1]];
const L=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const area=r=>r.reduce((s,p,i)=>{const n=r[(i+1)%r.length];return s+p[0]*n[1]-p[1]*n[0]},0);
const split=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
const ysame=y=>()=>y;
function vertex(a,b,s,i,y,d=0){
 const l=L(a,b);
 return [a[0]+(b[0]-a[0])*s+(b[1]-a[1])*d*i/l,y,a[1]+(b[1]-a[1])*s-(b[0]-a[0])*d*i/l];
}
function draw(api,{b,q,ground,top,height,project}){
 if(!b.variant?.startsWith('cs71-'))return false;
 const [shell,roof,glass,base,trim]=b.colors;
 const id=b.variant.slice(5),P=b.p,holes=b.holes||[],isHall=id==='hall';
 const floor=(top-ground)/b.levels;
 const baseY=top-b.height;
 const roofSeg=(p,t)=>q.polygon(roof,p,[],ysame(t));
 const band=(r,lo,hi,col,d=.02)=>{
  const s=Math.sign(area(r));
  for(let i=0;i<r.length;i++){
   const a=r[i],z=r[(i+1)%r.length];if(L(a,z)<.12)continue;
   q.quad(col,vertex(a,z,0,s,lo,d),vertex(a,z,1,s,lo,d),vertex(a,z,1,s,hi,d),vertex(a,z,0,s,hi,d));
  }
 };
 for(const r of [P,...holes])for(let i=0;i<r.length;i++){
  const a=r[i],z=r[(i+1)%r.length];
  q.quad(base,vec(a,height(...a)-.24),vec(z,height(...z)-.24),vec(z,ground+.12),vec(a,ground+.12));
 }
 const defaultWidth=id==='hongyao'?1.52:isHall?3.18:id==='huitai'?2.47:2.85;
 for(let f=0;f<b.levels;f++){
  const bottom=ground+f*floor,hi=bottom+floor;
  const recess=id==='huashan'&&((f>=7&&f<=8)||(f>=12&&f<=13));
  const rings=recess?(b.insetRings||[]).map(r=>r.map(project)):[P];
  if(!rings.length)continue;
  if(recess&&(f===7||f===12))roofSeg(P,bottom-.025);
  if(recess&&(f===8||f===13))roofSeg(P,hi-.020);
  for(const r of rings){
   const s=Math.sign(area(r)),panels=f<(id==='huashan'?4:isHall?2:1)?base:shell;
   for(let i=0;i<r.length;i++){
    const a=r[i],z=r[(i+1)%r.length],len=L(a,z);if(len<.12)continue;
    const at=(t,y,k=.0)=>vertex(a,z,t,s,y,k);
    const plane=(col,l,r,lo,hi,depth)=>q.quad(col,at(l,lo,depth),at(r,lo,depth),at(r,hi,depth),at(l,hi,depth),col===glass?2:0);
    plane(panels,0,1,bottom,hi,0);
    if(id==='huashan'&&f>=4){
     plane(glass,0,1,bottom+floor*.33,bottom+floor*.91,.043);
     plane(trim,0,1,bottom+floor*.92,hi,.075);
    }
    if(isHall&&f>=2&&len>6){
     const hue=f>=7?0x807d77:0x91837a,windowEnd=f>=7?.73:.69;
     plane(hue,.022,.978,bottom+.44,bottom+floor*windowEnd,.036);
    }
    const n=Math.max(1,Math.min(50,Math.round(len/defaultWidth)));
    if(len<1.3)continue;
    for(let j=0;j<n;j++){
     const l=(j+.1)/n,r=(j+.89)/n,mid=(l+r)*.5;
     if(id==='huashan'&&f>=4)plane(j%7===2?0x729fb7:0x4e7c99,l,r,bottom+floor*.34,bottom+floor*.90,.065);
     else plane(glass,l+(r-l)*.14,r-(r-l)*.08,bottom+floor*.27,bottom+floor*.76,.071);
     if(id==='huitai'||isHall||id==='hongyao'){
      const w=(isHall&&f>=5?.13:.073)/len;
      plane(id==='hongyao'?base:trim,mid-w,mid+w,bottom,hi+.01,isHall&&f>=5?.24:.105);
     }else if(f>=4)plane(0xb9cbcf,mid-.032/len,mid+.032/len,bottom+floor*.34,bottom+floor*.90,.09);
    }
   }
  }
 }
 q.polygon(roof,P,holes,ysame(top));
 band(P,top-.30,top+.17,trim,.055);
 if(b.roofAttached?.length)q.solid(base,b.roofAttached.map(project),ysame(top+1.65),ysame(top));
 if(isHall){
  // Existing body envelope with raised roof ribs and thin end trim.
  const longest=P.map((p,i)=>[p,P[(i+1)%P.length]]).sort(([a,b],[c,d])=>L(c,d)-L(a,b))[0];
  const a=longest[0],z=longest[1],sgn=Math.sign(area(P)),ix=(z[1]-a[1])*sgn/L(a,z),iz=(a[0]-z[0])*sgn/L(a,z);
  for(let j=1;j<10;j++){
   const u=[a[0]+(z[0]-a[0])*j/10,a[1]+(z[1]-a[1])*j/10];
   const at=(x,d)=>[u[0]-ix*x+(z[0]-a[0])*d/L(a,z),u[1]-iz*x+(z[1]-a[1])*d/L(a,z)];
   const r=[at(1.3,-.22),at(1.3,.22),at(18,.22),at(18,-.22)];
   q.solid(0xd0c8bd,r,ysame(top+.42),ysame(top+.03));
  }
 }
 return true;
}
function landscape(api,{q,height,project,D}){
 // Mapped grass islands only; preserve native walkways and façades.
 for(const f of D.park71Ground||[]){
  const r=f.ring.map(project),h=(f.holes||[]).map(a=>a.map(project)),points=[r,...h].flat();
  const mesh=(a,b,c,k)=>{
   const ds=[L(a,b),L(b,c),L(c,a)],max=Math.max(...ds);
   if(max>10&&k<9){
    const i=ds.indexOf(max),f=[a,b,c],x=f[i],y=f[(i+1)%3],z=f[(i+2)%3],m=split(x,y);
    mesh(x,m,z,k+1);mesh(m,y,z,k+1);
   }else q.tri(0x7f9864,...[a,b,c].map(p=>vec(p,height(...p)+.11)));
  };
  for(const [a,b,c]of api.triangulate(r,h))mesh(points[a],points[b],points[c],0);
 }
}
globalThis.A21Park71={draw,landscape};
})();
