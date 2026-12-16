/* Large Dazhi retail complex and riverside, in the host A21 Three.js batch.
 * OSM outlines, Taiwan travel references (diameter/cabin count), owner views 44–48.
 * All roofs, heights without survey tags, cladding and wheel placement are visual estimates. */
(() => {
'use strict';
const wheelSource='https://www.travel.taipei/zh-tw/media/audio-guide/details/209/';
const diameterSource='https://www.travel.taipei/file/1761/#page=38';
const metroSource='https://web.metro.taipei/img/ALL/INFOPDF/022.pdf#page=1';
const mallSource='https://funpass.travel.taipei/store/info/pe1p';
const nokeSource='https://noke.jutretail.com.tw/about-noke';
const specs=Object.freeze({diameter:70,cabins:48,glassFloor:2,centerHeight:65});
const views=[
 {id:'miramar-campus',button:'美麗華全景',name:'美麗華百樂園｜百貨、摩天輪與大直街廓',point:[121.55752,25.08366],d:157,approach:[-.83,1.33],targetAbove:22,source:mallSource,note:'美麗華百樂園雙翼、開放中庭、摩天輪與劍南路站同時呈現；保留敬業三路、北安路、文湖線與周邊街廓。外觀材質近似。'},
 {id:'miramar-wheel-detail',button:'摩天輪近景',name:'美麗華摩天輪｜雙層輪架、48 艙與玻璃底艙',point:[121.5577156,25.082807],d:58,approach:[-.65,1.65],targetAbove:60,source:wheelSource,note:'輪徑 70 公尺，48 個保持直立的車廂，其中 2 個示意透明地板。按「轉動」可觀看輪架與吊艙運動。材質與軸心位置為外觀近似，不代表即時運轉。'},
 {id:'miramar-retail-detail',button:'百貨中庭',name:'美麗華百樂園｜中庭、拱窗與雙翼',point:[121.55737,25.08330],d:48,approach:[-1.43,1.27],targetAbove:15,source:mallSource,note:'補強百貨外牆水平飾帶、拱窗分格、折線屋篷與中庭。屋頂看台和輪架為外觀模型，非室內動線。'},
 {id:'miramar-br15-detail',button:'劍南路站 BR15',name:'劍南路站 BR15｜站體、敬業三路與 3 號出口方向',point:[121.555647,25.08485],d:68,approach:[-1.23,1.15],targetAbove:10,source:metroSource,note:'補強高架站體屋面接縫、側向站廳與玻璃外觀，既有文湖線軌道與公開出入口保留；不新增推測的出口位置或地下通道。'},
 {id:'miramar-noke-detail',button:'周邊 NOKE',name:'NOKE 忠泰樂生活｜階梯狀立面與露台',point:[121.55701485,25.08226485],d:52,approach:[-1.04,-1.23],targetAbove:12,source:nokeSource,note:'依館方建築概念補強階梯開口、退縮露台和植栽。保留周邊公車、YouBike、登記停車點與原街道；露台細節示意。'}
];
const sources=[{name:'臺北旅遊網｜美麗華摩天輪，48 艙含兩個透明艙',url:wheelSource},{name:'臺北旅遊網｜輪徑資料',url:diameterSource},{name:'北北基好玩卡｜美麗華與劍南路站 3 號出口',url:'https://funpass.travel.taipei/TaipeiFunPASS-admission-instruction.html'},{name:'NOKE 忠泰樂生活｜建築概念',url:nokeSource}];
const T=2*Math.PI, point=(a,y)=>[a[0],y,a[1]], area=p=>p.reduce((s,a,j)=>s+a[0]*p[(j+1)%p.length][1]-a[1]*p[(j+1)%p.length][0],0);
function screen(q,p,low,hi,col,band,glass,rows=0,cols=5,inv=false) {
 const dir=(Math.sign(area(p))||1)*(inv?-1:1);
 for(let j=0;j<p.length;j++){
  const a=p[j],b=p[(j+1)%p.length],u=b[0]-a[0],v=b[1]-a[1],l=Math.hypot(u,v);if(l<.025)continue;
  const pos=(s,y,off=0)=>[a[0]+u*s+dir*v*off/l,y,a[1]+v*s-dir*u*off/l];
  const panel=(c,t,k,x,y,h,m=0)=>q.quad(c,pos(x,t,h),pos(y,t,h),pos(y,k,h),pos(x,k,h),m);
  const y0=typeof low==='function'?low(a):low,y1=typeof low==='function'?low(b):low;
  q.quad(col,pos(0,y0),pos(1,y1),pos(1,hi),pos(0,hi));
  if(!rows||l<1.5)continue;
  const base=Math.max(y0,y1),step=(hi-base)/rows;
  panel(band,hi-.24,hi+.055,0,1,.12);
  for(let k=0;k<rows;k++){
   const s=base+k*step;panel(band,s+step*.18,s+step*.235,0,1,.04);
   if(!glass)continue;
   const n=Math.max(1,Math.round(l/cols));
   if(cols<0){
    panel(glass,s+step*.25,s+step*.85,.012,.988,.055,2);
   }else for(let m=0;m<n;m++)panel(glass,s+step*.27,s+step*.79,(m+.085)/n,(m+.915)/n,.065,2);
  }
 }
}
function line(q,a,b,r,t,n=5){
 const delta=b.map((v,i)=>v-a[i]),len=Math.hypot(...delta);if(len<.001)return;
 const [x,y,z]=delta.map(k=>k/len),h=Math.hypot(x,z),u=h<1e-8?[1,0,0]:[-z/h,0,x/h],v=[y*u[2]-z*u[1],z*u[0]-x*u[2],x*u[1]-y*u[0]];
 const at=(p,i)=>p.map((k,j)=>k+r*(Math.cos(i*T/n)*u[j]+Math.sin(i*T/n)*v[j]));
 for(let i=0;i<n;i++)q.quad(t,at(a,i),at(b,i),at(b,i+1),at(a,i+1),2);
}
function wheel(q,c,g,drive){
 const steel=0xe2e1d6,shadow=0x838c94,axle=0xc1c7c7,cabin=0x547891;
 const {cabins,diameter,centerHeight}=specs,R=diameter/2;
 const hub=[c[0],g+centerHeight,c[1]];
 const motion=drive?.build(hub);
 const r=motion?.ring??q,cab=motion?.cabins??q;
 const at=(x,y,z=0)=>[c[0]+x,g+y,c[1]+z],rim=(i,r=R,z=0)=>at(Math.cos(i*T/cabins)*r,centerHeight+Math.sin(i*T/cabins)*r,z);
 const solid=(x,z,w,d,y,h,color)=>q.solid(color,[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]].map(p=>[c[0]+p[0],c[1]+p[1]]),()=>g+h,()=>g+y);
 // Roof-level indicative boarding deck and railings outside the cabin sweep.
 solid(1.8,1.55,30,10.2,25.02,25.62,0x989e9d);
 for(const z of [-3.15,6.25]){
  line(q,at(-12.6,26.57,z),at(15.2,26.57,z),.067,steel,5);
  line(q,at(-12.6,26.09,z),at(15.2,26.09,z),.038,axle,4);
  for(let k=0;k<14;k++)line(q,at(-12.6+k*2.13,25.55,z),at(-12.6+k*2.13,26.6,z),.049,steel,4);
 }
 for(const z of [-6.4,1.38]){
  for(const x of[-18,18]){
   const a=at(x,24.75,z),b=at(0,65,z<0?-2.5:2.55);
   line(q,a,b,.86,steel,8);
   line(q,at(x,24.7,z),at(x,26.05,z),1.26,shadow,8);
   for(let j=1;j<5;j++)line(q,at(x*(1-j/5),24.75+j*8.05,z+(z<0?3.9:1.17)*j/5),
       at(-x*(1-j/5),24.75+j*8.05,z+(z<0?3.9:1.17)*j/5),.094,axle,4);
  }
 }
 for(let i=0;i<cabins;i++){
  for(const s of[-1,1]){
   line(r,rim(i,35,s*1.05),rim(i+1,35,s*1.05),.285,steel);
   line(r,rim(i,32.75,s),rim(i+1,32.75,s),.127,steel,4);
   line(r,rim(i,35,1.05*s),rim(i+.5,32.75,s),.088,steel,4);
   line(r,rim(i+.5,32.75,s),rim(i+1,35,1.05*s),.088,steel,4);
   line(r,rim(i,18.1,s*.8),rim(i+1,18.1,s*.8),.135,steel,4);
   if(i%2===0)line(r,rim(i+.5,3,1.62*s),rim(i,32.75,s),.115,steel,4);
   else line(r,rim(i-.5,3,1.62*s),rim(i,32.75,s),.072,shadow,3);
  }
  line(r,rim(i,35,-1.46),rim(i,35,1.46),.103,steel,4);
  // Seat cabins remain upright around the rim; contrast, glazing and door seams use
  // new facets on each cabin shell, rather than a second volume.
  const [x,y,z]=rim(i),N=10,transparent=i%24===0;
  motion?.pivot(x,y);
  const p=(j,h,w)=>[x+Math.cos(j*T/N)*w,y+h,z+Math.sin(j*T/N)*w*.96];
  const cabinTrim=transparent?0x9eadae:[0x536f92,0xad6663,0x718c79,0xc5a163][Math.floor(i/12)];
  const floor=transparent?0xa8c6ca:0x9aa09f;
  line(cab,[x,y+.045,z],[x,y-.61,z],.13,shadow);
  line(cab,[x-.44,y-.56,z],[x+.44,y-.56,z],.095,axle);
  for(let j=0;j<N;j++){
    const a=j,b=j+1,k=(j%3===0?.052:.037),U=p(a,-.86,1.11),V=p(b,-.86,1.11),W=p(b,-2.25,1.09),E=p(a,-2.25,1.09);
    cab.tri(steel,[x,y-.43,z],p(a,-.51,.68),p(b,-.51,.68));
    cab.quad(steel,p(a,-.51,.68),p(b,-.51,.68),V,U);
    cab.quad(transparent?0x90bbc5:0x6589a0,U,V,W,E,transparent?91:2);
    cab.quad(cabinTrim,E,W,p(b,-2.77,.74),p(a,-2.77,.74));
    cab.quad(transparent?0x80a2a7:shadow,p(a,-2.77,.74),p(b,-2.77,.74),p(b,-2.83,.68),p(a,-2.83,.68));
    cab.tri(floor,[x,y-2.84,z],p(a,-2.83,.68),p(b,-2.83,.68),transparent?91:0);
    line(cab,U,E,k,steel,4);
    line(cab,E,W,.047,cabinTrim,4);
    if(j===1||j===6){
     const pt=(u,h)=>{const P=h?E:U,Q=h?W:V;return P.map((v,j)=>v+(Q[j]-v)*u)};
     for(const d of [.35,.68])line(cab,pt(d,0),pt(d,1),.024,0xaaaead,4);
    }
  }

 }
 line(q,at(0,65,-3.4),at(0,65,3.4),2.5,shadow,24);
 for(const s of [-1,1])for(let i=0;i<24;i++){
   r.tri(steel,at(0,65,3.54*s),rim(i*2,2.58,3.4*s),rim(i*2+2,2.58,3.4*s));
   line(r,rim(i*2,5.5,1.98*s),rim(i*2+2,5.5,1.98*s),.17,steel,4);
 }
 motion?.finish();
}
function draw(api,{b,q,ground,groundAt,top,project,drive}){
 const kind=b.variant||'';if(!kind.startsWith('mr-')||kind==='mr-street')return false;
 const [wall,roof,glass,base,trim]=b.colors,foot=a=>(groundAt(...a)??ground)-.24,g=top-b.height;
 const standard=(p,y,h,co,cap,band,glass,n,sw=4,holes=[])=>{
  q.polygon(cap,p,holes,()=>h);screen(q,p,y,h,co,band,glass,n,sw);
  for(const t of holes)screen(q,t,y,h,co,band,glass,n,sw,true);
 };
 const anchor=project([121.55763,25.08281]),dx=project([121.55863,25.08281])[0]-anchor[0],dz=project([121.55763,25.08181])[1]-anchor[1];
 const xy=(x,z)=>[anchor[0]+dx*x/100.86,anchor[1]+dz*z/110.775],w=(x,z,y)=>point(xy(x,z),g+y);
 const block=(x0,z0,x1,z1,y,h,co,cap=co,n=0,gl=null,ed=trim,sw=4)=>standard([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(a=>xy(...a)),g+y,g+h,co,cap,ed,gl,n,sw);
 if(kind==='mr-mall'){
  const gold=0xd9cba7,tile=0xb9a28d,sep=0x938275,rib=0xebe2cf,ink=0x39434d;
  standard(b.p,foot,g+8.4,base,0xc8c1b0,trim,ink,2,4.75);
  const shell=(p,y,h,c,cap,levels,glas=null)=>standard(p.map(a=>xy(...a)),g+y,g+h,c,cap,sep,glas,levels);
  shell([[-99,-4.6],[-35,-5.2],[-40,-23.3],[-65,-65],[-99,-84]],8.3,22.6,wall,tile,6);
  shell([[-27,-2.25],[-18,-2.25],[-18,2.7],[58.4,2],[58.4,-6.1],[49.7,-6.1],[49.7,-28],[4.3,-28],[-2,-19],[-31,-19]],8.3,25.02,tile,0x9e9589,6);
  block(4.36,-101,49.7,-23,8.32,42.75,wall,0xb3a694,12,null,sep);
  block(45.72,-100,59,-56,8.34,38,wall,0xa49887,8,glass,sep,-1);
  block(10,-98.2,42,-90,42.74,44.5,tile,0xf1e7d3,1);
  for(let j=0;j<5;j++){
   block(13.4+j*6,-85,17.5+j*6,-69,42.72,44.47,0x776f68,0x8e8983);
   for(let s=0;s<3;s++)block(14+j*6,-83.9+s*5,16.8+j*6,-80.9+s*5,44.46,44.76,0x59595a);
  }
  // The entrance arch faces the open courtyard, west of the tall cinema volume.
  const center=-42.5,cy=27.4;
  block(3.9,-52.5,4.37,-32.5,12.0,27.4,ink,ink,2,glass,0x6c7478,2.8);
  for(let j=0;j<24;j++){
   const v=(k,r,x)=>w(x,center+r*Math.cos(Math.PI*k/24),cy+r*1.3*Math.sin(Math.PI*k/24));
   q.tri(ink,w(3.88,center,cy),v(j,10,3.88),v(j+1,10,3.88),2);
   q.quad(rib,v(j,10,3.45),v(j+1,10,3.45),v(j+1,11.36,3.45),v(j,11.36,3.45));
   q.quad(0xbfbeb7,v(j,11.36,3.45),v(j+1,11.36,3.45),v(j+1,11.36,4.4),v(j,11.36,4.4));
   if(j%3===0)line(q,w(3.71,center,cy),v(j,10,3.71),.08,0x9aa4aa,4);
  }
  for(const s of [-1,1])block(3.45,center+s*10.68-.68,4.37,center+s*10.68+.68,12,27.41,rib);
  // Tapering canopies surround the sunken atrium, with a blue-grey glazed diagonal.
  const cover=(p,r,c,o=0)=>{for(let j=0;j<24;j++){const a=j/24,b=(j+1)/24;q.quad(c,p(a),p(b),r(b),r(a),o);if(j%4===0)line(q,p(a),r(a),.073,rib,4)}};
  const edge=k=>w(-99,-5-k*79,27.6-10.6*k*k),gut=k=>w(-38-36*k,-5.3-k*72,30.6-13.3*k*k),
  crest=k=>w(-31-39*k,-6-k*68,30.5-13.3*k*k),curve=k=>w(-31-36*k+16*Math.sin(k*Math.PI),-13-k*60,27-10*k*k);
  cover(edge,gut,gold);cover(gut,crest,0x526875,2);cover(crest,curve,gold);
  for(let j=0;j<24;j++){
   const p=edge(j/24),r=edge((j+1)/24);
   q.quad(wall,p,r,[r[0],g+8.38,r[2]],[p[0],g+8.38,p[2]]);
  }
  q.quad(tile,edge(0),gut(0),w(-38,-5.3,22.4),w(-99,-5,22.4));
  for(let j=0;j<11;j++)line(q,w(-98.9,-4.48,9.4+j*1.6),w(-36,-5,9.4+j*1.6),.075,sep,4);
  const a=k=>w(-51+55*k,-103+1.7*k,15.45+6.7*k),v=k=>w(-53+56.7*k,-96+34*k-9*Math.sin(k*Math.PI),15.4+6.66*k);
  cover(a,v,gold);
  for(let j=0;j<3;j++){
   const y=10+j*4.6,arc=(k,r)=>w(-20+Math.cos(k*Math.PI*1.48+.53)*r,-56+Math.sin(k*Math.PI*1.48+.53)*r,y);
   for(let i=0;i<20;i++){const u=i/20,h=(i+1)/20,C=arc(u,17),D=arc(h,17);
    q.quad(gold,C,D,arc(h,10),arc(u,10));
    q.quad(i%4===0?tile:glass,C,D,[D[0],D[1]-3.7,D[2]],[C[0],C[1]-3.7,C[2]],2);
   }
  }
  for(let j=0;j<6;j++){
   const x=-48+9*j,z=-101+2*j;
   line(q,w(x,z,8.33),w(x,z,15.34+j*1.13),.3,sep);
  }
  for(let j=0;j<4;j++){const x=-35+10.3*j,z=-19;line(q,w(x,z,8.36),w(x,z,19),.23,sep)}
  cover(k=>w(-35+39*k,-22,19),k=>w(-34+38*k,-29-5*Math.sin(Math.PI*k),19.1),gold);
  const circles=[0xbf5962,0x538c87,0xd6a34c,0x819fc1];
  for(let j=0;j<9;j++){
   const p=(x,y)=>w(-66+(j%2?2.6:-1.8)+x,-4.49,10.8+j*1.73+y);
   for(let i=0;i<12;i++){const a=n=>p(Math.cos(n*T/12)*.94,Math.sin(n*T/12)*.94);q.tri(circles[j%4],p(0,0),a(i),a(i+1))}
  }
  // Glazing strips stay on the measured-to-fit render facade; dimensions are approximate.
  for(let j=1;j<7;j++){
   const z=center-9+j*2.7,upper=cy+Math.sqrt(Math.max(0,100-(z-center)**2))*1.3;
   line(q,w(3.59,z,12.2),w(3.59,z,upper-.13),.056,0xadb4b3,4);
  }
  for(let j=0;j<5;j++){
   const y=13.0+j*2.78,start=y<=cy?10:Math.sqrt(Math.max(0,100-((y-cy)/1.3)**2));
   line(q,w(3.57,center-start+.14,y),w(3.57,center+start-.14,y),.061,0x889599,4);
  }
  if(!b.wheel?.every(Number.isFinite))return true;
  wheel(q,project(b.wheel),g,drive);return true;
 }
 if(kind==='mr-station'){
   // Stand clear of the existing elevated line: only lateral station volumes, hall, and roof.
   for(const r of b.parts){
    const i=r.kind,p=r.ring.map(project);
    if(i===1238853827)standard(p,foot,g+8.4,0xc1c7c8,0xc3ccd0,0xedece4,0x43606b,2,3.2);
    else if(i===1238853810||i===948277348){
     q.solid(0xe2e6e9,p,()=>g+9.1,()=>g+8.62);
     for(const a of p){line(q,point(a,foot(a)),point(a,g+8.63),.27,0xa0a5a6)}
    }
    else if(i===1238853813||i===1238853826){
     standard(p,g+8.3,g+15.7,0xc8ced0,0xe4e5e0,0xf1f1ed,0x415462,1,3.5);
     q.polygon(0x8a9299,p,[],()=>g+8.29);
     for(const a of p.filter((_,k)=>k%3===0))if(a[1]<anchor[1]-207)line(q,point(a,foot(a)),point(a,g+8.31),.49,0xb3b2b1);
    }else if(i===1238853814)q.solid(0x9eaeb5,p,()=>g+15.74,()=>g+15.39);
    else standard(p,g+15.68,g+17.84,0xe3e4dd,0xe9efed,0xd1dbdc,0x778894,1,3.1);
   }
   for(let j=0;j<14;j++){
    const r=k=>k/14*Math.PI,h=k=>15.67+3.9*Math.sin(r(k)),p=(k,s)=>w(-210.5+s*.952-3.9*Math.cos(r(k)),-227+s*.305+12.4*Math.cos(r(k)),h(k));
    q.quad(j%7===3?0xc3d7db:j%2?0xe6e8e6:0xf0f0ec,p(j,-10),p(j,10),p(j+1,10),p(j+1,-10));
    if(j>0)line(q,p(j,-10),p(j,10),.082,0xa9b5b9,4);
   }
   return true;
 }
 if(kind==='mr-marriott'){
   standard(b.p,foot,g+22,wall,roof,trim,glass,5,-1,b.holes);
   block(112,214,148,277,21.9,145,wall,roof,29,glass,trim,-1);
   block(151,238,219,281,21.9,31,wall,roof,2,glass,trim,4);
   for(const x of [112.2,144.7])block(x,214.3,x+3.1,276,22,146,trim);
   for(let j=0;j<7;j++)block(116+j*4,213.77,116.31+j*4,214.2,22,145,0x7d8796);
   return true;
 }
 if(kind==='mr-fubon'||kind==='mr-office'){
   standard(b.p,foot,top,wall,roof,trim,glass,b.levels,-1,b.holes);
   for(let j=0;j<b.p.length;j++){
    const a=b.p[j],d=b.p[(j+1)%b.p.length],n=Math.max(1,Math.round(Math.hypot(d[0]-a[0],d[1]-a[1])/3.34));
    for(let k=0;k<n;k++){
     const p=a.map((u,i)=>u+(d[i]-u)*k/n);
     line(q,point(p,foot(p)),point(p,top+.2),k===0?.43:.102,k===0?trim:0x84909b,4);
    }
   }
   return true;
 }
 if(kind==='mr-temple'){
   standard(b.p,foot,g+5.3,0xab5941,roof,0xf5b869,0x51362d,1,3.6,b.holes);
   const xs=b.p.map(a=>a[0]),zs=b.p.map(a=>a[1]),x=(Math.max(...xs)+Math.min(...xs))/2,z=(Math.max(...zs)+Math.min(...zs))/2,W=(Math.max(...xs)-Math.min(...xs))*.43,D=(Math.max(...zs)-Math.min(...zs))*.31;
   for(const s of [-1,1]){
    const pos=(u,v)=>[x+u*(W-4*v),g+5.24+(b.height-5.24)*v+1.2*Math.pow(u,6),z+s*D*(1-v)];
    for(let j=0;j<14;j++){
     const l=j/7-1,r=(j+1)/7-1;
     q.quad(0xb2653c,pos(l,0),pos(r,0),pos(r,1),pos(l,1));line(q,pos(l,0),pos(r,0),.144,0xe6af62);
     if(s===1)line(q,pos(l,1),pos(r,1),.25,0xce902d);
    }
   }
   return true;
 }
 if(kind==='mr-noke'&&b.p.length===4){
  // Upper-floor corner relief sits wholly inside the same mapped exterior ring.
  const mix=(a,b,t)=>a.map((u,i)=>u+(b[i]-u)*t);
  const qpt=(x,z)=>mix(mix(b.p[1],b.p[0],x),mix(b.p[2],b.p[3],x),z);
  const n=b.levels,F=b.height/n;
  const facade=0xb9b7ae,cap=0x96948b,band=0xc8c8c0,wind=0x53676a;
  for(let k=0;k<n;k++){
   const l=g+k*F,h=g+(k+1)*F,depth=k===0?0:.028+Math.max(0,k-1)*.038,width=k===0?0:.1+k*.045;
   const pts=k?[[width,0],[1,0],[1,1],[0,1],[0,depth],[width,depth]].map(([x,z])=>qpt(x,z)):b.p;
   standard(pts,k?l:foot,h,facade,cap,band,wind,1,k?3.65:4.1);
   if(!k)continue;
   const A=qpt(0,0),B=qpt(width,0),C=qpt(width,depth),E=qpt(0,depth);
   const fence=(a,b)=>{line(q,point(a,l+.95),point(b,l+.95),.037,0x889491,5);
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(1,Math.ceil(len/2.15));
    for(let j=0;j<=m;j++){const t=mix(a,b,j/m);line(q,point(t,l+.04),point(t,l+1),.031,0xaab6b6,4)}
   };
   q.quad(0xaead9b,point(A,l+.022),point(B,l+.022),point(C,l+.022),point(E,l+.022));
   fence(A,B);fence(A,E);
   for(let j=0;j<Math.min(5,k+2);j++){
    const a=(j+.28)*width/Math.min(5,k+2),c=(j+.8)*width/Math.min(5,k+2);
    const r=[[a,.35*depth],[c,.35*depth],[c,.76*depth],[a,.76*depth]].map(([x,z])=>qpt(x,z));
    q.solid(0x77847c,r,()=>l+.38,()=>l+.03);
    q.polygon(j%2?0x718667:0x65805d,r,[],()=>l+.51);
   }
  }
  return true;
 }
 const school=kind==='mr-school',res=kind==='mr-tower',retail=kind==='mr-noke';
 standard(b.p,foot,top,wall,roof,trim,glass,b.levels,retail?-1:school?3.93:3.15,b.holes);
 for(const p of [b.p,...b.holes]){
  const sign=Math.sign(area(p))*(p===b.p?1:-1);
  for(let j=0;j<p.length;j++){
   const a=p[j],d=p[(j+1)%p.length],u=d[0]-a[0],v=d[1]-a[1],L=Math.hypot(u,v);
   if(L<5.3)continue;
   const at=(k,y,r=.26)=>[a[0]+k*u+sign*r*v/L,y,a[1]+k*v-sign*r*u/L];
   for(let k=1;k<=b.levels;k++){
    const y=g+k*b.height/b.levels;
    q.quad(k===b.levels?roof:trim,at(0,y-.24),at(1,y-.24),at(1,y),at(0,y));
    q.quad(trim,at(0,y),at(1,y),at(1,y,0),at(0,y,0));
   }
   const n=Math.max(1,Math.round(L/(res?6.2:5.8)));
   for(let i=0;i<n;i++){
    const y=Math.max(foot(a),foot(d))+.1;
    q.quad(res?wall:base,at(i/n,y,.15),at(i/n+.26/L,y,.15),at(i/n+.26/L,top,.15),at(i/n,top,.15));
   }
  }
 }
 return true;
}
const tau=T;
function landscape(api,{q,height,project,D}){
 const turf={tennis:0x559987,baseball:0x7a935f,track:0xbe6267,track2:0x729b94,field:0x90a265,field2:0x82aba0,grass:0x829765,playground:0x7799aa,garden:0x68875c,basketball:0x549487,court:0x559589,volleyball:0x75b3a6,badminton:0x79a4a7};
 const local=(x,z,u,r,y)=>[x+r*Math.cos(u),y,z+r*Math.sin(u)];
 const shaft=(x,z,y,Y,r,R,tone,n=12)=>{
  for(let j=0;j<n;j++){const a=j*tau/n,e=(j+1)*tau/n;q.quad(tone,local(x,z,a,r,y),local(x,z,e,r,y),local(x,z,e,R,Y),local(x,z,a,R,Y))}
 };
 for(const b of D.miramarGround||[]){
  if(b.point){
   const [x,z]=project(b.point),g=height(x,z);if(!Number.isFinite(g))continue;
   if(b.kind==='chimney'){
    const H=b.height;shaft(x,z,g-.17,g+H,1.05,.675,0x99563c,18);
    for(let j=3;j<=H;j+=4){const r=1.05-.375*j/H+.025;shaft(x,z,g+j-.079,g+j,r,r,0x523f36,18)}
    shaft(x,z,g+H-.7,g+H,.775,.775,0xbd8565,18);
    for(let j=0;j<18;j++){const a=j*tau/18,e=(j+1)*tau/18;q.tri(0x4e3e36,[x,g+H-.02,z],local(x,z,a,.758,g+H-.02),local(x,z,e,.758,g+H-.02))}
   }else if(b.kind==='torii'){
    const s=b.size,H=g+4.15*s;
    for(const side of [-1,1]){
     const u=x+side*1.52*s;shaft(u,z,g-.22,g+.23,.38*s,.35*s,0x68655c);
     shaft(u,z,g+.23,H,.22*s,.185*s,0x9a9790);
    }
    const rect=(w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+s*u,z+s*v]);
    q.solid(0x99958a,rect(1.93,.105),()=>H-.57*s,()=>H-.8*s);
    for(let j=0;j<10;j++){
     const v=(k,i)=>[x+k*s*2.33,H+.18*s*Math.sin(i*tau/10),z+.18*s*Math.cos(i*tau/10)];
     q.quad(0xa8a399,v(-1,j),v(1,j),v(1,j+1),v(-1,j+1));
     for(const k of [-1,1])q.tri(0x989282,[x+k*s*2.33,H,z],v(k,j),v(k,j+1));
    }
   }continue;
  }
  const p=b.ring.map(project),holes=(b.holes||[]).map(r=>r.map(project));if(p.length<3||!p.every(v=>Number.isFinite(height(...v))))continue;
  const track=b.kind.startsWith('track'),court=['court','tennis','volleyball','basketball','badminton'].includes(b.kind);
  const y=v=>height(...v)+(court?.269:track?.234:b.kind==='playground'?.222:b.kind==='grass'?.122:.16);
  q.polygon(turf[b.kind]??0x748962,p,holes,y);
  const strip=(a,b,w)=>{
   const u=b[0]-a[0],v=b[1]-a[1],L=Math.hypot(u,v);if(L<.03)return;
   const G=(c,r)=>[c[0]+v*r/L,y(c)+.027,c[1]-u*r/L];
   q.quad(0xe9ddc6,G(a,-w),G(b,-w),G(b,w),G(a,w));
  };
  if(track||court)for(const r of [p,...holes])for(let i=0;i<r.length;i++)strip(r[i],r[(i+1)%r.length],.049);
  if(court&&p.length===4){
   const mid=(i,j)=>[(p[i][0]+p[j][0])*.5,(p[i][1]+p[j][1])*.5],a=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])>Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])?0:1;
   strip(mid(a,a+1),mid(a+2,(a+3)%4),.054);
   if(b.kind==='basketball'){
    const m=mid(0,2);for(let j=0;j<20;j++){const v=k=>[m[0]+1.8*Math.cos(k*tau/20),m[1]+1.8*Math.sin(k*tau/20)];strip(v(j),v(j+1),.041)}
   }
  }
 }
}
// A single wheel: roof furniture and axle remain fixed; the original
// rings and spokes rotate around the axle. Bob centres orbit in the vertex
// shader so each original cabin stays upright without 48 repeated draw calls.
function installDrive({manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,Vector3},{root,buildings}){
 const doc=document,media=matchMedia('(prefers-reduced-motion: reduce)');
 const query=new URLSearchParams(location.search);
 let demoEntry=query.get('spin')==='1'&&query.get('miramar')==='miramar-wheel-detail';
 let want=demoEntry&&!media.matches;
 let angle=0,cycle=48,last=0,bearing=null,ring=null,cabins=null,active=false,onscreen=false;
 const uniform={value:0},N=specs.cabins,v=new Vector3(),materials=new Map();
 const group=doc.createElement('section');group.id='miramar-drive';group.hidden=true;
 group.setAttribute('aria-label','美麗華摩天輪動畫');
 group.innerHTML='<div><b>美麗華摩天輪</b><small id="miramar-spin-status" role="status"></small></div><button id="miramar-spin" type="button" aria-pressed="false">轉動</button><button id="miramar-rate" type="button" aria-pressed="false">參考速度</button>';
 doc.body.append(group);
 const panel=doc.querySelector('#miramar-panel'),open=doc.createElement('button');
 open.id='miramar-show-wheel';open.type='button';open.textContent='開啟摩天輪控制';open.disabled=true;
 const toolbar=doc.createElement('div');toolbar.className='nation-buttons';toolbar.append(open);
 panel.insertBefore(toolbar,doc.querySelector('#miramar-status'));
 const style=doc.createElement('style');style.textContent=`
 #miramar-drive[hidden],body.sky-on #miramar-drive,body.a21-tao-mode #miramar-drive,
 body:has(#native-national-panel[open]) #miramar-drive,body:has(#g3-panel[open]) #miramar-drive{display:none!important}
 #miramar-drive{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(.65rem,env(safe-area-inset-bottom)) + 50px);z-index:1250;width:max-content;max-width:calc(100% - 16px);box-sizing:border-box;padding:5px 8px;display:flex;align-items:center;gap:6px;background:#142f40f7;color:#f3fbff;border:1px solid #8bb7cf;border-radius:11px;box-shadow:0 4px 18px #0006;font:600 13px system-ui,sans-serif}
 #miramar-drive b{display:block}#miramar-drive small{display:block;font-size:10px;color:#d6eaf4}
 #miramar-drive button{font:inherit;padding:0 8px;min-height:43px;color:#102632;background:#d6eef8;border:1px solid #b7dbea;border-radius:7px;white-space:nowrap;cursor:pointer}
 #miramar-drive button[aria-pressed=true]{background:#ffd68d;border-color:#ffc469}
 #miramar-drive button:focus-visible{outline:3px solid #ffda99;outline-offset:2px}`;
 doc.head.append(style);
 const spin=group.querySelector('#miramar-spin'),rate=group.querySelector('#miramar-rate'),notice=group.querySelector('small');
 const dock=doc.querySelector('#native-national-panel');
 function sync(){
  const msg=(cycle===48?'示範 48 秒／圈':'參考約 17 分／圈')+' · 非即時';
  if(notice.textContent!==msg)notice.textContent=msg;
  spin.textContent=want?'暫停':'轉動';spin.setAttribute('aria-pressed',String(want));
  rate.textContent=cycle===48?'參考速度':'示範速度';rate.setAttribute('aria-pressed',String(cycle!==48));
 }
 spin.onclick=()=>{want=!want;last=0;sync()};
 rate.onclick=()=>{cycle=cycle===48?1020:48;sync()};
 open.onclick=()=>{ if(!bearing)return;dock.open=false;if(onscreen)spin.focus({preventScroll:true}) };
 // No autoplay on systems asking to reduce motion, unless activated expressly.
 media.addEventListener?.('change',e=>{if(e.matches){want=false;last=0;sync()}});
 doc.addEventListener('visibilitychange',()=>{last=0});
 sync();
 function material(col,type,isCabin){
  const id=[col,type,isCabin].join('/');
  if(materials.has(id))return materials.get(id);
  const mat=new MeshStandardMaterial({color:col,side:2,roughness:type===91?.19:type===2?.48:.87,metalness:type===2?.19:type===91?.04:.02,transparent:type===91,opacity:type===91?.42:1,depthWrite:type!==91,polygonOffset:true,polygonOffsetFactor:type===2?-1:0});
  if(isCabin)mat.onBeforeCompile=shader=>{
   shader.uniforms.miramarAngle=uniform;
   shader.vertexShader='uniform float miramarAngle;\nattribute vec2 miramarPivot;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float mc=cos(miramarAngle),ms=sin(miramarAngle);
    // Translate with the rim pivot; leave the cabin body and normals upright.
    transformed.xy += mat2(mc,ms,-ms,mc)*miramarPivot - miramarPivot;
   `);
  };
  materials.set(id,mat);return mat;
 }
 function build(hub){
  const g=new Group();g.name='MiramarFerrisWheel';g.position.set(...hub);buildings.add(g);bearing=g;
  ring=new Group();ring.name='MiramarRotatingRim';cabins=new Group();cabins.name='MiramarUprightCabins';
  g.add(ring,cabins);
  let pivot=[0,0];
  const make=(target,isCabin)=>{
   const batches=new Map();
   const tri=(color,a,b,c,type=0)=>{
    const key=color+'/'+type;
    if(!batches.has(key))batches.set(key,{color,type,pts:[],pivots:[]});
    const row=batches.get(key);
    for(const p of [a,b,c]){
      row.pts.push(p[0]-hub[0],p[1]-hub[1],p[2]-hub[2]);
      if(isCabin)row.pivots.push(...pivot);
    }
   };
   const quad=(color,a,b,c,d,type)=>{tri(color,a,b,c,type);tri(color,a,c,d,type)};
   const finish=()=>{
    for(const {color,type,pts,pivots} of batches.values()){
     const geo=new BufferGeometry();
     geo.setAttribute('position',new Float32BufferAttribute(pts,3));
     if(isCabin)geo.setAttribute('miramarPivot',new Float32BufferAttribute(pivots,2));
     geo.computeVertexNormals();geo.computeBoundingSphere();
     // Each material's cabins can start on one quadrant and then orbit.
     if(isCabin){geo.boundingSphere.center.set(0,0,0);geo.boundingSphere.radius=41}
     const mesh=new Mesh(geo,material(color,type,isCabin));mesh.receiveShadow=type!==91;
     if(type===91)mesh.renderOrder=12;target.add(mesh);
    }
   };
   return {tri,quad,finish};
  };
  const r=make(ring,false),c=make(cabins,true);
  return {ring:r,cabins:c,pivot:(x,y)=>{pivot=[x-hub[0],y-hub[1]]},finish:()=>{r.finish();c.finish();ring.rotation.z=angle;uniform.value=angle}};
 }
 const onSceneRender=m.scene.onBeforeRender;
 m.scene.onBeforeRender=function(...args){
  onSceneRender?.apply(this,args);
  const camera=args[2];if(camera!==m.camera)return;
  const shown=root.visible&&buildings.visible&&!!bearing?.parent;
  let appears=false;
  if(shown&&camera.position.distanceToSquared(bearing.position)<820**2){
   v.copy(bearing.position).project(camera);
   appears=Math.abs(v.x)<1.2&&Math.abs(v.y)<1.2&&v.z>-1&&v.z<1;
  }
  if(appears&&demoEntry){demoEntry=false;dock.open=false}
  if(appears!==onscreen||group.hidden===appears){onscreen=appears;group.hidden=!appears;open.disabled=!appears}
  active=appears&&want&&!doc.hidden&&!globalThis.A21CountyPickerOpen;
  if(!active){last=0;return}
  const now=performance.now(),dt=last?Math.min(.16,(now-last)/1000):0;last=now;
  if(dt>0){angle=(angle+T*dt/cycle)%T;ring.rotation.z=angle;ring.updateMatrixWorld(true);uniform.value=angle}
 };
 return {build,reset(){bearing=ring=cabins=null},inspect(){return {mode:active?'moving':want?'waiting':'paused',onscreen,angle,cycle,cabinCount:!cabins?0:N,bearing:bearing?.position.toArray(),rimMeshes:ring?.children.length??0,cabinMeshes:cabins?.children.length??0}}};
}

globalThis.A21Miramar={draw,landscape,wheel,installDrive,views,sources,specs};})();
