/* The Sky Taipei, A7. Independent Three.js geometry. ACPV appearance, OSM way 1339580862. */
(()=>{
'use strict';
const source='https://acpvarchitects.com/project/the-sky-taipei-2/';
const osm='https://www.openstreetmap.org/way/1339580862';
const ring=[[121.5658474,25.036418],[121.5658554,25.0364394],[121.5658735,25.0364517],[121.5658956,25.0364557],[121.5658968,25.0365153],[121.56588,25.0365245],[121.5658531,25.0365585],[121.5658551,25.0367602],[121.5658685,25.0367948],[121.5658893,25.0368249],[121.5659174,25.0368492],[121.565954,25.0368687],[121.5659999,25.0368841],[121.5660331,25.0368896],[121.5660831,25.0368884],[121.566134,25.0368769],[121.5661706,25.0368604],[121.5662128,25.0368307],[121.5662376,25.0367982],[121.5662534,25.0367569],[121.5662497,25.0365735],[121.5662452,25.0365533],[121.5662192,25.036521],[121.5661996,25.0365102],[121.5661984,25.0364507],[121.5662247,25.0364452],[121.5662396,25.036432],[121.5662449,25.0364114],[121.5662385,25.0360919],[121.5662289,25.0360729],[121.5662123,25.0360602],[121.5661899,25.0360557],[121.5658876,25.0360608],[121.5658641,25.0360673],[121.5658472,25.0360817],[121.5658409,25.0360998]];
const maskingNames=['Landmark_sky_taipei_a7','Landmark_sky_taipei_a7_Detail','Landmark_sky_taipei_a7_Ornament'];
const row={id:'xy-sky',name:'台北天空塔（A7）｜淡綠褶面與鏤空斜冠',ring,point:[121.566055,25.03666],height:280,source,variant:'xy-sky',style:'office',replace:true,photoMassMask:true,legacyNames:maskingNames,cameraHeight:132,targetAbove:105,approach:[.15,-1.64],note:'與南山 A20、A21 及台北 101 為不同建物。高度依 ACPV 公開資料 280 m。帷幕曲面、低層裙樓、塔冠及綠化為獨立 Three.js 外觀近似，並非竣工測繪。'};
const places=[
 {id:'sky-aerial',name:'天空塔｜北側空拍與信義三塔',point:[121.56616,25.03583],d:146,approach:[.02,-2.85],targetAbove:140,source,note:'第一張以北側斜望天空塔；台北南山廣場在東側、101 在南側。保留原南山 A21 模型。'},
 {id:'sky-street',name:'天空塔｜松智路街景仰望',point:[121.565995,25.03664],d:90,cameraPoint:[121.56502,25.03482],eyeAboveGround:6.2,approach:[-.55,1.4],targetAbove:119,source,note:'第二張從松智路南側向上看，獨立重建竹筍狀塔冠、綠色玻璃和松壽路側低樓。車輛依原地圖示意。'},
];
function augment(){
 const d=globalThis.A21XinyiData;if(!d)return;
 const omit=new Set(['osm-1339580862','osm-233619842','xy-sky']);
 globalThis.A21XinyiData={...d,buildings:[row,...d.buildings.filter(x=>!omit.has(x.id))],context:d.context.filter(x=>!omit.has(x.id)),places:[...places,...d.places],sources:[...d.sources,{name:'ACPV｜台北天空塔（A7）建築資料',url:source},{name:'OpenStreetMap｜天空塔建物輪廓',url:osm}]};
}
globalThis.A21XinyiDataReady=Promise.resolve(globalThis.A21XinyiDataReady).then(augment);
const old=globalThis.A21XinyiTowers;
const lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const colors=[0x4d7770,0x517b76,0x668d7f,0x6e9484,0x597e77,0x466e70,0x3d6466,0x50777c];
globalThis.A21XinyiTowers=function(api,o){
 if(o.b.variant!=='xy-sky')return old?.(api,o);
 const {q,ground,groundAt,project,rect}=o;
 const at=project([121.566055,25.036668]),S=project([121.566046,25.036245]);
 const N=72,G=ground, wt=.026, mid=at, angle=i=>i/N*TAU+wt;
 const ease=t=>Math.max(0,Math.min(1,t));
 const topAt=i=>256+24*Math.cos(angle(i)+.66);
 const glassAt=i=>topAt(i)-(10+3.8*Math.cos(angle(i)+.5));
 function vertex(i,y,extra=0){
  const t=angle(i),cx=Math.cos(t),cz=Math.sin(t),u=ease((y-207)/73);
  const pleat=(i%3===0?.29:i%3===1?.015:-.13);
  const f=1-.10*ease((y-199)/72)-.08*u*u, b=18.40+pleat+extra,c=23.76+pleat+extra;
  const power=.52+.15*u;
  return [mid[0]+f*Math.sign(cx)*Math.pow(Math.abs(cx),power)*b+u*3.9,G+y,mid[1]+f*Math.sign(cz)*Math.pow(Math.abs(cz),power)*c-u*4.1]
 }
 function beam(a,b,w,color){const dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz);const e=L>.03?[-dz*w/L,0,dx*w/L]:[w,0,0];const p=(v,k)=>[v[0]+k*e[0],v[1],v[2]+k*e[2]];q.quad(color,p(a,1),p(b,1),p(b,-1),p(a,-1));q.quad(color,[a[0],a[1]-w,a[2]],[b[0],b[1]-w,b[2]],[b[0],b[1]+w,b[2]],[a[0],a[1]+w,a[2]])}
 // Solid diaphragms and the independently rendered lightweight, open upper trellis.
 const band=0x657c72,mull=0x829790,dark=0x314a49,edge=0x70827b,seat=0x939f83;
 const levels=[.4,5,10.7,15.7,20.9,26.1,32.2];for(let y=37;y<208;y+=4.12)levels.push(y);
 for(let j=1;j<=7;j++)levels.push({p:j/7});
 function H(v,i){return typeof v==='number'?v:lerp(208,glassAt(i),v.p)}
 for(let i=0;i<N;i++){
  const j=(i+1)%N,shade=colors[Math.floor(i/5)%colors.length];
  for(let k=1;k<levels.length;k++){
   const y=levels[k-1],y2=levels[k],a=H(y,i),b=H(y,j),c=H(y2,i),d=H(y2,j);
   q.quad(shade,vertex(i,a),vertex(j,b),vertex(j,d),vertex(i,c),2);
   if(k>4&&k%9!==0)q.quad(k%5===0?band:mull,vertex(i,c-.114,.08),vertex(j,d-.114,.08),vertex(j,d+.035,.08),vertex(i,c+.035,.08));
   if(k===28||k===43)q.quad(dark,vertex(i,c-.72,.16),vertex(j,d-.72,.16),vertex(j,d+.28,.16),vertex(i,c+.28,.16));
  }
  const g=glassAt(i),gt=glassAt(j),t=topAt(i),tt=topAt(j);
  if(i%2===0)beam(vertex(i,.35,.10),vertex(i,206.5,.10),.082,mull);
  if(i%3===0)beam(vertex(i,206,.11),vertex(i,g,.12),.090,mull);
  beam(vertex(i,g,.12),vertex(j,gt,.12),.145,edge);
  beam(vertex(i,t,.065),vertex(j,tt,.065),.145,edge);
  if(i%2===0)beam(vertex(i,g,.07),vertex(i,t,.07),.135,dark);
  const between=(v,k)=>lerp(glassAt(v),topAt(v),k);
  beam(vertex(i,between(i,.0),.05),vertex(j,between(j,.51),.05),.105,edge);
  beam(vertex(i,between(i,.51),.05),vertex(j,between(j,1),.05),.105,edge);
  beam(vertex(i,between(i,.51),.05),vertex(j,between(j,.51),.05),.082,dark);
  const [x,,z]=vertex(i,3.2);
  const v=groundAt(x,z);
  if(Number.isFinite(v)){
   const b0=vertex(i,.4),b1=vertex(j,.4);
   q.quad(dark,[b0[0],v-.18,b0[2]],[b1[0],(groundAt(b1[0],b1[2])??v)-.18,b1[2]],b1,b0)
  }
 }
 q.polygon(0x43595a,Array.from({length:N},(_,i)=>{const p=vertex(i,229,-1.25);return [p[0],p[2]]}),[],()=>G+229);
 // The Songshou Road podium is low, transparent, and distinct from the northern tower.
 const pod=rect(S,37.1,30.2,wt),top=G+45.2;
 for(let i=0;i<4;i++){
  const a=pod[i],b=pod[(i+1)%4],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  const P=(s,y,o=0)=>[a[0]+dx*s+dz/len*o,y,a[1]+dz*s-dx/len*o];
  q.quad(i%2?0x8a997c:0x879f87,P(0,G+5),P(1,G+5),P(1,top),P(0,top),2);
  q.quad(0xa4aaa0,P(0,G+.2),P(1,G+.2),P(1,G+9),P(0,G+9));
  const count=Math.ceil(len/2.48);
  for(let k=0;k<count;k++){const s=k/count,t=Math.min(1,s+.004);q.quad(mull,P(s,G+8,.09),P(t,G+8,.09),P(t,top,.09),P(s,top,.09));}
  for(let y=G+12.4;y<top;y+=3.8)q.quad(seat,P(0,y,.07),P(1,y,.07),P(1,y+.08,.07),P(0,y+.08,.07));
 }
 q.polygon(0x8d9585,pod,[],()=>top);
 q.solid(0xb7b8a5,rect(S,36.5,29.7,wt),()=>G+5.28,t=>groundAt(...t)??G);
 const spine=rect([S[0]+3,S[1]-19.2],13.2,14,wt);
 q.solid(0xa0a694,spine,()=>G+12.25,t=>groundAt(...t)??G);
 return true;
};
})();
