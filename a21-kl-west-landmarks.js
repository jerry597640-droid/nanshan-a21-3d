/* A21 Keelung historic harbor / hillside exteriors, original Three.js. */
(()=>{
'use strict';
const geo={"xu":[[[121.7441674,25.1274694],[121.7442267,25.1273344],[121.7443715,25.1273866],[121.7443121,25.1275216],[121.7441674,25.1274694]]],"schoolFront":[[[121.7371445,25.1346402],[121.7372317,25.1345911],[121.7373494,25.1347556],[121.7373861,25.1348068],[121.7372981,25.1348543],[121.7371445,25.1346402]]],"schoolLong":[[[121.7367264,25.1340996],[121.7368162,25.1340464],[121.7372317,25.1345911],[121.7371445,25.1346402],[121.7367264,25.1340996]]],"harbor":[[[121.7402215,25.1330022],[121.7402256,25.1329792],[121.7402339,25.1329578],[121.740248,25.1329434],[121.7406245,25.1327402],[121.7406713,25.1328112],[121.7409115,25.1331762],[121.7408664,25.1332005],[121.7408019,25.1332352],[121.7404988,25.1333981],[121.7404738,25.1334115],[121.7402291,25.1330384],[121.7402224,25.1330219],[121.7402215,25.1330022]],[[121.7402639,25.1329949],[121.7402641,25.1330131],[121.740271,25.1330302],[121.7402838,25.1330442],[121.740301,25.1330537],[121.7403207,25.1330574],[121.7403398,25.1330552],[121.7403572,25.1330477],[121.7403711,25.1330355],[121.7403799,25.1330199],[121.7403828,25.1330026],[121.7403794,25.1329854],[121.7403702,25.1329701],[121.740356,25.1329582],[121.7403384,25.132951],[121.7403192,25.1329493],[121.7402996,25.1329534],[121.7402827,25.1329633],[121.7402703,25.1329776],[121.7402639,25.1329949]]],"ocam":[[[121.7399413,25.1325844],[121.7399415,25.1325771],[121.7399427,25.1325698],[121.7399449,25.1325625],[121.7399484,25.132556],[121.7399536,25.1325494],[121.7399599,25.1325436],[121.7399669,25.1325376],[121.7399745,25.1325325],[121.7399827,25.1325274],[121.7400901,25.1324677],[121.7401016,25.1324852],[121.7401126,25.1325029],[121.7401197,25.1325137],[121.7401514,25.1325636],[121.7401788,25.132549],[121.7401916,25.1325543],[121.7402038,25.1325623],[121.7402149,25.1325717],[121.7402256,25.132583],[121.7402347,25.1325953],[121.7402417,25.1326069],[121.740249,25.132621],[121.7402541,25.132636],[121.7402571,25.1326508],[121.7402577,25.1326638],[121.7402267,25.1326813],[121.7402394,25.1326992],[121.7402754,25.1327588],[121.7401416,25.132833],[121.7401332,25.1328377],[121.7401093,25.1328512],[121.7399995,25.1326841],[121.7399523,25.1326134],[121.7399484,25.1326063],[121.7399453,25.1325999],[121.7399427,25.132592],[121.7399413,25.1325844]]],"bridge":[[[121.7381073,25.1300229],[121.7381168,25.1301227],[121.7381498,25.1302704],[121.738173,25.1303493],[121.7382235,25.1305146],[121.7383551,25.1307806],[121.73837,25.1308169],[121.738342,25.1308776],[121.7382883,25.1309902],[121.7376649,25.131366],[121.7376324,25.1313844]],[[121.738471,25.1307206],[121.7383551,25.1307806]],[[121.7376324,25.1313844],[121.7375928,25.1313961]],[[121.7376324,25.1313844],[121.7376124,25.1313568],[121.737633,25.1313455],[121.7376501,25.1313692]]]};
const profile={
 harbor:{name:'海港大樓｜原基隆港合同廳舍',c:[121.7405515,25.1330765],d:105,u:10,f:[-.78,1.15],old:'harbor',ref:'https://nchdb.boch.gov.tw/assets/overview/historicalBuilding/20030120000003',tip:'仁愛區港西街6號，正式文資名稱為海港大樓。保留既有圓角、圓塔、米白紋面磚與水平窗帶；不要與旁邊基隆關稅大廈或東岸基港大樓混為一棟。'},
 ocam:{name:'陽明海洋文化藝術館｜陽明海運舊廈',c:[121.7401702,25.1326393],d:74,u:7,f:[1.05,.56],old:'shipping',ref:'https://nchdb.boch.gov.tw/assets/overview/historicalBuilding/20030120000002',tip:'仁愛區港西街4號。1915年館舍保留洋式拱廊、淺色線腳、牛眼窗及現代使用的屋面；不復原早年毀損的尖塔。'},
 xu:{name:'許梓桑古厝｜慶餘堂現存牆體',c:[121.7442694,25.127428],d:52,u:3,f:[.15,-1.25],ref:'https://nchdb.boch.gov.tw/assets/overview/historicalBuilding/20040301000001',tip:'仁愛區愛四路2巷15號。依市府文資及公開現況畫斑駁磚牆、三合院院埕與依坡基座；不加已不存在的屋面，不當成修復後或可進入。'},
 school:{name:'原太平國小｜太平青鳥舊址',c:[121.737085,25.134513],d:104,u:6,f:[1.27,.35],ref:'https://www.twarchitect.org.tw/works/%E5%9F%BA%E9%9A%86%E5%B8%82%E5%A4%AA%E5%B9%B3%E5%9C%8B%E5%B0%8F/',tip:'中山一路189巷135號。白色面磚校舍、木構瞭望亭與外掛階梯。太平青鳥書店已退場；以校舍外觀呈現，不作營業或通行資訊。'},
 esquare:{name:'微風東岸｜基隆東岸廣場 E-SQUARE',c:[121.74334,25.13032],d:111,u:13,f:[-.55,1.23],ref:'https://travel.klcg.gov.tw/TourContent.aspx?n=7841&s=537',tip:'仁愛區仁二路236號。地上4層、設計高度17.95公尺。沿用東岸商場原量體，補深色玻璃、屋頂約200公尺藍色PU跑道與綠色空中平台。店家及屋頂開放情形以現場為準；原公車候車與地下停車保留。'},
 bridge:{name:'中山人行陸橋｜舒淇橋',c:[121.738191,25.130753],d:129,u:4,f:[.42,-1.22],ref:'https://news.pts.org.tw/article/730851',tip:'2024整修後保留、2026市府仍維養。藍色拱形雨棚分段、跨鐵道區段及具圖資的端段樓梯為近似；不是移除後復原，亦非通行驗證。'},
 parking:{name:'基隆站南站｜周邊地面停車',c:[121.737904,25.130234],d:106,u:3,ref:'https://www.openstreetmap.org/way/533464257',tip:'保留七區圖層的地面停車面域，非即時車位；中山陸橋是人行橋，不作車道。'},
 xuPark:{name:'慶餘堂周邊｜博愛地下停車',c:[121.7412922,25.1279078],d:108,u:4,ref:'https://www.openstreetmap.org/way/868034753',tip:'公開資料的地下場定位，非實測入口、車位或上山行車建議。'}
};
const rgba={stone:[0x958a77,.05,.94],mortar:[0xb9ab97,.03,.91],brick:[0x85503e,.04,.90],brickP:[0x9e6852,.04,.89],brickD:[0x714e43,.04,.9],oldWhite:[0xd1c5aa,.05,.91],dark:[0x655b51,.11,.83],pave:[0x9c9382,.04,.88],leaf:[0x65804a,.03,.90],ivory:[0xece9df,.05,.89],warm:[0xd5d0c3,.04,.90],black:[0x525552,.14,.80],glass:[0x456572,.42,.28],glassL:[0x7899a4,.46,.33],timber:[0x85513c,.03,.79],timberL:[0xab7858,.04,.76],blue:[0x54bad3,.24,.59],blueDark:[0x378fa9,.28,.66],blueL:[0x9bd2d5,.32,.40],steel:[0x6b706b,.39,.60],cream:[0xcbbba3,.10,.84],white:[0xeedaa1,.05,.59],zinc:[0x8c8e89,.27,.69],gray:[0xa2a6a1,.15,.82]};
const mix=(a,b,t)=>a+(b-a)*t, blend=(a,b,t)=>a.map((p,i)=>mix(p,b[i],t)),center=a=>a.reduce(([x,z],p)=>[x+p[0]/a.length,z+p[1]/a.length],[0,0]);
const close=(a,b,m)=>Math.hypot(a[0]-b[0],a[1]-b[1])<m, dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const area=a=>a.reduce((g,p,i)=>{const q=a[(i+1)%a.length];return g+p[0]*q[1]-q[0]*p[1]},0)*.5;
const bounds=a=>[Math.min(...a.map(p=>p[0])),Math.min(...a.map(p=>p[1])),Math.max(...a.map(p=>p[0])),Math.max(...a.map(p=>p[1]))];
const rect=(s,t,w,h)=>[[s-w/2,t-h/2],[s+w/2,t-h/2],[s+w/2,t+h/2],[s-w/2,t+h/2]],scale=(r,k,o=[0,0])=>r.map(p=>blend(o,p,k));
const Y=(p,y)=>[p[0],typeof y==='function'?y(p):y,p[1]];
function inRing(a,r){
 let b=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [x,z]=r[i],[u,v]=r[j];if((z>a[1])!==(v>a[1])&&a[0]<x+(u-x)*(a[1]-z)/(v-z))b=!b
 }return b
}
// Extend only the existing east-mall mesh batches. The 200 m reference is
// municipal; this visual centreline is clipped to the OSM roof footprint.
function dressESquare(q,r,h){
 if(!q?.quad||r.length<4)return 0;
 let U=[1,0],M=0;for(let j=0;j<r.length;j++){
  const a=r[j],b=r[(j+1)%r.length],l=dist(a,b);if(l>M){M=l;U=[(b[0]-a[0])/l,(b[1]-a[1])/l]}
 }
 // Enforce the same compass-facing axes regardless of the ring winding.
 if(U[1]>0)U=U.map(v=>-v);
 const V=[-U[1],U[0]],proj=p=>[p[0]*U[0]+p[1]*U[1],p[0]*V[0]+p[1]*V[1]],bb=bounds(r.map(proj));
 const uv=[(bb[0]+bb[2])/2,(bb[1]+bb[3])/2],pt=(x,z)=>[(x+uv[0])*U[0]+(z+uv[1])*V[0],(x+uv[0])*U[1]+(z+uv[1])*V[1]];
 const q3=(x,z,y)=>Y(pt(x,z),y),roof=h+.032;
 const A=27.1,B=25.55,R=6.25,edges=[[-1,-1,-Math.PI],[1,-1,-Math.PI*.5],[1,1,0],[-1,1,Math.PI*.5]];
 const run=(w,cap=12)=>edges.flatMap(([x,z,s])=>Array.from({length:cap+1},(_,i)=>{
  const a=s+i/cap*Math.PI*.5;return pt(x*(A-R)+Math.cos(a)*(R+w),z*(B-R)+Math.sin(a)*(R+w))
 }));
 let met=0;const t=run(0),out=run(1.69),inside=run(-1.69),complete=out.every(p=>inRing(p,r));
 if(!complete)return 0;
 for(let i=0;i<t.length;i++){
  const j=(i+1)%t.length;met+=dist(t[i],t[j]);
  q.quad('klRun',Y(out[i],roof+.031),Y(out[j],roof+.031),Y(inside[j],roof+.031),Y(inside[i],roof+.031));
 }
 for(const width of [-1.54,-.54,.54,1.54]){
  const a=run(width-.032),b=run(width+.032);
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length;q.quad('klRunStripe',Y(a[i],roof+.046),Y(a[j],roof+.046),Y(b[j],roof+.046),Y(b[i],roof+.046))
  }
 }
 const box=(x,z,w,d,y0,y1,wall,top=wall)=>{
  const p=rect(x,z,w,d).map(([a,b])=>pt(a,b));
  if(!p.every(z=>inRing(z,r)))return false;
  q.quad(top,...p.map(z=>Y(z,y1)));
  for(let j=0;j<4;j++){const k=(j+1)%4;q.quad(wall,Y(p[j],y0),Y(p[k],y0),Y(p[k],y1),Y(p[j],y1))}
  return true;
 };
 // Two green terraces inside the loop, short planter / bench segments and
 // lightweight light-gray upper covers, all within the same existing roof.
 box(-13.4,14.8,15,13,roof,roof+.08,'hubPave','klRoofTurf');
 box(13.7,-14.8,15,13,roof,roof+.08,'hubPave','klRoofTurf');
 for(const [x,z] of [[-11,9],[-18,15],[-15,18],[11,-9],[17,-15],[15,-18]]){
  box(x,z,1.50,1.50,roof,roof+.3,'hubPave','klRoofTurf');
  box(x,z,1.1,.75,roof+.27,roof+.82,'leaves');
 }
 for(const [x,z,w,d] of [[-24,-10,12,13],[-9,5,15,9],[23,9,11,15],[8,-24,13,10]]){
  if(!box(x,z,w,d,roof+1.15,17.94,'hubRoof','white'))continue;
  for(const side of [-1,1]){
   const a=x+side*(w/2-.7);
   q.quad('klMallGlass',q3(a,z-d*.41,roof+.33),q3(a,z+d*.41,roof+.33),q3(a,z+d*.41,roof+1.14),q3(a,z-d*.41,roof+1.14));
  }
  for(const dx of [-.42,.42])for(const dz of [-.42,.42])box(x+w*dx,z+d*dz,.24,.27,roof,roof+1.14,'hubRoof');
 }
 return Math.round(met*10)/10;
}
function install(api,{go,grade,state,existing}){
 if(!globalThis.A21CountyLayers?.ids.includes('kl'))return null;
 const m=api.manager,root=new api.Group();root.name='基隆港西與山城地標';root.visible=false;m.scene.add(root);
 const materials={},active=new Map(),extensions=new Map();let next=0,rev=0,last='';const protectedIDs=['w371610693','w534329220','w1088824812'];
 for(const [k,[color,metalness,roughness]]of Object.entries(rgba))materials[k]=new api.MeshStandardMaterial({color,metalness,roughness,side:2});
 const world=p=>api.geoToWorld(...p),G=(x,z)=>{const q=grade(x,z);return Number.isFinite(q?.y)&&!String(q.key).endsWith(':flat')?q.y:NaN};
 const ray=api.Raycaster&&new api.Raycaster(),top=api.Vector3&&new api.Vector3(),down=api.Vector3&&new api.Vector3(0,-1,0);
 let probes=new Map(),terrainStamp='';
 function terrainSample(x,z){
  const y=G(x,z);if(!Number.isFinite(y)||!ray)return y;
  const regional=m.region?.surface;
  if(!(m.region?.root?.visible&&regional?.visible&&globalThis.a21Nation?.usesKeelungGround?.()))return y;
  const id=Math.round(x*100)+','+Math.round(z*100);
  if(probes.has(id))return probes.get(id);
  top.set(x,y+1500,z);ray.set(top,down);ray.far=2000;
  const hit=ray.intersectObject(regional,true).find(h=>h.object.visible&&Number.isFinite(h.point.y));
  const value=hit?.point.y??y;probes.set(id,value);return value;
 }
 const records={};
 for(const key of Object.keys(profile)){
  const P=profile[key];if(!['harbor','ocam','xu','school','bridge'].includes(key))continue;
  const [x,z]=world(P.c),w=geo[key]||[geo.schoolFront[0],geo.schoolLong[0]];
  const pts=key==='bridge'?w.map(l=>l.map(world)):w.map(r=>r.slice(0,-1).map(world));
  records[key]={x,z,key,P,pts,shapes:pts.map(r=>r.map(p=>[p[0]-x,p[1]-z])),bbox:pts.map(bounds)}
 }
 function batch(){
  const b={};
  function tri(k,a,c,d){
   if(![...a,...c,...d].every(Number.isFinite))return;
   const u=c.map((v,i)=>v-a[i]),v=d.map((v,i)=>v-a[i]);
   if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-8)return;
   (b[k]??=[]).push(...a,...c,...d);
  }
  function quad(k,a,c,d,e){tri(k,a,c,d);tri(k,a,d,e)}
  function face(k,r,y){for(const a of api.triangulate(r))tri(k,...a.map(i=>Y(r[i],y)))}
  function loft(k,a,c,h,H){
   a.forEach((p,i)=>{const j=(i+1)%a.length;quad(k,Y(p,h),Y(a[j],h),Y(c[j],H),Y(c[i],H))});
  }
  function block(k,r,y,Y,top=k){loft(k,r,r,y,Y);face(top,r,Y)}
  function line(k,a,c,w,wh=w){
   const dx=c[0]-a[0],dz=c[2]-a[2],d=Math.hypot(dx,dz),Q=(p,i,j)=>[p[0]+(d?dz/d:1)*i*w,p[1]+j*wh,p[2]-(d?dx/d:0)*i*w];
   if(d<.01){block(k,rect(a[0],a[2],2*w,2*w),Math.min(a[1],c[1]),Math.max(a[1],c[1]));return}
   for(const j of [-1,1]){
    quad(k,Q(a,j,-1),Q(c,j,-1),Q(c,j,1),Q(a,j,1));quad(k,Q(a,-1,j),Q(c,-1,j),Q(c,1,j),Q(a,1,j))
   }
  }
  function toMesh(g){
   for(const [k,a] of Object.entries(b)){
    const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(a,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const o=new api.Mesh(geo,materials[k]);o.name=g.name+'｜'+k;o.receiveShadow=true;g.add(o)
   }
  }
  return{quad,tri,face,loft,block,line,toMesh};
 }
 function trim(r,fn){
  const sign=area(r)>=0?1:-1;
  r.forEach((a,i)=>{const c=r[(i+1)%r.length],d=dist(a,c);if(d<.02)return;
   const P=(t,y,o=0)=>[mix(a[0],c[0],t)+sign*o*(c[1]-a[1])/d,y,mix(a[1],c[1],t)-sign*o*(c[0]-a[0])/d];
   fn({a,c,d,i,P})
  });
 }
 // Existing harbor and OCAM meshes stay authoritative. A small close-range
 // independent relief batch follows their datum; no additional solid outline.
 function adorn(entry,old){
  const D=globalThis.A21KeelungData?.cases?.find(v=>v.id===entry.P.old);
  if(!D)return;
  const b=batch(),g=new api.Group();g.name=entry.P.name+'｜近景線腳／窗礎';const harbor=entry.key==='harbor';
  for(const p of D.parts){
   const h=p.height;if(h>D.h)continue;
   const r=p.rings[0].slice(0,-1);
   trim(r,({d,P,i})=>{
    if(d<.45)return;
    const rail=(k,y,t,o=.17)=>b.quad(k,P(0,y,o),P(1,y,o),P(1,y+t,o),P(0,y+t,o));
    if(harbor){
     rail('oldWhite',h-.83,.11,.141);rail('gray',h-.93,.054,.111);
     rail('cream',1.42,.103,.143);
     if(d>2)for(const y of [6.23,10.21,14.01,17.50])rail('gray',y,.047,.093);
    }else{
     rail('cream',h-.69,.12,.153);rail('oldWhite',h-.87,.074,.151);
     if(d>2.5){
      const n=Math.max(1,Math.round(d/3.65));
      for(let j=0;j<n;j++){
       const f=(j+.5)/n,w=Math.min(.37/n,1.12/d);
       for(const h of [4.24,8.23,12.04]){
        const top=P(f,h,.19);b.line('oldWhite',P(f-w,h,.17),P(f+w,h,.17),.036,.049);
        b.tri('cream',P(f-w,h-.05,.18),P(f+w,h-.05,.18),[top[0],h+.142,top[2]])
       }
      }
     }
    }
   })
  }
  b.toMesh(g);old.add(g);extensions.set(entry.key,{g,old});
 }
 function ruin(R,H){
  const b=batch(),g=new api.Group();g.name=R.P.name;
  const r=R.shapes[0],{x,z}=R,sub=(p)=>Math.min(-.22,terrainSample(x+p[0],z+p[1])-H-.26),p=scale(r,.97);
  const uv=([s,t])=>blend(blend(r[0],r[1],s),blend(r[3],r[2],s),t),strip=(s,t,w,h)=>rect(s,t,w,h).map(uv);
  // House courtyard is not roofed: low base and broken walls only.
  b.block('stone',p,sub,.32,'pave');
  b.block('pave',strip(.50,.50,.67,.54),.33,.395,'pave');
  for(const [s,t,w,h,n] of [[.49,.81,.82,.066,2.85],[.20,.58,.052,.51,2.10],[.81,.58,.051,.55,2.62],[.16,.25,.20,.052,1.19],[.82,.24,.19,.054,1.56],[.50,.16,.46,.043,.63]]){
   const W=strip(s,t,w,h),sections=Math.max(4,Math.round(Math.max(w,h)*12));
   for(let j=0;j<sections;j++){
    const a=j/sections,c=(j+1)/sections,S=w>h?[mix(s-w/2,s+w/2,(a+c)/2),t,w/sections+.0005,h]:[s,mix(t-h/2,t+h/2,(a+c)/2),w,h/sections+.0005];
    const K=strip(...S),delta=n+.14*Math.sin(j*4.45)-.55*Number(j%7===1);
    b.block(j%3===0?'brickD':'brick',K,.399,delta,'brickP');
   }
   trim(W,({d,P,i})=>{
    if(d<3)return;
    for(let row=0;row<Math.ceil(n*3.8);row++){
     let y=.56+row*.198;if(y>n-.17)continue;
     b.line('mortar',P(.02,y,.019),P(.98,y,.019),.018,.013);
     const count=Math.min(29,Math.ceil(d/.45));
     for(let u=1;u<count;u++){
      const t=(u+row%2*.48)/count; b.quad((u+row)%7===0?'oldWhite':'brickP',P(t,y,.025),P(t+.27/count,y,.027),P(t+.22/count,y+.072,.03),P(t,y+.069,.028))
     }
    }
   });
  }
  for(const sign of [-1,1]){
   b.block('stone',strip(.49+sign*.105,.752,.068,.092),.4,2.50,'oldWhite');
   b.block('oldWhite',strip(.49+sign*.105,.752,.084,.116),2.43,2.59)
  }
  b.block('oldWhite',strip(.49,.752,.28,.085),2.55,2.78);
  for(const [s,t]of [[.12,.60],[.20,.81],[.83,.73],[.75,.39],[.29,.84]])b.block('leaf',strip(s,t,.084,.063),.37,.57);
  g.position.set(x,H,z);b.toMesh(g);return g;
 }
 function school(R,H){
  const b=batch(),g=new api.Group();g.name=R.P.name;
  const {x,z}=R,front=R.shapes[0],span=R.shapes[1],ys=p=>Math.min(-.34,terrainSample(x+p[0],z+p[1])-H-.28),C=center(front);
  const floors=[.37,3.37,6.42,9.75];
  for(const r of [front,span]){
   const cent=center(r),main=r===front,wall=scale(r,.964,cent);
   b.block('warm',r,ys,.40,'ivory');
   b.block('ivory',wall,.4,9.75,'gray');
   for(const f of floors)b.block('ivory',scale(r,.997,cent),f-.16,f+.17,'warm');
   const RH=scale(r,.991,cent);
   b.loft('ivory',RH,RH,9.57,10.20);
   const rim=scale(RH,.943,cent);
   trim(RH,({a,c,i})=>{const j=(i+1)%RH.length;
    b.quad('ivory',Y(a,10.20),Y(c,10.20),Y(rim[j],10.20),Y(rim[i],10.20))
   });
   trim(r,({P,d,a,c,i})=>{
    if(d<1.5)return;
    const N=Math.max(1,Math.round(d/(main?3.45:3.78)));
    const face=(k,l,r,h,H,o=.019)=>b.quad(k,P(l,h,o),P(r,h,o),P(r,H,o),P(l,H,o));
    for(let j=0;j<N;j++)for(let f=0;f<3;f++){
     const u=j/N,v=(j+1)/N,h=floors[f],wide=d>16;
     const off=(1-.964)*dist(cent,blend(a,c,.5))*.42;
     face('black',u+.051/N,v-.05/N,h+.27,h+2.65,-off);
     face(f===0?'glass':'glassL',u+.095/N,v-.110/N,h+.46,h+2.46,-off+.05);
     if(wide&&f>0){
      face('ivory',u,v,h+.26,h+1.09,.022);face('timber',u,v,h+1.11,h+1.17,.013);
      face('black',u+.49/N,u+.51/N,h+1.17,h+2.65,-off+.062)
     }
     face('ivory',u,u+.052/N,h+.14,h+2.72,.073);
     if(f===2&&i%2===0)face('ivory',u+.063/N,v-.064/N,9.27,9.59,.026)
    }
   })
  }
  const near=blend(center(front),center(span),.17),a=front[1],c=front[2],D=dist(a,c),u=(c[0]-a[0])/D,v=(c[1]-a[1])/D;
  const P=(s,t)=>[near[0]+s*u-v*t,near[1]+s*v+u*t],Q=(s,t,w,d)=>rect(s,t,w,d).map(([s,t])=>P(s,t));
  const watch=Q(0,0,9.16,4.13),up=Q(0,0,9.34,4.31);
  b.block('timber',watch,10.19,10.52,'timberL');b.block('timber',up,12.77,13.02,'timber');
  const q=Q(0,0,8.90,3.9);for(const p of q)b.block('timber',rect(...p,.24,.24),10.45,12.80);
  for(const s of [-4.28,4.28])for(let j=0;j<5;j++){const p=P(s,-1.89+j*.93);b.block('timberL',rect(...p,.105,.12),10.55,11.55)}
  // External stair attached to the visible facade, clipped to modeled envelope.
  const from=P(-4.6,1.62),to=P(3.1,1.62);const N=22;
  for(let i=0;i<N;i++){
   const t=(i+.5)/N,p=blend(from,to,t),h=mix(6.49,10.17,t),R=rect(0,0,.52,1.12).map(([s,k])=>[p[0]+s*u-k*v,p[1]+s*v+k*u]);b.block('timberL',R,h-.17,h);
  }
  for(const a of [1.12,2.13])b.line('timber',Y(P(-4.6,a),7.59),Y(P(3.1,a),11.27),.046);
  g.position.set(x,H,z);b.toMesh(g);return g;
 }
 function bridge(R,H){
  const b=batch(),g=new api.Group();g.name=R.P.name;const {x,z}=R,lines=R.shapes,path=lines[0];
  const parts=[0];for(let j=1;j<path.length;j++)parts.push(parts[j-1]+dist(path[j],path[j-1]));
  const L=parts.at(-1),F=path.map(p=>G(x+p[0],z+p[1])-H);
  // Keep the elevated deck independent of ground: local clearances are conceptual,
  // not the street-level curves of the terrain. This is neither a route nor survey.
  const deck=Math.max(...F.slice(2,-1)) + 5.35;
  const plan=(s)=>{
   const t=Math.max(0,Math.min(L,s));let i=1;while(i<parts.length-1&&parts[i]<t)i++;
   const v=parts[i]-parts[i-1];return blend(path[i-1],path[i],(t-parts[i-1])/v);
  };
  const height=d=>deck-.64+.82*(d/L)+Math.min(2.20,Math.max(0,(d-156)*.057));
  function offset(d,w){
   const p=plan(d),a=plan(d-1.14),c=plan(d+1.14),v=dist(a,c)||1;
   return [p[0]+(c[1]-a[1])*w/v,p[1]-(c[0]-a[0])*w/v]
  }
  const W=1.25,N=Math.ceil(L/2.57);
  const q=(s,t,h)=>Y(offset(s,t),height(s)+h);
  for(let i=0;i<N;i++){
   const a=i*L/N,c=(i+1)*L/N,v=(a+c)*.5,isRail=v>125&&v<149;
   b.quad('gray',q(a,-W,0),q(c,-W,0),q(c,W,0),q(a,W,0));
   for(const sign of [-1,1]){
    const s=sign*W;
    b.quad('steel',q(a,s,-.48),q(c,s,-.48),q(c,s,.04),q(a,s,.04));
    b.quad('cream',q(a,s,.035),q(c,s,.035),q(c,s,.15),q(a,s,.15));
    b.line('blueDark',q(a,s,1.04),q(c,s,1.04),.027,.035);
    for(let k=0;k<10;k++){const t=mix(a,c,k/10);b.line('steel',q(t,s,.10),q(t,s,1.04),.014)}
    b.line('cream',q(a,s,.08),q(a,s,1.47),.059);
    // Curved eaves above individual openings rather than walls.
    const e=s=>1.57+.71*Math.sin(Math.PI*(s-a)/(c-a));
    if(!isRail)for(let u=0;u<9;u++){
     const U=mix(a,c,u/9),V=mix(a,c,(u+1)/9);
     b.quad('blue',q(U,s,e(U)),q(V,s,e(V)),q(V,s,2.36),q(U,s,2.36))
    }
    if(isRail){
     for(let j=0;j<13;j++){
      const t=mix(a,c,j/13);
      b.line('blueL',q(t,s,1.06),q(t,s,2.15),.014,.014)
     }
     b.line('blueL',q(a,s,1.52),q(c,s,1.52),.016,.017);
     b.line('blueL',q(a,s,2.02),q(c,s,2.02),.016,.017);
    }
   }
   for(let j=0;j<10;j++){
    const rad=j*Math.PI/10,ad=(j+1)*Math.PI/10,V=t=>-1.291*Math.cos(t),Y=t=>(isRail?2.22:2.35)+(isRail?.83:.66)*Math.sin(t);
    const roof=isRail?'blueL':i%3===0?'blueDark':'blue';
    b.quad(roof,q(a,V(rad),Y(rad)),q(c,V(rad),Y(rad)),q(c,V(ad),Y(ad)),q(a,V(ad),Y(ad)));
    b.line(isRail?'blueDark':'blue',q(a,V(rad),Y(rad)),q(a,V(ad),Y(ad)),.027,.019);
   }
   if(i%4===2)b.line('white',q(v,-.24,2.72),q(v,.24,2.72),.035,.026);
  }
  // Pier points are spaced away from the mapped tracks and open roads.
  for(const d of [12,33,54,74,94,105,151,159,190]){
   const a=plan(d),gnd=G(x+a[0],z+a[1])-H,y=height(d)-.47;
   if(!Number.isFinite(gnd)||y<gnd+.54)continue;
   b.block('cream',rect(...a,.75,.76),gnd-.35,y,'stone');
   b.block('stone',rect(...a,.97,.95),y-.43,y)
  }
  const approach=(points,deckAt)=>{
   const startX=points[0],endX=points.at(-1);
   const EF=dist(plan(deckAt),startX)<dist(plan(deckAt),endX)?endX:startX;
   const SF=EF===endX?startX:endX,pad=G(x+EF[0],z+EF[1])-H,D=dist(SF,EF);
   if(D<1.2||!Number.isFinite(pad)||height(deckAt)-pad>D*.84+.65)return;
   const n=Math.ceil(D/.35),U=[(EF[0]-SF[0])/D,(EF[1]-SF[1])/D],step=(t,y,w)=>Y([mix(SF[0],EF[0],t)+U[1]*w,mix(SF[1],EF[1],t)-U[0]*w],y);
   for(let j=0;j<n;j++){
    const a=j/n,c=(j+1)/n,y=mix(height(deckAt),pad+.15,a),h=mix(height(deckAt),pad+.15,c);
    b.quad('cream',step(a,y,-.79),step(c,y,-.79),step(c,y,.79),step(a,y,.79));
    b.quad('stone',step(c,y,-.79),step(c,h,-.79),step(c,h,.79),step(c,y,.79));
    if(j%3===0)for(const v of [-.79,.79])b.line('blueDark',step(a,y,v),step(a,y+.83,v),.027);
   }
   for(const v of [-.79,.79])b.line('blueDark',step(0,height(deckAt)+.83,v),step(1,pad+.98,v),.04)
  };
  approach(lines[1],parts[5]);approach(lines[2],L);
  // OSM 532824987 bends back in a short branch: retain source but do not invent
  // approach geometry when its vertical transition is not verified.
  g.position.set(x,H,z);g.userData.deck=deck+H;g.userData.centerlineLength=L;b.toMesh(g);return g;
 }
 const panel=document.createElement('details');panel.id='klwest-panel';panel.className='county-audit';
 panel.innerHTML='<summary>基隆｜港西與山城地標</summary><div style="display:flex;gap:.38rem;flex-wrap:wrap"><select id="klwest-select" aria-label="基隆港西與山城地標定位" style="flex:1;min-width:0;max-width:100%"></select><button type="button" id="klwest-go">前往</button><button type="button" id="klwest-google">Google 3D 對照</button></div><div id="klwest-status" role="status" style="font-size:12px;color:#f1ca83"></div><small id="klwest-note" style="display:block;color:#c0e0e9;line-height:1.58"></small><small><a href="./data/klwest/README.md" target="_blank" rel="noopener" style="color:#9dd5fa">來源與模型限制</a> ・ <a id="klwest-ref" href="https://nchdb.boch.gov.tw/assets/overview/historicalBuilding/20030120000003" target="_blank" rel="noopener" style="color:#9dd5fa">所選位置資料</a></small>';
 document.getElementById('county-layer-status').after(panel);
 const el=k=>document.getElementById('klwest-'+k),sel=el('select');
 for(const [k,P] of Object.entries(profile))sel.append(new Option(P.name,k));
 function focus(k){
  const id=Object.hasOwn(profile,k)?k:'harbor',p=profile[id];
  sel.value=id;el('note').textContent=p.tip;el('ref').href=p.ref;panel.open=true;
  if(id==='esquare')globalThis.a21Nation?.klhub?.focus('site',false);
  go({lon:p.c[0],lat:p.c[1],height:p.d*(innerWidth<640?1.17:1),targetAbove:p.u,terrainHint:({xu:23,school:53}[id]||7),approach:p.f||[.90,1.08]});
 }
 el('go').onclick=()=>focus(sel.value);sel.onchange=()=>focus(sel.value);el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('note').textContent='地標原址定位；微風東岸沿用東岸商場既有模型。基隆七區、港口船舶、火車站與城際轉運保留。';
 function drop(g){g.removeFromParent();for(const o of g.children)o.geometry?.dispose()}
 const nearRecord=(q,p,r)=>close([q.x,q.z],p,Math.min(630,Math.max(255,r*.95)));
 function update(force){
  const now=performance.now();if(!force&&now<next)return;next=now+180;
  const t=m.controls.target,pos=[t.x,t.z],range=m.camera.position.distanceTo(t),show=state.buildings&&range<1670&&!m.studio?.rail?.isolated;
  const surf=m.region?.surface;
  const stamp=(globalThis.a21Nation?.usesKeelungGround?.()?surf?.children.filter(o=>o.visible).map(o=>o.geometry?.id+':'+o.geometry?.index?.id).join(','):'national')+'|'+(m.nationalTerrain?.stats?.().surfaceRevision||0);
  if(terrainStamp!==stamp){terrainStamp=stamp;probes=new Map();}
  let waiting=0;
  for(const q of Object.values(records)){
   const ok=show&&nearRecord(q,pos,range),prev=active.get(q.key);
   if(q.P.old){
    const old=existing?.()?.models?.get(q.P.old);
    if(ok&&old?.visible&&existing?.()?.root.visible&&!extensions.has(q.key))adorn(q,old);
    const x=extensions.get(q.key);if(x)x.g.visible=ok;
    continue
   }
   if(!ok){if(prev){drop(prev.g);active.delete(q.key);rev++;}continue}
   const f=q.key==='bridge'?G:terrainSample,pts=q.pts.flat(),y=[f(q.x,q.z),...pts.map(p=>f(...p))];
   if(!y.every(Number.isFinite)){waiting++;if(prev){drop(prev.g);active.delete(q.key);rev++;}continue}
   const key=y.map(i=>Math.round(i*50)).join(':');
   if(prev?.key===key)continue;
   if(prev)drop(prev.g);
   const H=q.key==='school'?y.slice(1).sort((a,b)=>a-b)[Math.floor((y.length-1)*.6)]:q.key==='xu'?Math.max(y[0],y.slice(1).sort((a,b)=>a-b)[Math.floor((y.length-1)*.55)]):y[0];
   const g=(q.key==='bridge'?bridge:q.key==='xu'?ruin:school)(q,H);
   if(g.children.length){g.userData.source=q.key;g.userData.support=y;root.add(g);active.set(q.key,{key,g});rev++;}
  }
  root.visible=!!active.size;
  const ext=[...extensions].filter(([,o])=>o.g.visible&&o.old.visible&&existing?.()?.root.visible).length;
  const status=waiting?'本視角已繪 '+(active.size+ext)+' 處、另 '+waiting+' 處等待地形。':active.size||ext?'本視角 '+(active.size+ext)+' 處。現況依公開圖資近似，不作測繪或導航。':'靠近地標才顯示；既有港口船舶、車站與道路不變。';
  if(last!==status){last=status;el('status').textContent=status}
 }
 function maskRow(row){
  if(!active.size||row.pts?.length<3)return false;
  const id=String(row.id),C=Number.isFinite(row.x)&&Number.isFinite(row.z)?[row.x,row.z]:center(row.pts);
  if((active.has('xu')&&id===protectedIDs[0])||(active.has('school')&&protectedIDs.slice(1).includes(id)))return true;
  for(const key of ['xu','school']){
   if(!active.has(key))continue;
   const q=records[key];if(!close(C,[q.x,q.z],185))continue;
   const [x,y,X,Y]=bounds(row.pts);if(!q.bbox.some(([a,b,A,B])=>a<X&&b<Y&&A>x&&B>y))continue;
   let total=0,hit=0;
   for(let i=0;i<9;i++)for(let j=0;j<9;j++){
    const p=[mix(x,X,(i+.5)/9),mix(y,Y,(j+.5)/9)];
    if(!inRing(p,row.pts)||(row.holes||[]).some(h=>inRing(p,h)))continue;
    total++;if(q.pts.some(r=>inRing(p,r)))hit++
   }
   if(total&&hit/total>=.72)return true
  }
  return false
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({visible:root.visible,selected:sel.value,rendered:[...active.keys()],reuse:[...extensions].filter(([,o])=>o.old.visible&&o.g.visible&&existing?.()?.root.visible).map(([k])=>k),waiting:Number(last.includes('等待')),revision:rev})};
}
globalThis.A21KlWestLandmarks={install,profile,dressESquare};
})();
