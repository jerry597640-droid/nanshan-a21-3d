/* Zhongshan North Road × Minquan Road. Visible exterior approximation only.
 * Geographical outlines and pedestrian features © OpenStreetMap contributors (ODbL).
 * Bank / architect / developer public photos are comparison, not extracted geometry. */
(()=>{
'use strict';
const data={"origin":[121.52262,25.062696],"banks":{"scsb":{"row":"zn-250190663","ring":[[121.5229389,25.0623096],[121.5228897,25.0625099],[121.5229564,25.0625811],[121.5235765,25.0625642],[121.5235743,25.0624338],[121.5235683,25.0623707],[121.5235137,25.0623725],[121.5233755,25.0623728],[121.5233718,25.0622348],[121.523283,25.0622372],[121.523276,25.0622746],[121.5230433,25.0622858],[121.5229511,25.0622875],[121.5229518,25.0623094]],"point":[121.523086,25.062424],"height":61.55,"levels":16},"sunny":{"row":"zn-724232235","ring":[[121.5221357,25.0622544],[121.5220848,25.0626091],[121.5223342,25.0626067],[121.5224254,25.0625435],[121.5224656,25.0622835]],"point":[121.522284,25.062447],"height":60,"levels":17}},"walks":[{"osm":494804069,"pts":[[121.52272826,25.06145],[121.5226811,25.0617602],[121.5225092,25.0625265],[121.5224858,25.062579],[121.5224419,25.062621]]},{"osm":724232243,"pts":[[121.52306973,25.06145],[121.5230221,25.0617416],[121.5228513,25.0625722],[121.5228818,25.0625938],[121.5236143,25.0625736],[121.5240446,25.0625684],[121.52419,25.06256588]]},{"osm":949387923,"pts":[[121.5209228,25.0626602],[121.5220371,25.0626269],[121.5224419,25.062621]]},{"osm":949387926,"pts":[[121.52082,25.06297767],[121.5208269,25.0629775],[121.5209276,25.0629751],[121.5213184,25.0629658],[121.5219558,25.0629506],[121.5223413,25.0629413]]},{"osm":1014060911,"pts":[[121.5223413,25.0629413],[121.5223637,25.0629875],[121.5223852,25.063027],[121.52233653,25.06321]]}],"crossings":[{"osm":827108936,"pts":[[121.5224858,25.062579],[121.5225465,25.0625779],[121.5226729,25.0625756],[121.5226925,25.0625752],[121.522781,25.0625735],[121.5228513,25.0625722]]},{"osm":827108937,"pts":[[121.5223637,25.0629875],[121.5224174,25.0629869],[121.5224544,25.0629852],[121.5225799,25.0629795],[121.5226862,25.0629747],[121.5227647,25.0629711],[121.5228365,25.0629177]]},{"osm":827108938,"pts":[[121.5228365,25.0629177],[121.5228352,25.0628522],[121.522834,25.0627961],[121.5228334,25.0627677],[121.5228332,25.062756],[121.5228528,25.0626913],[121.5228818,25.0625938]]},{"osm":1014060912,"pts":[[121.5224419,25.062621],[121.522421,25.0626878],[121.5224044,25.0627407],[121.522396,25.0627676],[121.5223727,25.0628463],[121.5223413,25.0629413]]}]};
const {scsb,sunny}=data.banks;
const bankURL='https://www.scsb.com.tw/content/news/news_240618.html',
 spec='https://www.twarchitect.org.tw/works/%E4%B8%8A%E6%B5%B7%E5%95%86%E6%A5%AD%E5%84%B2%E8%93%84%E9%8A%80%E8%A1%8C%E7%B8%BD%E8%A1%8C%E5%A4%A7%E6%A8%93/',
 sunURL='https://www.jut.com.tw/project/%E5%BF%A0%E6%B3%B0%E9%99%BD%E4%BF%A1/';
const sources=[{name:'上海商銀：總行與鑽石立面',url:bankURL},{name:'JJP：建築高度及層數',url:spec},{name:'忠泰：陽信總部樓層',url:sunURL},{name:'OSM：建築及人行圖資（ODbL）',url:'https://www.openstreetmap.org/copyright'}];
const views=[
 {id:'minquan-banks',button:'民權路口・雙銀行',name:'中山北路 × 民權路｜兩座銀行總部',point:[121.52261,25.06257],d:120,approach:[.09,-1.64],targetAbove:15,note:'北向俯視路口地標：中山北路東側上海商銀、西側陽信總部。保留既有街道，加上四處公開人行穿越線和街角人行道。造型、材質與線寬為目視示意，非測量或導航。',source:bankURL},
 {id:'minquan-scsb',button:'上海商銀外觀',name:'上海商銀總行｜鑽石斜交帷幕',point:[121.52310,25.062458],d:75,approach:[-.95,-1.15],targetAbove:19,note:'民權東路一段 2 號，地上 16 層、高 61.55 m。描繪銀藍玻璃、Y／X 斜肋、頂部折線與退縮層，不重製內部設施。',source:spec},
 {id:'minquan-sunny',button:'陽信銀行外觀',name:'陽信銀行總行｜弧面與垂直格柵',point:[121.522284,25.062447],d:77,approach:[.90,-1.2],targetAbove:18,note:'中山北路二段 156 號。依忠泰公開資料為地上 17 層，高度採約 60 m 作為視覺估計。描繪深灰垂直分格與面向路口的弧形轉角。',source:sunURL},
 {id:'minquan-street',button:'路口人行近景',name:'民權東西路 × 中山北路｜人行近景',point:data.origin,d:56,approach:[-.20,-1.16],targetAbove:2,note:'依公開街道圖資描出四向行人穿越與相鄰人行道邊線。車道、分向、號誌與設施沿用原底圖；不新增車行路段。',source:'https://www.openstreetmap.org/#map=19/25.06270/121.52262'}
];
function decorate(b){
 for(const [key,v] of Object.entries(data.banks)){
  if(b.id!==v.row)continue;
  return {...b,height:v.height,levels:v.levels,variant:'mq-'+key,ring:v.ring,point:v.point,
   name:key==='scsb'?'上海商業儲蓄銀行總行大樓':'陽信銀行總部大樓',
   note:key==='scsb'?views[1].note:views[2].note,
   source:key==='scsb'?spec:sunURL,
   photoFacade:false,replace:true};
 }
 return b;
}
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const v3=(p,y)=>[p[0],y,p[1]];
const normal=R=>Math.sign(R.reduce((s,a,i)=>{const b=R[(i+1)%R.length];return s+a[0]*b[1]-a[1]*b[0]},0))||1;
function facet(q,A,B,low,high,colors){
 for(let i=0;i<A.length;i++){
  let j=(i+1)%A.length;
  q.quad(colors[i%colors.length],v3(A[i],low),v3(A[j],low),v3(B[j],high),v3(B[i],high),2);
 }
}
function openRound(R,t,round){
 // Quadratic fillets inserted ONLY into the validated source polygon.
 const n=R.length,out=[];
 for(let i=0;i<n;i++){
  const a=R[(i+n-1)%n],b=R[i],c=R[(i+1)%n],s=round.has(i)?t:.035,A=mix(b,a,s),B=mix(b,c,s);
  const k=round.has(i)?6:2;
  for(let j=0;j<=k;j++)out.push(mix(mix(A,b,j/k),mix(b,B,j/k),j/k));
 }
 return out;
}
function sunnyDraw(q,b,y,grade){
 const R=b.p, C=b.c;
 const r=(s)=>openRound(R.map(p=>mix(C,p,s)),.33,new Set([1,2,3]));
 const f=r(.985),pod=r(.996);
 q.solid(0x5d6968,pod,()=>y+.36,p=>(grade(...p)??y)-.18);
 facet(q,pod,r(.961),y+.36,y+8.15,[0x58737b,0x3e4c52,0x729096]);
 facet(q,r(.961),f,y+8.15,y+8.70,[0xa4a796]);
 const n=17,gh=b.height-1.35;
 for(let i=0;i<n;i++){
  const a=y+8.70+i*(gh-8.70)/n, z=y+8.70+(i+1)*(gh-8.70)/n;
  const pale=[0x304949,0x38535b,0x42616a,0x4f6870,0x3a545e];
  facet(q,f,f,a,z,pale);
  facet(q,r(.99),r(.99),z-.24,z,pale.map(()=>0x697c7f));
 }
 for(let i=0;i<f.length;i++){
  const A=f[i],B=f[(i+1)%f.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]);
  const parts=Math.max(1,Math.round(L/1.45));
  for(let j=0;j<parts;j++){
   const t=j/parts,U=mix(C,mix(A,B,t),1.007),V=mix(C,mix(A,B,Math.min(.935+.064*t,t+.14/Math.max(1,L))),1.007);
   q.quad(0x788687,v3(U,y+1.15),v3(V,y+1.15),v3(V,y+gh),v3(U,y+gh));
  }
 }
 q.solid(0x71807d,r(.994),()=>y+b.height-.92,()=>y+gh-.20);
 q.solid(0x64736e,r(.56),()=>y+b.height,()=>y+b.height-.94);
}
function scDraw(q,b,y,grade,pr){
 // Main western mass, within the larger mapped building outline. Public
 // design's small setback forecourt and rear lower band are not full-height.
 const base=[[121.522941,25.062502],[121.522979,25.062566],[121.523398,25.062554],[121.523424,25.062455],[121.523325,25.062320],[121.523034,25.062311]].map(pr);
 const C=base.reduce((s,p)=>s.map((x,i)=>x+p[i]/base.length),[0,0]);
 const ring=s=>base.map(p=>mix(C,p,s));
 const G=[0x668c9b,0xa5b8bd,0x789cab,0x557988,0x7896a4,0x8daab3];
 const r=ring(.98),l=ring(.919),m=ring(.853),end=ring(.798);
 q.solid(0x9a9690,ring(1.014),()=>y+.45,p=>(grade(...p)??y)-.18);
 facet(q,r,l,y+.45,y+11.4,[0x6c8f97,0x8dabae,0x4e737f,0x65868a,0x6e888a,0x6e9aa5]);
 facet(q,l,r,y+11.4,y+13,G);
 const n=11;
 for(let j=0;j<n;j++){
  const a=y+13+36*j/n,z=y+13+36*(j+1)/n;
  facet(q,r,r,a,z,G.map((c,i)=>(i+j)%5===0?0x84a2ad:c));
  facet(q,ring(.985),ring(.985),z-.12,z,[0xb5c5c7]);
 }
 facet(q,r,m,y+49,y+52.1,[0x748a7f,0x648184,0x728e8f,0x7b9281]);
 facet(q,m,end,y+52.1,y+56.8,G);
 const upper=end.map((p,i)=>v3(p,y+[58.7,61.55,57.7,59.25,56.95,58.8][i]));
 for(let i=0;i<6;i++){
  const j=(i+1)%6;q.quad(G[i],v3(end[i],y+56.8),v3(end[j],y+56.8),upper[j],upper[i],2);
  q.tri(0x9caeaf,upper[i],upper[j],v3(C,y+58.7));
 }
 // Bright raised diagonal bands, drawn on the real model surface rather
 // than flat decals in space. Width/profile are only visual approximations.
 const S=normal(r);
 for(let i=0;i<6;i++){
  const j=(i+1)%6,A=r[i],B=r[j],dx=B[0]-A[0],dz=B[1]-A[1],d=Math.hypot(dx,dz);if(d<1)continue;
  const outer=[S*dz/d,-S*dx/d];
  const P=(p0,p1,u,z,s=.17)=>{const p=mix(p0,p1,Math.max(0,Math.min(1,u)));return [p[0]+outer[0]*s,y+z,p[1]+outer[1]*s]};
  const beam=(R0,R1,a,z,b,H,w,c)=>q.quad(c,P(R0[i],R0[j],a-w/d,z),P(R0[i],R0[j],a+w/d,z),P(R1[i],R1[j],b+w/d,H),P(R1[i],R1[j],b-w/d,H));
  const trim=[0xced1cd,0xb8c4c4][i%2];
  for(const a of [.16,.5,.84]){beam(r,l,a,.75,a,5.35,.45,trim); const u=a<.45?.13:-.13;beam(r,l,a,5.35,a+u,11.4,.48,trim);beam(r,l,a,5.35,a-u,11.4,.48,trim)}
  for(const [lo,hi] of [[13,24.9],[24.9,36.9],[36.9,49]]){
   const segments=d>27?3:d>15?2:1;for(let k=0;k<segments;k++){
    const a=(k+.05)/segments,c=(k+.95)/segments;
    beam(r,r,a,lo,c,hi,.44,trim);beam(r,r,c,lo,a,hi,.44,trim);
   }
  }
  for(const a of [.12,.43,.76]){
   beam(r,m,a,49,a+.12,52.1,.43,trim);beam(m,end,a+.12,52.1,a+.24,56.8,.48,trim);
  }
 }
}
function draw(api,{b,q,ground,groundAt,project}){
 if(b.variant==='mq-scsb'){scDraw(q,b,ground,groundAt,project);return true}
 if(b.variant==='mq-sunny'){sunnyDraw(q,b,ground,groundAt);return true}
 return false;
}
function street(q,project,height){
 const projectPath=r=>r.pts.map(project);
 const flat=(a,b,p0,p1,w,col,dy)=>{
  const v=[b[0]-a[0],b[1]-a[1]],d=Math.hypot(...v);if(d<.1)return false;
  function f(t,k){const p=[a[0]+v[0]*t-v[1]/d*k,a[1]+v[1]*t+v[0]/d*k];return v3(p,height(...p)+dy);}
  const ring=[f(p0,-w*.5),f(p1,-w*.5),f(p1,w*.5),f(p0,w*.5)];
  if(!ring.flat().every(Number.isFinite))return false;q.quad(col,...ring);return true;
 };
 let cross=0,walk=0;
 for(const x of data.crossings){
  const R=projectPath(x);let seen=false,acc=0,next=.56;
  for(let j=1;j<R.length;j++){
   const A=R[j-1],B=R[j],d=Math.hypot(B[0]-A[0],B[1]-A[1]);if(d<.1)continue;
   while(next<acc+d){
    const u=(next-acc)/d,v=Math.min(1,u+.37/d);
    if(v-u>.1/d)seen=flat(A,B,Math.max(0,u),v,2.19,0xe6dfce,.382)||seen;
    next+=1.02;
   }acc+=d;
  }if(seen)cross++;
 }
 for(const x of data.walks){
  const R=projectPath(x);let seen=false;
  for(let j=1;j<R.length;j++){
   const A=R[j-1],B=R[j],N=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/5));
   for(let i=0;i<N;i++)seen=flat(A,B,i/N,(i+1)/N,.26,0xbdb39a,.184)||seen;
  }if(seen)walk++;
 }
 return {cross,walk};
}
globalThis.A21MinquanBanks={data,sources,views,decorate,draw,street};
})();
