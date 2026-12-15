/* Original Three.js exterior studies from public OSM and Taichung geometry. */
(()=>{
'use strict';
const rings={"asia":[[120.6877636,24.0470838],[120.6882263,24.0467715],[120.6882331,24.0468922],[120.6882966,24.0468529],[120.6883691,24.0473672],[120.6878114,24.0471533],[120.6878696,24.0471166]],"luce":[[120.6004234,24.1788982],[120.6005213,24.1788102],[120.6005259,24.1788271],[120.6006405,24.1788247],[120.6006633,24.178914],[120.6005629,24.1789578],[120.6005675,24.1789774],[120.6004358,24.1789386]],"nlpi":[[120.6698791,24.1275635],[120.6700341,24.1272356],[120.6701576,24.1269664],[120.6702343,24.1268778],[120.6703825,24.1268358],[120.6711543,24.1268405],[120.6711466,24.1269011],[120.6712463,24.1268964],[120.6713689,24.1269291],[120.6711358,24.1274178],[120.6708794,24.127293],[120.670815,24.1271791],[120.6706752,24.1271842],[120.6706355,24.1271856],[120.6704668,24.1271856],[120.6703788,24.1273678],[120.6702215,24.1277011]],"grace":[[120.6945876,24.1565395],[120.6947614,24.1565382],[120.6947624,24.1566422],[120.6945885,24.1566435]],"ibs":[[120.6766651,24.1068812],[120.6765719,24.1068541],[120.6765243,24.1068406],[120.6764777,24.106828],[120.6764311,24.1068144],[120.6763865,24.1068018],[120.6763548,24.1068966],[120.6765095,24.1069363],[120.6766403,24.1069552]]};
const profiles={
 asia:{name:'亞洲大學附屬現代美術館',id:'w263473925',loc:[120.6881255,24.0470821],d:106,up:6,view:[-1.15,.93],ref:'https://asiamodern.asia.edu.tw/p/412-1005-193.php?Lang=zh-tw',tip:'霧峰柳豐路500號。安藤忠雄：三層錯位三角環、露天中庭、清水模、玻璃帷幕與入口斜柱。樓高和退縮為外觀推估。'},
 luce:{name:'東海大學｜路思義教堂',id:'w227101621',loc:[120.6005464,24.1788926],d:56,up:6.5,view:[1.23,.87],ref:'https://nchdb.boch.gov.tw/city/TC/assets/overview/monument/20190515000003/',tip:'西屯東海大學國定古蹟：四片高低分開的混凝土雙曲殼、黃色菱形琉璃及一線天。模型不是修復測繪成果。'},
 nlpi:{name:'國立公共資訊圖書館｜總館',id:'w240137757',loc:[120.6705886,24.1271554],d:158,up:8,view:[-.97,-.96],ref:'https://www.nlpi.edu.tw/StaticPage/main-floors',tip:'南區五權南路100號，非水湳市圖。地上五層、地下二層；白色馬賽克外牆、流線窗帶及向廣場開口的量體；地下層未建。'},
 grace:{name:'基督救恩之光教會｜台中救恩堂',id:'w547395775',loc:[120.694675,24.1565909],d:45,up:8.4,view:[-1.29,-.94],ref:'https://ambi.com.tw/project/10',tip:'北區進化路428號。廖偉立設計，切折清水混凝土基座配淺灰鈦鋅板方舟，與同市其他教堂無關。'},
 ibs:{name:'IBS 菩薩寺｜大里永隆路',id:'tc125515',loc:[120.676510,24.106875],d:36,up:5.5,view:[1.33,.84],ref:'https://www.ibs.tw/Home.aspx?LnType=zh-tw',tip:'大里永隆路147號。江文淵／半畝塘設計，以清水混凝土、淺色上層、深挑簷及綠意呈現；市府相鄰量體與門牌匹配仍非實測。'},
 bell:{name:'東海｜畢律斯鐘樓（市定古蹟）',id:'n3714871469',loc:[120.60137,24.17867],d:42,up:2.0,view:[1.22,.87],ref:'https://www.tchac.taichung.gov.tw/building?pid=170&uid=33',tip:'獨立於教堂的市定古蹟。兩片琉璃面磚牆體夾住中間銅鐘；位置採 OSM 點位，細部比例為示意。'},
 asiaPark1:{name:'亞大美術館｜第一汽車停車場',loc:[120.688208,24.0460326],d:66,up:3,ref:'https://asiamodern.asia.edu.tw/p/412-1005-198.php?Lang=zh-tw',tip:'館方收費停車、現場以城市車旅標示為準。既有 OSM 地面面域 #1150899720。'},
 asiaPark2:{name:'亞大美術館｜第二汽車停車場',loc:[120.6889258,24.0473717],d:82,up:3,ref:'https://asiamodern.asia.edu.tw/p/412-1005-198.php?Lang=zh-tw',tip:'館方收費停車、現場以城市車旅標示為準。既有 OSM 地面面域 #677202122。'},
 nlpiPark:{name:'國資圖｜復興園路地下停車',loc:[120.671335,24.127006],d:80,up:4,ref:'https://tour.nlpi.edu.tw/index.php?inter=traffic',tip:'館方交通說明：地下車道設於復興園路一側，畫面對準臨路範圍，未標實測入口、不建坡道或地面車格。'},
 nlpiSurface:{name:'國資圖周邊｜復興園路地面停車區',loc:[120.6702048,24.1279098],d:94,up:3,ref:'https://www.openstreetmap.org/way/1382479469',tip:'既有 OSM 地面停車區，與國資圖地下停車分開。不代表即時營運或車位。'},
 gracePark:{name:'救恩堂周邊｜進化路路外停車',loc:[120.6949555,24.1559361],d:62,up:3,ref:'https://www.openstreetmap.org/way/635466545',tip:'OSM 地面停車參考，非教會專屬車位。不代表營運或可停。'},
 ibsPark:{name:'IBS 周邊｜東榮路地面停車區',loc:[120.678752,24.1091247],d:71,up:3,ref:'https://www.openstreetmap.org/way/386169451',tip:'OSM 標示地面停車區，非寺方專屬。永隆路與巷道沿用原交通圖層，未提供導引或停車保證。'}
};
const pal={con:[0xbdbcb1,.035,.9],light:[0xe5e2d6,.035,.76],dark:[0x7c827c,.055,.85],seam:[0xa2a29b,.08,.89],slab:[0xafaead,.05,.91],roof:[0x5a625d,.14,.82],glass:[0x3d677a,.39,.25],glassD:[0x22434f,.43,.30],glassL:[0x81a9ba,.32,.33],gold:[0xc49942,.13,.46],yellow:[0xe0b23d,.16,.40],tileline:[0xa87d32,.08,.55],copper:[0x65543e,.37,.46],zinc:[0xaab0af,.62,.43],zincD:[0x848e93,.58,.51],shadow:[0x444947,.09,.86],wood:[0x83664b,.03,.83],leaf:[0x597347,.035,.88],leafL:[0x7e9452,.03,.89],pond:[0x567e76,.31,.35]};
const mix=(x,y,t)=>x+(y-x)*t, between=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)),center=a=>a.reduce(([x,z],p)=>[x+p[0]/a.length,z+p[1]/a.length],[0,0]);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),close=(a,b,d)=>Math.hypot(a[0]-b[0],a[1]-b[1])<d,Y=(p,y)=>[p[0],typeof y==='function'?y(p):y,p[1]];
const box=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const area=r=>r.reduce((a,b,i)=>{const c=r[(i+1)%r.length];return a+b[0]*c[1]-c[0]*b[1]},0)*.5;
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
const scale=(r,q,c=[0,0])=>r.map(p=>between(c,p,q));
function contains(r,p){
 let b=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [x,z]=r[i],[u,v]=r[j];if((z>p[1])!==(v>p[1])&&p[0]<x+(u-x)*(p[1]-z)/(v-z))b=!b;
 }return b;
}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids.includes('tc'))return null;
 const m=api.manager,root=new api.Group();root.name='臺中｜現代建築與宗教地標';root.visible=false;m.scene.add(root);
 const mats={},active=new Map();
 for(const [key,[color,metalness,roughness]] of Object.entries(pal))mats[key]=new api.MeshStandardMaterial({color,metalness,roughness,side:2});
 const registry=Object.entries(profiles).filter(([,p])=>p.id).map(([key,p])=>{
  const [x,z]=api.geoToWorld(...p.loc),pts=rings[key]?.map(c=>api.geoToWorld(...c))??rect(x,z,2.5,2);
  return {key,p,x,z,pts,id:p.id,r:pts.map(t=>[t[0]-x,t[1]-z]),bbox:box(pts)};
 });
 function batch(){
  const data={};
  function tri(k,a,b,c){
   if(!a.concat(b,c).every(Number.isFinite))return;
   const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]);
   if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-7)return;
   (data[k]??=[]).push(...a,...b,...c);
  }
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  function face(k,r,f){for(const t of api.triangulate(r))tri(k,...t.map(i=>Y(r[i],f)))}
  function wrap(k,a,b,y,h){
   a.forEach((p,i)=>{const j=(i+1)%a.length;quad(k,Y(p,y),Y(a[j],y),Y(b[j],h),Y(b[i],h))});
  }
  function block(k,r,y,h,top=k){wrap(k,r,r,y,h);face(top,r,h)}
  function annulus(k,a,b,y){
   if(a.length!==b.length)return;
   a.forEach((p,i)=>{const j=(i+1)%a.length;quad(k,Y(p,y),Y(a[j],y),Y(b[j],y),Y(b[i],y))});
  }
  function bar(k,p,q,w){
   const d=[q[0]-p[0],q[2]-p[2]],l=Math.hypot(...d),a=l>1e-5?[-d[1]/l*w,d[0]/l*w]:[w,0];
   const pts=[a,a.map(v=>-v)].map(o=>p.map((v,i)=>v+(i===1?0:o[i/2])));
   const pick=(p,y)=>[p[0]+y*a[1],p[1]+y*w,p[2]-y*a[0]];
   const delta=p.map((v,i)=>q[i]-v),Q=p=>p.map((v,i)=>v+delta[i]);
   const r=[pick(pts[0],-1),pick(pts[1],-1),pick(pts[1],1),pick(pts[0],1)];
   r.forEach((p,i)=>{const n=r[(i+1)%4];quad(k,p,n,Q(n),Q(p))});
  }
  function finish(g){
   for(const [k,a] of Object.entries(data)){
    const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(a,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const o=new api.Mesh(geo,mats[k]);o.name=g.name+'｜'+k;o.receiveShadow=true;g.add(o)
   }
  }
  return{tri,quad,face,wrap,block,annulus,bar,finish};
 }
 const gr=(x,z)=>{const q=grade(x,z);return Number.isFinite(q?.y)&&!String(q.key).endsWith(':flat')?q.y:NaN};
 function model(rec,datum){
  const {key,r,x,z}=rec,b=batch(),g=new api.Group();g.name=rec.p.name;g.userData.source=rec.id;
  const dst=p=>{const y=gr(x+p[0],z+p[1]);return Number.isFinite(y)?y-datum:0};
  const base=p=>clamp(dst(p)-.32,-8,8);
  const paint=(r,visit)=>{
   const s=area(r)>=0?1:-1;
   r.forEach((a,i)=>{const v=r[(i+1)%r.length],n=Math.hypot(v[0]-a[0],v[1]-a[1]);if(n<.05)return;
    const P=(t,y,o=.018)=>[mix(a[0],v[0],t)+s*o*(v[1]-a[1])/n,y,mix(a[1],v[1],t)-s*o*(v[0]-a[0])/n];
    const stripe=(k,u,w,y,h,o)=>b.quad(k,P(u,y,o),P(w,y,o),P(w,h,o),P(u,h,o));
    visit({a,v,P,n,stripe,i})
   });
  };
  if(key==='asia'){
   const tri=[r[0],r[1],r[4]],C=center(tri),court=scale(tri,.315,[C[0]+1.1,C[1]-.9]);
   const ends=[[.12,-.04,.06],[-.02,.075,.045],[.045,.043,-.015]];
   const ring=(F)=>tri.map((p,i)=>between(C,p,Math.min(.985,.935+ends[F][i]))), floors=[.66,5.6,10.8,15.6];
   const ground=scale(r,.8,C);b.block('shadow',ground,base,.68,'slab');
   for(let f=0;f<3;f++){
    const p=ring(f),lo=floors[f],hi=floors[f+1],D=scale(p,f===0?.80:f===1?.92:.91,C);
    b.wrap('con',p,p,lo,lo+.44);b.annulus('slab',p,court,lo+.44);b.annulus('con',p,court,hi-.20);
    // Open gap at triangular central court survives every level and the roof.
    b.wrap('dark',court,court,lo,hi);b.wrap('light',p,p,hi-.50,hi);b.annulus('roof',p,court,hi);
    b.wrap(f===0?'glassD':'con',D,D,lo+.43,hi-.49);
    paint(D,({stripe,P,n,i})=>{
     if(f===0||i===2||f===1&&i===0)stripe(f===0?'glass':'glassD',.015,.985,lo+.6,hi-.63,.032);
     const count=Math.ceil(n/(f===0?3.25:4.65));
     for(let j=1;j<count;j++){
      const t=j/count;stripe(f===0?'seam':'slab',t-.034/n,t+.034/n,lo+.52,hi-.58,.05)
     }
     if(f===0)for(const k of [.29,.66]){
      b.bar('con',P(k,lo+.33,.82),P(k-.071,hi-.13,1.73),.155);
      b.bar('con',P(k,lo+.33,.82),P(k+.071,hi-.13,1.73),.155)
     }
    });
   }
  }else if(key==='luce'){
   const rot=.266,c=Math.cos(rot),s=Math.sin(rot),trans=(u,v,y)=>[u*c-v*s,y,u*s+v*c],span=[[ -10.65,-.16,19.2],[.18,10.08,17.15]];
   b.block('con',scale(r,.983),base,.20,'slab');
   for(let wing=0;wing<2;wing++)for(const sign of [-1,1]){
    const [lo,hi,h]=span[wing];
    const p=(u,t)=>{const X=mix(lo,hi,u),v=sign*mix(8.3-1.68*(1-u)*u,.26+.69*(1-u),Math.pow(t,.71)),y=.18+(h-.18)*t;
      return trans(X+(1-u)*(wing===0?2.65:-1.7)*t+u*(wing===0?-1.95:1.8)*t,v,y-.71*Math.sin(Math.PI*u)*t);
    };
    const W=18,H=24;
    for(let i=0;i<W;i++)for(let j=0;j<H;j++){
     const u=i/W,v=j/H,a=p(u,v),c=p((i+1)/W,v),d=p((i+1)/W,(j+1)/H),e=p(u,(j+1)/H);
     b.quad('gold',a,c,d,e);
     // Rhombus relief is modeled, not a copied texture.
     const lift=a=>[a[0],a[1]+.018,a[2]+sign*.033];
     const mid=(P,Q)=>lift(between(P,Q,.5)),P=[mid(a,c),mid(c,d),mid(d,e),mid(e,a)],cc=lift(between(P[0],P[2],.5));
     for(let k=0;k<4;k++)b.tri((i*5+j*3+k)%8===0?'gold':'yellow',P[k],P[(k+1)%4],cc);
    }
    // End infill only: glazing is inside the four independently generated roof shells.
    for(const e of [0,1]){
     // Only seal the entrance/rear façades. Preserve the north/south separation
     // between the lower and taller twin pairs along their curved crown.
     if((wing===0&&e===1)||(wing===1&&e===0))continue;
     const axis=(t,m)=>{const X=mix(lo,hi,e)+(1-e)*(wing===0?2.65:-1.7)*t+e*(wing===0?-1.95:1.8)*t;
      return trans(X+(.22*(e===0?1:-1)),sign*m,.18+(h-.18)*t)
     };
     for(let j=0;j<20;j++){
      const t=j/20,T=(j+1)/20,A=p(e,t),D=p(e,T),B=axis(t,.12),E=axis(T,.12);
      b.quad(j%5===0?'glass':'glassD',A,B,E,D);
      if(j%4===0)b.bar('glassL',between(A,B,.035),B,.054);
      for(const o of [.35,.66])b.bar('zincD',between(A,B,o),between(D,E,o),.052);
     }
    }
    for(let i=0;i<12;i++)b.quad('glassL',p(i/12,.997),p((i+1)/12,.997),trans(mix(lo,hi,(i+1)/12)+(1-(i+1)/12)*(wing===0?2.65:-1.7)+((i+1)/12)*(wing===0?-1.95:1.8),0,h-.71*Math.sin(Math.PI*(i+1)/12)),trans(mix(lo,hi,i/12)+(1-i/12)*(wing===0?2.65:-1.7)+(i/12)*(wing===0?-1.95:1.8),0,h-.71*Math.sin(Math.PI*i/12)));
   }
  }else if(key==='bell'){
   const rot=-.04,to=([u,v])=>[u*Math.cos(rot)-v*Math.sin(rot),u*Math.sin(rot)+v*Math.cos(rot)];
   for(const s of [-1,1]){
    const w=rect(s*.92,0,.49,1.83).map(to),q=rect(s*.91,0,.42,1.15).map(to);b.block('con',w,base,1.1,'gold');b.wrap('gold',w,q,1.02,4.10);b.face('yellow',q,4.10);
   }
   b.bar('copper',[-1.0,3.35,.08],[1.,3.35,.08],.08);
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6,c=(i+1)*Math.PI/6,P=(a,s,y)=>[Math.cos(a)*s,y,Math.sin(a)*s];
    b.quad('copper',P(a,.32,2.7),P(c,.32,2.7),P(c,.19,3.27),P(a,.19,3.27));b.tri('shadow',P(a,.32,2.7),P(c,.32,2.7),[0,2.73,0]);
   }
  }else if(key==='nlpi'){
   const A=center(r),swell=(p,u,f)=>{const inwards=clamp(.018+.023*Math.sin(7.5*u+f*.77)+.016*f,.002,.125);return between(p,A,inwards)};
   const perimeter=[];
   r.forEach((p,i)=>{const q=r[(i+1)%r.length],n=Math.max(1,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/5));for(let j=0;j<n;j++)perimeter.push(between(p,q,j/n))});
   const contour=f=>perimeter.map((p,i)=>swell(p,i/perimeter.length,f));
   const height=(q,p)=>q+.74*Math.sin(p[0]*.035+p[1]*.023+q*.12);
   b.block('dark',contour(0),base,.62,'con');
   for(let f=0;f<5;f++){
    const y=.54+f*4.24,P=contour(f*.47),Q=contour(f*.47+.34),R=contour(f*.47+.54),S=contour(f*.47+.71),
      y0=p=>height(y,p),y1=p=>height(y+.73,p),y2=p=>height(y+2.38,p),y3=p=>height(y+4.24,p);
    b.wrap(f%2?'slab':'light',P,Q,y0,y1);b.wrap(f===0?'glassD':'glass',Q,R,y1,y2);b.wrap('light',R,S,y2,y3);
    for(let i=0;i<Q.length;i++){
     const p=Q[i],r=R[i],v=Q[(i+1)%Q.length],w=R[(i+1)%Q.length];
     const d=Math.hypot(v[0]-p[0],v[1]-p[1]);if(d<1.7)continue;
     for(const j of [.16,.65]){
      const a=between(p,v,j),c=between(r,w,j);
      b.bar('glassL',Y(a,y1(a)),Y(c,y2(c)),.04)
     }
    }
   }
   const roof=contour(2.58);b.face('slab',roof,p=>height(21.74,p));b.wrap('light',roof,roof,p=>height(21.5,p),p=>height(22.04,p));b.annulus('light',roof,scale(roof,.984,A),p=>height(22.04,p));
  }else if(key==='grace'){
   const [l,z0,R,z1]=box(r),w=R-l,d=z1-z0,C=center(r);
   const outline=(x,z,W,D)=>rect(x,z,W,D);
   const podium=outline(C[0]+.35,C[1]+.14,w*.884,d*.82),body=outline(C[0]+.14,C[1]+.26,w*.87,d*.89);
   // Open front at the rectangle's shorter west end; bases remain at sampled terrain.
   const side=outline(C[0]+.69,C[1]+d*.29,w*.77,d*.237),back=outline(C[0]+w*.16,C[1]-.35,w*.56,d*.67);
   for(const P of [side,back])b.block('con',P,base,3.55,'shadow');
   b.block('con',body,3.47,14.05,'roof');b.wrap('dark',podium,body,3.46,4.27);
   paint(body,({stripe,P,n,i})=>{
    if(i===3||i===0){stripe('glassD',.12,.31,4.26,13.16,.019);stripe('glass',.73,.91,4.24,12.82,.031)}
    for(let y=4.45;y<13.8;y+=2.49)stripe('seam',.005,.995,y,y+.041,.035);
    for(let j=1;j<n/1.32;j++){
     const t=j/(n/1.32);for(let h=0;h<5;h++){const q=4.58+h*1.84;if(i===3&&t>.1&&t<.4)continue;stripe('seam',t-.027/n,t+.027/n,q,q+.065,.051)}
    }
   });
   const hull=(h,v)=>{
    const lift=Math.pow(Math.sin(Math.PI*clamp(v,0,1)),.58),X=C[0]+(v-.5)*w*.993;
    return [X,14.04+3.73*h+.59*Math.sin(Math.PI*v),C[1]+(h*.81+.185)*d*.49*lift]
   };
   for(let i=0;i<26;i++)for(const sign of [-1,1]){
    const U=i/26,V=(i+1)/26,F=(h,u)=>{const p=hull(h,u);p[2]=C[1]+sign*(p[2]-C[1]);return p};
    b.quad(i%7===0?'zincD':'zinc',F(0,U),F(0,V),F(1,V),F(1,U));
    const top=F(1,U),next=F(1,V),axis=p=>[p[0],p[1]+.45,p[2]+(C[1]-p[2])*.98];
    b.quad('zinc',top,next,axis(next),axis(top));if(i%2===0)b.bar('zincD',F(.035,U),F(1,U),.026)
   }
  }else if(key==='ibs'){
   // The 114 municipal B0001 outline covering the primary complex is retained.
   // Neighboring narrow individual polygons are not presumed to be temple fabric.
   const C=center(r),P=scale(r,.965,C),D=scale(r,.865,[C[0]-.85,C[1]-.58]);
   const E=scale(r,.69,[C[0]-3.4,C[1]-1.2]),edge=scale(r,.885,[C[0]-1.55,C[1]-.96]);
   const east=box(r)[2],stone=scale(P,1.024,C);
   b.block('con',stone,base,.48,'slab');b.block('con',D,.48,4.12,'dark');
   b.block('light',E,4.06,9.64,'roof');b.wrap('shadow',E,edge,9.64,9.69);b.block('con',edge,9.68,10.01,'slab');
   paint(D,({a,v,stripe,i,n,P:T})=>{
    const isFront=(a[0]+v[0])*.5>east-6.1;
    if(isFront){stripe('shadow',.06,.92,.5,3.92,.034);stripe('wood',.09,.93,3.1,3.44,.10)}
    for(let j=1;j<n/1.72;j++)for(const h of [1.15,2.68,3.58]){const t=j/(n/1.72);stripe('seam',t-.038/n,t+.038/n,h,h+.079,.045)}
    if(isFront)for(const t of [.12,.29,.45,.63,.81])b.bar('wood',T(t,.48,.20),T(t,3.49,.2),.075)
   });
   paint(E,({stripe,n,i})=>{
    stripe('glassD',i%2?.08:.20,.84,5.34,7.36,.028);
    stripe('dark',.01,.99,7.41,7.60,.019);for(let j=1;j<n/1.11;j++){const t=j/(n/1.11);stripe('wood',t-.038/n,t+.038/n,5.45,7.35,.045)}
   });
   for(let i=0;i<r.length;i++){
    const pt=r[i],next=r[(i+1)%r.length];if((pt[0]+next[0])*.5<east-7||Math.hypot(next[0]-pt[0],next[1]-pt[1])<4.0)continue;
    for(const t of [.24,.48,.76]){const p=between(C,between(pt,next,t),.86),q=scale(rect(...p,1.15,1.02),.93,p);b.block('leaf',q,2.74,3.24,'leafL');b.wrap('leafL',q,scale(q,.57,p),3.24,3.74)}
   }
  }
  g.position.set(x,datum,z);b.finish(g);root.add(g);return g
 }
 const panel=document.createElement('details');panel.id='tcarch-panel';panel.className='county-audit';
 panel.innerHTML='<summary>臺中｜現代建築與宗教地標</summary><div style="display:flex;gap:.4rem;flex-wrap:wrap"><select id="tcarch-select" aria-label="臺中現代建築定位" style="min-width:0;max-width:100%;flex:1"></select><button type="button" id="tcarch-go">前往</button><button type="button" id="tcarch-google">Google 3D 對照</button></div><div role="status" id="tcarch-status" style="font-size:12px;color:#efcc92"></div><small id="tcarch-note" style="display:block;line-height:1.6;color:#bce6ef"></small><small><a href="./data/tcarch/README.md" target="_blank" rel="noopener" style="color:#9ed4f9">來源與模型限制</a> ・ <a id="tcarch-ref" href="https://asiamodern.asia.edu.tw/p/412-1005-193.php?Lang=zh-tw" target="_blank" rel="noopener" style="color:#9ed4f9">建築官方／圖資來源</a></small>';
 document.getElementById('county-layer-status').after(panel);
 const el=k=>document.getElementById('tcarch-'+k),sel=el('select');
 for(const [label,keys]of [['五處建築',['asia','luce','nlpi','grace','ibs']],['附屬文化資產',['bell']],['停車定位（非導航、非即時）',['asiaPark1','asiaPark2','nlpiPark','nlpiSurface','gracePark','ibsPark']]]){
  const g=document.createElement('optgroup');g.label=label;for(const k of keys)g.append(new Option(profiles[k].name,k));sel.append(g)
 }
 function focus(k){
  const key=Object.hasOwn(profiles,k)?k:'asia',p=profiles[key];sel.value=key;el('note').textContent=p.tip;el('ref').href=p.ref;panel.open=true;
  go({lon:p.loc[0],lat:p.loc[1],height:p.d*(innerWidth<640?1.16:1),targetAbove:p.up,terrainHint:key==='luce'||key==='bell'?120:67,approach:p.view||[.93,1.]});
 }
 el('go').onclick=()=>focus(sel.value);sel.onchange=()=>focus(sel.value);el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 el('note').textContent='挑選地標定位。市區與校園道路、周邊建築及停車沿用臺中圖層。';
 function drop(g){g.removeFromParent();for(const ch of g.children)ch.geometry.dispose()}
 let next=0,rev=0,last='';
 function update(force){
  const now=performance.now();if(!force&&now<next)return;next=now+190;
  const t=m.controls.target,pos=[t.x,t.z],range=m.camera.position.distanceTo(t),enabled=state.buildings&&range<1240;
  let waiting=0;
  for(const q of registry){
   const prev=active.get(q.id),want=enabled&&close([q.x,q.z],pos,Math.min(500,Math.max(215,range*.79)));
   if(!want){if(prev){drop(prev.g);active.delete(q.id);rev++}continue}
   const H=[gr(q.x,q.z),...q.pts.map(p=>gr(...p))];
   if(!H.every(Number.isFinite)){waiting++;if(prev){drop(prev.g);active.delete(q.id);rev++}continue}
   const mark=H.map(h=>Math.round(h*50)).join('/');
   if(prev?.mark===mark)continue;
   if(prev)drop(prev.g);const g=model(q,H[0]);if(g.children.length){active.set(q.id,{g,mark});rev++}else drop(g)
  }
  root.visible=active.size!==0;
  const status=waiting?'已顯示 '+active.size+' 處；另 '+waiting+' 處等待地形取樣。':active.size?'本視角 '+active.size+' 處外觀。比例、配色和地形由公開資料近似。':'靠近地標後載入；原臺中道路、停車與周邊設施不變。';
  if(last!==status){last=status;el('status').textContent=status}
 }
 function maskRow(row){
  if(!active.size||row.pts?.length<3)return false;
  for(const target of registry){
   if(!active.has(target.id)||target.key==='bell'||!close([target.x,target.z],[row.x,row.z],180))continue;
   if(String(row.id)===target.id)return true;
   if(target.key==='ibs')continue; // Only exact municipal record: do not hide surrounding row houses.
   const [a,b,c,d]=box(row.pts),[x,z,X,Z]=target.bbox;if(x>=c||z>=d||X<=a||Z<=b)continue;
   let total=0,hit=0;
   for(let i=0;i<9;i++)for(let j=0;j<9;j++){
    const p=[mix(a,c,(i+.5)/9),mix(b,d,(j+.5)/9)];
    if(!contains(row.pts,p)||(row.holes||[]).some(h=>contains(h,p)))continue;
    total++;if(contains(target.pts,p))hit++
   }
   if(total&&hit/total>=.72)return true
  }
  return false;
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({visible:root.visible,selected:sel.value,rendered:[...active.keys()],waiting:Number(last.includes('等待')),revision:rev})}
}
globalThis.A21TcArchitecture={install,profiles};
})();
