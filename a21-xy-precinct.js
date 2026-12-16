/* A21 / Xinyi, east tile only. © OpenStreetMap contributors, ODbL.
 * Modelled details, material studies and underground levels are illustrative;
 * the bridge centre lines, grade, metro visibility and layers remain A21's.
 */
(()=>{
'use strict';
const osm='https://www.openstreetmap.org/way/',city='https://bridge.nco.taipei/BMS2/Guest/Footbridge/inventory.aspx?vid=',
  r03='https://web.metro.taipei/img/ALL/INFOPDF/100.pdf',csv='https://data.taipei/dataset/detail?id=cfa4778c-62c1-497b-b704-756231de348b',
  arch='https://www.twarchitect.org.tw/special/臺北南山廣場的結構挑戰/',bamboo='https://www.taipei-101.com.tw/tw/concept/structure',
  sky='沿既有空橋線形補鋁板收邊、玻璃分縫及支座；標高與材質為示意，非通行指引。',
  views=[
   ['skyline','雙塔｜八節竹身與合掌冠頂',[121.565768,25.03401],435,[1.32,1.86],233,'101 八節外擴塔身、如意與方孔錢；南山廣場東西向上收、南北向微展。外牆色澤推估。',arch],
   ['ruyi','台北 101｜如意與方孔錢',[121.564824,25.033663],42,[1.33,1.97],133,'四面如意雙捲、方孔錢內緣和綠色玻璃分格，依建築意象示意。',bamboo],
   ['a20-lobby','南山廣場｜南向門廊',[121.567129,25.034153],12,[.71,2.2],4.1,'向內收分的雙葉塔身下方，凹廊金屬框、玻璃門與吊掛式簷板為近景推估。','https://www.mjd.co.jp/zh-CHT/projects/27998/'],
   ['sky-links','微風南山｜空橋與威秀側',[121.566491,25.034743],57,[-1.44,-.28],8,sky,city+139],
   ['west-link','市府路｜101 與世貿空橋',[121.563523,25.033563],26,[.52,1.96],7,sky,city+94],
   ['garden','南山廣場南側｜草坪與園路',[121.56591,25.033555],49,[.51,1.12],1.3,'花台與草坪依公開輪廓，保留既有行道樹。色澤、矮牆及步道分縫為示意。',osm+1339253362],
   ['r03','R03｜信義路與市府路站區',[121.563278,25.033265],22,[.92,1.3],2,'1、2、3、5 號出口有地面設施；4 號在台北 101 地下連通，不另設街面梯棚。',r03],
   ['r03-platform','R03｜B2 島式月台透視',[121.562689,25.032947],176,innerWidth/innerHeight<1?[.62,.027]:[.01,.46],0,'地下透視示意｜島式月台依 OSM 外框，兩側軌道及樓梯依站圖配置，埋深推估。換景或拉遠即隱藏。',r03],
  ].map(([id,name,point,d,approach,targetAbove,note,source])=>({id,name,point,d,approach,targetAbove,note,source,precinct:true}));
// #1 and #5 are registered at the mouths of the two mapped shelters
// (OSM w1340969570, w1303423584); otherwise use city portal points.
// Each row: [lon,lat,heading,canopy length,width]. #4 is indoor only.
const exits=[null,[121.5617423,25.033126,Math.PI+.022,17.36,5.42],
 [121.5619435,25.03284073,.025,8,4.05],[121.563646,25.032742,.0144,8,4.08],
 [121.564112,25.033034,0,0,0],[121.5632809,25.0332177,Math.PI/2+.022,17.45,7.72]];
const stat={native:false,doors:[],bridges:{},gardens:0,pavers:0};
function adapt(D){
 if(!D)return D;
 const facilities=D.facilities.map(f=>{
  const i=f.kind==='station'&&Number(/101\/世貿站([1-5])號/.exec(f.name)?.[1]);
  if(!i)return f;
  const point=exits[i].slice(0,2),inside=i===4;
  return {...f,point,precinct:true,d:inside?52:16,approach:inside?[0,1.4]:[2*Math.cos(exits[i][2])+.36,2*Math.sin(exits[i][2])+.38],targetAbove:inside?0:1.8,
   note:inside?'4 號出口通往台北 101 地下層，沒有獨立地面梯棚。選「地下月台」可查看站區透視。':'R03 '+i+' 號出口｜開口依公開點位定位。玻璃雨棚、踏階及外框為示意。',source:r03}
 });
 return {...D,places:[...views,...D.places],facilities,context:D.context.filter(b=>b.id!=='osm-1340969570'),
  sources:[...D.sources,{name:'R03 車站平面圖',url:r03},{name:'臺北市捷運出入口',url:csv},
   {name:'101 與市府路空橋',url:city+94},{name:'微風南山空橋',url:city+138},{name:'南山廣場結構',url:arch}]}
}
// Native engine loader already checks its SHA-256. Do not replace ground,
// paths, theme, tag filtering, lookup, or the district's metro controls.
function instrument(code){
 const changes=[
  ['this.legacy.push([old,old.visible]);',"this.legacy.push([old,old.visible]);const rails=scene.getObjectByName?.('Skybridge_Glass_Railings');if(rails)this.legacy.push([rails,rails.visible]);"],
  ['buildMrtEntrances(rows){','buildMrtEntrances(rows){rows=globalThis.A21XyPrecinct.position(rows);const xyEntries=[];'],
  ["const text=desc+(indoor?'（B2）':'')","const text=desc+(indoor?(station==='台北101/世貿站'?'（地下連通）':'（B2）'):'')"],
  ['(lift?lifts:flat?levelEntries:stairs).push(item);',"if(!lift&&station==='台北101/世貿站')xyEntries.push([Number(id),item]);else (lift?lifts:flat?levelEntries:stairs).push(item);"],
  ['batch(Tl(shell),steel,stairs);','globalThis.A21XyPrecinct.canopies({xyEntries,part,batch,merge:Tl,steel,glass,warm});batch(Tl(shell),steel,stairs);'],
  ['     if(stair&&L>1.6){','     const xySpan=globalThis.A21XyPrecinct.span({style,path,L,at,half,top,edge,bar,box,quad,point,ground:this.ground});\n     if(stair&&L>1.6){'],
  ['const spans=row.tyJoins?1:Math.max(1,Math.ceil(L/(canopy?31:28)))','const spans=(xySpan||row.tyJoins)?1:Math.max(1,Math.ceil(L/(canopy?31:28)))']
 ];
 if(changes.some(([a])=>code.split(a).length!==2))return code;
 for(const [a,b] of changes)code=code.replace(a,b);
 stat.native=true;return code
}
function position(rows){
 const lat=25+2/60+8/3600,lon=121+33/60+53/3600;
 const world=(x,y)=>[(x-lon)*111320*Math.cos(lat*Math.PI/180),(lat-y)*110775];
 return rows.map(r=>{
  if(r[0]!=='台北101/世貿站'||!exits[r[1]])return r;
  const i=Number(r[1]),[x,y,h]=exits[i];
  return [r[0],r[1],...world(x,y),h,r[5],i===4?1:0,...(i===5?world(121.5632426,25.03315):i===4?[]:r.slice(7))]
 })
}
function canopies({xyEntries,part,batch,merge,steel,glass,warm}){
 stat.doors=[];
 for(const [id,item] of xyEntries){
  const [,,,L,W]=exits[id],H=id===5?4.24:3.78,w=W/2-.19,n=Math.ceil(L/2.8);
  const shell=[],pane=[],light=[],add=(...args)=>shell.push(part(...args));
  const zinc=0xa8bac2,denim=0x17496d,blue=0x0061a3,steelTrim=0x465d69;
  // Portal origin is at street level; all inner steps and the glazed
  // returns are set back behind the traced opening, never on the road.
  add(L,.62,W-.28,-L/2,-.18,0,0x737f87);
  add(L-.6,.04,W-.77,-L/2,.152,0,0x1e3540);
  add(.52,.05,W-.35,-.33,.16,0,0xe7b544);
  for(let j=0;j<14;j++){
   const c=Math.round(197-j*10);
   add(.258,.038,W-.94,-.82-.313*j,.181,0,c*0x010101);
  }
  for(let k=0;k<=n;k++)add(.11,.15,W-.08,-k*L/n,H-.085,0,zinc);
  for(const s of [-1,1]){
   const z=s*w;
   add(L,.49,.18,-L/2,.37,z,0x70818c);
   add(L,.086,.082,-L/2,1.08,z*.88,zinc);
   add(L,.15,.16,-L/2,H-.23,z,steelTrim);
   add(L,.21,.16,-L/2,H-.02,z+.11*s,zinc);
   add(L,.113,.17,-L/2,H-.183,z+.11*s,blue);
   for(let k=0;k<=n;k++)add(.116,H-.16,.12,-k*(L-.16)/n-.08,H/2,z,steelTrim);
   pane.push(part(L-.18,H-.82,.058,-L/2,(H+.35)*.5,z));
   light.push(part(L-.24,.072,.16,-L/2,H-.28,z*.76));
   add(L,.12,.13,-L/2,H-.04,z*.44,zinc)
  }
  pane.push(part(L,.07,W-.22,-L/2,H+.023,0));
  add(.18,H-.36,W-.37,-L+.095,H*.5,0,denim);
  add(.19,.55,W-.17,-.08,H-.36,0,blue);
  add(.205,.073,W-.21,-.08,H-.13,0,0xd12c48);
  // Illustrative divider rails at the larger side portals.
  if(W>5)for(const s of [-1,1])add(L-.42,.75,.125,-L/2,.47,s*.105*W,steelTrim);
  batch(merge(shell),steel,[item]);batch(merge(pane),glass,[item],false);batch(merge(light),warm,[item],false);
  stat.doors.push(id)
 }
}
// Keep OSM w136847471, w136814879, w1339401653, w513491896, w513491895.
// Never invent a direct line between tower centroids or a second ATT link.
function span({style,path,L,at,half,top,edge,bar,box,quad,point,ground}){
 if(style.stair||!style.roof)return false;
 const index=['台北101・世貿空橋','台北101・君悅空橋','信義商圈・香堤大道空橋','微風南山・松壽路空橋','微風南山・北側空橋'].indexOf(style.label);
 if(index<0||index===2&&path[0].z<90)return false;
 const teal=index<3?0x366a70:0x344850,trim=index<3?0xbec9c8:0xc4aa89;
 for(const side of [-1,1]){
  const w=side*(half+.26);
  edge(0,teal,path,w,top-.24,w,top+.025);
  edge(1,trim,path,w+side*.01,top-.19,w+side*.01,top-.145);
  edge(1,teal,path,side*(half+.018),-.12,side*(half+.018),-.26);
  bar(1,trim,path,side*(half-.04),.11,.042,.048);
  edge(3,0xffdda1,path,w*.91,top-.208,w*.97,top-.208);
  const n=Math.ceil(L/2.24);
  for(let i=1;i<n;i++){
   const p=at(i*L/n);
   box(1,trim,p,side*(half-.12),.19,1.12,.045,.044);
   box(1,teal,p,side*(half-.13),.24,.37,.105,.095);
   if(i%2===0)quad(1,trim,point(p,side*(half-.12),2.25,-.042),point(p,side*(half-.12),2.25,.042),
    point(p,side*half*.56,top-.052,.042),point(p,side*half*.56,top-.052,-.042));
  }
 }
 // Replace uniformly spaced piers ONLY on these five segments. Stations
 // in metres screened against OSM surface streets and building footprints;
 // major crossings use longer clear spans, not a pier in live traffic.
 const seats=[[6,42,58],[6,35,54,78,98],[3,44,84],[6,88,114,158,192,252],[5,32]][index];
 const installed=[];
 for(const s of seats){
  if(s>L-.4)continue;
  const p=at(s),base=ground(p.x,p.z)-p.y-.28;
  if(!Number.isFinite(base)||base>-1.62)continue;
  box(0,0x718187,p,0,base,-1.05,.68,.72);
  box(0,0x9ba5a5,p,0,-1.17,-.82,half*1.61,.92);
  box(1,0x405761,p,0,base,base+.63,.89,.94);
  for(const side of [-1,1])box(1,teal,p,side*half*.57,-.86,-.71,.28,.48);
  installed.push([p.x,p.z]);
 }
 stat.bridges[style.label]={length:L,piers:installed};return true;
}
const beds=[[1339487710,[[121.5650967,25.0344251],[121.5652519,25.0344221],[121.5652542,25.0345212],[121.565099,25.0345242]]],[1339487711,[[121.5649978,25.0341499],[121.564994,25.0339858],[121.5651357,25.0339831],[121.565138,25.0340806],[121.565244,25.0340786],[121.5652485,25.0342759],[121.565134,25.0342781],[121.5651309,25.0341473]]],[1339487712,[[121.5646692,25.0332388],[121.5644617,25.0332428],[121.5644641,25.0333477],[121.5646716,25.0333438]]],[1339487713,[[121.564931,25.0332339],[121.5651124,25.0332304],[121.5651135,25.0332769],[121.5651316,25.0332766],[121.5651319,25.0332934],[121.5651574,25.0332929],[121.5651583,25.0333345],[121.5649334,25.0333388]]],[1339490966,[[121.5643707,25.0346631],[121.5642042,25.0346662],[121.5641842,25.0346488],[121.5641826,25.0345795],[121.5643584,25.0345762],[121.5643602,25.0345903],[121.5643551,25.0346102],[121.5643891,25.0346096],[121.5643899,25.034645]]],[1339490967,[[121.5645646,25.0346063],[121.5645654,25.0346417],[121.5645854,25.0346591],[121.5647781,25.0346556],[121.5647973,25.0346374],[121.5647957,25.0345679],[121.5645903,25.0345718],[121.5645891,25.034586],[121.5645952,25.0346057]]],[1339490968,[[121.5649716,25.0346298],[121.564868,25.0346317],[121.5648666,25.0345665],[121.5649701,25.0345646]]],[1339490971,[[121.5638347,25.0339529],[121.563831,25.0337929],[121.5637209,25.033795],[121.5637246,25.033955]]],[1339490972,[[121.5637272,25.0340672],[121.5637321,25.0342791],[121.5638422,25.034277],[121.5638373,25.0340651]]],[1339490973,[[121.5637331,25.0343219],[121.5637383,25.0345501],[121.5638485,25.034548],[121.5638481,25.0345329],[121.5638113,25.0345336],[121.5638095,25.0344558],[121.5638463,25.0344551],[121.5638432,25.0343198]]],[1339824869,[[121.5656623,25.0347249],[121.5655997,25.0347262],[121.5656011,25.0347919],[121.5656639,25.0347909]]],[1339824870,[[121.5656613,25.0346845],[121.5655989,25.0346856],[121.5655994,25.0347125],[121.565662,25.0347114]]],[1339824871,[[121.565649,25.0342566],[121.5656514,25.0343716],[121.5656292,25.034372],[121.5656268,25.034257]]],[1339824872,[[121.5656263,25.0342348],[121.5656243,25.034141],[121.5656465,25.0341407],[121.5656485,25.0342344]]],[1339824873,[[121.5655884,25.0341847],[121.5655875,25.0341417],[121.565617,25.0341412],[121.5656187,25.0342185],[121.5656146,25.0342186],[121.565603,25.0341925]]],[1339824874,[[121.5655912,25.0343212],[121.5655888,25.034206],[121.5655927,25.0342059],[121.5656073,25.0342389],[121.5656078,25.0342631],[121.5656196,25.0342629],[121.565621,25.0343323],[121.5656153,25.0343324],[121.5655977,25.0343211]]],[1339824875,[[121.565652,25.0344006],[121.5656645,25.0344004],[121.565669,25.0346172],[121.5655975,25.0346185],[121.5655914,25.0343311],[121.5656059,25.0343464],[121.5656066,25.0343797],[121.5656191,25.0343795],[121.5656196,25.0344012]]],[1339824880,[[121.5668956,25.0341105],[121.5668961,25.0341338],[121.5667591,25.0341361],[121.5667586,25.0341129]]],[1339824881,[[121.5670759,25.0340885],[121.5667582,25.0340939],[121.5667573,25.0340514],[121.567075,25.034046]]],[1339824882,[[121.5671826,25.0340441],[121.5673897,25.0340405],[121.5673906,25.034083],[121.5671834,25.0340866]]],[1339824883,[[121.5666756,25.0341174],[121.5666759,25.0341329],[121.5665353,25.0341353],[121.5665349,25.0341198]]],[1339824884,[[121.5665345,25.0341012],[121.5665337,25.0340598],[121.5666743,25.0340574],[121.5666752,25.0340988]]],[1339824885,[[121.5665437,25.0342452],[121.5667593,25.0342415],[121.5667577,25.0341657],[121.5665421,25.0341694]]],[1339253349,[[121.5659778,25.0338918],[121.5662436,25.0338874],[121.5662425,25.0338322],[121.5660438,25.0338354],[121.5659764,25.0338253]]],[1339253350,[[121.5659086,25.0338929],[121.5657575,25.0338954],[121.5657508,25.0338895],[121.5658601,25.033771],[121.5659114,25.0338071],[121.5659256,25.033815],[121.565926,25.0338355],[121.5659149,25.0338357],[121.5659145,25.0338175],[121.5658871,25.033818],[121.5658884,25.0338818],[121.5659084,25.0338815]]],[1339253351,[[121.565612,25.0335838],[121.5656666,25.0335829],[121.5656857,25.0335825],[121.5656865,25.0336182],[121.5657552,25.0336171],[121.5657704,25.0336626],[121.5657905,25.0337094],[121.5656244,25.0338066],[121.5656165,25.0338067]]],[1339253352,[[121.5659166,25.033277],[121.5658939,25.0332895],[121.5658512,25.0333274],[121.5658115,25.0333704],[121.5657818,25.0334176],[121.5657612,25.0333801],[121.5657431,25.0333363],[121.5657337,25.0332935],[121.5657293,25.0332397],[121.5657282,25.0331851],[121.5657823,25.0331842],[121.5657816,25.0331497],[121.5658209,25.033149],[121.5658204,25.0331264],[121.5661734,25.0331206],[121.566174,25.0331481],[121.5662009,25.0331477],[121.5662027,25.0332374],[121.5661506,25.0332295],[121.5661451,25.0332292],[121.5661459,25.0332157],[121.5661477,25.0331843],[121.5661128,25.0331827],[121.5660477,25.0331894],[121.5660206,25.0331964],[121.5660261,25.0332373],[121.56599,25.033244],[121.5659634,25.0332539],[121.5659627,25.0332209],[121.5659537,25.0332211],[121.5659533,25.0332032],[121.5659322,25.0332036],[121.565932,25.0331931],[121.5659017,25.0331936],[121.5659027,25.0332419],[121.5659161,25.0332428],[121.5659164,25.0332603]]],[1339253353,[[121.5656113,25.0335499],[121.5656851,25.0335487],[121.5656843,25.0335135],[121.5657547,25.0335123],[121.5657578,25.033485],[121.5657355,25.0334582],[121.5657124,25.0334231],[121.5656941,25.0333837],[121.5656759,25.0333362],[121.5656688,25.033293],[121.5656667,25.0331861],[121.5656039,25.0331872]]],[1339253362,[[121.5659011,25.0335945],[121.5659147,25.033595],[121.5659313,25.0335984],[121.5659469,25.0336045],[121.565961,25.0336131],[121.5659731,25.0336239],[121.5659828,25.0336366],[121.5659846,25.0336404],[121.5659888,25.0336398],[121.5660039,25.0336403],[121.5660187,25.0336434],[121.5660326,25.0336488],[121.5660451,25.0336565],[121.5660559,25.0336661],[121.5660645,25.0336773],[121.5660707,25.0336898],[121.5660738,25.0337014],[121.5661019,25.0336961],[121.5661292,25.033686],[121.566154,25.0336715],[121.5661755,25.0336531],[121.5661929,25.0336314],[121.5662056,25.0336073],[121.5662131,25.0335814],[121.5662153,25.0335547],[121.566212,25.0335281],[121.5662034,25.0335025],[121.5661898,25.0334787],[121.5661716,25.0334577],[121.5661494,25.03344],[121.566124,25.0334263],[121.5660962,25.0334171],[121.5660671,25.0334127],[121.5660376,25.0334132],[121.5660086,25.0334186],[121.5659813,25.0334287],[121.5659564,25.0334432],[121.565935,25.0334616],[121.5659176,25.0334833],[121.5659049,25.0335074],[121.5658974,25.0335333],[121.5658952,25.03356],[121.5658984,25.0335866]]]];
const overlays=new WeakMap();
function landscape(api,{q,height,project,root}){
 stat.gardens=0;
 for(const [id,ring] of beds){
  const p=ring.map(project);if(p.some(c=>!Number.isFinite(height(...c))))continue;
  const trim=id<1339400000?.49:.54,base=c=>height(...c)+trim;
  q.solid(0x989589,p,base,c=>height(...c)-.21);
  const center=p.reduce(([x,z],a)=>[x+a[0]/p.length,z+a[1]/p.length],[0,0]);
  const pad=p.map(([x,z])=>[x*.963+center[0]*.037,z*.963+center[1]*.037]);
  q.polygon([0x637f51,0x708750,0x5d764d][id%3],pad,[],c=>base(c)+.032);
  stat.gardens++;
 }
 if(overlays.has(root))return;
 const island=[[121.5619367,25.0330152],[121.5634436,25.0329798],[121.5634405,25.0328736],[121.5619337,25.0329091]].map(project);
 const center=island.reduce(([x,z],a)=>[x+a[0]/4,z+a[1]/4],[0,0]),y=height(...center);
 if(!Number.isFinite(y))return;
 // The section is BELOW the actual terrain. Use a local depth interval for
 // this deliberate X-ray view; neither the camera nor map depth is cleared.
 const group=new api.Group();group.name='R03｜地下月台透視・示意';root.add(group);
 group.visible=false;overlays.set(root,{group,center});
 const [a,b,c]=island,len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),L=len(a,b),W=len(b,c);
 const P=(x,z,h)=>[center[0]+(b[0]-a[0])*x/L+(c[0]-b[0])*z/W,y-13.5+h,center[1]+(b[1]-a[1])*x/L+(c[1]-b[1])*z/W];
 const xyz=[],colors=[];
 const quad=(col,...pts)=>{
  const rgb=[col>>16,col>>8&255,col&255].map(x=>Math.pow(x/255,2.2));
  for(const i of [0,1,2,0,2,3]){xyz.push(...pts[i]);colors.push(...rgb)}
 };
 const box=(x,z,l,w,h,d,col)=>{
  const face=t=>[P(x-l/2,z-w/2,t),P(x+l/2,z-w/2,t),P(x+l/2,z+w/2,t),P(x-l/2,z+w/2,t)];
  const low=face(h),top=face(h+d);quad(col,...top);
  for(let i=0;i<4;i++){const k=(i+1)%4;quad(col,low[i],low[k],top[k],top[i])}
 };
 const dark=0x303f52,stone=0xced3ce,red=0xce223b,amber=0xffc035;
 box(0,0,L+5,W+11,-1.95,.47,dark);box(0,0,L,W,-1.48,1.48,stone);
 for(const s of [-1,1]){
  const z=s*W/2,track=z+s*2.45;
  box(0,z-s*.48,L,.3,.005,.04,amber);
  for(let i=-54;i<=54;i++)box(i*1.4,track,.23,2.45,-1.486,.22,0x6b7278);
  for(const t of [-1,1])box(0,track+t*.7175,L+4,.13,-1.27,.24,0xc9cfd4);
  box(0,track+s*2.26,L+4,.23,-1.54,4.53,0x546779);
  box(0,track+s*2.26,L+4,.27,2.97,.15,red);
  for(let k=-10;k<=10;k++){
   const a=k*7.11;
   box(a,z-s*.086,.16,.18,0,2.22,dark);
   box(a,z-s*.086,7.15,.15,2.12,.27,red);
   for(const t of [-1,1])box(a+t*1.22,z-s*.086,2.23,.08,.08,1.98,0x709aa9);
  }
  for(let j=0;j<14;j++)box(s*(27+.38*j),0,.38,3.27,0,.19*(j+1),0x8b9699);
  for(const t of [-1,1])box(s*29.6,t*1.73,5.8,.14,0,2.96,dark);
  for(let k=1;k<=6;k++)if(k!==3){
   box(s*k*10,0,.72,.82,0,3.86,0xe7eceb);box(s*k*10,0,.82,.93,2.62,.35,red)
  }
  for(let j=-2;j<=2;j++){
   const x=s*(40+j*1.05);
   quad(0xffffff,P(x,track-1,-1.15),P(x+s,track,-1.15),P(x+s*.7,track,-1.15),P(x-s*.3,track-1,-1.15));
   quad(0xffffff,P(x,track+1,-1.15),P(x+s,track,-1.15),P(x+s*.7,track,-1.15),P(x-s*.3,track+1,-1.15));
  }
 }
 box(0,0,2.7,2.32,0,3.1,0x709aa9);box(0,0,2.8,2.5,3.1,.12,dark);
 const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(xyz,3));
 geo.setAttribute('color',new api.Float32BufferAttribute(colors,3));geo.computeVertexNormals();geo.computeBoundingSphere();
 const mat=new api.MeshStandardMaterial({vertexColors:true,side:2,transparent:true,opacity:1,depthWrite:true,roughness:.76});
 mat.forceSinglePass=true;
 mat.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.z = -0.79 * gl_Position.w + 0.21 * gl_Position.z;')};
 const mesh=new api.Mesh(geo,mat);mesh.name='R03｜島式月台・雙向軌道・月台門';mesh.renderOrder=321;group.add(mesh)
}
function hide(root){
 const s=overlays.get(root);if(s){s.group.visible=false;if(s.badge)s.badge.hidden=true}
}
function sync(root,id,active,d,target){
 const s=overlays.get(root);
 if(!s)return;
 if(!active||id!=='r03-platform'||d>400||Math.hypot(target.x-s.center[0],target.z-s.center[1])>=152){hide(root);return}
 if(!s.badge){
  const el=document.createElement('button');
  el.type='button';el.id='r03-section-mode';el.title='關閉地下透視並回到出口';
  el.textContent='R03 地下透視示意　｜　回地面 ↑';
  el.style.cssText='position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:38;white-space:nowrap;background:#142f3f;color:white;padding:9px 13px;border-radius:20px;border:1px solid #a2cccd;box-shadow:0 3px 12px #001c2e55;font-size:13px;cursor:pointer';
  el.onclick=()=>{hide(root);globalThis.a21Nation?.xinyi?.focus('r03')};
  document.body.appendChild(el);s.badge=el
 }
 s.group.visible=true;s.badge.hidden=false
}
// Legacy roads in the original A21 glTF lack the centre of City Hall Road.
// Fill only the short missing stretch between TWTC and 101. Original road
// surfaces and live MVT lanes elsewhere retain exclusive ownership.
function streets({q,height,project,D,tested,home}){
 let fills=0;
 if(home)for(const v of D.roads){
  if(v.name!=='市府路'||v.kind!=='ground')continue;
  const points=v.pts.map(project);
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],u=b[0]-a[0],w=b[1]-a[1],L=Math.hypot(u,w);
   if(L<.5)continue;
   const at=(s,k=0)=>[a[0]+(s*u-k*w)/L,a[1]+(s*w+k*u)/L];
   const to=(s,k,h)=>{const [x,z]=at(s,k);return [x,height(x,z)+h,z]};
   const n=Math.ceil(L/5),r=v.width*.5;
   for(let j=0;j<n;j++){
    const k=j*L/n,t=(j+1)*L/n,A=at(k),B=at(t);
    if(A[1]<68||A[1]>270||B[1]<68||B[1]>270||tested?.(A,B,false,v.width))continue;
    if(!Number.isFinite(height(...A))||!Number.isFinite(height(...B)))continue;
    const paint=(col,f,g,h,d=t)=>q.quad(col,to(k,f,h),to(k,g,h),to(d,g,h),to(d,f,h));
    paint(0x485057,-r,r,.402);paint(0xe7dfcf,-.064,.064,.423,k+(t-k)*.53);
    paint(0xd3a447,-r+.1,-r+.24,.426);paint(0xe3e0d7,r-.22,r-.1,.426);fills++
   }
  }
 }
 stat.roadFill= fills;
 let count=0;
 const [x,z]=project([121.565039,25.034113]);
 for(const v of D.paths){
  if(v.kind!=='sidewalk'||!v.pts)continue;
  const p=v.pts.map(project),half=Math.min(2.4,Math.max(.42,(Number(v.width)||1.7)*.5));
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],u=b[0]-a[0],w=b[1]-a[1],L=Math.hypot(u,w);
   if(L<2.2||L>265||Math.abs(x-a[0])>345||Math.abs(z-a[1])>185)continue;
   const at=(s,k)=>{const X=a[0]+(s*u-k*w)/L,Z=a[1]+(s*w+k*u)/L,h=height(X,Z);return [X,Number.isFinite(h)?h+.276:NaN,Z]};
   // Same path width and terrain samples as the existing pavements. Inscribe
   // transverse joints and slim edge stones without adding a second roadway.
   const n=Math.ceil(L/3.4);
   for(let j=0;j<n;j++){
    const t=j*L/n,end=(j+1)*L/n,r=half*.92;
    q.quad(0x716d67,at(t,-r),at(t,r),at(t+.054,r),at(t+.054,-r));
    for(const s of [-1,1])q.quad(0xc5bfb0,at(t,r*s),at(t,half*s),at(end,half*s),at(end,r*s))
   }
   count++
  }
 }
 stat.pavers=count;return count
}
// Avoid two superimposed envelopes where an OSM roof has already been
// extruded by a generic building layer. Match only its small known bounds.
function shelter(b){
 return stat.doors.length===4&&[[-300.61,266.30,-282.43,272.24],[-149.63,240.49,-141.47,259.05],[-151.06,264.68,-147.38,268.26]]
  .some(r=>r.every((n,i)=>Math.abs(n-b[i])<1.6))
}
globalThis.A21XyPrecinct={shelter,adapt,instrument,position,canopies,span,landscape,streets,sync,hide,stat};
})();
