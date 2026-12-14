/* Original A21 exterior study, © OpenStreetMap contributors, ODbL 1.0.
 * Walls, roof sections, windows, louvers, planting and colours are visual estimates.
 * In plan: real courtyard holes and level-dependent outlines; no photo textures.
 */
(()=>{
'use strict';
const tag=b=>b.variant?.startsWith('db-')?b.variant.slice(3):'';
function edges(P,outer,cb){
 const n=P.length;let s=0;
 for(let i=0;i<n;i++){let a=P[i],b=P[(i+1)%n];s+=a[0]*b[1]-a[1]*b[0]}
 const sign=(s<0?-1:1)*(outer?1:-1);
 for(let i=0;i<n;i++){
  const a=P[i],b=P[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
  if(L<.055)continue;
  cb((u,y,d=0)=>[a[0]+dx*u+sign*dz*d/L,y,a[1]+dz*u-sign*dx*d/L],L,a,b)
 }
}
function elevate(b,q,P,L,H,G,n,first,last,outer){
 const k=tag(b);if(!k)return false;
 if(L<.35||H-G<.5)return true;
 const [wall,roof,glass,base,trim]=b.colors;
 const face=(c,a,z,l,h,d=.08,m=0)=>{if(z>a&&h>l)q.quad(c,P(a,l,d),P(z,l,d),P(z,h,d),P(a,h,d),m)};
 const shelf=(c,y,d,t=.105,a=0,z=1)=>{q.quad(c,P(a,y,.012),P(z,y,.012),P(z,y,d),P(a,y,d));face(c,a,z,y-t,y,d)};
 const post=(s,w,y,t,c,d)=>face(c,Math.max(0,s-w/(2*L)),Math.min(1,s+w/(2*L)),y,t,d);
 const bays=(n,w,y,t,c,d)=>{for(let i=0;i<n;i++)post((i+.5)/n,w,y,t,c,d)};
 const regular=k==='store'||k==='workshop', old=k==='works'||k==='office';
 if(regular){
  const storage=k==='store';
  face(trim,0,1,H-.18,H+.01,.07);face(base,0,1,G+.08,G+.49,.063);
  if(L<1.3)return true;
  const N=Math.max(1,Math.round(L/(storage?5.6:6.2)));
  for(let j=0;j<N;j++){
   const u=(j+.5)/N, door=first&&L>=6&&((N>=7&&j%5===2)||(N<7&&j===Math.floor(N/2)));
   const m=Math.min(.36/N,(door?1.76:1.28)/L);
   const a=u-m,z=u+m,t=H-G,y=G+t*(storage?.72:.46),h=G+t*.88;
   if(door){
    const end=G+t*(storage?.65:.79);
    face(base,a-.14/L,z+.14/L,G+.035,end+.17,.073);
    face(0x504d42,a,z,G+.04,end,.086);
    post(u,.075,G+.06,end,trim,.109);
    shelf(trim,end+.20,.25,.11,a-.18/L,z+.18/L)
   }
   if(!door||storage){
    face(glass,a,z,y,h,.089,2);post(u,.061,y,h,trim,.105);
    face(trim,a,z,y-.07,y+.02,.105);
    if(!storage)face(trim,a,z,(y+h)/2,(y+h)/2+.085,.115)
   }
   if(j)post(j/N,.19,G+.44,H-.11,storage?base:trim,.14)
  }
  if(last)shelf(roof,H+.017,.145);return true
 }
 if(old){
  face(trim,0,1,H-.21,H+.07,.114);
  if(L>1.15){
   const count=Math.max(1,Math.round(L/3.42)),dy=(H-G)/n;
   for(let j=0;j<n;j++){
    const y=G+j*dy;
    for(let l=0;l<count;l++){
     const a=(l+.115)/count,z=(l+.885)/count,m=(a+z)*.5;
     const entry=first&&!j&&L>10&&l===Math.floor(count/2);
     const bottom=y+dy*(entry?.04:.245),high=y+dy*.816;
     face(glass,a,z,bottom,high,.076,2);
     face(trim,a,z,bottom-.095,bottom,.127);
     face(trim,a,z,high-dy*.145,high-dy*.145+.064,.118);
     post(m,.077,bottom,high,base,.124);
     if(L/count>2.3){post((m+a)/2,.043,bottom,high,base,.117);post((m+z)/2,.043,bottom,high,base,.117)}
    }
    shelf(trim,y+dy*.86,.24);
    if(!j&&first)face(base,0,1,G+.012,G+.117,.13)
   }
  }
  if(last)shelf(trim,H+.094,.30);
  return true
 }
 const terraced=k==='horizons',glassWall=['glass','studio','horizons'].includes(k);
 const classroom=k==='school',dwelling=k.startsWith('homes');
 const N=Math.max(1,Math.round(L/(terraced?1.89:glassWall?2.22:classroom?3.75:3.38))),dy=(H-G)/n;
 if(glassWall){
  face(glass,0,1,G+.08,H-.054,.054,2);
  for(let j=0;j<n;j++){
   const y=G+j*dy;
   face(terraced?trim:base,0,1,y+.005,y+dy*(terraced?.117:.219),.102);
   face(trim,0,1,y+dy*.86,y+dy*.90,.11);
   if(terraced)shelf(trim,y+dy-.04,.29,.19)
  }
  if(L>1.02)bays(N,terraced?.082:.12,G+.14,H-.08,wall,.148);
  if(first&&L>12)shelf(trim,G+dy*.84,.39,.15);
  if(last)face(trim,0,1,H-.21,H+.08,.13);
  return true
 }
 if(L<1.6)return true;
 for(let j=0;j<n;j++){
  const y=G+j*dy,t=y+dy*.81,h=y+dy*(first&&!j?.105:.29);
  for(let i=0;i<N;i++){
   const a=(i+(classroom?.075:.14))/N,z=(i+(classroom?.925:.86))/N;
   face(glass,a,z,h,t,.071,2);
   if(L/N>2.45)post((a+z)/2,.068,h,t,trim,.107);
   if(dwelling&&j&&i%3===1&&outer&&L>6.9){
    face(base,a,z,h-.08,h+.23,.176);shelf(trim,h+.236,.18,.066,a,z)
   }
  }
  if(classroom||!j||!dwelling)shelf(trim,t+.11,classroom?.25:.154);
  if(classroom)face(base,0,1,y+.12,y+.43,.117)
 }
 if(classroom)bays(Math.max(1,Math.round(L/7.5)),.21,G+.17,H,trim,.169);
 if(last)shelf(trim,H+.083,.16,.19);
 return true
}
function face(b,q,P,L,H,G,low,outer){
 return elevate(b,q,P,L,H,Math.max(G,H-b.height),Math.max(1,Math.min(b.levels||1,40)),true,true,outer)
}
function roof(b,q,H,G){
 if(!tag(b))return false;
 const [wall,col,glass,base,trim]=b.colors;
 if(b.gable&&b.p.length===4){
  const p=b.p.slice(),D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  if(D(p[0],p[1])<D(p[1],p[2]))p.push(p.shift());
  const pt=(u,v,off=0)=>{
   const x=i=>(1-u)*(p[0][i]*(1-v)+p[3][i]*v)+u*(p[1][i]*(1-v)+p[2][i]*v);
   return [x(0),H+.045+Math.min(1-v,v)*2*b.gable+off,x(1)]
  };
  for(const u of [0,1]){
   q.tri(wall,pt(u,0,-.08),pt(u,1,-.08),pt(u,.5));
   const side=u?1.0006:-.0006;
   for(let j=0;j<4;j++){
    const y=.55+j*.125,F=(v,dy)=>{const a=pt(side,v);a[1]=H+y+dy;return a};
    q.quad(base,F(.43,0),F(.57,0),F(.57,.069),F(.43,.069))
   }
  }
  for(const [a,z]of [[0,.5],[.5,1]]){
   q.quad(col,pt(0,a),pt(1,a),pt(1,z),pt(0,z));
   const m=Math.max(2,Math.round(D(p[0],p[1])/2.48));
   for(let j=1;j<m;j++){
    const u=j/m,v=u+.083/D(p[0],p[1]);
    q.quad(0x6e7274,pt(u,a,.026),pt(v,a,.026),pt(v,z,.026),pt(u,z,.026))
   }
  }
  q.quad(0x494d4f,pt(0,.49,.08),pt(1,.49,.08),pt(1,.51,.08),pt(0,.51,.08))
 }
 return true
}
function draw(api,{b,q,ground,top,height,project}){
 if(!tag(b)||!b.parts?.length)return false;
 const [wall,roofColor,glass,base,trim]=b.colors,level0=top-b.height;
 let previous=0,floors=0;
 for(const [index,[h,f,shapes]] of b.parts.entries()){
  const G=level0+previous,T=level0+h,first=index===0,last=index===b.parts.length-1;
  for(const shape of shapes){
   const p=shape.ring.map(project),holes=(shape.holes||[]).map(a=>a.map(project));
   q.polygon(roofColor,p,holes,()=>T);
   for(const r of [p,...holes])edges(r,r===p,(P,L,a,d)=>{
    const Y=v=>first?(height(...v)??ground)-.24:G-.021;
    q.quad(wall,P(0,Y(a)),P(1,Y(d)),P(1,T),P(0,T));
    elevate(b,q,P,L,T,G,Math.max(1,f-floors),first,last,r===p);
    if(tag(b)==='horizons'&&r===p&&L>1.62&&(last||!first)){
     const u=.22/L;
     // Original parapet planting modules. Do not create planters extending over the road.
     q.quad(0x61744c,P(u,G+.37,.27),P(1-u,G+.37,.27),P(1-u,G+.61,.27),P(u,G+.61,.27));
     q.quad(0x77845a,P(u,G+.61,.27),P(1-u,G+.61,.27),P(1-u,G+.61,.11),P(u,G+.61,.11));
    }
   })
  }
  previous=h;floors=f
 }
 return true
}
globalThis.A21DomeBlocks={face,roof,draw};
})();

