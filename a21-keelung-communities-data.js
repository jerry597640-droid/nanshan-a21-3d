/* Three.js | Keelung, three residential communities. Exterior interpretations only.
 * Footprints, area IDs and generalized location clusters © OpenStreetMap
 * contributors, ODbL 1.0 https://www.openstreetmap.org/copyright
 * Ways: https://www.openstreetmap.org/way/{way} ; WGS84 coordinates.
 * The 43 OSM outlines are distinct from the 17 inferred envelopes. The latter
 * are illustrative, not georeferenced individual towers. Numbers here are
 * model indices, not actual block, address or unit identifiers. No Google
 * imagery, meshes or textures are bundled. No interiors.
 * Keelung City permit records and government market report: see sites below.
 * Color references (comparison only): https://market.591.com.tw/34866
 * https://market.591.com.tw/3667234 and https://market.591.com.tw/24863
 * https://community.yungching.com.tw/building/1294 lists 39 blocks, not 38
 * polygons: do not infer an unverified additional building.
 */
(()=>{
'use strict';
const sites=[
 {id:'xinyi',name:'信義城',lon:121.7829319,lat:25.1325416,way:384621633,address:'信義區深溪路38巷',
  notes:'信義城｜5 個公開外框。使照：地上 10 層、28.8 m，立面示意。',
  source:'https://master.klcg.gov.tw/bupic/IDCheck?canflag=1&id=26852810266127822748&index_key=10630004500'},
 {id:'morning',name:'早安國揚',lon:121.7854152,lat:25.1389838,way:488214757,address:'中正區新豐街162巷',
  notes:'早安國揚｜使照 10 幢 17 棟：16 棟住宅及 1 棟公設。個別位置與外框推估。',
  source:'https://master.klcg.gov.tw/bupic/IDCheck?canflag=1&id=26822816266827832742&index_key=11030003200'},
 {id:'prize',name:'第一特獎',lon:121.7815223,lat:25.1326915,way:228885792,address:'信義區深溪路',
  notes:'第一特獎｜38 個公開外框，社區資料列 39 棟，尚未逐棟對號。7 層，高度推估。',
  source:'https://www.klcg.gov.tw/wSite/public/Attachment/01904/f1773978301753.pdf#page=2'}
];
const rows=[
["xinyi",1,968457097,121.7831972,25.1325018,28.8,10,[[121.7830989,25.1326862],[121.7833657,25.1326384],[121.7832955,25.1323173],[121.7830288,25.1323651]]],
["xinyi",2,968457098,121.7832539,25.1328649,28.8,10,[[121.7834233,25.133009],[121.7833654,25.1326802],[121.7830846,25.1327207],[121.7831424,25.1330495]]],
["xinyi",3,968465260,121.7826534,25.1322261,28.8,10,[[121.7825574,25.1324044],[121.7828144,25.1323606],[121.7827494,25.1320479],[121.7824924,25.1320917]]],
["xinyi",4,968465261,121.7827231,25.13258,28.8,10,[[121.7826247,25.1327573],[121.7828817,25.1327169],[121.7828216,25.1324028],[121.7825646,25.1324432]]],
["xinyi",5,968465262,121.7827783,25.132949,28.8,10,[[121.7826266,25.1328199],[121.7826891,25.1331193],[121.78293,25.1330781],[121.7828675,25.1327787]]],
["prize",1,968457068,121.7817361,25.1315811,21.7,7,[[121.7816515,25.1316844],[121.7816174,25.1315104],[121.7818206,25.1314777],[121.7818548,25.1316517]]],
["prize",2,968457069,121.7817702,25.131755,21.7,7,[[121.7816857,25.1318583],[121.7816515,25.1316844],[121.7818548,25.1316517],[121.7818889,25.1318256]]],
["prize",3,968457070,121.7817866,25.1321044,21.7,7,[[121.7818535,25.1321765],[121.7817513,25.1321929],[121.7817198,25.1320322],[121.7818219,25.1320158]]],
["prize",4,968457071,121.7818222,25.1322856,21.7,7,[[121.7818535,25.1321765],[121.7818931,25.1323782],[121.7817909,25.1323946],[121.7817513,25.1321929]]],
["prize",5,968457072,121.7818044,25.1319289,21.7,7,[[121.7817198,25.1320322],[121.7816857,25.1318583],[121.7818889,25.1318256],[121.781923,25.1319995],[121.7818219,25.1320158]]],
["prize",6,968457073,121.7821412,25.1324551,21.7,7,[[121.7820282,25.1324237],[121.7822352,25.1323904],[121.7822541,25.1324866],[121.7820471,25.1325199]]],
["prize",7,968457074,121.7819072,25.1324731,21.7,7,[[121.7818931,25.1323782],[121.7819059,25.1324434],[121.7820282,25.1324237],[121.7820471,25.1325199],[121.7818226,25.132556],[121.7817909,25.1323946]]],
["prize",8,968457075,121.7815606,25.1325113,21.7,7,[[121.7814346,25.1324435],[121.7814694,25.1326152],[121.7816865,25.1325792],[121.7816517,25.1324074]]],
["prize",9,968457076,121.7815258,25.1323396,21.7,7,[[121.7813998,25.1322718],[121.7814346,25.1324435],[121.7816517,25.1324074],[121.781617,25.1322357]]],
["prize",10,968457077,121.781491,25.1321679,21.7,7,[[121.781365,25.1321001],[121.7813998,25.1322718],[121.781617,25.1322357],[121.7815822,25.132064]]],
["prize",11,968457078,121.782226,25.1331365,21.7,7,[[121.782114,25.1330646],[121.78215,25.13324],[121.7823379,25.1332084],[121.7823019,25.1330329]]],
["prize",12,968457079,121.7821899,25.1329611,21.7,7,[[121.782078,25.1328892],[121.782114,25.1330646],[121.7823019,25.1330329],[121.7822659,25.1328575]]],
["prize",13,968457080,121.7819236,25.1331879,21.7,7,[[121.7818163,25.1331156],[121.7818526,25.1332906],[121.782031,25.1332602],[121.7819947,25.1330852]]],
["prize",14,968457081,121.7818873,25.1330129,21.7,7,[[121.7817799,25.1329406],[121.7818163,25.1331156],[121.7819947,25.1330852],[121.7819584,25.1329102]]],
["prize",15,968457082,121.7816302,25.1331015,21.7,7,[[121.7815159,25.1330311],[121.7815507,25.1332039],[121.7817445,25.133172],[121.7817097,25.1329992]]],
["prize",16,968457083,121.7815954,25.1329287,21.7,7,[[121.7814812,25.1328582],[121.7815159,25.1330311],[121.7817097,25.1329992],[121.7816749,25.1328263]]],
["prize",17,968457084,121.7812126,25.1335333,21.7,7,[[121.7811464,25.13342],[121.7810822,25.1335834],[121.7812788,25.1336467],[121.781343,25.1334833]]],
["prize",18,968457085,121.7812768,25.13337,21.7,7,[[121.7812106,25.1332566],[121.7811464,25.13342],[121.781343,25.1334833],[121.7814071,25.1333199]]],
["prize",19,968457086,121.7809252,25.1334389,21.7,7,[[121.7808635,25.1333255],[121.7807983,25.1334918],[121.7809868,25.1335523],[121.781052,25.133386]]],
["prize",20,968457087,121.7809903,25.1332726,21.7,7,[[121.7809287,25.1331591],[121.7808635,25.1333255],[121.781052,25.133386],[121.7811171,25.1332197]]],
["prize",21,968457088,121.7810555,25.1331062,21.7,7,[[121.7809939,25.1329928],[121.7809287,25.1331591],[121.7811171,25.1332197],[121.7811823,25.1330533]]],
["prize",22,968457089,121.7811207,25.1329399,21.7,7,[[121.7810591,25.1328265],[121.7809939,25.1329928],[121.7811823,25.1330533],[121.7812475,25.132887]]],
["prize",23,968457090,121.7807103,25.1333267,21.7,7,[[121.7806908,25.1332379],[121.7806361,25.1333874],[121.7807299,25.1334155],[121.7807846,25.133266]]],
["prize",24,968457091,121.7807651,25.1331772,21.7,7,[[121.7807456,25.1330883],[121.7806908,25.1332379],[121.7807846,25.133266],[121.7808394,25.1331165]]],
["prize",25,968457092,121.7808199,25.1330276,21.7,7,[[121.7808004,25.1329388],[121.7807456,25.1330883],[121.7808394,25.1331165],[121.7808941,25.1329669]]],
["prize",26,968457093,121.7808746,25.1328781,21.7,7,[[121.7808551,25.1327892],[121.7808004,25.1329388],[121.7808941,25.1329669],[121.7809489,25.1328174]]],
["prize",27,968457094,121.7809294,25.1327285,21.7,7,[[121.7809099,25.1326397],[121.7808551,25.1327892],[121.7809489,25.1328174],[121.7810037,25.1326678]]],
["prize",28,968457095,121.7814562,25.1319962,21.7,7,[[121.7813302,25.1319283],[121.781365,25.1321001],[121.7815822,25.132064],[121.7815474,25.1318923]]],
["prize",29,968457096,121.7811528,25.132389,21.7,7,[[121.7809962,25.1324349],[121.7812427,25.1325139],[121.7813095,25.1323431],[121.7810629,25.1322641]]],
["prize",30,968457099,121.7818241,25.1326689,21.7,7,[[121.7819343,25.1326978],[121.781911,25.1326012],[121.7817139,25.1326401],[121.7817371,25.1327366]]],
["prize",31,968457100,121.782119,25.1326177,21.7,7,[[121.7820348,25.1326844],[121.7822246,25.132651],[121.7822032,25.132551],[121.7820134,25.1325844]]],
["prize",32,968457101,121.7821539,25.1327856,21.7,7,[[121.7820419,25.1327137],[121.782078,25.1328892],[121.7822659,25.1328575],[121.7822298,25.1326821]]],
["prize",33,968457102,121.781851,25.1328379,21.7,7,[[121.7817436,25.1327656],[121.7817799,25.1329406],[121.7819584,25.1329102],[121.781922,25.1327352]]],
["prize",34,968457103,121.7815607,25.1327558,21.7,7,[[121.7814464,25.1326854],[121.7814812,25.1328582],[121.7816749,25.1328263],[121.7816402,25.1326535]]],
["prize",35,968457104,121.7813409,25.1332065,21.7,7,[[121.7812747,25.1330932],[121.7812106,25.1332566],[121.7814071,25.1333199],[121.7814713,25.1331565]]],
["prize",36,968457105,121.7812443,25.1326369,21.7,7,[[121.7811336,25.1326541],[121.7813215,25.1327108],[121.781355,25.1326197],[121.7811672,25.132563]]],
["prize",37,968457106,121.7811859,25.1327735,21.7,7,[[121.7811242,25.1326601],[121.7810591,25.1328265],[121.7812475,25.132887],[121.7813127,25.1327206]]],
["prize",38,968457107,121.7809842,25.132579,21.7,7,[[121.7809646,25.1324902],[121.7809099,25.1326397],[121.7810037,25.1326678],[121.7810584,25.1325183]]],
["morning",1,null,121.7847025,25.1393967,28.8,9,[[121.7846232,25.1393066],[121.7847819,25.1393066],[121.7847819,25.1394869],[121.7846232,25.1394869]]],
["morning",2,null,121.7848711,25.1393968,28.8,9,[[121.7847918,25.1393066],[121.7849504,25.1393066],[121.7849504,25.1394869],[121.7847918,25.1394869]]],
["morning",3,null,121.7850595,25.1393967,28.8,9,[[121.7849752,25.1393066],[121.7851438,25.1393066],[121.7851438,25.1394869],[121.7849752,25.1394869]]],
["morning",4,null,121.7847521,25.1390812,28.8,9,[[121.7846529,25.1390045],[121.7848513,25.1390045],[121.7848513,25.1391578],[121.7846529,25.1391578]]],
["morning",5,null,121.7847521,25.1389188,28.8,9,[[121.7846529,25.1388422],[121.7848513,25.1388422],[121.7848513,25.1389955],[121.7846529,25.1389955]]],
["morning",6,null,121.7853272,25.1392345,28.8,9,[[121.7852231,25.1391578],[121.7854313,25.1391578],[121.7854313,25.1393111],[121.7852231,25.1393111]]],
["morning",7,null,121.7853272,25.1390721,28.8,9,[[121.7852231,25.1389955],[121.7854313,25.1389955],[121.7854313,25.1391488],[121.7852231,25.1391488]]],
["morning",8,null,121.7855751,25.1389729,28.8,9,[[121.7854908,25.1388963],[121.7856594,25.1388963],[121.7856594,25.1390496],[121.7854908,25.1390496]]],
["morning",9,null,121.7857536,25.1389729,28.8,9,[[121.7856693,25.1388963],[121.7858379,25.1388963],[121.7858379,25.1390496],[121.7856693,25.1390496]]],
["morning",10,null,121.7860213,25.1389729,28.8,9,[[121.7859073,25.1388918],[121.7861353,25.1388918],[121.7861353,25.1390541],[121.7859073,25.1390541]]],
["morning",11,null,121.7849702,25.1387024,28.8,9,[[121.784886,25.1386123],[121.7850545,25.1386123],[121.7850545,25.1387926],[121.784886,25.1387926]]],
["morning",12,null,121.7851488,25.1387024,28.8,9,[[121.7850645,25.1386123],[121.785233,25.1386123],[121.785233,25.1387926],[121.7850645,25.1387926]]],
["morning",13,null,121.7853768,25.1387024,28.8,9,[[121.7852925,25.1386123],[121.7854611,25.1386123],[121.7854611,25.1387926],[121.7852925,25.1387926]]],
["morning",14,null,121.7855553,25.1387025,28.8,9,[[121.785471,25.1386123],[121.7856396,25.1386123],[121.7856396,25.1387926],[121.785471,25.1387926]]],
["morning",15,null,121.7857834,25.1387024,28.8,9,[[121.7856991,25.1386123],[121.7858676,25.1386123],[121.7858676,25.1387926],[121.7856991,25.1387926]]],
["morning",16,null,121.7859618,25.1387025,28.8,9,[[121.7858775,25.1386123],[121.7860461,25.1386123],[121.7860461,25.1387926],[121.7858775,25.1387926]]],
["morning",17,null,121.7862494,25.1387566,16.4,4,[[121.7861353,25.1386303],[121.7863634,25.1386303],[121.7863634,25.1388828],[121.7861353,25.1388828]]]
];
// Height is the published building height, or 7 × 3.1 m for First Prize.
// The public hall uses the four published storey heights (3.9+3.7+4.65+4.15).
const entries=rows.map(([site,n,way,lon,lat,height,floors,footprint])=>{
 const s=sites.find(o=>o.id===site), hall=site==='morning'&&floors===4;
 return {id:site+'-'+String(n).padStart(2,'0'),site,n,way,name:s.name+(hall?'｜公設量體（示意）':'｜量體 '+n),
  lon,lat,height,floors,footprint,hall,source:s.source,
  plan:way?'OSM 公開輪廓':'依街廓與公開點位分布示意',heightSource:site==='prize'?'樓層推估':hall?'使照層高合計':'使照建物高度'}
});
const masks=entries.map(({footprint:p})=>{
 const x=p.map(a=>a[0]),y=p.map(a=>a[1]);
 return [Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y),p]
});
function contains(x,z){
 if(x<121.780||x>121.787||z<25.131||z>25.140)return false;
 for(const [l,r,b,t,p] of masks){
  if(x<l||x>r||z<b||z>t)continue;
  let yes=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,u]=p[i],[c,v]=p[j];if((u>z)!==(v>z)&&x<(c-a)*(z-u)/(v-u)+a)yes=!yes
  }
  if(yes)return true
 }
 return false
}
const palette={
 xinyi:[0xc3b5a4,0xe6dcca,0x877c70,0x544f4a,0x425260,0x69808b,0xb4a58f],
 morning:[0xe1c8ac,0xfff6e7,0xafa18e,0x4e4942,0x354c58,0x7595a0,0xc8ab90],
 prize:[0xd4a78a,0xf0d5b9,0xae795c,0x714c40,0x455d62,0x7c9594,0xe3b89d]
};
const colors=new Map();
function rgb(v){
 if(!colors.has(v))colors.set(v,[v>>16,v>>8&255,v&255].map(c=>c<=10?c/3294.6:((c/255+.055)/1.055)**2.4));
 return colors.get(v)
}
function create(api,{grade}={}){
 const root=new api.Group(),material=new api.MeshStandardMaterial({vertexColors:true,side:2,roughness:.79,metalness:.04});
 root.name='基隆｜三社區住宅與公設外觀';
 const built=entries.map(e=>{
  const origin=api.geoToWorld(e.lon,e.lat),[ox,oz]=origin;
  const p=e.footprint.map(([x,z])=>{const [u,v]=api.geoToWorld(x,z);return [u-ox,v-oz]});
  const next=i=>(i+1)%p.length;
  if(p.reduce((v,[x,z],i)=>v+x*p[next(i)][1]-z*p[next(i)][0],0)<0)p.reverse();
  const group=new api.Group(),xyz=[],col=[],idx=[],toes=[];
  const add=(c,a,b,d,f)=>{
   const i=xyz.length/3,v=rgb(c);
   xyz.push(...a,...b,...d);col.push(...v,...v,...v);idx.push(i,i+1,i+2);
   if(f){xyz.push(...f);col.push(...v);idx.push(i,i+2,i+3)}
  };
  const [wall,trim,stone,base,shade,glazing,accent]=palette[e.site],h=e.height;
  const modern=e.site==='morning',classic=e.site==='xinyi',small=e.site==='prize';
  const levels=e.hall?[0,3.9,7.6,12.25,16.4]:Array.from({length:e.floors+1},(_,i)=>i*h/e.floors);
  const samples=[origin],roof=p.map(([x,z])=>[x,h,z]);
  for(const [i,j,k] of api.triangulate(p))add(stone,roof[i],roof[k],roof[j]);
  let tangent,major=0;
  for(let i=0;i<p.length;i++){
   const [x,z]=p[i],[a,b]=p[next(i)],L=Math.hypot(a-x,b-z);
   if(L<.02)continue;
   const u=(a-x)/L,v=(b-z)/L;
   if(L>major){tangent=[u,v];major=L}
   const loc=(t,y,d=0)=>[x+u*t+v*d,y,z+v*t-u*d];
   for(let k=0;k<Math.ceil(L/6);k++){
    const [sx,,sz]=loc(k*L/Math.ceil(L/6),0);
    samples.push([ox+sx,oz+sz])
   }
   const rect=(c,r,s,y0,y1,d)=>add(c,loc(r,y0,d),loc(r,y1,d),loc(s,y1,d),loc(s,y0,d));
   function ledge(c,r,s,y0,y1,d){
    rect(c,r,s,y0,y1,d);
    add(c,loc(r,y1),loc(s,y1),loc(s,y1,d),loc(r,y1,d));
    add(stone,loc(r,y0),loc(r,y0,d),loc(s,y0,d),loc(s,y0));
    add(c,loc(r,y0),loc(r,y1),loc(r,y1,d),loc(r,y0,d));
    add(c,loc(s,y0,d),loc(s,y1,d),loc(s,y1),loc(s,y0))
   }
   // Adapt only the buried plinth vertices when the displayed terrain LOD changes.
   toes.push(xyz.length+1,xyz.length+10);
   rect(base,0,L,-2,.64,0);rect(wall,0,L,.64,h,0);
   rect(stone,0,L,h,h+.44,0);
   if(L<3.2)continue;
   // No projecting facade details along common (adjoining) walls.
   const probe=t=>{
    const [xx,,zz]=loc(t,0,modern?1.45:.7);
    const ll=api.worldToGeo?api.worldToGeo(ox+xx,oz+zz):[e.lon+xx/100850,e.lat-zz/110900];
    return !contains(...ll)
   };
   if(!probe(L/2))continue;
   ledge(trim,0,L,h+.41,h+.57,classic?.57:.25);
   if(classic){
    ledge(trim,0,L,3.21,3.64,.39);ledge(accent,0,L,h-4.85,h-4.43,.24);
    ledge(stone,0,L,h-.5,h-.21,.52)
   }
   const n=Math.max(1,Math.round((L-1)/(modern?4.35:3.9))),step=(L-.9)/n;
   for(let k=0;k<n;k++){
    const center=.45+(k+.5)*step,balcony=modern&&!e.hall||small&&k===Math.floor(n/2);
    const hw=step*(e.hall?.46:balcony?.4:classic?.29:.34);
    if(!probe(center))continue;
    if(!modern||e.hall)ledge(k%2===0?trim:accent,center-step*.5,center-step*.5+(classic?.49:.26),.6,h-.4,classic?.2:.11);
    for(let j=0;j<e.floors;j++){
     const d=levels[j],top=levels[j+1],l=center-hw,r=center+hw;
     const sill=d+(j===0?.76:balcony?.31:.79),lintel=top-(classic?.67:.48);
     rect(shade,l,r,sill,lintel,.045);
     rect((k+j+e.n)%4?glazing:shade,l+.11,r-.11,sill+.1,lintel-.13,.065);
     rect(base,center-.045,center+.045,sill,lintel,.087);
     if(balcony&&j>0){
      const edge=modern?1.14:.51;
      ledge(trim,l-.16,r+.16,d,d+.19,edge);
      rect(modern?shade:accent,l-.12,r+.12,d+.19,d+.96,edge-.08);
      rect(base,l-.14,r+.14,d+.95,d+1.05,edge-.065);
      for(const t of [l-.12,r+.12]){
       add(shade,loc(t,d+.19),loc(t,d+1.02),loc(t,d+1.02,edge-.08),loc(t,d+.19,edge-.08))
      }
     }else{
      rect(trim,l-.07,r+.07,sill-.125,sill+.005,.11);
      if(classic&&j>=e.floors-2)ledge(trim,l-.17,r+.17,lintel,lintel+.12,.22);
     }
    }
   }
   if(modern)for(let j=1;j<e.floors;j++)ledge(trim,0,L,levels[j],levels[j]+.22,.22)
  }
  // Set-back stair bulkhead and screened roof crown, illustrative above the roof datum.
  const [u,v]=tangent,extent=Math.min(...p.map(([x,z])=>Math.hypot(x,z)));
  function box(c,x,z,w,d,y0,y1){
   const points=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w*.5,z+b*d*.5]);
   const R=y=>points.map(([x,z])=>[u*x-v*z,y,v*x+u*z]);
   const lo=R(y0),hi=R(y1);
   for(let i=0;i<4;i++){const j=(i+1)%4;add(c,lo[i],hi[i],hi[j],lo[j])}
   add(c,hi[0],hi[3],hi[2],hi[1])
  }
  const w=Math.min(major*.46,extent*.85,9),d=Math.min(extent*.42,5),hh=h+(modern?2.7:classic?3.15:1.9);
  box(accent,0,0,w,d,h,hh);box(trim,0,0,w+.32,d+.32,hh,hh+.18);
  if(classic){
   for(const t of [-1,1])for(const s of [-1,1])box(wall,t*w*.46,s*d*.42,.46,.46,hh+.18,hh+1.66);
   box(trim,0,0,w+.75,d+.75,hh+1.66,hh+1.99)
  }
  const g=new api.BufferGeometry();g.setAttribute('position',new api.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new api.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
  const mesh=new api.Mesh(g,material);mesh.name=e.name;mesh.userData.klc=e.id;
  group.name=e.name;group.position.set(ox,0,oz);group.add(mesh);root.add(group);
  let lastToe=-2;
  function place(){
   if(!grade)return;
   const ys=[];
   for(const [x,z] of samples){
    const r=grade(x,z);
    if(!Number.isFinite(r?.y)||r.key?.endsWith(':flat')){group.visible=false;return}
    ys.push(r.y)
   }
   group.visible=true;
   const high=Math.max(...ys),low=Math.min(...ys);
   group.position.y=high;
   const toe=low-high-.65;
   if(Math.abs(lastToe-toe)>.05){
    const p=g.attributes.position;
    for(const i of toes)p.array[i]=toe;
    p.needsUpdate=true;g.computeBoundingSphere();lastToe=toe
   }
  }
  return {...e,group,origin,place}
 });
 const update=()=>{for(const e of built)e.place()};
 const dispose=()=>{root.traverse(m=>m.geometry?.dispose());material.dispose();root.removeFromParent()};
 update();return {root,entries:built,contains,update,dispose}
}
globalThis.A21KeelungCommunitiesData={sites,entries,contains,create};
})();
