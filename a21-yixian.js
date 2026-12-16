/* Yixian Park, Taipei. Original native geometry from documented exterior appearance.
   OpenStreetMap contributors (ODbL): historic pavilion, annex, park boundary, gate. */
(()=>{
'use strict';
const data={"ring":[[121.520023,25.0475085],[121.5200604,25.0475017],[121.520091,25.0476408],[121.520232,25.0476154],[121.5202489,25.0476921],[121.5201068,25.0477177],[121.5201222,25.0477876],[121.5201392,25.0478651],[121.5201624,25.047861],[121.5201718,25.0479041],[121.5201122,25.0479149],[121.520071,25.0477274],[121.5200469,25.0476174],[121.520023,25.0475085]],"gate":[121.5202482,25.0475347],"park":[[121.5196613,25.0475099],[121.5196889,25.0474871],[121.5200952,25.0474076],[121.5202202,25.0474625],[121.5202482,25.0475347],[121.5204146,25.0478968],[121.5203516,25.0479519],[121.5198193,25.0480416],[121.5197541,25.0480121],[121.5196613,25.0475099]]},gov='https://www.travel.taipei/zh-tw/attraction/details/1733',park='https://pwd.gov.taipei/News_Content.aspx?n=5C3C29C78077C93E&s=A0629A5140D8D8A5&sms=72544237BBE4C5F6',culture='https://miniculturaltrips.gov.taipei/News_Content.aspx?n=0E170AD95646630E&s=E0B87D33AFD0E7DA&sms=DC4BFB02CE861520';
const sources=[gov,park,culture,'https://www.openstreetmap.org/way/205578322','https://www.openstreetmap.org/way/461351879','https://www.openstreetmap.org/way/461351880','https://www.openstreetmap.org/way/1015825003'];
const views=[
 {id:'yixian-overview',button:'逸仙公園',name:'逸仙公園｜史蹟館與江南庭園',point:[121.519993,25.047708],d:69,approach:[-.78,1.02],targetAbove:1.0,source:gov,note:'同一張 A21 地圖，依公開輪廓與市府照片重建外觀示意，保留周邊車站、市民大道和中山北路。'},
 {id:'yixian-house',button:'梅屋敷',name:'梅屋敷｜黑瓦、格窗與日式迴廊',point:[121.519979,25.047855],d:19,approach:[-.17,1.32],targetAbove:2.1,source:culture,note:'現址日式紀念館，暗色理想瓦、格窗和庭園走廊以近似尺寸與材質呈現，不是測繪模型。'},
 {id:'yixian-pond',button:'庭園曲橋',name:'逸仙公園｜水池、曲橋與涼亭',point:[121.519799,25.047615],d:21,approach:[.47,1.05],targetAbove:.8,source:park,note:'沿用 OpenStreetMap 水池及人行曲橋；水位、欄杆、石岸和亭頂比例為示意。'},
 {id:'yixian-gate',button:'入口牌樓',name:'逸仙公園｜中山北路入口牌樓',point:data.gate,d:13,approach:[.90,.22],targetAbove:1.8,source:culture,note:'公園入口依公開位置，屋面與紅柱配色參考市府影像，未套用照片紋理。'}
];
const corridor={id:'osm-461351879',name:'逸仙公園｜日式迴廊與附屬館舍',style:'historic',height:3.05,levels:1,variant:'yixian-corridor',ring:data.ring,source:'https://www.openstreetmap.org/way/461351879',note:'日式迴廊與附屬館舍依公開輪廓復原外觀；高度、窗格及屋瓦為視覺推估。'};
const hero=new Set(['osm-461351880','osm-461351879','park-pavilion']);
function adapt(D){
 if(!D)return D;
 const old=D.buildings||[];
 return {...D,buildings:old.some(t=>t.id===corridor.id)?old:[...old,corridor]};
}
const C={wall:0x594036,wood:0x6a453a,red:0x743f33,base:0xa79a83,wallLight:0x9d7c62,shade:0x302d2a,light:0xb3b2a0,roof:0x383b3d,rib:0x4c4e50,ridge:0x292d31,water:0x516e63,rail:0x999282,dark:0x655b4e,rock:0x7b8173};
const G=p=>[p[0],p[2]],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const pos=(p,y)=>[p[0],y,p[1]];
function slope(q,A,B,D,E,n,tone=C.roof){
 q.quad(tone,A,B,D,E);
 for(let i=0;i<n;i++){
  const a=(i+.25)/n,b=(i+.52)/n,up=p=>[p[0],p[1]+.019,p[2]];
  q.quad(C.rib,up(mix(A,B,a)),up(mix(A,B,b)),up(mix(E,D,b)),up(mix(E,D,a)));
 }
}
function wall(q,p,g,h,c,fen){
 const s=p.reduce((r,a,j)=>{const b=p[(j+1)%p.length];return r+(a[0]-p[0][0])*(b[1]-p[0][1])-(b[0]-p[0][0])*(a[1]-p[0][1]);},0)>0?1:-1;
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<.08)continue;
  const f=(x,y,k=0)=>[a[0]+x*dx/L+s*k*dz/L,y,a[1]+x*dz/L-s*k*dx/L];
  const pane=(color,x,X,y,Y,k)=>q.quad(color,f(x,y,k),f(X,y,k),f(X,Y,k),f(x,Y,k));
  q.quad(C.base,f(0,g(...a)-.15),f(L,g(...b)-.15),f(L,h-2.79),f(0,h-2.79));pane(c,0,L,h-2.79,h,0);
  for(const y of [h-2.78,h-2.56,h-.27])pane(C.shade,0,L,y,y+.07,.025);
  if(!fen||L<1.5) continue;
  const n=Math.round(L/1.5);
  for(let j=0;j<n;j++){
   const u=j*L/n,v=(j+1)*L/n,w=v-u;
   pane(C.shade,u+.11,v-.11,h-2.51,h-.43,.055);
   pane(C.light,u+.19,v-.19,h-2.40,h-.51,.062);
   for(const y of [h-2.4,h-1.6,h-.95,h-.56])pane(C.wood,u+.13,v-.13,y,y+.039,.070);
   for(let k=0;k<=5;k++){const x=u+.18+(w-.36)*k/5;pane(C.wood,x,x+.039,h-2.39,h-.52,.078);}
   pane(C.shade,Math.min(L-.04,u+.005),Math.min(L,u+.084),h-2.76,h-.25,.081);
  }
 }
}
function roofMain(q,b,top,project){
 // Principal hip roof measured visually against the fixed mapped exterior; small recess remains under the eave.
 const [x,z]=project([121.5199836,25.0478585]),A=.206;
 const f=(a,t,h)=>[x+a*Math.cos(A)-t*Math.sin(A),top+h,z+a*Math.sin(A)+t*Math.cos(A)];
 const E=[f(-10.65,-5.23,-.13),f(10.65,-5.23,-.13),f(10.65,5.23,-.13),f(-10.65,5.23,-.13)],L=f(-6.04,0,2.50),R=f(6.04,0,2.50);
 for(const [a,b,x,y] of [[E[0],E[1],R,L],[E[2],E[3],L,R]]){
  const A=mix(a,y,.43),B=mix(b,x,.43);A[1]-=.09;B[1]-=.09; // shallow roof pitch change near eaves
  slope(q,a,b,B,A,68);slope(q,A,B,x,y,68,0x404245);
 }
 for(const [a,b,r] of [[E[3],E[0],L],[E[1],E[2],R]]){
  q.tri(C.roof,a,b,r);
  for(let i=0;i<29;i++){const a0=mix(a,b,(i+.32)/29),b0=mix(a,b,(i+.63)/29);a0[1]+=.014;b0[1]+=.014;const a1=mix(a0,r,.64),b1=mix(b0,r,.64);a1[1]+=.015;b1[1]+=.015;q.quad(C.rib,a0,b0,b1,a1);}
 }
 q.solid(C.ridge,[G(f(-6.33,-.13,0)),G(f(6.33,-.13,0)),G(f(6.33,.13,0)),G(f(-6.33,.13,0))],()=>top+2.70,()=>top+2.48);
 for(let i=0;i<4;i++){const a=E[i],b=E[(i+1)%4];q.quad(C.wood,a,b,[b[0],b[1]-.19,b[2]],[a[0],a[1]-.19,a[2]]);}
}
function draw(api,{b,q,ground,top,height,project}){
 if(!hero.has(b.id))return false;
 if(b.id==='osm-461351880'){wall(q,b.p,height,top,C.wall,true);roofMain(q,b,top,project);return true}
 const p=b.p,c=b.c;
 if(b.id==='osm-461351879'){
  wall(q,p,height,top,C.wall,true);
  // Ridge lines are restricted to the shape; the source includes the east wing.
  const a=project([121.5200432,25.047506]),bb=project([121.520142,25.047909]),d=project([121.520240,25.047654]);
  const to=(u,v,w)=>{const x=v[0]-u[0],z=v[1]-u[1],l=x*x+z*z,t=Math.max(0,Math.min(1,((w[0]-u[0])*x+(w[1]-u[1])*z)/l));return Math.hypot(w[0]-u[0]-t*x,w[1]-u[1]-t*z)};
  const inside=(x,z)=>{let n=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)n=!n}return n};
  const ridge=v=>Math.max(0,1-Math.min(to(a,bb,v),to(project([121.520097,25.047678]),d,v))/2.25);
  const yu=(v,e)=>pos(v,top+e);
  // Base roof uses known outline; fine rolled roofing tiles cross it only where interior.
  q.polygon(C.roof,p,[],()=>top);
  for(const [A,B] of [[a,bb],[project([121.520098,25.047677]),d]]){
   const L=Math.hypot(B[0]-A[0],B[1]-A[1]),dx=(B[1]-A[1])/L,dz=(A[0]-B[0])/L;
   for(let k=0;k<Math.floor(L/.44);k++){
    const r0=mix(A,B,k*.44/L),r1=mix(A,B,(k+.99)*.44/L);
    for(const side of [-1,1])for(let j=0;j<4;j++){
      const f=(v,t)=>[v[0]+dx*t*side,v[1]+dz*t*side],P=[f(r0,j*.53),f(r1,j*.53),f(r1,(j+1)*.53),f(r0,(j+1)*.53)];
      if(P.every(v=>inside(...v)))q.quad(k%3===0?C.rib:C.roof,...P.map(v=>yu(v,.015+ridge(v)*.70)));
    }
   }
  }
  return true
 }
 q.polygon(C.base,p,[],()=>ground+.15);
 const roof=p.map(a=>mix(c,a,1.04)),e=(v,i)=>pos(v,top+(i%2)*.05);
 for(let i=0;i<roof.length;i++){
  const a=roof[i],z=roof[(i+1)%roof.length],r=mix(c,a,.78),s=mix(c,z,.78),k=mix(c,a,.23),t=mix(c,z,.23);
  slope(q,e(a,i),e(z,(i+1)%p.length),pos(s,top+.12),pos(r,top+.12),12);
  slope(q,pos(r,top+.12),pos(s,top+.12),pos(t,top+1.41),pos(k,top+1.41),11);
  q.tri(C.ridge,pos(k,top+1.41),pos(t,top+1.41),pos(c,top+1.66));
  const post=mix(c,a,.82);box(q,post,.19,.19,height(...post)-.08,top+.04,C.red);
 }
 return true
}
function box(q,p,w,l,a,b,c,ang=0){
 const r=[[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]].map(([x,z])=>[p[0]+x*Math.cos(ang)-z*Math.sin(ang),p[1]+x*Math.sin(ang)+z*Math.cos(ang)]);
 q.solid(c,r,()=>b,()=>a)
}
function waterwork({q,height,pond,walk}){
 if(pond.length<3||pond.some(a=>!Number.isFinite(height(...a))))return false;
 const h=Math.min(...pond.map(a=>height(...a)))+.099;
 if(!Number.isFinite(h))return false;
 q.polygon(C.water,pond,[],()=>h,2);
 for(let i=0;i<pond.length;i++){
  const a=pond[i],b=pond[(i+1)%pond.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.12)continue;
  const n=Math.ceil(l/.63),dx=(b[1]-a[1])*.18/l,dz=(a[0]-b[0])*.18/l;
  for(let j=0;j<n;j++){
   const p=mix(a,b,(j+.018)/n),r=mix(a,b,(j+.982)/n),g=(v,s)=>[v[0]+dx*s,v[1]+dz*s];
   q.solid([0x818478,0x959385,C.rock][(i+j)%3],[g(p,-1),g(r,-1),g(r,1),g(p,1)],v=>Math.max(h+.051,height(...v)+.089+(i%3)*.017),()=>h-.13)
  }
 }
 for(let i=1;i<walk.length;i++){
  const a=walk[i-1],b=walk[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),w=.78;if(L<.13)continue;
  const e=t=>.19+.40*Math.sin(Math.PI*t/(walk.length-1)),f=(p,t,s,y)=>[p[0]+(b[1]-a[1])/L*w*s,Math.max(h,height(...p))+e(t)+y,p[1]-(b[0]-a[0])/L*w*s];
  q.quad(C.base,f(a,i-1,-1,0),f(b,i,-1,0),f(b,i,1,0),f(a,i-1,1,0));
  for(const s of [-1,1]){
   q.quad(C.dark,f(a,i-1,s,-.16),f(b,i,s,-.16),f(b,i,s,.02),f(a,i-1,s,.02));
   for(const y of [.36,.61])q.quad(C.rail,f(a,i-1,s,y),f(b,i,s,y),f(b,i,s,y+.08),f(a,i-1,s,y+.08));
   const m=Math.ceil(L/.72);
   for(let j=0;j<m;j++){
    const t=(j+.18)/m,p=mix(a,b,t),v=f(p,i-1+t,s,0);box(q,G(v),.095,.095,v[1],v[1]+.72,C.rail);
   }
  }
 }
 return true;
}
function entrance(api,{q,height,project}){
 // Move only the narrow entrance eave behind the archived access node, not on the street pavement.
 const a=project(data.gate),east=project([121.5204146,25.0478968]),dx=east[0]-a[0],dz=east[1]-a[1],l=Math.hypot(dx,dz),x=dx/l,z=dz/l;
 const origin=[a[0]+z*1.32,a[1]-x*1.32],at=(u,v)=>[origin[0]+x*u+z*v,origin[1]+z*u-x*v],g=(height(...at(-2.15,0))+height(...at(2.15,0)))/2;
 if(!Number.isFinite(g))return 0;
 const y=(u,v,h)=>pos(at(u,v),g+h),ang=Math.atan2(z,x);
 for(const t of [-2.14,2.14]){
  box(q,at(t,0),.52,.54,g-.25,g+.38,C.base,ang);box(q,at(t,0),.32,.32,g+.34,g+3.55,C.red,ang);
 }
 box(q,at(0,0),5.3,.34,g+2.96,g+3.53,C.red,ang);
 box(q,at(0,-.19),2.28,.15,g+2.99,g+3.42,C.shade,ang);
 for(const s of [-1,1]){
  slope(q,y(-3.02,.82*s,3.53),y(3.02,.82*s,3.53),y(2.85,.30*s,3.77),y(-2.85,.30*s,3.77),29,0x54644b);
  slope(q,y(-2.85,.30*s,3.77),y(2.85,.30*s,3.77),y(2.70,0,4.12),y(-2.70,0,4.12),29,0x5f7456);
  for(const k of [-1,1])q.tri(0x5f7456,y(k*2.68,.82*s,3.54),y(k*3.30,.72*s,3.78),y(k*2.70,0,4.12));
 }
 box(q,at(0,0),5.47,.18,g+4.03,g+4.17,0x5d7455,ang);
 return 1;
}
globalThis.A21Yixian={data,adapt,hero,draw,waterwork,entrance,views,sources};
})();
