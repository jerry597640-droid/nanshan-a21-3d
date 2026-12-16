/* Xinyi street blocks. OSM contributors (ODbL 1.0); schematic finishes and nonpublished dimensions.
 * Building parts are stacked at common elevations, not duplicated as separate buildings.
 */
(()=>{
'use strict';
const supported=new Set('hall trade convention hyatt city mall att movie apple school bank glass stone post blue light'.split(' '));
const type=b=>b.variant?.startsWith('xy-')?b.variant.slice(3):'';
function detail(b,q,pt,L,H,G,floors,first,last,outer){
 const k=type(b);if(!supported.has(k)||!b.colors)return false;
 if(L<.95||H-G<.25)return true;
 const [wall,roof,glass,base,trim]=b.colors;
 const band=(col,a,b,y,t,e=.083,m=0)=>{if(b>a&&t>y)q.quad(col,pt(a,y,e),pt(b,y,e),pt(b,t,e),pt(a,t,e),m)};
 const edge=(c,y,d)=>{q.quad(c,pt(0,y,.014),pt(1,y,.014),pt(1,y,d),pt(0,y,d));band(c,0,1,y-.12,y,d)};
 const n=Math.max(1,Math.min(40,floors)),dh=(H-G)/n;
 const strip=(div,y,t,color,w=.069,e=.105)=>{for(let l=0;l<div;l++){const a=(l+.5)/div;band(color,a-w/L,a+w/L,y,t,e)}};
 const panes=(y,t,div,m=.09,shade=glass)=>{const a=Math.min(.19,.31/L);band(shade,a,1-a,y,t,.06,2);if(L>3.2)strip(div,y,t,trim,m)};
 const clear=L>=2.2;
 // Street-facing ground-storey studies. All glass, metal and stonework
 // stays within 32 cm of the existing wall instead of expanding footprints.
 if(first&&outer&&L>=8&&H-G>=3.8&&['hall','hyatt','trade','movie','att'].includes(k)){
  const hall=k==='hall',arcade=k==='trade'||k==='hyatt',cinema=k==='movie';
  const sill=G+.3,soffit=G+(hall?3.85:arcade?3.4:3.73);
  const tint=hall?0x465465:arcade?0x435866:0x3b515e;
  const line=hall?0xbd8769:arcade?0xbaa383:cinema?0x963a30:0xb5b7ba;
  const nn=Math.max(2,Math.round(L/(hall?3.72:2.58))),s=.24/L;
  for(let j=0;j<nn;j++){
   const left=(j+.08)/nn,right=(j+.92)/nn;
   band(j%3?glass:tint,left,right,sill,soffit,.194,2);
   band(line,left,right,sill-.12,sill,.247);
   band(trim,left,right,soffit-.54,soffit-.46,.243);
   band(trim,left-.043/L,left+.043/L,sill,soffit,.257);
   if(arcade||j%2===0)band(base,(left+right)/2-.035/L,(left+right)/2+.035/L,sill,soffit-.47,.229)
  }
  band(line,s,1-s,soffit,soffit+.24,.31);
  q.quad(base,pt(s,soffit,.12),pt(1-s,soffit,.12),pt(1-s,soffit,.31),pt(s,soffit,.31))
 }
 if(k==='apple'){
  band(glass,0,1,G+.12,H,.093,2);band(trim,0,1,G+.04,G+.17);
  strip(Math.round(L/2.9),G+.12,H-.09,0xb8c9cd,.027,.13);return true
 }
 if(k==='hall'||k==='convention'||k==='city'){
  const hall=k==='hall',city=k==='city',bay=city?3.28:hall?3.65:4.62;
  band(trim,0,1,H-.19,H,.09);
  if(hall)edge(roof,H+.05,.33);else if(L>4)edge(trim,H-.02,.25);
  if(!clear)return true;
  for(let j=0;j<n;j++){
   const y=G+j*dh;const sill=first&&!j?.14:city?.27:.29;
   const top=hall?.78:city?.83:.75;
   band(glass,.024,.976,y+dh*sill,y+dh*top,.057,2);
   band(city?trim:base,0,1,y+dh*top,y+dh*top+.16,.10);
   if(city||L>8)band(trim,0,1,y+dh*sill-.11,y+dh*sill,.111);
  }
  const count=Math.max(1,Math.round(L/bay));
  strip(count,G+.13,H-.08,wall,city?.19:.14,.135);
  if(outer&&first&&L>11){
   const e=G+dh*.87;edge(hall?roof:trim,e,.94);
   strip(Math.max(1,Math.round(L/5.8)),G+.08,e,trim,.22,.31)
  }
  return true;
 }
 if(k==='hyatt'||k==='school'||k==='trade'){
  const trade=k==='trade',hotel=k==='hyatt';
  const div=Math.max(1,Math.round(L/(trade?2.20:hotel?3.25:3.48)));
  if(trade&&G>0&&n<=2&&last){
   if(L>3)for(let y=G+1;y<H-.5;y+=.53)band(base,.03,.97,y,y+.13);
   edge(trim,H-.02,.22);return true;
  }
  if(!clear)return true;
  for(let j=0;j<n;j++){
   const y=G+j*dh;
   const a=y+dh*(first&&!j?.08:trade?.25:hotel?.22:.24),t=y+dh*(hotel?.84:.8);
   band(glass,.022,.978,a,t,.068,2);
   band(trim,0,1,t-.008,t+.125,.145);
   if(trade||k==='school')band(base,0,1,y+.12,y+.27,.108);
   if(k==='school'&&outer&&L>6)edge(trim,a,.42)
  }
  strip(div,G+.09,H,wall,trade?.205:hotel?.355:.218,.15);
  if(L>6)for(let i=1;i<div;i+=hotel?2:4){const p=i/div;band(trim,p-.093/L,p+.093/L,G+.09,H,.21)}
  edge(trade&&last?roof:trim,H+.045,.22);return true;
 }
 if(k==='movie'||k==='mall'||k==='att'){
  const v=k==='movie',att=k==='att';
  const lobby=first?Math.min(H-.5,G+Math.min(6.9,dh*1.35)):G;
  band(last?trim:base,0,1,H-.22,H+.025,.11);
  if(!clear)return true;
  if(first){
   panes(G+.14,lobby,Math.max(1,Math.round(L/2.45)),.078);
   if(outer&&L>7)edge(att?base:trim,lobby+.08,.78)
  }
  if(H-lobby>1.05){
   const count=Math.max(1,Math.round(L/(att?2.6:4.1)));
   strip(count,lobby+.2,H-.19,att?trim:base,att?.046:.033,.107);
   if(v)band(0x964438,0,1,lobby+.12,Math.min(lobby+.60,H-.21),.133);
   for(let j=1;j<n;j++){
    const y=G+j*dh;
    if(y>lobby+.4)band(base,0,1,y-.095,y+.095,.151);
    if((att||v)&&y>lobby+1.33)band(glass,.01,.99,y-1.23,y-.24,.154,2)
   }
   if(outer&&L>14&&H-lobby>4.5){
    const s=.5-Math.min(.28,5.1/L);
    band(0x484c51,s-.006,1-s+.006,lobby+.73,H-.67,.18);
    band(v?0x4f555a:0x647382,s,1-s,lobby+.92,H-.88,.20,2);
   }
  }
  return true;
 }
 if(clear){
  const isGlass=k==='blue'||k==='glass';
  band(glass,.016,.984,G+.16,H-.18,.047,2);
  for(let j=0;j<n;j++){
   const y=G+j*dh;
   band(isGlass?base:wall,0,1,y+.05,y+dh*(isGlass?.2:.27),.096);
   band(trim,0,1,y+.03,y+.14,.104)
  }
  strip(Math.max(1,Math.round(L/(isGlass?2.05:3.70))),G+.19,H,trim,isGlass?.055:.15,.118);
  if(last)edge(trim,H+.06,.22)
 }
 return true;
}
function draw(api,{b,q,ground,top,height,project}){
 const k=type(b);
 if(!supported.has(k)||!b.parts?.length)return false;
 const [wall,roof,glass,base,trim]=b.colors;
 const datum=top-b.height;
 let y1=datum,f1=0;
 for(let ix=0;ix<b.parts.length;ix++){
  const [h,f,shapes]=b.parts[ix],y2=datum+h,first=ix===0,last=ix===b.parts.length-1;
  if(!(y2>y1))continue;
  for(const shape of shapes){
   const p=shape.ring.map(project),holes=(shape.holes||[]).map(a=>a.map(project));
   q.polygon(k==='trade'&&last?0xb2b6b4:roof,p,holes,()=>y2);
   for(const r of [p,...holes]){
    const orient=Math.sign(r.reduce((a,v,j)=>{const w=r[(j+1)%r.length];return a+v[0]*w[1]-w[0]*v[1]},0))||1;
    const sign=(r===p?1:-1)*orient;
    for(let i=0;i<r.length;i++){
     const a=r[i],z=r[(i+1)%r.length],dx=z[0]-a[0],dz=z[1]-a[1],L=Math.hypot(dx,dz);if(L<.004)continue;
     const pt=(u,y,d=0)=>[a[0]+dx*u+sign*dz*d/L,y,a[1]+dz*u-sign*dx*d/L];
     const H=v=>first?(height(...v)??ground)-.22:y1-.015;
     q.quad(wall,pt(0,H(a)),pt(1,H(z)),pt(1,y2),pt(0,y2));
     detail(b,q,pt,L,y2,y1,Math.max(1,f-f1),first,last,r===p)
    }
   }
  }
  y1=y2;f1=f;
 }
 if(k==='apple'){
  q.solid(0xe7e9e5,b.p,()=>top,()=>top-.56);
  q.polygon(0xf0f0e6,b.p,[],()=>top-.56)
 }
 if(k==='hall'&&b.roofRing?.length===4){
  const R=b.roofRing.map(project);
  const P=(u,v,y)=>[0,1].map(i=>(1-u)*((1-v)*R[0][i]+v*R[3][i])+u*((1-v)*R[1][i]+v*R[2][i]));
  const xyz=(u,v,y)=>{const [x,z]=P(u,v);return [x,y,z]};
  // Public glass-roof outline. The arched roof section and rib spacing are visual approximations.
  const crown=(u,v,dy=0)=>xyz(u,v,y1+.11+6.2*Math.pow(Math.max(0,Math.sin(Math.PI*v)),.75)*Math.min(1,u*7,(1-u)*7)+dy);
  const grid=[0,.05,.10,.15,.33,.5,.67,.85,.9,.95,1];
  for(let j=0;j<16;j++){
   const a=j/16,d=(j+1)/16;
   for(let i=1;i<grid.length;i++){
    const x=grid[i-1],z=grid[i];
    q.quad(j%2?0x424f62:0x495972,crown(x,a),crown(z,a),crown(z,d),crown(x,d),2);
    q.quad(0x717f8c,crown(x,a,.045),crown(z,a,.045),crown(z,a+.003,.045),crown(x,a+.003,.045))
   }
   for(let i=1;i<20;i++){
    const x=i/20;
    q.quad(0x869199,crown(x,a,.105),crown(x+.0027,a,.105),crown(x+.0027,d,.105),crown(x,d,.105))
   }
  }
 }
 return true;
}
function face(b,q,pt,L,H,G,low,outer){return detail(b,q,pt,L,H,G,b.levels||4,true,true,outer)}
function roof(b,q,H,G){
 if(type(b)!=='school')return false;
 const r=b.p,edge=b.colors[4],color=b.colors[1];
 for(let j=0;j<r.length;j++){
  const a=r[j],z=r[(j+1)%r.length];
  q.quad(color,[a[0],H,a[1]],[z[0],H,z[1]],[z[0],H+.38,z[1]],[a[0],H+.38,a[1]])
 }
 return true;
}
globalThis.A21XinyiNeighbors={draw,face,roof};
})();
