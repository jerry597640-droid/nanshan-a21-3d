/* Shared A21 renderer: Taiwan Tower historic interpretation and built Shuinan venues.
 * All coordinates are approximate source data; no Google geometries or textures. */
(()=>{
'use strict';
const footprints={"av":[["w1305503692",[120.6576832,24.181633],[[120.6572948,24.1823549],[120.6574784,24.1810898],[120.6575452,24.1809347],[120.6580929,24.1809458],[120.6580535,24.181224],[120.6579577,24.1818119],[120.657723,24.1824043]]]],"green":[["w1307220340",[120.6543934,24.1924986],[[120.6542626,24.1924292],[120.6544787,24.1923828],[120.6545377,24.1924996],[120.6545086,24.1925658],[120.6543094,24.1926171],[120.6542775,24.1925799]]],["w1307220341",[120.6542533,24.1927385],[[120.6540787,24.1927215],[120.6542775,24.1925799],[120.6544278,24.1927555],[120.654229,24.1928971]]],["w1307220342",[120.6550594,24.192578],[[120.6549245,24.192454],[120.655176,24.1924374],[120.6552014,24.1926934],[120.6549299,24.1927199],[120.6549345,24.1925484]]],["w1307220343",[120.6547131,24.1926398],[[120.6544914,24.1927364],[120.6546312,24.1924333],[120.6549345,24.1925484],[120.6547983,24.1928424]]],["w1307220344",[120.6548136,24.1929712],[[120.6546616,24.192977],[120.6547983,24.1928424],[120.6549708,24.1929485],[120.6548291,24.1931017],[120.6547538,24.1930611]]],["w1307220345",[120.6545119,24.1930544],[[120.6542703,24.1930573],[120.6544914,24.1928217],[120.6547538,24.1930611],[120.6545331,24.1932822]]],["w1307220346",[120.6542353,24.1931861],[[120.6539738,24.1930263],[120.6540764,24.1928474],[120.6543397,24.1929816],[120.6541818,24.1931539],[120.6544051,24.1932011],[120.6545586,24.1933005],[120.6545613,24.19338],[120.6544768,24.1933858],[120.6544387,24.1933949],[120.6543906,24.1934263],[120.6543152,24.1934297],[120.6540655,24.1933791],[120.6541073,24.1931431]]]],"expo":[["w1305878545",[120.6517755,24.1938603],[[120.6498703,24.1937208],[120.6502786,24.1927778],[120.6520872,24.1934542],[120.653759,24.1940056],[120.6531819,24.1949112]]]],"bus":[["w1305878254",[120.6531249,24.1973541],[[120.6524692,24.1976294],[120.6529551,24.1967184],[120.6532135,24.1968354],[120.6533699,24.19696],[120.6538394,24.197171],[120.6537432,24.1973556],[120.6534341,24.1976165],[120.6532469,24.1979723]]]],"visitor":[["w840744308",[120.6560285,24.1793677],[[120.6557353,24.1792123],[120.6560374,24.1790965],[120.6560917,24.1792233],[120.6561945,24.1792398],[120.6563334,24.1794934],[120.6559649,24.1796367]]]]};
const anchor=[120.65683,24.18122], atlas={
 site:['臺灣塔原規劃地（概略）',anchor,335,12,85,'水湳中央公園南段、公139。原提案未興建。'],
 av:['臺中流行影音中心',[120.6576832,24.181633],175,14,85,'7 層外觀：金黃色「雨後春筍」與深色曲面螢幕。其尺度與格柵為示意。'],
 visitor:['中央公園遊客中心',[120.6560285,24.1793677],230,7,86,'中央公園南段、遊客服務與周邊步道。'],
 park:['中央公園中段',[120.65407,24.18509],365,5,91,'步道、道路及停車沿用臺中分區圖資。'],
 library:['臺中市立圖書館總館（綠美圖）',[120.6547131,24.1926398],205,12,78,'市圖總館與市立美術館共用臺中綠美圖，定位至公開圖書館外框，不新增重疊建物。'],
 museum:['臺中市立美術館（綠美圖）',[120.6545119,24.1930544],205,12,78,'市立美術館與市圖總館共構，定位至公開美術館外框。銀白擴張網與玻璃為可見外觀。'],
 green:['臺中綠美圖',[120.65468,24.19281],245,12,78,'銀白金屬擴張網、玻璃與盒狀結構，實際畫 7 個公開外框。'],
 expo:['臺中國際會展中心一期（水湳）',[120.6517755,24.1938603],420,9,75,'一期「大樹之門」起伏大屋頂，二期未畫成現況。'],
 parkingSouth:['停車定位｜河南路與經貿路口',[120.658405,24.177795],162,5,86,'市府路外停車資料 #1591：僅定位，不代表入口、當前開放或即時車位。'],
 parkingNorth:['停車定位｜環中路與中科路旁',[120.649905,24.196676],165,5,75,'市府路外停車資料 #1204：僅定位，停車範圍依臺中市圖層。'],
 bus:['水湳轉運中心',[120.6531249,24.1973541],234,11,76,'市府記錄 2026 年 8 月啟用；太陽能屋頂及玻璃外觀。地下停車不建成地上建物。'],
 opera:['臺中國家歌劇院',[120.6405173,24.1629258],118,11.8,100,'伊東豊雄設計。惠來路前的三組收腰開口、曲牆、空中花園和廣場水景，皆為外觀重建。'],
 cityhall:['臺灣大道市政大樓（臺中市政府）',[120.646842,24.1617236],135,13,105,'藍灰玻璃帷幕、惠中樓／文心樓及挑空川堂。沿用原地圖七期，同一棟不再加畫。'],
 council:['臺中市議會（議政大樓）',[120.6447936,24.1585805],127,19,108,'藍玻璃外牆、上層深凹議事廳和水平格柵。模型只畫可見外觀，不還原室內。'],
 axis:['市民公園、夏綠地與市政軸線',[120.64587,24.16044],339,10,102,'保留臺灣大道、文心路、市政北三路、七期公園廣場及捷運市政府站。步道及標線以現有公開圖資表示。'],
 operaPark:['地下｜歌劇院 B1 惠來路入口方向',[120.6415563,24.1633309],122,4,102,'館方確認 B1 汽車入口在惠來路二段，地圖定位為鄰近 OSM 地下停車點，非確定坡道邊界或入口座標。'],
 hallB1:['地下｜市政大樓附設（惠中路方向）',[120.6459495,24.1615534],117,4,105,'市府公告附設地下停車場由惠中路進入；定位採 OSM 場內入口註記，非實測路口。'],
 hallSurface:['地面｜市政大樓文心側停車區',[120.6477718,24.1618004],110,4,105,'沿用 OSM 地面停車範圍，市府公告平面停車場由文心路進入。不是地下停車場或即時可停車資訊。'],
 civicPark:['地下｜市政公園停車場',[120.64434,24.1608572],155,4,101,'市政公園地下停車場登記點；議會旁停車參考，不代表市議會自有汽車入口。'],
 greenPark:['停車｜綠美圖中科路／經貿七路方向',[120.6553931,24.1929518],137,7,78,'場館公布車輛出入口為中科路與經貿七路，視角為中科路邊參考；未繪地下車格或確定進出線。'],
 expoPark:['停車｜水湳會展中心黎明路／僑大路方向',[120.65204,24.194453],288,6,77,'會展中心公布黎明路及僑大路入口；視角定位至會展場區，非任一入口實測點。限高及開放資訊請見場館。'],
 wuriExpo:['另一場館｜烏日台中國際展覽館',[120.6126244,24.1058582],240,5,36,'烏日的高鐵五路展館與水湳會展中心不同。只定位既有臺中區公開外框，未加精細 3D。'],
};
const sources={
 competition:'https://www.taichung.gov.tw/946310/post',
 rendering:'https://www.archdaily.com/187873/taiwan-tower-first-prize-winning-proposal-sou-fujimoto-architects',
 park:'https://www.rdec.taichung.gov.tw/media/640269/469th_0105_%E5%BB%BA%E8%A8%AD%E5%B1%80-%E8%87%BA%E4%B8%AD%E4%B9%8B%E8%82%BA-%E4%B8%AD%E5%A4%AE%E5%85%AC%E5%9C%92.pdf#page=5',
 relocation:'https://www.economic.taichung.gov.tw/16103/16153/16163/16196/2578508/2590621/2590624/1920923/1921108',
 av:'https://www.xitun.taichung.gov.tw/922723/post',
 green:'https://www.taichung.gov.tw/2989795/post',
 expo:'https://www.taichung.gov.tw/2815383/post',
 bus:'https://www.taichung.gov.tw/3339488/post',
 opera:'https://www.npac-ntt.org/about/architecture/design',
 cityhall:'https://www.taichung.gov.tw/8868/8872/9962/925133',
 council:'https://www.tccc.gov.tw/ebook/no02/files/basic-html/page10.html',
 axis:'https://www.taichung.gov.tw/586342/post',
 library:'https://tgm.taichung.gov.tw/zh',
 museum:'https://www.tcam.museum/zh',
 operaPark:'https://www.npac-ntt.org/visit/transportation',
 hallB1:'https://www.news.taichung.gov.tw/278850/post',
 hallSurface:'https://www.news.taichung.gov.tw/278850/post',
 civicPark:'https://www.taichung.gov.tw/586342/post',
 greenPark:'https://www.tcam.museum/zh/visit?tapeID=art10VYBne',
 expoPark:'https://www.ticec.com.tw/wSite/sp?BaseDSD=7&CtUnit=235&ctNode=443&mp=1&xdUrl=%2FwSite%2Fap%2Fsp_TrafficInfo.jsp',
 wuriExpo:'https://www.tc-iec.com/index.php/about',
};
const tcSeven={opera:'tc7-b-222636759',cityhall:'tc7-b-222413435',council:'tc7-b-222636758',hallSurface:'tc7-parking-314433659'};
const rot=(x,z,a)=>[x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)];
const mix=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function inside(p,r){
 let q=false;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[x,z]=r[j];
  if((b>p[1])!==(z>p[1])&&p[0]<a+(x-a)*(p[1]-b)/(z-b))q=!q;
 }
 return q;
}
const box=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const area=r=>Math.abs(r.reduce((s,a,i)=>{const p=r[(i+1)%r.length];return s+a[0]*p[1]-p[0]*a[1]},0)*.5);
const overlap=(u,v)=>u[0]<v[2]&&u[2]>v[0]&&u[1]<v[3]&&u[3]>v[1];
const footprintRows=Object.entries(footprints).flatMap(([k,rs])=>rs.map(([id,g,ring],i)=>({k,id,i,g,ring})));
function install(api,{grade,go,state}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Vector2,Raycaster}=api;
 if(!globalThis.A21CountyLayers?.ids.includes('tc'))return null;
 const root=new Group(), proposal=new Group(), actual=new Group();
 root.name='水湳｜現況外觀＋臺灣塔未建方案';proposal.name='臺灣塔 2011 歷史提案（未興建）';proposal.visible=false;actual.name='水湳｜既有地標';
 root.add(actual,proposal);m.scene.add(root);
 const models=footprintRows.map(v=>{
  const [x,z]=api.geoToWorld(...v.g),pts=v.ring.map(p=>api.geoToWorld(...p));
  return {...v,x,z,pts,s:box(pts),area:area(pts),local:pts.map(p=>[p[0]-x,p[1]-z]),group:null,grade:NaN};
 });
 const [px,pz]=api.geoToWorld(...anchor), historicBoundary=[[-29,-76],[30,-53],[36,72],[-39,40]].map(p=>rot(...p,Math.PI/12));
 const mats={}, defs={ivory:[0xe1e8e8,.24,.43],white:[0xf1f5f5,.31,.29],dark:[0x263b3e,.26,.45],
  sofa:[0xb5c6c1,.05,.87],damp:[0xaebcaa,.06,.92],grass:[0x718753,0,.85],lawn:[0x96a767,0,.9],wood:[0xa88769,.04,.78],
  green:[0x4c7b52,.05,.8],leaf:[0x668e51,.03,.75],cream:[0xe2ddd2,.02,.82],gold:[0xc4a15a,.45,.32],
  palegold:[0xe2bd71,.44,.34],bronze:[0x8d6a3f,.6,.36],glaze:[0x63858a,.39,.23],blackglass:[0x29464f,.48,.21],
  silver:[0xc9d3d2,.48,.37],mesh:[0xe2e9e6,.34,.62],light:[0x728fa0,.24,.55],solar:[0x2d405c,.37,.32],joint:[0x7b8da0,.2,.59]};
 for(const [key,[color,metalness,roughness]]of Object.entries(defs))mats[key]=new MeshStandardMaterial({color,metalness,roughness,side:2});
 function builder(){
  const arr={},vec=(p,y)=>[p[0],y,p[1]],p3=(p,y)=>vec(p,typeof y==='function'?y(...p):y);
  function tri(k,...p){(arr[k]??=[]).push(...p.flat())}
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  function surface(k,r,y){
   for(const ids of api.triangulate(r))tri(k,...ids.map(i=>p3(r[i],y)));
  }
  function skin(k,r,y1,y2){
   for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];quad(k,p3(a,y1),p3(b,y1),p3(b,y2),p3(a,y2))}
  }
  function prism(k,r,y1,y2,cap=k){skin(k,r,y1,y2);surface(cap,r,y2)}
  function tube(k,a,b,r,sides=6){
   const v=b.map((n,i)=>n-a[i]),d=Math.hypot(...v);
   if(d<.001)return;
   const u=v.map(n=>n/d),c=Math.abs(u[1])>.91?[1,0,0]:[0,1,0];
   const y=[u[1]*c[2]-u[2]*c[1],u[2]*c[0]-u[0]*c[2],u[0]*c[1]-u[1]*c[0]];
   const l=Math.hypot(...y);for(let i=0;i<3;i++)y[i]/=l;
   const z=[u[1]*y[2]-u[2]*y[1],u[2]*y[0]-u[0]*y[2],u[0]*y[1]-u[1]*y[0]];
   const ring=Array.from({length:sides},(_,i)=>y.map((s,j)=>r*(s*Math.cos(i*2*Math.PI/sides)+z[j]*Math.sin(i*2*Math.PI/sides))));
   const at=(v,i)=>v.map((o,j)=>o+ring[i][j]);
   for(let i=0;i<sides;i++){const j=(i+1)%sides;quad(k,at(a,i),at(a,j),at(b,j),at(b,i))}
  }
  function flush(g){
   for(const [key,vs]of Object.entries(arr)){
    if(!vs.length)continue;
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(vs,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[key]);mesh.name=g.name+'｜'+key;mesh.receiveShadow=true;mesh.castShadow=false;g.add(mesh);
   }
  }
  return {vec,tri,quad,surface,skin,prism,tube,flush};
 }
 const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 const shrink=(r,s)=>r.map(([x,z])=>[x*s,z*s]);
 const vc=(r,i,t)=>lerp(r[i],r[(i+1)%r.length],t);
 const cy=([x,z],y)=>[x,y,z];
 function perimeter(b,k,r,y,radius){
  for(let i=0;i<r.length;i++)b.tube(k,cy(r[i],y),cy(r[(i+1)%r.length],y),radius);
 }
 function facade(b,k,r,y0,h,step=4,bands=true){
  for(let i=0;i<r.length;i++){
   const a=r[i],c=r[(i+1)%r.length],d=Math.hypot(c[0]-a[0],c[1]-a[1]),dx=(c[0]-a[0])/d,dz=(c[1]-a[1])/d;
   if(d<1)continue;
   const side=inside([mix(a[0],c[0],.5)+dz*.2,mix(a[1],c[1],.5)-dx*.2],r)?-1:1;
   const line=t=>{const s=lerp(a,c,t);return[s[0]+side*dz*.085,s[1]-side*dx*.085]};
   for(let j=0,n=Math.max(1,Math.ceil(d/step));j<=n;j++)b.tube(k,cy(line(j/n),y0),cy(line(j/n),h),.10,4);
   if(bands)for(let y=y0+.7;y<h;y+=3.6)b.tube(k,cy(line(0),y),cy(line(1),y),.1,4);
  }
 }
 function tree(b,x,z,y,size,index){
  b.tube('wood',[x,y,z],[x,y+size*.68,z],size*.085,5);
  const ring=Array.from({length:6},(_,i)=>[x+Math.cos(i*Math.PI/3)*size*.43,z+Math.sin(i*Math.PI/3)*size*.46]);
  for(let i=0;i<6;i++){
   const u=ring[i],v=ring[(i+1)%6];
   b.tri(index%3?'leaf':'green',cy(u,y+size*.77),cy(v,y+size*.77),[x,y+size*1.26,z]);
   b.tri('green',cy(v,y+size*.77),cy(u,y+size*.77),[x,y+size*.39,z]);
  }
 }
 function historic(){
  const g=new Group();g.name='2011 臺灣塔｜銀白榕根鋼框、空中花園（未興建）';
  const b=builder(),r=historicBoundary;
  const N=88,Q=18;
  const ringAt=(f,u)=>{
   u=((u%1)+1)%1;
   const n=r.length*u,i=Math.floor(n),p=vc(r,i,n-i);
   return [p[0]*mix(.96,1,f)+Math.sin(f*Math.PI*.78)*5,p[1]*mix(1,.99,f)-f*3];
  };
  const coreAt=(f,u)=>{
   const a=u*2*Math.PI+f*.54;
   return [Math.cos(a)*mix(27,6,f)+f*2,Math.sin(a)*mix(44,13,f)-f*6];
  };
  // An interpretation of the competition imagery, not member schedules or engineering.
  const natural=(x,z)=>clamp(grade(px+x,pz+z).y-ground(px,pz)-.2,-18,8);
  b.prism('cream',r,natural,.15,'damp');
  b.prism('sofa',shrink(r,.89),.15,.40,'cream');
  for(let i=0;i<N;i++){
   const u=i/N;
   const a=ringAt(0,u),t=ringAt(1,u+.026*Math.sin(i*1.618));
   b.tube(i%8?'ivory':'white',cy(a,0),cy(t,297.0),i%7?.41:.55);
   if(i%3===0){
    const from=lerp(a,coreAt(0,u),.4);
    b.tube('silver',cy(from,0),cy(ringAt(1,u+.115),296.5),.36);
   }
  }
  for(let i=0;i<Q;i++){
   const u=i/Q;
   let last=cy(coreAt(0,u),0);
   for(let j=1;j<=14;j++){const v=j/14,p=cy(coreAt(v,u),297*v);b.tube(i%3?'white':'silver',last,p,.48);last=p}
  }
  for(const offset of [0,.5]){
   const turn=f=>offset+2.15*f-.75*f*f;
   for(let i=0;i<195;i++){
    const f=i/195,g=(i+1)/195,u=turn(f),v=turn(g);
    for(const [k,F,w]of [['ivory',ringAt,.65],['ivory',coreAt,.42]])
     b.tube(k,cy(F(f,u),297*f),cy(F(g,v),297*g),w);
    if(i%4===0)b.tube('silver',cy(coreAt(g,v+.025),297*g),cy(ringAt(f,u),297*f),.38,4);
   }
  }
  const roof=r.map((p,i)=>ringAt(1,i/r.length));
  b.prism('white',roof,297,299.98,'cream');
  perimeter(b,'silver',roof,300.9,.15);
  const beds=[[-5,-14,22,25],[8,21,17,27],[-3,48,26,13],[-9,-43,13,16],[12,-31,13,16]];
  for(const [x,z,w,d]of beds)if(rect(x,z,w,d).every(p=>inside(p,roof))){
   b.prism('cream',rect(x,z,w,d),300,300.4,'lawn');
   for(let j=0;j<4;j++){
    const u=x+Math.sin(j*22.7+w)*w*.34,v=z+Math.cos(j*7.3+d)*d*.34;
    tree(b,u,v,300.4,2.65+(j%3)*.48,j);
   }
  }
  for(let i=0;i<roof.length;i++){
   const a=roof[i],c=roof[(i+1)%roof.length],n=Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/3.9);
   for(let j=0;j<n;j++){
    const p=lerp(a,c,j/n);
    b.tube('white',cy(p,299.98),cy(p,301),.07,4);
   }
  }
  b.flush(g);proposal.add(g);return g;
 }
 function actualModel(v,terrainY){
  const g=new Group();g.name=atlas[v.k][0]+'｜外觀分級建模';
  const b=builder(),r=v.local, s=box(r),dx=s[2]-s[0],dz=s[3]-s[1];
  const h=v.k==='green'?[10,14,16,28,15,32,19][v.i]:({av:31,visitor:6,expo:30,bus:22})[v.k];
  const base=(x,z)=>clamp(terrainY(v.x+x,v.z+z)-v.grade-.22,-35,20);
  if(v.k==='av'){
   b.prism('bronze',r,base,6,'gold');b.prism('gold',shrink(r,.96),6,17,'palegold');
   for(const [t,w,d,H,tw]of [[-.34,43,55,31,-.19],[-.03,44,51,28,.09],[.26,43,48,34,-.17]]){
    const n=rect(0,0,w,d).map(p=>rot(...p,tw)).map(([x,z])=>[x+(z+t*dz)*-.15,z+t*dz]);
    // Clip the main profile toward the OSM exterior instead of crossing the adjacent street.
    const safe=n.map(p=>{let a=p;for(let i=0;i<16&&!inside(a,r);i++)a=lerp(a,[0,0],.88);return a});
    b.prism('gold',safe,16,H,'palegold');
    facade(b,'bronze',safe,16,H,1.65,false);
    b.prism('gold',safe.map(([x,z])=>[x*.87,z*.975]),H,H+2.8,'cream');
   }
   facade(b,'palegold',shrink(r,.96),6,16,1.45,false);
   // A curved dark cinema ribbon follows the western edge; no projected video texture.
   const west=r.findIndex(p=>p[0]<s[0]+2);
   const a=r[west],c=r[(west+1)%r.length];
   let P=null;
   for(let i=0;i<=26;i++){
    const t=i/26,v=lerp(a,c,t);v[0]-=.7+.65*Math.sin(Math.PI*t);
    const y=10+1.1*Math.sin(Math.PI*t);
    if(P)for(const [k,bottom,top]of [['palegold',-.24,5.7],['blackglass',.12,5.38]]){
     const f=q=>[q[0]-(k==='blackglass'?.065:0),q[2]-(k==='blackglass'?.02:0),q[1]];
     const l=f(P),r=f([...v,y]);b.quad(k,[l[0],l[1]+bottom,l[2]],[r[0],r[1]+bottom,r[2]],[r[0],r[1]+top,r[2]],[l[0],l[1]+top,l[2]]);
    }
    P=[...v,y];
   }
  } else if(v.k==='green'){
   b.prism('glaze',shrink(r,.988),base,h-.25,'ivory');b.prism('mesh',r,h-.62,h,'ivory');
   facade(b,'mesh',r,0,h,2.35);
   if(v.i===3||v.i===5){
    for(let i=0;i<r.length;i++){
     const a=r[i],c=r[(i+1)%r.length],d=Math.hypot(c[0]-a[0],c[1]-a[1]);
     if(d<3)continue;
     const [dx,dz]=[(c[0]-a[0])/d,(c[1]-a[1])/d],sgn=inside([mix(a[0],c[0],.5)+dz*.2,mix(a[1],c[1],.5)-dx*.2],r)?-1:1;
     const pt=(t,y)=>[mix(a[0],c[0],t)+sgn*dz*.155,y,mix(a[1],c[1],t)-sgn*dx*.155];
     for(let j=0,n=Math.ceil(d/3.4);j<n;j++)for(let y=3;y<h-4;y+=4.6){
      b.tube('silver',pt(j/n,y),pt((j+1)/n,y+2.3),.047,4);
      b.tube('silver',pt(j/n,y+4.6),pt((j+1)/n,y+2.3),.047,4);
     }
    }
   }
   if(v.i===2||v.i===6)b.surface('damp',shrink(r,.67),h+.027);
  } else if(v.k==='expo'){
   const roof=(x,z)=>{
    const p=clamp((x-s[0])/dx,0,1),q=clamp((z-s[1])/dz,0,1);
    return h+6.40*Math.sin(p*3.7+q*2.9)*Math.sin(Math.PI*(q+.18)) + 1.1*Math.cos(q*8);
   };
   b.prism('silver',r,base,1.6,'silver');
   b.skin('glaze',shrink(r,.97),1.6,(x,z)=>roof(x,z)-1.2);facade(b,'silver',shrink(r,.97),2,22,8);
   // Subdivide a triangulation for a true curved roof entirely within the public outline.
   for(const ids of api.triangulate(r)){
    const [a,c,d]=ids.map(i=>r[i]),n=16;
    const p=(j,k)=>[a[0]+j/n*(c[0]-a[0])+k/n*(d[0]-a[0]),a[1]+j/n*(c[1]-a[1])+k/n*(d[1]-a[1])];
    for(let j=0;j<n;j++)for(let k=0;k<n-j;k++){
     const g=(x,y)=>cy(p(x,y),roof(...p(x,y)));
     b.tri(k%5?'ivory':'mesh',g(j,k),g(j+1,k),g(j,k+1));
     if(j+k<n-1)b.tri(k%5?'ivory':'mesh',g(j+1,k),g(j+1,k+1),g(j,k+1));
    }
   }
   for(let i=0;i<r.length;i++){
    const P=r[i],Q=r[(i+1)%r.length],d=Math.hypot(Q[0]-P[0],Q[1]-P[1]);
    if(d<110)continue;
    for(let j=0,n=Math.floor(d/12);j<n;j++){
     const u=(j+.37)/n,t=(j+.67)/n,a=lerp(P,Q,u),c=lerp(P,Q,t);
     const p=lerp(a,[0,0],.02),q=lerp(c,[0,0],.02);
     b.quad('silver',cy(p,23),cy(q,23),cy(q,roof(...q)-1.1),cy(p,roof(...p)-1.1));
    }
   }
   for(let i=0;i<r.length;i++)for(let j=0;j<20;j++){
    const a=vc(r,i,j/20),c=vc(r,i,(j+1)/20);b.quad('silver',cy(a,roof(...a)-1.35),cy(c,roof(...c)-1.35),cy(c,roof(...c)),cy(a,roof(...a)));
   }
  } else if(v.k==='bus'){
   b.prism('silver',r,base,4,'cream');b.prism('glaze',shrink(r,.94),4,19,'ivory');
   facade(b,'silver',shrink(r,.94),4.3,19,3.15);
   b.prism('ivory',r,19,22,'solar');
   for(let z=s[1]+2;z<s[3]-2;z+=4.1)for(let x=s[0]+2;x<s[2]-2;x+=6.5){
    const pts=rect(x,z,6,3.65);
    if(pts.every(p=>inside(p,r)))b.prism('joint',pts,22,22.13,'solar');
   }
  }else{
   b.prism('cream',r,base,5,'sofa');b.prism('wood',shrink(r,.92),5.0,h+.1,'sofa');
   facade(b,'wood',r,.35,4.8,2.60,false);
  }
  g.position.set(v.x,v.grade,v.z);b.flush(g);actual.add(g);return g;
 }
 const panel=document.createElement('details');panel.id='taiwantower-panel';panel.className='county-audit';
 panel.innerHTML='<summary>臺中市政・藝文地標</summary><div style="display:flex;gap:.4rem;flex-wrap:wrap"><select aria-label="臺中市政藝文地標定位" id="tower-select" style="min-width:0;max-width:100%;flex:1"></select><button id="tower-go" type="button">前往</button><button id="tower-g3" type="button">Google 3D 對照</button></div><label style="display:flex;align-items:center;min-height:38px;gap:.4rem"><input type="checkbox" id="tower-historic" style="accent-color:#f6bd69;width:16px;height:16px">歷史選項：顯示 2011 臺灣塔（未興建）</label><div role="status" id="tower-status" style="font-size:12px;color:#f9cc84"></div><small id="tower-place" style="display:block;line-height:1.6;color:#bae7ee"></small><small><a href="./data/taiwantower/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">圖資與模型說明</a> ・ <a id="tower-source" href="'+sources.park+'" target="_blank" rel="noopener" style="color:#a5d8ff">所選地標的官方來源</a></small>';
 document.getElementById('county-layer-status').after(panel);
 const badge=document.createElement('div');badge.id='tower-concept-badge';badge.textContent='臺灣塔｜2011 歷史提案・未興建';badge.hidden=true;
 badge.style.cssText='position:fixed;z-index:21;left:50%;transform:translateX(-50%);top:max(env(safe-area-inset-top),12px);max-width:92vw;pointer-events:none;text-align:center;white-space:nowrap;background:#241c13e8;border:1px solid #e3ae57;border-radius:10px;padding:6px 10px;color:#ffe0a5;font:600 12px system-ui;';
 document.body.append(badge);
 const el=k=>document.getElementById('tower-'+k);
 const sel=el('select'),ck=el('historic');
 const menus=[
  ['七期｜市政與歌劇院',['cityhall','council','opera','axis']],
  ['水湳｜綠美圖、會展與中央公園',['green','library','museum','expo','bus','av','park','visitor']],
  ['地下停車、地面場區與車道方向',['operaPark','hallB1','hallSurface','civicPark','greenPark','expoPark','parkingSouth','parkingNorth']],
  ['其他展館與未建提案',['wuriExpo','site']]
 ];
 for(const [title,keys]of menus){
  const group=document.createElement('optgroup');group.label=title;
  for(const k of keys)group.append(new Option(atlas[k][0],k));
  sel.append(group);
 }
 sel.value='cityhall';
 function focus(k='site'){
  const v=Object.hasOwn(atlas,k)?k:'site';
  sel.value=v;const [name,[lon,lat],height,targetAbove,terrainHint,info]=atlas[v];
  el('place').textContent=info;el('source').href=sources[v]||sources.park;panel.open=true;
  if(v!=='site'&&ck.checked){ck.checked=false;proposal.visible=false;badge.hidden=true}
  if(tcSeven[v]&&globalThis.a21Nation?.tc7?.focus(tcSeven[v]))return;
  go({lon,lat,height:ck.checked&&v==='site'?(innerWidth<650?535:440):height,terrainHint,targetAbove:(ck.checked&&v==='site'?155:targetAbove),approach:v==='site'?[-.91,.85]:[-.65,1.11]});
 }
 ck.checked=false;
 ck.onchange=()=>{if(!ck.checked){proposal.visible=false;badge.hidden=true;update(true);return}focus('site');update(true)};
 el('go').onclick=()=>focus(sel.value);sel.onchange=()=>focus(sel.value);
 el('g3').onclick=()=>document.getElementById('native-google3d')?.click();
 el('place').textContent='七期、市政及水湳地標；臺灣塔未建提案需另行勾選。';
 const ray=new Raycaster(),canvas=m.renderer.domElement;
 let pin=null;
 canvas.addEventListener('pointerdown',e=>{if(e.isPrimary!==false)pin=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{
  if(!pin||!root.visible||e.isPrimary===false)return;
  const d=Math.hypot(pin[0]-e.clientX,pin[1]-e.clientY);pin=null;if(d>5)return;
  const r=canvas.getBoundingClientRect();
  ray.setFromCamera(new Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),m.camera);
  const hits=ray.intersectObjects([...actual.children,...(proposal.visible?proposal.children:[])].flatMap(g=>g.children),false);
  if(!hits.length)return;const g=hits[0].object.parent;
  const v=models.find(v=>v.group===g);
  el('place').textContent=v?atlas[v.k][0]+'｜'+atlas[v.k][5]:'臺灣塔｜藤本壯介與宗邁聯合建築師事務所 2011 得獎提案。屋頂花園約 300 m，未興建。';
  panel.open=true;
 });
 const ground=(x,z)=>{const a=grade(x,z);return a&&Number.isFinite(a.y)&&!a.key.endsWith(':flat')?a.y:NaN};
 const deleteModel=g=>{if(g){g.removeFromParent();for(const p of g.children)p.geometry.dispose()}};
 let next=0,stamp='',maskVersion=0,concept=null,conceptStamp='',message='';
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+190;
  const t=m.controls.target,range=m.camera.position.distanceTo(t),visible=range<=2200&&models.some(v=>Math.hypot(v.x-t.x,v.z-t.z)<920);
  root.visible=visible;
  if(!visible){for(const v of models)if(v.group){deleteModel(v.group);v.group=null;maskVersion++}}
  const epoch=visible?models.map(v=>{
   const enabled=state.buildings&&Math.hypot(v.x-t.x,v.z-t.z)<Math.min(range*.62+160,790);
   if(!enabled)return '-';
   const values=[ground(v.x,v.z),...v.pts.map(p=>ground(...p))];
   return values.every(Number.isFinite)?values.map(y=>Math.round(y*40)).join('.'):'?';
  }):[];
  const sig=epoch.join('|');
  if(sig!==stamp){
   stamp=sig;
   models.forEach((v,i)=>{
    const canBuild=epoch[i]&&epoch[i]!=='-'&&epoch[i]!=='?';
    if(!canBuild){if(v.group){deleteModel(v.group);v.group=null;maskVersion++}v.stamp='';return}
    if(v.group&&v.stamp===epoch[i])return;
    deleteModel(v.group);v.stamp=epoch[i];v.grade=ground(v.x,v.z);v.group=actualModel(v,ground);maskVersion++;
   });
  }
  const y=ground(px,pz),want=ck.checked&&visible&&Math.hypot(px-t.x,pz-t.z)<790;
  const stable=want&&Number.isFinite(y)&&historicBoundary.every(r=>Number.isFinite(ground(px+r[0],pz+r[1])));
  proposal.visible=!!stable;
  if(stable){
   const epoch=[y,...historicBoundary.map(r=>ground(px+r[0],pz+r[1]))].map(n=>Math.round(n*40)).join('|');
   if(epoch!==conceptStamp||!concept){deleteModel(concept);concept=historic();conceptStamp=epoch}
   concept.position.set(px,y,pz);
  }else if(concept){deleteModel(concept);concept=null;conceptStamp=''}
  badge.hidden=!stable;
  const n=new Set(models.filter(v=>v.group).map(v=>v.k)).size;
  const info=stable?'歷史設計示意｜原址概略定位；不代表已完工。':want?'歷史提案等候可靠地形。':ck.checked?'已勾選歷史提案，返回中央公園南段即可查看。':n?'現況模式｜本視窗 '+n+' 組水湳地標；未建提案關閉。':tcSeven[sel.value]||['axis','operaPark','hallB1','civicPark'].includes(sel.value)?'現況模式｜沿用七期建物與道路圖層；未建提案關閉。':sel.value==='wuriExpo'?'現況模式｜烏日的既有外框，不是水湳會展中心。':'現況模式｜靠近地標後載入；未建提案關閉。' ;
  if(info!==message){message=info;el('status').textContent=info}
 }
 function maskRow(row){
  if(!root.visible||row.x<-93700||row.x>-89500||row.z<92000||row.z>96750||!row.pts?.length)return false;
  const a=box(row.pts),A=area(row.pts);if(A<.1)return false;
  const test=(v,p)=>inside(p,v.pts)||v.pts.some((a,i)=>{
   const b=v.pts[(i+1)%v.pts.length],dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;
   if(l<.01)return false;
   const u=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l,0,1);
   return Math.hypot(p[0]-(a[0]+u*dx),p[1]-(a[1]+u*dz))<1.35;
  });
  return models.some(v=>v.group&&(String(row.id)===v.id||overlap(v.s,a)&&
   (inside([row.x,row.z],v.pts)||inside([v.x,v.z],row.pts))&&
   row.pts.filter(p=>test(v,p)).length>=row.pts.length*.45&&Math.min(A,v.area)/Math.max(A,v.area)>.23));
 }
 const focusRoute=value=>{if(value==='concept'){ck.checked=true;focus('site')}else focus(value==='civic'?'cityhall':value)};
 return {root,focus,focusRoute,update,maskRow,revision:()=>maskVersion,stats:()=>({concept:proposal.visible,visible:root.visible,actual:models.filter(v=>v.group).map(v=>v.id),panel:panel.open,selected:sel.value}),core:proposal};
}
globalThis.A21TaiwanTower={install,sources,focusSites:atlas};
})();
