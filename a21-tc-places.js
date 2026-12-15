/* A21 Taichung landmark profiles. OSM public outlines, independently modeled
 * materials. Google comparison is an independent authorized A21 viewer. */
(()=>{
'use strict';
const rings={"w238733789":[[120.6635492,24.151221],[120.6635886,24.1512215],[120.6635895,24.1511237],[120.6636151,24.151122],[120.6636177,24.1509808],[120.6642013,24.1509867],[120.6642148,24.150987],[120.6642168,24.1515972],[120.6635496,24.1515965]],"w853837242":[[120.6427596,24.1598928],[120.6427992,24.1598709],[120.6427597,24.1598113],[120.6429788,24.1596902],[120.6431001,24.1598731],[120.6430283,24.1599128],[120.6430657,24.1599692],[120.6428789,24.1600725]],"w954141800":[[120.6636183,24.1529683],[120.6638235,24.1528655],[120.6639415,24.1528704],[120.6640729,24.1527958],[120.6642044,24.1529989],[120.6637061,24.153265],[120.6636471,24.153158],[120.6636914,24.1530772]],"w1086326095":[[120.6652357,24.1549475],[120.665452,24.1548351],[120.6655985,24.1550696],[120.6653822,24.155182]],"w1086326096":[[120.6647313,24.154654],[120.6649458,24.1545335],[120.6651129,24.1547811],[120.6648984,24.1549016]],"w1104040875":[[120.6641323,24.1526842],[120.6642724,24.1526034],[120.6644108,24.1528032],[120.6642724,24.152883],[120.6642455,24.1528442],[120.6641985,24.1528503],[120.6641364,24.1527659],[120.6641571,24.15272]],"w1529973208":[[120.6358073,24.161226],[120.6361324,24.1610559],[120.6361223,24.1610897],[120.6362901,24.1611312],[120.6363001,24.1610973],[120.6364868,24.1613943],[120.6361093,24.1615918],[120.6360242,24.1615709]]};
const profiles={
 cathay:{name:'國泰層峰',records:[['w853837242',111.44,32]],loc:[120.6429248,24.1598797],d:150,up:42,
  ref:'https://www.cylee.com/project/Taichung-Cathay-Housing',
  tip:'西屯惠中路一段168號。建築師公開 32 層／111.44 m；石材、飾柱、跳層綠化露臺與退階屋冠。'},
 diamond:{name:'台中之鑽｜臺中銀行總部（設計外觀）',records:[['w1529973208',225,38]],loc:[120.6361434,24.1613224],d:330,up:101,
  ref:'https://www.taichung.gov.tw/8868/8872/9962/1113246/',
  tip:'西屯市政路、河南路口。以設計 38 層／225 m 展示玻璃雙量體、中央鏤空及空中盒體；竣工高度、使用執照與正式啟用尚未確認。'},
 eslite:{name:'勤美誠品綠園道',records:[['w238733789',48.8,14]],loc:[120.6638924,24.1512972],d:124,up:15,
  ref:'https://www.cmp.com.tw/cht/business/lifestyle',
  tip:'西區公益路68號。公益路沿街與草悟道側的植生牆、玻璃及立體停車段外觀。室內商場不建。'},
 cmp:{name:'勤美之森｜35／32 層住宅雙塔',records:[['w954141800',117.2,35],['w1104040875',107.3,32]],loc:[120.66406,24.15297],d:176,up:42,
  ref:'https://www.pj.com.tw/tw/projects/%E5%8B%A4%E7%BE%8E%E4%B9%8B%E6%A3%AE',
  tip:'住宅雙塔採建商與承包商公布樓層，外觀及塔別對應由公開輪廓推估；洲際酒店是獨立量體，沿用原模型。'},
 jut:{name:'忠泰老佛爺｜法式住宅雙翼',records:[['w1086326095',127.2,34],['w1086326096',115,30]],loc:[120.665162,24.154863],d:167,up:42,
  ref:'https://www.jut.com.tw/project/%E8%80%81%E4%BD%9B%E7%88%BA/',
  tip:'北區臺灣大道二段與館前路。米白新古典外牆、深色窗與連續飾帶。34 層為公開最高樓層，翼別尺度為推估。'},
 park2:{name:'PARK2 草悟廣場｜公共廣場定位',loc:[120.664755,24.149433],d:136,up:7,
  ref:'https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_387000000a_000956',
  tip:'英才路534號，是另一處下沉式廣場，不是勤美誠品。沿用地表及路網；地下商場與停車空間未建。'},
 hotel:{name:'臺中勤美洲際酒店｜原圖定位',loc:[120.66380996,24.15238012],d:121,up:29,
  ref:'https://www.ihg.com/intercontinental/hotels/tw/zh/taichung/rmqtt/hoteldetail',
  tip:'西區館前路77號，與勤美之森住宅分開。原有旅館模型不更換。'},
 eslitePark:{name:'公共停車｜勤美誠品（地下／立體）',loc:[120.664183,24.151586],d:105,up:8,
  ref:'https://data.gov.tw/dataset/84195',
  tip:'市府路外停車 #872，公益路68號地下3、4樓及地上4至14樓；不是確定車道起點或即時空位。'},
 park2Park:{name:'公共停車｜PARK2 草悟道地下場',loc:[120.664755,24.149433],d:95,up:7,
  ref:'https://tcparking.taichung.gov.tw/ParkWeb/FileHandler.ashx?fileid=51178',
  tip:'市府公有停車表及路外定位 #1253，英才路534號。地下停車不畫成地面車格；門牌點不是實測入口。'},
 jutPark:{name:'周邊停車｜博館二街（非住戶車道）',loc:[120.665835,24.154723],d:99,up:7,
  ref:'https://data.gov.tw/dataset/84195',
  tip:'市府路外停車 #702，博館二街、博館東街9巷；位置參考，非忠泰住宅車道，未核對開放狀況。'},
 cityPark:{name:'周邊停車｜七期市政北一路',loc:[120.63946,24.15989],d:114,up:7,
  ref:'https://data.gov.tw/dataset/84195',
  tip:'市府路外停車 #874，市政北一路與惠來路口；非國泰層峰住戶車道。'},
 diamondPark:{name:'周邊停車｜朝富路213號',loc:[120.635343,24.162156],d:123,up:7,
  ref:'https://data.gov.tw/dataset/84195',
  tip:'市府路外停車 #1348；為周邊定位，非臺中之鑽的停車設施。'}
};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const rgb={
 stone:[0xc6c2b5,.11,.77],warm:[0xdcd4bf,.08,.74],cream:[0xe6e3d8,.02,.81],dark:[0x435157,.15,.6],
 bronze:[0x7f7665,.36,.46],slab:[0xe0dfd5,.14,.61],grey:[0xa8aba4,.16,.72],
 mirror:[0x486c7b,.43,.24],window:[0x284656,.37,.26],pale:[0x7aa5b4,.33,.30],tint:[0x86a2ae,.34,.27],deep:[0x597d90,.41,.27],
 water:[0x5796ab,.33,.28],wood:[0x90796a,.04,.78],tree:[0x527648,.03,.88],under:[0x233e2b,.03,.91],
 vine:[0x638554,.02,.87],leaf:[0x7e9753,.01,.90],ivy:[0x426f46,.06,.87],yellow:[0x90a565,.03,.83],
 };
function inside(p,r){
 let b=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [x,z]=r[i],[u,v]=r[j];if((z>p[1])!==(v>p[1])&&p[0]<x+(u-x)*(p[1]-z)/(v-z))b=!b}return b;
}
const box=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const ctr=r=>r.reduce((p,b)=>[p[0]+b[0]/r.length,p[1]+b[1]/r.length],[0,0]);
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
const sarea=r=>r.reduce((a,b,i)=>{const c=r[(i+1)%r.length];return a+b[0]*c[1]-c[0]*b[1]},0)*.5;
const near=(a,b,d)=>Math.hypot(a[0]-b[0],a[1]-b[1])<d;
const rot=(x,z,k)=>[x*Math.cos(k)-z*Math.sin(k),x*Math.sin(k)+z*Math.cos(k)];
const ypoint=([x,z],y)=>[x,y,z], scale=(p,o=1,s=o)=>p.map(([x,z])=>[x*o,z*s]);
function clip(r,x,d){
 const q=[];for(let i=0;i<r.length;i++){
  const a=r[i],b=r[(i+1)%r.length],i0=(a[0]-x)*d>=0,i1=(b[0]-x)*d>=0;
  if(i0)q.push(a);if(i0!==i1)q.push(lerp(a,b,(x-a[0])/(b[0]-a[0]||.000001)));
 }
 return q;
}
function install(api,{go,grade,state}){
 if(!globalThis.A21CountyLayers?.ids.includes('tc'))return null;
 const m=api.manager,root=new api.Group();root.name='臺中｜草悟道與七期建築';root.visible=false;m.scene.add(root);
 const mats={}, active=new Map();
 for(const [k,[color,metalness,roughness]]of Object.entries(rgb))mats[k]=new api.MeshStandardMaterial({color,metalness,roughness,side:2});
 const registry=Object.entries(profiles).flatMap(([key,p])=>(p.records||[]).map(([id,h,L])=>{
  const pts=rings[id].map(c=>api.geoToWorld(...c)),[x,z]=ctr(pts),local=pts.map(p=>[p[0]-x,p[1]-z]);
  return{key,p,id,h,L,pts,x,z,local,box:box(pts)}
 }));
 function batch(){
  const store={};
  function tri(k,a,b,c){if(a.concat(b,c).every(Number.isFinite))(store[k]??=[]).push(...a,...b,...c)}
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  function cap(k,r,f){for(const a of api.triangulate(r))tri(k,...a.map(i=>ypoint(r[i],typeof f==='function'?f(r[i]):f)))}
  function band(k,r,a,b){const t=(y,p)=>ypoint(p,typeof y==='function'?y(p):y);r.forEach((p,i)=>{const q=r[(i+1)%r.length];quad(k,t(a,p),t(a,q),t(b,q),t(b,p))})}
  function block(k,r,a,b,c=k){if(r.length>=3){band(k,r,a,b);cap(c,r,b)}}
  function loft(k,p,r,a,b){
   if(p.length!==r.length||p.length<3)return;
   p.forEach((o,i)=>{const j=(i+1)%p.length;quad(k,ypoint(o,a),ypoint(p[j],a),ypoint(r[j],b),ypoint(r[i],b))});
  }
  function flush(g){
   for(const [k,positions]of Object.entries(store)){
    if(!positions.length)continue;
    const geo=new api.BufferGeometry();
    geo.setAttribute('position',new api.Float32BufferAttribute(positions,3));
    geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new api.Mesh(geo,mats[k]);mesh.name=g.name+'｜'+k;mesh.receiveShadow=true;g.add(mesh);
   }
  }
  return{tri,quad,cap,band,block,loft,flush};
 }
 const ground=(x,z)=>{const q=grade(x,z);return q&&Number.isFinite(q.y)&&!q.key.endsWith(':flat')?q.y:NaN};
 function mesh(rec,datum){
  const {key,local:r,h,L,x,z}=rec,b=batch(),g=new api.Group();g.name=rec.p.name+'｜'+rec.id;
  const g0=([a,c])=>clamp((ground(x+a,z+c)||datum)-datum-.25,-8,10);
  const row=(a,d)=>r.map(([x,z])=>[x*a,z*d]);
  const wrap=(p,visit)=>{
   const sign=sarea(p)>0?1:-1;
   p.forEach((a,i)=>{const c=p[(i+1)%p.length],len=Math.hypot(c[0]-a[0],c[1]-a[1]);if(len<1.3)return;
    const [dx,dz]=[(c[0]-a[0])/len,(c[1]-a[1])/len];
    const P=(t,y,off=.04)=>[mix(a[0],c[0],t)+sign*off*dz,y,mix(a[1],c[1],t)-sign*off*dx];
    const stripe=(k,u,v,lo,hi,o=.07)=>b.quad(k,P(u,lo,o),P(v,lo,o),P(v,hi,o),P(u,hi,o));
    visit({P,stripe,len,i,a,c,dx,dz,sign});
   })
  };
  const grid=(polygon,k,lo,hi,F,w=3)=>{
   wrap(polygon,({stripe,len,i})=>{
    stripe(k,0,1,lo,hi,.01);
    const columns=Math.max(1,Math.ceil(len/w));for(let j=1;j<columns;j++){
     const t=j/columns;stripe('tint',t-.037/len,t+.037/len,lo,hi,.09);
    }
    for(let j=1;j<F;j++){const y=mix(lo,hi,j/F);stripe(j%4===0?'pale':'deep',0,1,y-.056,y+.056,.075)}
   });
  };
  const plant=(x,z,y,w,i)=>{
   const p=rect(x,z,w,w*.75),q=rect(x,z,w*.61,w*.51);
   b.block(i%2?'vine':'ivy',p,y,y+w*.22);b.loft(i%3?'leaf':'tree',p,q,y+w*.22,y+w*.53);
   b.cap(i%3?'leaf':'tree',q,y+w*.53);
  };
  if(key==='diamond'){
   // Divide the public exterior shell, leave the central void visibly open.
   // Design height is explicit, not a statement that the building has opened.
   const [a,c]=r.map((p,i)=>[p,r[(i+1)%r.length]]).sort((P,Q)=>Math.hypot(Q[0][0]-Q[1][0],Q[0][1]-Q[1][1])-Math.hypot(P[0][0]-P[1][0],P[0][1]-P[1][1]))[0];
   const t=Math.atan2(c[1]-a[1],c[0]-a[0]),to=p=>rot(...p,-t),from=p=>rot(...p,t);
   const poly=r.map(to),bounds=box(poly),span=bounds[2]-bounds[0],C=(bounds[0]+bounds[2])*.5;
   b.block('deep',r,g0,16.3,'grey');grid(r,'mirror',2,16.3,3,4);
   for(const s of [-1,1]){
    const V=clip(poly,C+s*span*.135,s),U=V.map(from),W=V.map(p=>[mix(p[0],C+s*span*.42,.027),p[1]*.966]).map(from);
    const low=s===1?184:178;
    grid(U,'mirror',15.4,low,31,2.2);b.cap('grey',U,low);
    b.loft('pale',U,W,low,h-(s===1?0:2.3));b.cap('grey',W,h-(s===1?0:2.3));
    for(let j=1;j<6;j++){const u=j/6,y=mix(low,h-(s===1?0:2.3),u);b.band('tint',U.map((p,i)=>lerp(p,W[i],u).map((t,j)=>t*1.0017)),y-.09,y+.09)}
   }
   const zMin=bounds[1],zMax=bounds[3],bridge=(y,Z,w,d,k)=>{
    const local=rect(C,Z,w,d).map(p=>p);
    if(!local.every(p=>inside(p,poly)))return;
    const q=local.map(from);b.block(k,q,y,y+5.55,'tint');grid(q,k,y+.15,y+5.4,1,2.55);
    if(k==='tint'){const [a,z]=from([C,Z]);plant(a,z,y+5.6,3,6)}
   };
   bridge(45,mix(zMin,zMax,.54),span*.47,11,'pale');
   bridge(92,mix(zMin,zMax,.43),span*.41,10,'tint');
   bridge(136,mix(zMin,zMax,.62),span*.46,8,'mirror');
   bridge(182,mix(zMin,zMax,.51),span*.45,7,'pale');
   // Partial roof frames intentionally do not close the light well.
   for(const Z of [mix(zMin,zMax,.29),mix(zMin,zMax,.68)]){
    const P=rect(C,Z,span*.43,2.25);if(P.every(p=>inside(p,poly)))b.block('tint',P.map(from),217,220.0,'grey')
   }
  }else if(key==='eslite'){
   // The published parking aisle meets this corner of the upper envelope.
   // Leave a sheltered opening at ground level without designing a ramp.
   const [entranceX,entranceZ]=api.geoToWorld(120.6642013,24.1509867);
   const cutX=entranceX-x-2.85,cutZ=entranceZ-z-6.55;
   const main=clip(r,cutX,-1);
   const side=clip(clip(r,cutX,1).map(([a,c])=>[c,a]),cutZ,-1).map(([c,a])=>[a,c]);
   for(const q of [main,side])if(q.length>=3){b.block('dark',q,g0,5.8,'grey');grid(q,'window',1.3,5.56,2,3.7)}
   b.cap('dark',r,5.78);
   const up=scale(r,.986);b.block('slab',up,5.8,h-.03,'grey');
   wrap(up,({stripe,P,i,len})=>{
    if(len<4)return;
    const leafSide=[4,6,7,8].includes(i), n=Math.max(1,Math.ceil(len/3.45));
    for(let f=0;f<10;f++){
     const y=7+f*(h-8)/10,Y=y+(h-8)*.65/10;
     stripe(leafSide?'under':'window',0,1,y,Y,.10);
     for(let j=0;j<n;j++){
      const t=(j+.5)/n,g=j/n,E=(j+1)/n;stripe('grey',g-.018/n,g+.022/n,y-.18,Y+.32,.168);
      if(leafSide&&(j%5!==0||i===6))for(let k=0;k<3;k++){
       const i0=mix(t,(Math.sin(i*2+j*.51+f*.79)>0?t+.35/n:t-.35/n),.62);
       stripe(['vine','ivy','leaf','tree','yellow'][(f*7+j*4+k)%5],Math.max(.005,i0-(.42-k*.043)/n),Math.min(.995,i0+(.42-k*.052)/n),y+k*.59,Y-k*.16,.175+k*.047);
      }
      if(i===6&&f===0)stripe('pale',t-.21/n,t+.21/n,6.4,7.9,.37)
     }
    }
   });
   b.block('grey',scale(up,.93),h-.03,h+.33,'slab');
  }else{
   const stone=key==='cathay'?'warm':key==='jut'?'cream':'slab', glass=key==='cathay'?'window':key==='jut'?'window':'mirror';
   const y0=key==='cathay'?7.6:key==='jut'?8.9:6.2, cap=h-(key==='cathay'?9.0:key==='jut'?7.9:5.2),f=(cap-y0)/(L-2);
   b.block(stone,r,g0,y0,'grey');grid(scale(r,.993),'window',.8,y0-.75,2,3.2);
   const floors=scale(r,key==='cmp'?.98:.982);b.block(stone,floors,y0,cap,'grey');
   wrap(floors,({stripe,P,i,len})=>{
    if(len<2.1)return;
    const n=Math.max(2,Math.min(13,Math.ceil(len/(key==='jut'?2.85:key==='cathay'?3.05:3.34))));
    for(let f0=0;f0<L-2;f0++){
     const a=y0+f0*f,bh=a+f;
     stripe(f0%8===0?'grey':stone,0,1,a-.051,a+.20,.15);
     for(let j=0;j<n;j++){
      const u=(j+.5)/n,g=j/n,E=(j+1)/n,m=key==='jut'?.37:key==='cathay'?.33:.414;
      stripe(glass,u-m/n,u+m/n,a+.34,bh-.39,.15);
      if(key==='jut')stripe('dark',u-.065/n,u+.065/n,a+.40,bh-.4,.166);
      if(key==='cmp'&&j%3===0)stripe('pale',u-.22/n,u+.19/n,a+.49,bh-.64,.168);
      if(key==='cathay'&&j%3===0)stripe('bronze',g-.017/n,g+.031/n,a+.15,bh-.1,.167);
      if((key==='cathay'&&i%3!==1&&(Math.floor(j/2)+f0)%3===0)||
         (key==='cmp'&&i%3!==1&&(j+f0)%4!==0)||
         (key==='jut'&&i%2===0&&j>0&&j<n-1&&j%3===0)){
       const lo=g+.075/n,hi=E-.075/n,depth=key==='cmp'?1.1:.66,p0=P(lo,a+.26,.14),p1=P(hi,a+.26,.14),p2=P(hi,a+.26,depth),p3=P(lo,a+.26,depth);
       b.quad('slab',p0,p1,p2,p3);stripe(stone,lo,hi,a+.187,a+.36,depth);
       stripe(key==='cathay'?'bronze':'tint',lo,hi,a+.42,a+.86,depth+.044);
       if(key!=='jut'&&(key==='cathay'?f0%3!==0:(f0+i+j)%5===0)){const [X,,Z]=P(u,a+.36,depth*.54);plant(X,Z,a+.36,key==='cathay'?.88:.68,f0+j)}
      }
     }
    }
    if(key==='cathay'||key==='jut')for(const u of [.025,.972])stripe(stone,u-.055,u+.035,y0,cap,.21);
   });
   if(key==='cmp'){
    b.block(stone,scale(r,.84),cap,h-.36,'grey');
    b.block('grey',scale(r,.46),h-.36,h,'dark');
    wrap(scale(r,.84),({stripe})=>stripe('dark',.052,.94,cap+.4,h-1.3,.077));
   }else if(key==='jut'){
    b.block('cream',scale(r,.91),cap,cap+2.8,'slab');grid(scale(r,.849),'window',cap+2.8,h-2.0,2,3);
    b.block('cream',scale(r,.857),h-2.04,h-.43,'slab');b.block('grey',scale(r,.478),h-.43,h,'cream');
   }else{
    b.block('stone',scale(r,.97),cap,cap+1.3,'slab');
    b.block('cream',scale(r,.84),cap+1.24,h-2.7,'grey');
    b.block('bronze',scale(r,.67),h-2.7,h-1.84,'cream');
    b.block('cream',scale(r,.581),h-1.84,h,'grey');
   }
  }
  g.position.set(x,datum,z);b.flush(g);root.add(g);return g;
 }
 const panel=document.createElement('details');panel.id='tcplaces-panel';panel.className='county-audit';
 panel.innerHTML='<summary>臺中｜草悟道與七期建築</summary><div style="display:flex;gap:.4rem;flex-wrap:wrap"><select id="tcplaces-select" aria-label="臺中建築定位" style="min-width:0;max-width:100%;flex:1"></select><button type="button" id="tcplaces-go">前往</button><button type="button" id="tcplaces-google">Google 3D 對照</button></div><div role="status" id="tcplaces-status" style="color:#f2ce86;font-size:12px"></div><small id="tcplaces-note" style="display:block;color:#bde6ed;line-height:1.62"></small><small><a href="./data/tcplaces/README.md" target="_blank" rel="noopener" style="color:#9ed4f9">來源與方案說明</a> ・ <a id="tcplaces-ref" href="https://www.cmp.com.tw/cht/business/lifestyle" target="_blank" rel="noopener" style="color:#9ed4f9">所選地標來源</a></small><div style="margin-top:.3rem;display:flex;flex-wrap:wrap;gap:.33rem"><button id="tcplaces-belle" type="button">豐蒔</button><button id="tcplaces-expo" type="button">水湳會展一期</button></div>';
 document.getElementById('county-layer-status').after(panel);
 const badge=document.createElement('div');badge.id='tcplaces-design';badge.textContent='臺中之鑽｜設計外觀，未確認啟用';badge.hidden=true;badge.style.cssText='position:fixed;top:44px;left:50%;transform:translateX(-50%);z-index:20;white-space:nowrap;background:#231b12e6;border:1px solid #d1a263;border-radius:7px;padding:5px 8px;color:#f6daa9;pointer-events:none;font:600 11px system-ui';document.body.append(badge);
 const el=k=>document.getElementById('tcplaces-'+k),sel=el('select');
 for(const [label,keys]of [
  ['七期｜住宅、銀行總部',['cathay','diamond']],
  ['草悟道｜商場、住宅與廣場',['eslite','cmp','jut','park2','hotel']],
  ['路外停車位置（非住戶入口）',['eslitePark','park2Park','jutPark','cityPark','diamondPark']]]){
  const group=document.createElement('optgroup');group.label=label;for(const k of keys)group.append(new Option(profiles[k].name,k));sel.append(group)
 }
 const older={'tc7-b-853837242':'w853837242','sci-238733789':'w238733789'};
 function focus(k){
  const key=Object.hasOwn(profiles,k)?k:'eslite',p=profiles[key];
  sel.value=key;el('note').textContent=p.tip;el('ref').href=p.ref;panel.open=true;
  go({lon:p.loc[0],lat:p.loc[1],height:p.d*(innerWidth<640?1.26:1),targetAbove:p.up,terrainHint:99,approach:key==='diamond'?[-.9,.8]:[.87,1.12]});
 }
 el('go').onclick=()=>focus(sel.value);sel.onchange=()=>focus(sel.value);
 el('google').onclick=()=>document.getElementById('native-google3d')?.click();
 const follow=(param,value)=>{
  const n=globalThis.a21Nation,other=param==='tcres'?n?.tcres:n?.taiwantower;
  if(other?.focus){other.focus(value);return}
  const u=new URL(location.href);
  for(const key of [...u.searchParams.keys()])if(!['layers','tpzone'].includes(key))u.searchParams.delete(key);
  u.searchParams.set('county','tc');u.searchParams.set('detail3d','1');u.searchParams.set(param,value);location.assign(u)
 };
 el('belle').onclick=()=>follow('tcres','belle');
 el('expo').onclick=()=>follow('taiwantower','expo');

 el('note').textContent='選擇地標定位；保留臺中 29 區道路、設施、停車與原場館。';
 function dispose(g){g.removeFromParent();for(const child of g.children)child.geometry.dispose()}
 let next=0,rev=0,status='';
 function update(force){
  const now=performance.now();if(!force&&now<next)return;next=now+185;
  const q=m.controls.target,p=[q.x,q.z],range=m.camera.position.distanceTo(q);
  const allow=state.buildings&&range<1780;
  let waiting=0;
  for(const r of registry){
   const a=active.get(r.id),wanted=allow&&near([r.x,r.z],p,Math.min(835,Math.max(300,range*.93)));
   if(!wanted){if(a){dispose(a.g);active.delete(r.id);rev++}continue}
   const heights=[ground(r.x,r.z),...r.pts.map(v=>ground(...v))];
   if(!heights.every(Number.isFinite)){waiting++;if(a){dispose(a.g);active.delete(r.id);rev++}continue}
   const sig=heights.map(y=>Math.round(y*50)).join('-');
   if(a?.sig===sig)continue;
   if(a)dispose(a.g);const g=mesh(r,heights[0]);active.set(r.id,{g,sig});rev++;
  }
  root.visible=Boolean(active.size);
  badge.hidden=!active.has('w1529973208');
  const names=[...new Set(registry.filter(v=>active.has(v.id)).map(v=>v.key))];
  const msg=waiting?'本視角 '+names.length+' 處已繪，'+waiting+' 個外框等待地形。':active.size?'本視角 '+names.length+' 處地標／'+active.size+' 個獨立外框。':'靠近地標後載入；道路設施維持既有臺中圖層。';
  if(status!==msg){status=msg;el('status').textContent=msg}
 }
 function maskLegacy(id){return Object.hasOwn(older,id)&&active.has(older[id])}
 function maskRow(row){
  if(!active.size||!row.pts?.length)return false;
  const near=registry.filter(v=>active.has(v.id)&&Math.hypot(v.x-row.x,v.z-row.z)<169);
  if(!near.length)return false;
  const [a,b,c,d]=box(row.pts);
  for(const q of near){
   if(String(row.id)===q.id)return true;
   const [x,z,X,Z]=q.box;if(x>=c||z>=d||X<=a||Z<=b)continue;
   let source=0,hit=0;
   for(let i=0;i<7;i++)for(let j=0;j<7;j++){
    const p=[mix(a,c,(i+.5)/7),mix(b,d,(j+.5)/7)];
    if(!inside(p,row.pts)||(row.holes||[]).some(h=>inside(p,h)))continue;
    source++;if(inside(p,q.pts))hit++;
   }
   if(source>0&&hit/source>=.61)return true
  }
  return false;
 }
 return {root,focus,update,maskLegacy,maskRow,revision:()=>rev,stats:()=>({visible:root.visible,selected:sel.value,rendered:[...active.keys()],historic:false,design:!badge.hidden,revision:rev})};
}
globalThis.A21TcPlaces={install,profiles};
})();
